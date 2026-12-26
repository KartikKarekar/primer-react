// Compares the token values saved from Figma with the ones in @primer/primitives.
// Run from the repo root: node ds-inspection/scripts/check-figma-tokens.mts
// Exits with 1 if a token is missing or different in Figma and isn't in known-figma-gaps.json.
// Add --update to save the current gaps as the known ones.
import fs from 'node:fs'
import path from 'node:path'

type Token = {
  name: string
  value: string | number | {r: number; g: number; b: number; a?: number}
  collection?: string
  mode?: string
}
type Gaps = {tokens: {missing: string[]; different: Record<string, string[]>}; options: string[]}

const root = path.resolve(import.meta.dirname, '../..')
const read = (file: string) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))
const gapsFile = 'ds-inspection/known-figma-gaps.json'
const figma: {exported: string; themes: string[]; tokens: Record<string, string | string[]>} = read(
  'ds-inspection/evidence/figma-tokens.json',
)

const hex = (channel: number) =>
  Math.round(channel * 255)
    .toString(16)
    .padStart(2, '0')
const show = (value: Token['value']) => {
  if (typeof value === 'number') return String(Math.round(value * 100) / 100)
  if (typeof value === 'string') return value
  const opacity = Math.round((value.a ?? 1) * 100)
  return `${hex(value.r)}${hex(value.g)}${hex(value.b)}${opacity < 100 ? `/${opacity}` : ''}`
}

// Rounding can move a color channel or an opacity by one step
function same(first: string, second: string) {
  if (first === second) return true
  const parse = (text: string) => text.match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})(?:\/(\d+))?$/)
  const [a, b] = [parse(first), parse(second)]
  if (!a || !b) return false
  const [alphaA, alphaB] = [Number(a[4] ?? 100), Number(b[4] ?? 100)]
  // Fully transparent colors look the same
  if (alphaA === 0 && alphaB === 0) return true
  return Math.abs(alphaA - alphaB) <= 1 && [1, 2, 3].every(i => Math.abs(parseInt(a[i], 16) - parseInt(b[i], 16)) <= 1)
}

const dist = 'node_modules/@primer/primitives/dist/figma'
const files = [
  ...fs.readdirSync(path.join(root, dist, 'themes')).map(file => `themes/${file}`),
  'dimension/dimension.json',
  'typography/typography.json',
]
const names = new Set<string>()
const missing = new Set<string>()
const different: Record<string, string[]> = {}

for (const file of files) {
  for (const token of read(`${dist}/${file}`) as Token[]) {
    if (!token.collection) continue
    names.add(token.name)
    if (!(token.name in figma.tokens)) {
      missing.add(token.name)
      continue
    }
    const saved = figma.tokens[token.name]
    const isTheme = token.collection === 'mode'
    const index = figma.themes.indexOf(token.mode ?? '')
    if (isTheme && index === -1) throw new Error(`The saved list has no theme called "${token.mode}"`)
    const inFigma = Array.isArray(saved) ? saved[isTheme ? index : 0] : saved
    const inCode = show(token.value)
    if (!same(inFigma, inCode)) {
      const difference = `${isTheme ? `${token.mode}: ` : ''}Figma ${inFigma}, code ${inCode}`
      different[token.name] = [...(different[token.name] ?? []), difference]
    }
  }
}

const known: Gaps = read(gapsFile)
if (process.argv.includes('--update')) {
  known.tokens = {
    missing: [...missing].sort(),
    different: Object.fromEntries(Object.entries(different).sort(([a], [b]) => (a < b ? -1 : 1))),
  }
  fs.writeFileSync(path.join(root, gapsFile), `${JSON.stringify(known, null, 2)}\n`)
}

const newMissing = [...missing].filter(name => !known.tokens.missing.includes(name))
const newDifferent = Object.entries(different).flatMap(([name, list]) =>
  list.filter(item => !known.tokens.different[name]?.includes(item)).map(item => `${name}, ${item}`),
)
const closed = [
  ...known.tokens.missing.filter(name => !missing.has(name)),
  ...Object.keys(known.tokens.different).filter(name => !(name in different)),
]

const out = (text: string) => process.stdout.write(`${text}\n`)
const count = Object.keys(different).length
out(`${names.size} tokens in the package, compared with the list saved from Figma on ${figma.exported}`)
out(`  ${names.size - missing.size - count} match, ${count} differ, ${missing.size} are missing in Figma`)
out(`\nNew tokens missing in Figma (${newMissing.length}):`)
for (const line of newMissing) out(`  ${line}`)
out(`\nNew different values (${newDifferent.length}):`)
for (const line of newDifferent) out(`  ${line}`)
if (closed.length > 0) out(`\n${closed.length} known gaps are closed. Run again with --update to drop them.`)
if (names.size === 0) out('Nothing was checked, so this result means nothing. Is the repo installed?')
if (names.size === 0 || newMissing.length > 0 || newDifferent.length > 0) process.exitCode = 1
