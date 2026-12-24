// Checks that every value Code Connect hands to a component exists in the code.
// Run from the repo root: node ds-inspection/scripts/check-figma-names.mts
// Also checks that the names it looks up are in evidence/figma-names.json, a saved list from Figma.
// Also checks that the import line it suggests works.
// Also checks that Figma has every option the code allows, for the props Code Connect maps.
// Gaps in known-figma-gaps.json are allowed. Add --update to save the current ones there.
// Exits with 1 if a value, name or import does not exist. Translated names are listed, not failed.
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
// The files behind '@primer/react' and its public paths
const entryPoints: Record<string, string> = {
  '@primer/react': path.join(src, 'index.ts'),
  '@primer/react/experimental': path.join(src, 'experimental/index.ts'),
  '@primer/react/deprecated': path.join(src, 'deprecated/index.ts'),
}
const program = ts.createProgram(
  [...files, ...Object.values(entryPoints), ...(fs.existsSync(globals) ? [globals] : [])],
  {...options, noEmit: true},
)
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
const codeOptions = new Map<string, Set<string>>()
const figmaOptions = new Map<string, Set<string>>()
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

      if (allowed) {
        const option = `${component} ${prop}`
        codeOptions.set(option, allowed)
        const mapped = figmaOptions.get(option) ?? new Set()
        for (const pair of used.flatMap(mapping => mapping.pairs)) mapped.add(pair.code)
        figmaOptions.set(option, mapped)
      }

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

// Second check: every property and layer name Code Connect looks up is in the saved list of Figma names
type FigmaNode = {name: string; props: Record<string, string>; layers: Record<string, Record<string, string>>}
const figmaNames: {fileKey: string; exported: string; nodes: Record<string, FigmaNode>} = JSON.parse(
  fs.readFileSync(path.join(root, 'ds-inspection/evidence/figma-names.json'), 'utf8'),
)
const wrongNames: string[] = []
const linked = new Set<string>()
const lookedUpLayers = new Set<string>()
let lookups = 0
let otherFile = 0

for (const file of files) {
  const source = program.getSourceFile(file)!
  const constants = new Map<string, ts.Expression>()
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const declaration of statement.declarationList.declarations) {
      if (ts.isIdentifier(declaration.name) && declaration.initializer) {
        constants.set(declaration.name.text, declaration.initializer)
      }
    }
  }

  for (const statement of source.statements) {
    if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) continue
    const call = statement.expression
    if (call.expression.getText(source) !== 'figma.connect') continue
    const link = call.arguments.find(ts.isStringLiteralLike)
    const settings = call.arguments.find(ts.isObjectLiteralExpression)
    const id = link?.text.match(/node-id=(\d+)(?:-|%3A)(\d+)/)
    if (!link || !id || !link.text.includes(figmaNames.fileKey)) {
      otherFile++
      continue
    }
    const nodeId = `${id[1]}:${id[2]}`
    linked.add(nodeId)
    const node = figmaNames.nodes[nodeId]
    const report = (text: string, at: ts.Node) => {
      const line = source.getLineAndCharacterOfPosition(at.getStart(source)).line + 1
      const entry = `${node?.name ?? nodeId}: ${text}\n    ${path.relative(root, file)}:${line}`
      if (!wrongNames.includes(entry)) wrongNames.push(entry)
    }
    if (!node) {
      report('not in the saved list, so export the names again', link)
      continue
    }

    const checkOptions = (prop: string, values: string[], props: Record<string, string>, at: ts.Node) => {
      const options = props[prop]
      if (!options.includes('|')) return
      for (const value of values) {
        if (!options.split('|').includes(value)) report(`"${prop}" has no option "${value}"`, at)
      }
    }
    const keyOf = (property: ts.ObjectLiteralElementLike) =>
      property.name && ts.isStringLiteralLike(property.name)
        ? property.name.text
        : (property.name?.getText(source) ?? '')

    const visit = (current: ts.Node, props: Record<string, string>, where: string) => {
      const reference = ts.isShorthandPropertyAssignment(current)
        ? current.name.text
        : ts.isSpreadAssignment(current) && ts.isIdentifier(current.expression)
          ? current.expression.text
          : ts.isPropertyAssignment(current) && ts.isIdentifier(current.initializer)
            ? current.initializer.text
            : ''
      const constant = constants.get(reference)
      if (constant) return visit(constant, props, where)

      const method = ts.isCallExpression(current) ? current.expression.getText(source).match(/^figma\.(\w+)$/)?.[1] : ''
      if (method && ts.isCallExpression(current)) {
        const [first, second] = current.arguments
        const given = first && ts.isArrayLiteralExpression(first) ? [...first.elements] : [first]
        const names = given
          .filter(item => item && ts.isStringLiteralLike(item))
          .map(item => (item as ts.StringLiteral).text)
        if (['enum', 'boolean', 'string', 'instance'].includes(method)) {
          for (const name of names) {
            lookups++
            if (!(name in props)) report(`no property "${name}"${where}`, current)
            else if (method === 'enum' && second && ts.isObjectLiteralExpression(second)) {
              checkOptions(name, second.properties.map(keyOf), props, current)
            }
          }
        } else if (['children', 'textContent', 'nestedProps'].includes(method)) {
          for (const name of names) {
            if (name === '*') continue
            lookups++
            lookedUpLayers.add(name)
            // A name ending in * matches every layer that starts with it
            const match = name.endsWith('*')
              ? Object.keys(node.layers).find(key => key.startsWith(name.slice(0, -1)))
              : name
            const layer = match === undefined ? undefined : node.layers[match]
            if (!layer) report(`no layer "${name}"`, current)
            else if (method === 'nestedProps' && second) visit(second, layer, ` on layer "${name}"`)
          }
          if (method === 'nestedProps') return
        }
      }
      ts.forEachChild(current, child => visit(child, props, where))
    }

    for (const property of settings?.properties ?? []) {
      const key = keyOf(property)
      if (key === 'props') visit(property, node.props, '')
      if (
        key === 'variant' &&
        ts.isPropertyAssignment(property) &&
        ts.isObjectLiteralExpression(property.initializer)
      ) {
        for (const filter of property.initializer.properties) {
          const name = keyOf(filter)
          lookups++
          if (!(name in node.props)) report(`no property "${name}"`, filter)
          else if (ts.isPropertyAssignment(filter)) {
            const value = filter.initializer
            checkOptions(name, [ts.isStringLiteralLike(value) ? value.text : value.getText(source)], node.props, filter)
          }
        }
      }
    }
  }
}

// Third check: the import line Code Connect suggests is one developers can use.
// It copies how the file imports the component, and turns the path into a package name with figma.config.json.
const importPaths: Record<string, string> = JSON.parse(
  fs.readFileSync(path.join(root, 'packages/react/figma.config.json'), 'utf8'),
).codeConnect.importPaths
const wrongImports: string[] = []
let importsChecked = 0

const original = (symbol: ts.Symbol) =>
  symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
const exportsOf = (file: string) => {
  const symbol = checker.getSymbolAtLocation(program.getSourceFile(file)!)
  return new Map(symbol ? checker.getExportsOfModule(symbol).map(item => [item.name, original(item)]) : [])
}
const publicNames = new Map(Object.entries(entryPoints).map(([name, file]) => [name, exportsOf(file)]))

for (const file of files) {
  const source = program.getSourceFile(file)!
  const report = (text: string, at: ts.Node) =>
    wrongImports.push(
      `${text}\n    ${path.relative(root, file)}:${source.getLineAndCharacterOfPosition(at.getStart(source)).line + 1}`,
    )

  for (const statement of source.statements) {
    if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier)) {
      const clause = statement.importClause
      if (!clause || clause.isTypeOnly || !statement.moduleSpecifier.text.startsWith('.')) continue
      if (clause.name) {
        importsChecked++
        report(`${clause.name.text}: the package has no default export, so import {${clause.name.text}}`, statement)
      }
      const from = checker.getSymbolAtLocation(statement.moduleSpecifier)?.valueDeclaration?.getSourceFile().fileName
      const match = Object.entries(importPaths).find(([key]) => from?.includes(`/${key.replace(/\*$/, '')}`))
      const names = clause.namedBindings && ts.isNamedImports(clause.namedBindings) ? clause.namedBindings.elements : []
      for (const name of names) {
        if (name.isTypeOnly) continue
        importsChecked++
        const packageName = match?.[1] ?? ''
        const found = publicNames.get(packageName)?.get(name.name.text)
        const used = checker.getSymbolAtLocation(name.name)
        if (!found || !used || found !== original(used)) {
          report(`${name.name.text}: '${packageName}' doesn't export this component`, name)
        }
      }
    }

    // Without its component in the example, Code Connect suggests import {ActionList.Description}
    if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) continue
    const call = statement.expression
    const component = call.arguments[0]
    const settings = call.arguments.find(ts.isObjectLiteralExpression)
    if (call.expression.getText(source) !== 'figma.connect' || !settings) continue
    const setting = (name: string) => settings.properties.find(item => item.name?.getText(source) === name)
    if (ts.isPropertyAccessExpression(component) && !setting('imports')) {
      const example = setting('example')?.getText(source) ?? ''
      if (!/<[A-Z]/.test(example)) report(`${component.getText(source)}: its example has no component to import`, call)
    }
  }
}

// Fourth check: options the code allows that no Figma option leads to
const gapsPath = path.join(root, 'ds-inspection/known-figma-gaps.json')
const knownGaps: {tokens: unknown; options: string[]} = JSON.parse(fs.readFileSync(gapsPath, 'utf8'))
const optionGaps = [...codeOptions]
  .flatMap(([option, values]) =>
    [...values].filter(value => !figmaOptions.get(option)!.has(value)).map(value => `${option}="${value}"`),
  )
  .sort()
if (process.argv.includes('--update')) {
  knownGaps.options = optionGaps
  fs.writeFileSync(gapsPath, `${JSON.stringify(knownGaps, null, 2)}\n`)
}
const newOptionGaps = optionGaps.filter(gap => !knownGaps.options.includes(gap))

const out = (text: string) => process.stdout.write(`${text}\n`)
out(
  `${files.length} Code Connect files, ${checked} values checked, ${unchecked} not checkable (the prop accepts any text)`,
)
out(`\nTranslated names (${translated.length}):`)
for (const line of translated.sort()) out(`  ${line}`)
out(`\nValues that do not exist in code (${missing.length}):`)
for (const line of missing) out(`  ${line}`)
out(`\nNames looked up in Figma: ${lookups} checked against the list from ${figmaNames.exported}`)
out(`  ${otherFile} connections link to another Figma file and were not checked`)
out(`\nNames that are not in Figma (${wrongNames.length}):`)
for (const line of wrongNames) out(`  ${line}`)
out(`\nSuggested imports that don't work (${wrongImports.length} of ${importsChecked}):`)
for (const line of wrongImports) out(`  ${line}`)
out(
  `\nOptions missing in Figma: ${optionGaps.length} across ${codeOptions.size} mapped props, ${newOptionGaps.length} new:`,
)
for (const line of newOptionGaps) out(`  ${line}`)
if (process.argv.includes('--lookups')) {
  out(`\nPaste into export-figma-names.js:`)
  out(`const ids = ${JSON.stringify([...linked].sort())}`)
  out(`const layerNames = ${JSON.stringify([...lookedUpLayers].sort())}`)
}
if (checked === 0) {
  out('Nothing was checked, so this result means nothing. Is the repo installed?')
  process.exitCode = 1
}
if (missing.length > 0 || wrongNames.length > 0 || wrongImports.length > 0 || newOptionGaps.length > 0) {
  process.exitCode = 1
}
