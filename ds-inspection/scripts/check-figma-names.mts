// Checks that every value Code Connect hands to a component exists in the code.
// Run from the repo root: node ds-inspection/scripts/check-figma-names.mts
// Exits with 1 if a value does not exist. Translated names are listed, not failed.
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const root = path.resolve(import.meta.dirname, '../..')
const src = path.join(root, 'packages/react/src')
const accepted: Array<{components: string[]; prop: string; figma: string; code: string}> = JSON.parse(
  fs.readFileSync(path.join(root, 'ds-inspection/accepted-differences.json'), 'utf8'),
)

const files = fs
  .readdirSync(src, {recursive: true, encoding: 'utf8'})
  .filter(file => file.endsWith('.figma.tsx'))
  .map(file => path.join(src, file))
  .sort()

const configPath = path.join(root, 'packages/react/tsconfig.json')
const {options} = ts.parseJsonConfigFileContent(
  ts.readConfigFile(configPath, ts.sys.readFile).config,
  ts.sys,
  path.dirname(configPath),
)
const globals = path.join(src, 'global.d.ts')
const program = ts.createProgram([...files, ...(fs.existsSync(globals) ? [globals] : [])], {...options, noEmit: true})
const checker = program.getTypeChecker()

const cssDir = path.join(root, 'node_modules/@primer/primitives/dist/css')
const tokens = new Set<string>()
for (const file of fs.readdirSync(cssDir, {recursive: true, encoding: 'utf8'})) {
  if (!file.endsWith('.css')) continue
  for (const match of fs.readFileSync(path.join(cssDir, file), 'utf8').matchAll(/(--[\w-]+)\s*:/g)) tokens.add(match[1])
}

type Pair = {figma: string; code: string; node: ts.Node}
type Mapping = {pairs: Pair[]; scope: ts.Node}

const unwrap = (node: ts.Expression): ts.Expression =>
  ts.isAsExpression(node) || ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node

// The figma.connect call or top-level statement a node belongs to
function scopeOf(node: ts.Node): ts.Node {
  let current = node
  while (current.parent && !ts.isSourceFile(current.parent)) current = current.parent
  return current
}

function literals(type: ts.Type): Set<string> | null {
  const values = new Set<string>()
  let open = false
  for (const part of type.isUnion() ? type.types : [type]) {
    if (part.isStringLiteral()) values.add(part.value)
    else if (part.flags & (ts.TypeFlags.String | ts.TypeFlags.Any | ts.TypeFlags.Unknown)) open = true
  }
  return open || values.size === 0 ? null : values
}

const missing: string[] = []
const translated: string[] = []
let checked = 0
let unchecked = 0

for (const file of files) {
  const source = program.getSourceFile(file)!
  const mappings = new Map<string, Mapping[]>()

  const collect = (node: ts.Node) => {
    if (ts.isPropertyAssignment(node)) {
      const call = unwrap(node.initializer)
      if (ts.isCallExpression(call) && call.expression.getText(source) === 'figma.enum') {
        const pairs: Pair[] = []
        const values = call.arguments[1]
        if (values && ts.isObjectLiteralExpression(values)) {
          for (const entry of values.properties) {
            if (!ts.isPropertyAssignment(entry)) continue
            const value = unwrap(entry.initializer)
            if (!ts.isStringLiteralLike(value)) continue
            const name = entry.name
            pairs.push({
              figma: ts.isStringLiteralLike(name) ? name.text : name.getText(source),
              code: value.text,
              node: entry,
            })
          }
        }
        const key = node.name.getText(source)
        mappings.set(key, [...(mappings.get(key) ?? []), {pairs, scope: scopeOf(node)}])
      }
    }
    ts.forEachChild(node, collect)
  }
  collect(source)

  const seen = new Set<string>()
  const check = (node: ts.Node) => {
    if (ts.isJsxAttribute(node) && node.initializer && ts.isJsxExpression(node.initializer)) {
      const value = node.initializer.expression
      const key =
        value && (ts.isIdentifier(value) ? value.text : ts.isPropertyAccessExpression(value) ? value.name.text : '')
      const candidates = (key && mappings.get(key)) || []
      const own = candidates.filter(mapping => mapping.scope === scopeOf(node))
      // Fall back to mappings shared through a top-level const
      const used = own.length > 0 ? own : candidates.filter(mapping => !ts.isExpressionStatement(mapping.scope))
      const element = node.parent.parent
      const component = element.tagName.getText(source)
      const prop = node.name.getText(source)
      const type = value && used.length > 0 ? checker.getContextualType(value) : undefined
      const allowed = type ? literals(type) : null

      for (const pair of used.flatMap(mapping => mapping.pairs)) {
        const line = source.getLineAndCharacterOfPosition(pair.node.getStart(source)).line + 1
        const label = `${component} ${prop}: Figma "${pair.figma}" -> code "${pair.code}"`
        const id = `${line} ${label}`
        if (seen.has(id)) continue
        seen.add(id)
        const where = `${path.relative(root, file)}:${line}`

        // ProgressBar takes a token name such as "success.emphasis"
        const isToken = component.startsWith('ProgressBar') && prop === 'bg'
        if (isToken || allowed) {
          checked++
          const exists = isToken ? tokens.has(`--bgColor-${pair.code.replace('.', '-')}`) : allowed!.has(pair.code)
          if (!exists) missing.push(`${label}\n    ${where}`)
        } else {
          unchecked++
        }
        if (pair.figma !== pair.code) {
          const known = accepted.some(
            entry =>
              entry.components.includes(component) &&
              entry.prop === prop &&
              entry.figma === pair.figma &&
              entry.code === pair.code,
          )
          translated.push(`${known ? '[accepted]' : '[not on the word list]'} ${label}`)
        }
      }
    }
    ts.forEachChild(node, check)
  }
  check(source)
}

const out = (text: string) => process.stdout.write(`${text}\n`)
out(
  `${files.length} Code Connect files, ${checked} values checked, ${unchecked} not checkable (the prop accepts any text)`,
)
out(`\nTranslated names (${translated.length}):`)
for (const line of translated.sort()) out(`  ${line}`)
out(`\nValues that do not exist in code (${missing.length}):`)
for (const line of missing) out(`  ${line}`)
if (checked === 0) {
  out('Nothing was checked, so this result means nothing. Is the repo installed?')
  process.exitCode = 1
}
if (missing.length > 0) process.exitCode = 1
