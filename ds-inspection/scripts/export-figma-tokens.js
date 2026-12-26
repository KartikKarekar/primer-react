/* globals figma */
// Lists the value of every Figma variable, in every theme.
// Runs inside Figma (through the Figma connector or a plugin console), not in Node. It only reads.
//
// Run this in the Primer Web (Community) file and save the result as `themes` and `tokens`
// in ds-inspection/evidence/figma-tokens.json, with today's date in `exported`.
const collections = await figma.variables.getLocalVariableCollectionsAsync()
const themes = collections.find(collection => collection.name === 'mode').modes
const hex = channel =>
  Math.round(channel * 255)
    .toString(16)
    .padStart(2, '0')

async function valueOf(variable, themeId, depth = 0) {
  if (!variable || depth > 8) return '?'
  const value =
    themeId in variable.valuesByMode ? variable.valuesByMode[themeId] : Object.values(variable.valuesByMode)[0]
  if (value.type === 'VARIABLE_ALIAS') {
    return valueOf(await figma.variables.getVariableByIdAsync(value.id), themeId, depth + 1)
  }
  if (typeof value === 'object') {
    const opacity = Math.round((value.a ?? 1) * 100)
    return `${hex(value.r)}${hex(value.g)}${hex(value.b)}${opacity < 100 ? `/${opacity}` : ''}`
  }
  return typeof value === 'number' ? String(Math.round(value * 100) / 100) : String(value)
}

const tokens = {}
for (const variable of await figma.variables.getLocalVariablesAsync()) {
  if (!collections.some(collection => collection.id === variable.variableCollectionId)) continue
  const values = []
  for (const theme of themes) values.push(await valueOf(variable, theme.modeId))
  // One value when every theme has the same one
  tokens[variable.name] = new Set(values).size === 1 ? values[0] : values
}
return {themes: themes.map(theme => theme.name), tokens}
