/* globals figma */
// Lists the property and layer names of the Figma components Code Connect links to.
// Runs inside Figma (through the Figma connector or a plugin console), not in Node. It only reads.
//
// 1. Run: node ds-inspection/scripts/check-figma-names.mts --lookups
// 2. Replace the two lists below with the ones it prints.
// 3. Run this in the Primer Web (Community) file and save the result as `nodes`
//    in ds-inspection/evidence/figma-names.json, with today's date in `exported`.
const ids = []
const layerNames = []

for (const page of figma.root.children) await page.loadAsync()
// A name ending in * matches every layer that starts with it
const isWanted = name =>
  layerNames.some(wanted => (wanted.endsWith('*') ? name.startsWith(wanted.slice(0, -1)) : name === wanted))

function propsOf(component) {
  const props = {}
  for (const [key, definition] of Object.entries(component.componentPropertyDefinitions)) {
    props[key.replace(/#\d+:\d+$/, '')] = definition.variantOptions
      ? definition.variantOptions.join('|')
      : definition.type
  }
  return props
}

// Figma leaves out the contents of some nested copies, so look in the component each one comes from
async function layersOf(root) {
  const layers = {}
  const seen = new Set([root.id])
  let level = [root]
  for (let depth = 0; depth < 4 && level.length > 0; depth++) {
    const next = []
    for (const component of level) {
      for (const layer of component.findAll(() => true)) {
        if (isWanted(layer.name)) layers[layer.name] = layers[layer.name] || {}
        if (layer.type !== 'INSTANCE') continue
        const main = await layer.getMainComponentAsync()
        if (!main) continue
        const source = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent : main
        if (isWanted(layer.name)) Object.assign(layers[layer.name], propsOf(source))
        if (!seen.has(source.id)) {
          seen.add(source.id)
          next.push(source)
        }
      }
    }
    level = next
  }
  return layers
}

const nodes = {}
for (const id of ids) {
  const component = await figma.getNodeByIdAsync(id)
  if (component) nodes[id] = {name: component.name, props: propsOf(component), layers: await layersOf(component)}
}
return nodes
