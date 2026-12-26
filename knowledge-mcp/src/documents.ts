import {execFileSync} from 'node:child_process'
import {globSync, readFileSync, realpathSync, statSync} from 'node:fs'
import {dirname, matchesGlob, relative, resolve, sep} from 'node:path'
import {z} from 'zod'

const configSchema = z.object({
  name: z.string(),
  /** Folder that all paths are relative to, itself relative to the config file. */
  root: z.string(),
  sources: z
    .array(
      z.object({
        category: z.string(),
        description: z.string(),
        include: z.array(z.string()).min(1),
        exclude: z.array(z.string()).default([]),
        /** The documents describe one moment in time, so they may be out of date. */
        snapshot: z.boolean().default(false),
      }),
    )
    .min(1),
})

export type Config = z.infer<typeof configSchema> & {rootPath: string}

export interface Section {
  /** Headings from the document's top level down to this section. */
  headings: string[]
  /** 1-based and inclusive. */
  startLine: number
  endLine: number
}

export interface Document {
  /** Path relative to the root. Also the document's id. */
  path: string
  title: string
  category: string
  status: string
  /** Why the document shouldn't be presented as current advice. */
  warning?: string
  outdated: boolean
  updated: string
  lines: string[]
  sections: Section[]
}

export function loadConfig(configPath: string): Config {
  const config = configSchema.parse(JSON.parse(readFileSync(configPath, 'utf8')))
  return {...config, rootPath: realpathSync(resolve(dirname(configPath), config.root))}
}

/** Lists each source's files. A file belongs to the first source that includes it. */
export function findFiles(config: Config) {
  const found = new Map<string, Config['sources'][number]>()
  for (const source of config.sources) {
    for (const match of globSync(source.include, {cwd: config.rootPath}).sort()) {
      const path = match.split(sep).join('/')
      if (found.has(path) || source.exclude.some(pattern => matchesGlob(path, pattern))) continue
      const real = realpathSync(resolve(config.rootPath, match))
      // A link or a "../" pattern must not expose files outside the root.
      if (relative(config.rootPath, real).startsWith('..') || !statSync(real).isFile()) continue
      found.set(path, source)
    }
  }
  return found
}

/** Last commit date of every file, from one git call. Empty outside a git repository. */
function commitDates(rootPath: string, paths: string[]): Map<string, string> {
  const dates = new Map<string, string>()
  try {
    const log = execFileSync(
      'git',
      ['-c', 'core.quotePath=false', 'log', '--relative', '--format=@%cs', '--name-only', '--', ...paths],
      {cwd: rootPath, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore']},
    )
    let date = ''
    for (const line of log.split('\n')) {
      if (line.startsWith('@')) date = line.slice(1)
      else if (line && !dates.has(line)) dates.set(line, date)
    }
  } catch {
    // Not a git repository, or git isn't installed: file dates are used instead.
  }
  return dates
}

function parseFrontmatter(lines: string[]) {
  const values: Record<string, string> = {}
  if (lines[0] !== '---') return {values, bodyStart: 0}
  const end = lines.indexOf('---', 1)
  if (end === -1) return {values, bodyStart: 0}
  for (const line of lines.slice(1, end)) {
    const match = /^([\w-]+):\s*(.*)$/.exec(line)
    if (match) values[match[1]!] = match[2]!.replace(/^(['"])(.*)\1$/, '$2')
  }
  return {values, bodyStart: end + 1}
}

function parseSections(lines: string[], bodyStart: number, title: string): Section[] {
  const sections: Section[] = []
  let headings: string[] = []
  let start = bodyStart
  let fence: string | undefined

  const close = (end: number) => {
    let first = start
    let last = end
    while (first < last && !lines[first]!.trim()) first++
    while (last > first && !lines[last - 1]!.trim()) last--
    const hasBody = lines.slice(first, last).some(line => line.trim() && !/^#{1,6}\s/.test(line))
    if (hasBody) {
      sections.push({
        headings: headings.filter(Boolean).length > 0 ? headings.filter(Boolean) : [title],
        startLine: first + 1,
        endLine: last,
      })
    }
  }

  for (let index = bodyStart; index < lines.length; index++) {
    const line = lines[index]!
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1]
    if (marker) {
      if (!fence) fence = marker
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = undefined
      continue
    }
    const heading = fence ? null : /^(#{1,6})\s+(.+?)\s*#*$/.exec(line)
    if (!heading) continue
    close(index)
    headings = headings.slice(0, heading[1]!.length - 1)
    headings[heading[1]!.length - 1] = plainText(heading[2]!)
    start = index
  }
  close(lines.length)
  return sections
}

function plainText(markdown: string): string {
  return markdown
    .replace(/<!--.*?-->/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .trim()
}

/** Reads the "| Status | Superseded by … |" row that decision records use. */
function decisionStatus(lines: string[]) {
  const row = lines.find(line => /^\|\s*Status\s*\|/.test(line))
  const cell = row?.split('|')[2]
  if (!cell) return undefined
  const text = plainText(cell)
    .replace(/[^\p{L}\p{N}\s.,()-]/gu, '')
    .trim()
  return {text, link: /\]\(([^)]+\.md)\)/.exec(cell)?.[1]}
}

function describeStatus(path: string, lines: string[], frontmatterStatus: string | undefined, snapshot: string) {
  const decision = frontmatterStatus ? undefined : decisionStatus(lines)
  const status = frontmatterStatus ?? decision?.text ?? (snapshot ? 'snapshot' : 'not stated')

  if (/^superseded/i.test(status)) {
    const target = decision?.link && resolve('/', dirname(path), decision.link).slice(1)
    return {status, outdated: true, warning: `${status}.${target ? ` Read ${target} instead.` : ''}`}
  }
  if (/^deprecated/i.test(status)) {
    const note = lines.find(line => line.startsWith('> **Deprecated.**'))
    return {
      status,
      outdated: true,
      warning: note ? plainText(note.slice(2)) : 'Deprecated. Do not present this as current advice.',
    }
  }
  if (/^proposed/i.test(status)) return {status, outdated: false, warning: 'Proposed only. Not an agreed decision.'}
  if (/^draft/i.test(status)) return {status, outdated: false, warning: 'Draft. This may change.'}
  if (snapshot) return {status, outdated: false, warning: snapshot}
  return {status, outdated: false}
}

export function loadDocuments(config: Config, files = findFiles(config)): Document[] {
  const dates = commitDates(config.rootPath, [...files.keys()])
  const dateInName = (path: string) => /(\d{4}-\d{2}-\d{2})/.exec(path)?.[1]
  const newestSnapshot = [...files]
    .filter(([, source]) => source.snapshot)
    .map(([path]) => dateInName(path) ?? '')
    .sort()
    .at(-1)

  return [...files].map(([path, source]) => {
    const fullPath = resolve(config.rootPath, path)
    const lines = readFileSync(fullPath, 'utf8').replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n')
    const {values, bodyStart} = parseFrontmatter(lines)
    const firstHeading = lines.slice(bodyStart).find(line => /^#\s/.test(line))
    const title =
      values.title ||
      (firstHeading && plainText(firstHeading.slice(2))) ||
      path
        .split('/')
        .at(-1)!
        .replace(/\.\w+$/, '')

    const recorded = dateInName(path)
    const updated =
      recorded ?? values.lastUpdated ?? dates.get(path) ?? statSync(fullPath).mtime.toISOString().slice(0, 10)

    let snapshot = ''
    if (source.snapshot) {
      snapshot = `Snapshot from ${updated}. Its findings may have changed since.`
      if (recorded && newestSnapshot && recorded < newestSnapshot) {
        snapshot += ` Newer records exist, up to ${newestSnapshot}.`
      }
    }

    return {
      path,
      title,
      category: source.category,
      ...describeStatus(path, lines, values.status, snapshot),
      updated,
      lines,
      sections: parseSections(lines, bodyStart, title),
    }
  })
}
