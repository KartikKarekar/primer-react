// Compares the heights, corners and text of the components saved from Figma with their CSS.
// Run from the repo root: node ds-inspection/scripts/check-figma-sizes.mts
// Exits with 1 if something differs and isn't in known-figma-gaps.json, or if a size can't be worked out.
// Add --update to save the current differences as the known ones.
//
// It reads each component's CSS module and token values, so it needs no browser. It covers the resting
// state only, and assumes the text around a component is Primer's default: 14px, normal weight.
import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'
import parser from 'postcss-selector-parser'

type Element = {tag: string; classes: string[]; attributes: Record<string, string>}
type Styles = Record<string, string>
type Settings = {
  css: string
  // The element for a Figma variant, then the element inside it that holds the text, if that is a different one
  elements: (variant: Record<string, string>) => Element[]
  // Figma shows a tooltip or no text at all
  noText?: boolean
}

const root = path.resolve(import.meta.dirname, '../..')
const src = path.join(root, 'packages/react/src')
const gapsPath = path.join(root, 'ds-inspection/known-figma-gaps.json')
const readJson = (file: string) => JSON.parse(fs.readFileSync(file, 'utf8'))

const element = (tag: string, names: string, attributes: Record<string, string> = {}): Element => ({
  tag,
  classes: names.split(' '),
  attributes,
})
const button =
  (names: string, extra: Record<string, string> = {}) =>
  (variant: Record<string, string>) => [
    element('button', names, {
      'data-variant': variant.variant === 'secondary' ? 'default' : variant.variant,
      'data-size': variant.size,
      'data-label-wrap': 'false',
      ...extra,
    }),
    element('span', 'Label', {'data-component': 'text'}),
  ]

// To cover another component, add it here and to the list in export-figma-sizes.js
const components: Record<string, Settings> = {
  Button: {css: 'Button/ButtonBase.module.css', elements: button('ButtonBase')},
  LoadingButton: {css: 'Button/ButtonBase.module.css', elements: button('ButtonBase', {'data-loading': 'true'})},
  IconButton: {css: 'Button/ButtonBase.module.css', elements: button('ButtonBase IconButton'), noText: true},
  Label: {
    css: 'Label/Label.module.css',
    elements: ({variant, size}) => [element('span', 'Label', {'data-variant': variant, 'data-size': size})],
  },
  StateLabel: {
    css: 'StateLabel/StateLabel.module.css',
    elements: ({size}) => [element('span', 'StateLabel', {'data-size': size === 'normal' ? 'medium' : size})],
  },
  CounterLabel: {
    css: 'CounterLabel/CounterLabel.module.css',
    elements: ({variant}) => [element('span', 'CounterLabel', {'data-variant': variant})],
  },
  BranchName: {
    css: 'BranchName/BranchName.module.css',
    elements: ({type}) => [element(type === 'link' ? 'a' : 'span', 'BranchName')],
  },
}

// --- Which rules apply -----------------------------------------------------------------------------

type Specificity = [number, number]
const add = (a: Specificity, b: Specificity): Specificity => [a[0] + b[0], a[1] + b[1]]
const isHigher = (a: Specificity, b: Specificity) => a[0] > b[0] || (a[0] === b[0] && a[1] > b[1])
const highest = (list: Specificity[]) => list.reduce((a, b) => (isHigher(b, a) ? b : a), [0, 0] as Specificity)

// Returns the specificity of a selector that matches the last element in `trail`, or null.
// `parents` are the selectors that & stands for.
type Matcher = (trail: Element[]) => Specificity | null

function matcherFor(selector: parser.Selector, parents: Matcher[]): Matcher {
  const parts: Array<{nodes: parser.Node[]; combinator: string}> = [{nodes: [], combinator: ''}]
  for (const node of selector.nodes) {
    if (node.type === 'combinator') parts.push({nodes: [], combinator: node.value.trim() || ' '})
    else if (node.type !== 'comment') parts[parts.length - 1].nodes.push(node)
  }
  const matchParts = (index: number, trail: Element[]): Specificity | null => {
    if (trail.length === 0) return null
    let total: Specificity = [0, 0]
    for (const node of parts[index].nodes) {
      const result = matchNode(node, trail, parents)
      if (!result) return null
      total = add(total, result)
    }
    if (index === 0) return total
    const {combinator} = parts[index]
    // Elements here have no siblings
    if (combinator !== ' ' && combinator !== '>') return null
    for (let end = trail.length - 1; end > 0; end--) {
      const before = matchParts(index - 1, trail.slice(0, end))
      if (before) return add(total, before)
      if (combinator === '>') return null
    }
    return null
  }
  return trail => matchParts(parts.length - 1, trail)
}

function matchNode(node: parser.Node, trail: Element[], parents: Matcher[]): Specificity | null {
  const current = trail[trail.length - 1]
  const matchAny = (matchers: Matcher[]) => {
    const found = matchers.map(match => match(trail)).filter(result => result !== null)
    return found.length > 0 ? highest(found) : null
  }
  if (node.type === 'nesting') return matchAny(parents)
  if (node.type === 'universal') return [0, 0]
  if (node.type === 'tag') return node.value === current.tag ? [0, 1] : null
  if (node.type === 'class') return current.classes.includes(node.value) ? [1, 0] : null
  if (node.type === 'attribute') {
    const value = current.attributes[node.attribute]
    if (value === undefined) return null
    if (node.operator && node.operator !== '=') throw new Error(`Can't read the selector ${node}`)
    return !node.operator || value === node.value ? [1, 0] : null
  }
  if (node.type === 'pseudo') {
    const inner = node.nodes.map(item => matcherFor(item, parents))
    if (node.value === ':where') return matchAny(inner) ? [0, 0] : null
    if (node.value === ':is') return matchAny(inner)
    if (node.value === ':not') return matchAny(inner) ? null : [inner.length > 0 ? 1 : 0, 0]
  }
  // States such as :hover, and parts such as ::before, don't apply to a resting component
  return null
}

type Rule = {matchers: Matcher[]; declarations: Array<{prop: string; value: string; important: boolean}>}

function rulesIn(file: string): Rule[] {
  const rules: Rule[] = []
  const visit = (container: postcss.Container, parents: Matcher[]) => {
    for (const node of container.nodes ?? []) {
      if (node.type === 'atrule' && node.name === 'layer' && node.nodes) visit(node, parents)
      if (node.type !== 'rule') continue
      const matchers: Matcher[] = []
      parser(list => {
        for (const selector of list.nodes) {
          let nested = false
          selector.walkNesting(() => {
            nested = true
          })
          if (parents.length > 0 && !nested) {
            // `.Label` inside a rule means `& .Label`
            const [first] = selector.nodes
            if (first.type !== 'combinator') selector.prepend(parser.combinator({value: ' '}))
            selector.prepend(parser.nesting())
          }
          matchers.push(matcherFor(selector, parents))
        }
      }).processSync(node.selector)
      const declarations = node.nodes
        .filter(item => item.type === 'decl')
        .map(({prop, value, important}) => ({prop, value, important: Boolean(important)}))
      rules.push({matchers, declarations})
      visit(node, matchers)
    }
  }
  visit(postcss.parse(fs.readFileSync(file, 'utf8')), [])
  return rules
}

// --- What the rules say ----------------------------------------------------------------------------

const tokens: Styles = {}
const tokenDir = path.join(root, 'node_modules/@primer/primitives/dist/css')
for (const folder of ['base/size', 'base/typography', 'functional/size', 'functional/typography']) {
  for (const file of fs.readdirSync(path.join(tokenDir, folder))) {
    if (!file.endsWith('.css')) continue
    for (const node of postcss.parse(fs.readFileSync(path.join(tokenDir, folder, file), 'utf8')).nodes) {
      if (node.type !== 'rule') continue
      for (const item of node.nodes) if (item.type === 'decl') tokens[item.prop] = item.value
    }
  }
}

// Replaces var(--name, fallback) with its value
function resolve(value: string): string {
  const start = value.indexOf('var(')
  if (start === -1) return value.trim()
  let depth = 0
  let end = start + 3
  for (; end < value.length; end++) {
    if (value[end] === '(') depth++
    if (value[end] === ')' && --depth === 0) break
  }
  const inside = value.slice(start + 4, end)
  const comma = inside.indexOf(',')
  const name = (comma === -1 ? inside : inside.slice(0, comma)).trim()
  const found = tokens[name] ?? (comma === -1 ? undefined : inside.slice(comma + 1))
  if (found === undefined) throw new Error(`There is no token called ${name}`)
  return resolve(value.slice(0, start) + found + value.slice(end + 1))
}

function pixels(value: string): number {
  const match = value.match(/^(-?[\d.]+)(px|rem)?$/)
  if (!match || (!match[2] && Number(match[1]) !== 0)) throw new Error(`Can't turn "${value}" into pixels`)
  return Number(match[1]) * (match[2] === 'rem' ? 16 : 1)
}

const read = ['height', 'padding-top', 'padding-bottom', 'border-width', 'border-radius', 'font-size', 'font-weight']
const wanted = new Set([...read, 'line-height'])

function expand(prop: string, value: string): Styles {
  if (prop === 'padding') {
    const sides = resolve(value).split(/\s+/)
    return {'padding-top': sides[0], 'padding-bottom': sides[2] ?? sides[0]}
  }
  if (prop === 'padding-block') {
    const sides = resolve(value).split(/\s+/)
    return {'padding-top': sides[0], 'padding-bottom': sides[1] ?? sides[0]}
  }
  if (prop === 'border') {
    const width = resolve(value.split(' ')[0])
    return {'border-width': /^[\d.]/.test(width) ? width : '0'}
  }
  if (['font', 'min-height', 'block-size', 'border-block', 'border-top', 'border-bottom', 'all'].includes(prop)) {
    throw new Error(`This check doesn't read "${prop}" yet`)
  }
  return wanted.has(prop) ? {[prop]: resolve(value)} : {}
}

function stylesOf(rules: Rule[], trail: Element[]): Styles {
  const matched = rules.flatMap((rule, order) => {
    const found = rule.matchers.map(match => match(trail)).filter(result => result !== null)
    return found.length > 0 ? [{rule, order, specificity: highest(found)}] : []
  })
  matched.sort((a, b) => (isHigher(a.specificity, b.specificity) ? 1 : isHigher(b.specificity, a.specificity) ? -1 : 0))
  const normal: Styles = {}
  const important: Styles = {}
  for (const {rule} of matched) {
    for (const item of rule.declarations)
      Object.assign(item.important ? important : normal, expand(item.prop, item.value))
  }
  const styles = {...normal, ...important}
  for (const [prop, value] of Object.entries(styles)) {
    if (['unset', 'inherit', 'initial', 'auto'].includes(value)) delete styles[prop]
  }
  return styles
}

type Size = {height: number | null; radius: number; text: number; weight: number}

function sizeOf(rules: Rule[], elements: Element[]): Size {
  const outer = stylesOf(rules, elements.slice(0, 1))
  const inner = elements.length > 1 ? stylesOf(rules, elements) : outer
  // Text settings pass down from the outer element
  const setting = (prop: string) => inner[prop] ?? outer[prop]
  const text = setting('font-size') ? pixels(setting('font-size')) : 14
  const line = setting('line-height')
  const edges = ['padding-top', 'padding-bottom', 'border-width', 'border-width']
  let height: number | null = null
  if (outer.height) height = pixels(outer.height)
  else if (line) {
    // Browsers round a line of text to a whole pixel here
    const lineHeight = Math.round(/^[\d.]+$/.test(line) ? Number(line) * text : pixels(line))
    height = edges.reduce((sum, prop) => sum + pixels(outer[prop] ?? '0'), lineHeight)
  }
  return {
    height,
    radius: pixels(outer['border-radius'] ?? '0'),
    text,
    weight: Number(setting('font-weight') ?? 400),
  }
}

// --- Compare ---------------------------------------------------------------------------------------

type Saved = {exported: string; components: Record<string, {name: string; variants: Record<string, string[]>}>}
const saved: Saved = readJson(path.join(root, 'ds-inspection/evidence/figma-sizes.json'))
const differences: string[] = []
const problems: string[] = []
const notChecked = new Set<string>()
let checked = 0

for (const name of Object.keys(components)) {
  if (!Object.values(saved.components).some(component => component.name === name)) {
    problems.push(`${name}: not in the saved list, so export the sizes again`)
  }
}

for (const {name, variants} of Object.values(saved.components)) {
  const settings = components[name]
  if (!settings) {
    problems.push(`${name}: in the saved list, but this check doesn't know its CSS`)
    continue
  }
  const rules = rulesIn(path.join(src, settings.css))
  for (const [variant, looks] of Object.entries(variants)) {
    const options = Object.fromEntries(variant.split(', ').map(item => item.split('=')))
    let code: Size
    try {
      code = sizeOf(rules, settings.elements(options))
    } catch (error) {
      problems.push(`${name} ${variant}: ${(error as Error).message}`)
      continue
    }
    for (const look of looks) {
      const figma = Object.fromEntries(look.split(', ').map(item => item.split(' ')))
      for (const key of ['height', 'radius', 'text', 'weight'] as const) {
        if (settings.noText && (key === 'text' || key === 'weight')) continue
        const inCode = code[key]
        if (inCode === null) {
          notChecked.add(`${name} ${key}: the CSS leaves it to the text around it`)
          continue
        }
        checked++
        const inFigma = Number(figma[key])
        // Any radius of at least half the height gives fully round ends
        const round = (radius: number) => key === 'radius' && radius >= Number(figma.height) / 2
        if (Math.abs(inFigma - inCode) < 0.1 || (round(inFigma) && round(inCode))) continue
        const difference = `${name} ${variant}: ${key} is ${figma[key] ?? 'missing'} in Figma, ${inCode} in code`
        if (!differences.includes(difference)) differences.push(difference)
      }
    }
  }
}

const known = readJson(gapsPath)
if (process.argv.includes('--update')) {
  known.sizes = differences
  fs.writeFileSync(gapsPath, `${JSON.stringify(known, null, 2)}\n`)
}
const knownSizes: string[] = known.sizes ?? []
const fresh = differences.filter(item => !knownSizes.includes(item))
const closed = knownSizes.filter(item => !differences.includes(item))

const out = (text: string) => process.stdout.write(`${text}\n`)
const count = Object.keys(saved.components).length
out(
  `${count} components, ${checked} sizes and text settings compared with the list saved from Figma on ${saved.exported}`,
)
out(`  ${differences.length} differ, ${differences.length - fresh.length} of them known`)
for (const line of notChecked) out(`  Not checked: ${line}`)
out(`\nNew differences (${fresh.length}):`)
for (const line of fresh) out(`  ${line}`)
out(`\nCouldn't be worked out (${problems.length}):`)
for (const line of problems) out(`  ${line}`)
if (closed.length > 0) out(`\n${closed.length} known differences are closed. Run again with --update to drop them.`)
if (checked === 0) out('Nothing was checked, so this result means nothing.')
if (checked === 0 || fresh.length > 0 || problems.length > 0) process.exitCode = 1
