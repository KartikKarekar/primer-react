// Fails when a component gets a prop that breaks Primer's naming guide.
// Run from the repo root: npm run build --workspace @primer/doc-gen && node ds-inspection/scripts/check-prop-names.mts
// It uses the repo's own NAMES-DEFAULTS check. The breaks that existed on 2026-12-24 are listed in
// known-prop-names.json and allowed. Use --update to save the current breaks there.
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '../..')
const knownPath = path.join(root, 'ds-inspection/known-prop-names.json')
const {checkNamesDefaults} = await import(path.join(root, 'script/component-api-checks.ts'))

const output = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'prop-names-')), 'doc-gen.json')
fs.writeFileSync(
  output,
  execFileSync('node', ['script/component-api-checks.ts', 'doc-gen'], {cwd: root, maxBuffer: 1024 ** 3}),
)
const docGen = JSON.parse(fs.readFileSync(output, 'utf8'))
fs.rmSync(path.dirname(output), {recursive: true})

type Prop = {name: string}
type Component = {name: string; file: string; props?: Record<string, Prop[]>}
const components = (docGen.components as Component[]).filter(component => component.props)
const entriesOf = (component: Component) =>
  Object.entries(component.props ?? {}).map(([name, props]) => ({name, props}))

const breaks: Record<string, string> = {}
let checked = 0
for (const component of components) {
  const others = components.filter(other => other !== component).flatMap(entriesOf)
  const row = checkNamesDefaults(component.name, entriesOf(component), others)
  if (row.verdict === 'NOT MEASURED') continue
  checked++
  if (row.verdict === 'GAP') breaks[component.file] = row.evidence.replace(/ Also review:.*$/, '')
}

const out = (text: string) => process.stdout.write(`${text}\n`)
if (process.argv.includes('--update')) fs.writeFileSync(knownPath, `${JSON.stringify(breaks, null, 2)}\n`)
const known: Record<string, string> = JSON.parse(fs.readFileSync(knownPath, 'utf8'))
const added = Object.keys(breaks).filter(name => breaks[name] !== known[name])
const fixed = Object.keys(known).filter(name => !(name in breaks))

out(`${checked} components checked, ${Object.keys(breaks).length} break the naming guide`)
out(`\nNew or changed (${added.length}):`)
for (const name of added) out(`  ${breaks[name]}`)
if (fixed.length > 0) out(`\nFixed, so remove from known-prop-names.json: ${fixed.join(', ')}`)
if (checked === 0) {
  out('\nNothing was checked, so something is wrong with the script or its paths.')
  process.exitCode = 1
}
if (added.length > 0) process.exitCode = 1
