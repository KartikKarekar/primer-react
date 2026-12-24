import type {Document, Section} from './documents.ts'

const STOP_WORDS = new Set(
  `a about anyone explain find get give many much need please show someone tell vs want  after all also an and any are as at be been before but by can could did do does each for from had has have
  how i if in into is it its may me more most must my no not of on or our should so some such than that the their
  them then there these they this those to using was we were what where which who why will with would
  you your`.split(/\s+/),
)

/** Longest quote in a search result, in lines and characters. */
const QUOTE_LINES = 14
const QUOTE_CHARACTERS = 1400
/** A result must cover at least this share of the question, weighted by how rare each word is. */
const MINIMUM_COVERAGE = 0.6

const TITLE_WEIGHT = 6
const HEADING_WEIGHT = 3
/** Sections with fewer words than this are ranked as if they had this many, so stubs don't win. */
const SHORT_SECTION = 40

function stem(word: string): string {
  if (word.length < 4) return word
  const stemmed = word
    .replace(/ies$/, 'y')
    .replace(/(ss|x|ch|sh)es$/, '$1')
    .replace(/([^s])s$/, '$1')
  const base = stemmed.replace(/(?:ing|ed)$/, '')
  // "string" and "need" are not verb forms of "str" and "ne".
  const root = base.length >= 4 ? base.replace(/([b-df-hj-km-np-rt-v])\1$/, '$1') : stemmed
  return root.length > 4 ? root.replace(/e$/, '') : root
}

/** Splits text into words. "ActionMenu" gives "actionmenu", "action" and "menu". */
export function tokenize(text: string): string[] {
  const tokens: string[] = []
  for (const word of text.match(/[\p{L}\p{N}]+/gu) ?? []) {
    const parts = word.match(/\p{Lu}+(?!\p{Ll})|\p{Lu}?\p{Ll}+|\p{N}+|\p{L}+/gu) ?? []
    for (const part of parts.length > 1 ? [word, ...parts] : [word]) {
      const lower = part.toLowerCase()
      if (!STOP_WORDS.has(lower)) tokens.push(stem(lower))
    }
  }
  return tokens
}

/** Words of a question, each with the label to show if no document contains it. */
function queryTerms(query: string): Map<string, string> {
  const terms = new Map<string, string>()
  for (const word of query.match(/[\p{L}\p{N}]+/gu) ?? []) {
    for (const token of tokenize(word)) if (!terms.has(token)) terms.set(token, word)
  }
  return terms
}

interface Entry {
  document: Document
  section: Section
  counts: Map<string, number>
  length: number
}

export interface SearchResult {
  document: Document
  section: Section
  score: number
  /** Lines quoted from the section. */
  startLine: number
  endLine: number
  text: string
  /** Words from the question that this section doesn't contain. */
  missing: string[]
}

export interface SearchOptions {
  category?: string
  includeOutdated?: boolean
  limit?: number
}

export class SearchIndex {
  readonly documents: Document[]
  #entries: Entry[] = []
  #frequency = new Map<string, number>()
  #averageLength = 1

  constructor(documents: Document[]) {
    this.documents = documents
    for (const document of documents) {
      for (const section of document.sections) {
        const counts = new Map<string, number>()
        const add = (text: string, weight: number) => {
          for (const token of tokenize(text)) counts.set(token, (counts.get(token) ?? 0) + weight)
        }
        const body = document.lines.slice(section.startLine - 1, section.endLine).join('\n')
        add(body, 1)
        const words = [...counts.values()].reduce((sum, count) => sum + count, 0)
        const length = Math.max(words, SHORT_SECTION)
        add(document.title, TITLE_WEIGHT)
        add(section.headings.at(-1) ?? '', HEADING_WEIGHT)
        // Lets people search for "deprecated" or "superseded", and for the replacement.
        if (document.outdated) add(`${document.status} replacement ${document.warning ?? ''}`, 2)
        this.#entries.push({document, section, counts, length})
        for (const token of counts.keys()) this.#frequency.set(token, (this.#frequency.get(token) ?? 0) + 1)
      }
    }
    if (this.#entries.length > 0) {
      this.#averageLength = this.#entries.reduce((sum, entry) => sum + entry.length, 0) / this.#entries.length || 1
    }
  }

  get sectionCount(): number {
    return this.#entries.length
  }

  /** Rare words count for more. A word found nowhere counts the most. */
  #weight(token: string): number {
    const frequency = this.#frequency.get(token) ?? 0
    return Math.log(1 + (this.#entries.length - frequency + 0.5) / (frequency + 0.5))
  }

  search(query: string, {category, includeOutdated = true, limit = 5}: SearchOptions = {}) {
    const terms = queryTerms(query)
    const unknownWords = [
      ...new Set([...terms].filter(([token]) => !this.#frequency.has(token)).map(([, word]) => word)),
    ]
    const totalWeight = [...terms.keys()].reduce((sum, token) => sum + this.#weight(token), 0)

    const ranked: Array<Entry & {score: number}> = []
    for (const entry of this.#entries) {
      if (category && entry.document.category !== category) continue
      if (!includeOutdated && entry.document.outdated) continue
      let score = 0
      let covered = 0
      for (const token of terms.keys()) {
        const count = entry.counts.get(token)
        if (!count) continue
        const weight = this.#weight(token)
        covered += weight
        // BM25: repeated words help less each time, and long sections don't win on length alone.
        score += (weight * count * 2.2) / (count + 1.2 * (0.25 + (0.75 * entry.length) / this.#averageLength))
      }
      if (covered === 0 || covered / totalWeight < MINIMUM_COVERAGE) continue
      score *= covered / totalWeight
      // Keep outdated advice below current advice, unless the question asks for it, as in "deprecated tooltip".
      if (entry.document.outdated) score *= tokenize(entry.document.status).some(token => terms.has(token)) ? 1 : 0.5
      else if (entry.document.warning) score *= 0.8
      ranked.push({...entry, score})
    }
    ranked.sort((a, b) => b.score - a.score)

    // Two sections per document at most, so one long file can't fill the list.
    const perDocument = new Map<Document, number>()
    const results: SearchResult[] = []
    for (const {document, section, counts, score} of ranked) {
      if (results.length >= limit) break
      const used = perDocument.get(document) ?? 0
      if (used >= 2) continue
      perDocument.set(document, used + 1)
      results.push({
        document,
        section,
        score,
        ...this.#quote(document, section, terms),
        missing: [...new Set([...terms].filter(([token]) => !counts.has(token)).map(([, word]) => word))],
      })
    }
    return {results, unknownWords, hasTerms: terms.size > 0}
  }

  /** Picks the consecutive lines of a section that best match the question. */
  #quote(document: Document, section: Section, terms: Map<string, string>) {
    const lines = document.lines.slice(section.startLine - 1, section.endLine)
    const scores = lines.map(line =>
      [...new Set(tokenize(line))].reduce((sum, token) => sum + (terms.has(token) ? this.#weight(token) : 0), 0),
    )
    let best = {start: 0, end: 1, score: -1}
    for (let start = 0; start < lines.length; start++) {
      let characters = 0
      let score = 0
      let end = start
      while (end < lines.length && end - start < QUOTE_LINES) {
        characters += lines[end]!.length + 1
        if (end > start && characters > QUOTE_CHARACTERS) break
        score += scores[end]!
        end++
      }
      if (score > best.score) best = {start, end, score}
    }
    while (best.end > best.start + 1 && !lines[best.end - 1]!.trim()) best.end--
    while (best.start < best.end - 1 && !lines[best.start]!.trim()) best.start++
    const text = lines.slice(best.start, best.end).join('\n')
    return {
      startLine: section.startLine + best.start,
      endLine: section.startLine + best.end - 1,
      text: text.length > QUOTE_CHARACTERS * 2 ? `${text.slice(0, QUOTE_CHARACTERS * 2)}… (line cut)` : text,
    }
  }
}
