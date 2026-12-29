// First, so the theme has to win over component styles that load after it
import '../themes/earthy-light/index.css'
import {render, screen} from '@testing-library/react'
import {describe, expect, it} from 'vitest'
import {Table} from '../DataTable'
import {Dialog} from '../Dialog'
import Header from '../Header'
import Heading from '../Heading'
import {PageHeader} from '../PageHeader'
import {ThemeProvider} from '../ThemeProvider'

/** Collects the custom properties that a light theme sets on its root, leaving out rules for one component. */
function getThemeVariables(name: string) {
  const variables = new Map<string, string>()
  for (const sheet of Array.from(document.styleSheets)) {
    for (const rule of Array.from(sheet.cssRules)) {
      if (!(rule instanceof CSSStyleRule) || !rule.selectorText.includes(`[data-light-theme="${name}"]`)) continue
      if (rule.selectorText.includes('data-component')) continue
      for (const property of Array.from(rule.style)) {
        if (property.startsWith('--')) variables.set(property, rule.style.getPropertyValue(property).trim())
      }
    }
  }
  return variables
}

const isBase = (name: string) => name.startsWith('--base-')

/** The CSS build adds Primer's own value as a fallback, such as `var(--fgColor-link,#0969da)`. */
const withoutFallbacks = (value: string) => value.replace(/(var\(--[\w-]+),[^()]*\)/g, '$1)')

function renderTheme(dayScheme: string) {
  render(
    <ThemeProvider dayScheme={dayScheme}>
      <p data-testid={dayScheme} style={{font: 'var(--text-body-shorthand-medium)', color: 'var(--fgColor-link)'}}>
        Text
      </p>
    </ThemeProvider>,
  )
  return getComputedStyle(screen.getByTestId(dayScheme))
}

describe('Earthy Light theme', () => {
  it('sets every variable that the Primer light theme sets', () => {
    const earthy = getThemeVariables('earthy_light')
    const light = getThemeVariables('light')

    expect(light.size).toBeGreaterThan(0)
    expect([...light.keys()].filter(name => !earthy.has(name))).toEqual([])
  })

  it('keeps raw colors in the base values only', () => {
    const theme = [...getThemeVariables('earthy_light')].filter(([name]) => !isBase(name))

    expect(theme.length).toBeGreaterThan(0)
    expect(theme.filter(([, value]) => /#[0-9a-f]{3}|rgb|hsl/i.test(withoutFallbacks(value)))).toEqual([])
  })

  it('only points to variables that exist', () => {
    const style = renderTheme('earthy_light')
    const unresolved = [...getThemeVariables('earthy_light').keys()].filter(name => !style.getPropertyValue(name))

    expect(unresolved).toEqual([])
  })

  it('applies its colors, fonts, sizes and corners', () => {
    const style = renderTheme('earthy_light')

    expect(style.color).toBe('rgb(154, 67, 38)')
    expect(style.fontFamily).toMatch(/^Mukta/)
    expect(style.fontSize).toBe('15px')
    expect(style.lineHeight).toBe('24px')
    expect(style.getPropertyValue('--borderRadius-medium')).toBe('0.5rem')
  })

  it('uses the heading font for titles from 24px up', () => {
    render(
      <ThemeProvider dayScheme="earthy_light">
        <Heading>Plain</Heading>
        <Heading variant="medium">Medium</Heading>
        <Heading variant="small">Small</Heading>
        <Heading className="custom">Custom</Heading>
        <PageHeader role="banner" aria-label="Page">
          <PageHeader.TitleArea>
            <PageHeader.Title>Page title</PageHeader.Title>
          </PageHeader.TitleArea>
        </PageHeader>
      </ThemeProvider>,
    )
    const styleOf = (name: string) => getComputedStyle(screen.getByRole('heading', {name}))

    for (const name of ['Plain', 'Medium', 'Page title']) {
      expect(styleOf(name).fontFamily).toMatch(/^"Tiro Devanagari Marathi"/)
      expect(styleOf(name).fontWeight).toBe('400')
    }
    for (const name of ['Small', 'Custom']) {
      expect(styleOf(name).fontFamily).not.toMatch(/Tiro/)
      expect(styleOf(name).fontWeight).toBe('600')
    }
  })

  it('keeps dialog titles and header links bold', () => {
    render(
      <ThemeProvider dayScheme="earthy_light">
        <Header>
          <Header.Link href="#">Home</Header.Link>
        </Header>
        <Dialog title="Dialog title" onClose={() => {}} />
      </ThemeProvider>,
    )

    expect(getComputedStyle(screen.getByText('Home')).fontWeight).toBe('600')
    expect(getComputedStyle(screen.getByText('Dialog title')).fontWeight).toBe('600')
  })

  it('applies its corners and text size to tables', () => {
    render(
      <ThemeProvider dayScheme="earthy_light">
        <Table aria-label="Projects">
          <Table.Head>
            <Table.Row>
              <Table.Header>Name</Table.Header>
            </Table.Row>
          </Table.Head>
        </Table>
      </ThemeProvider>,
    )

    expect(getComputedStyle(screen.getByText('Name')).borderTopLeftRadius).toBe('8px')
    expect(getComputedStyle(screen.getByText('Name')).fontSize).toBe('13px')
    expect(getComputedStyle(screen.getByText('Name')).lineHeight).toBe('20px')
  })

  it('leaves the Primer light theme unchanged', () => {
    const style = renderTheme('light')

    expect(style.color).toBe('rgb(9, 105, 218)')
    expect(style.fontFamily).not.toMatch(/Mukta/)
    expect(style.fontSize).toBe('14px')
  })
})
