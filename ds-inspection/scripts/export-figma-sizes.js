/* globals figma */
// Lists the height, corner radius and text of each variant of the components check-figma-sizes.mts covers.
// Runs inside Figma (through the Figma connector or a plugin console), not in Node. It only reads.
//
// Run this in the Primer Web (Community) file and save the result as `components`
// in ds-inspection/evidence/figma-sizes.json, with today's date in `exported`.
// Button, LoadingButton, IconButton, Label, StateLabel, CounterLabel and BranchName
const ids = ['30258:5582', '30094:1958', '30468:5843', '18959:65008', '18959:64962', '18959:64970', '3655:7208']

const show = value => (value === figma.mixed ? 'mixed' : Math.round(value * 100) / 100)
function textIn(node) {
  for (const layer of node.children || []) {
    if (layer.type === 'TEXT') return layer
    const found = layer.type === 'INSTANCE' ? null : textIn(layer)
    if (found) return found
  }
  return null
}

const components = {}
for (const id of ids) {
  const set = await figma.getNodeByIdAsync(id)
  const variants = {}
  for (const variant of set.children) {
    const options = variant.variantProperties
    // States and statuses share a size. If one doesn't, it gets its own line below.
    const key = ['variant', 'type', 'size']
      .filter(name => name in options)
      .map(name => `${name}=${options[name]}`)
      .join(', ')
    const text = textIn(variant)
    const look = [`height ${show(variant.height)}`, `radius ${show(variant.cornerRadius)}`]
    if (text) look.push(`text ${show(text.fontSize)}`, `weight ${show(text.fontWeight)}`)
    variants[key] = variants[key] || []
    if (!variants[key].includes(look.join(', '))) variants[key].push(look.join(', '))
  }
  components[id] = {name: set.name, variants}
}
return {components}
