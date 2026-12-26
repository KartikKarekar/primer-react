import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {afterAll, beforeAll, describe, it} from 'vitest'
import {Client} from '@modelcontextprotocol/client'
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio'

const root = fileURLToPath(new URL('../../', import.meta.url))

describe('the server, over stdio, with this repository', () => {
  const client = new Client({name: 'knowledge-test', version: '1.0.0'})
  const call = async (name: string, args: Record<string, unknown>) => {
    const result = await client.callTool({name, arguments: args})
    const [content] = result.content as Array<{type: string; text: string}>
    return {text: content!.text, isError: Boolean(result.isError)}
  }

  beforeAll(() =>
    client.connect(
      new StdioClientTransport({
        command: process.execPath,
        args: [fileURLToPath(new URL('../src/stdio.ts', import.meta.url))],
        // Clients start servers from any folder.
        cwd: '/',
      }),
    ),
  )
  afterAll(() => client.close())

  it('offers three read-only tools', async () => {
    const {tools} = await client.listTools()
    assert.deepEqual(tools.map(tool => tool.name).sort(), ['list_documents', 'read_document', 'search_knowledge'])
    assert.ok(tools.every(tool => tool.annotations?.readOnlyHint))
  })

  const questions: Array<[question: string, path: string]> = [
    ['How do I report a security vulnerability?', '.github/SECURITY.md'],
    ['What are our principles for communication?', 'contributor-docs/principles.md'],
    ['When should I use ConfirmationDialog?', 'ds-inspection/component-docs/ConfirmationDialog.md'],
    ['How do I deprecate a component?', 'contributor-docs/deprecating-components.md'],
    ['Which tooltip is deprecated?', 'ds-inspection/component-docs/deprecated/Tooltip.md'],
    ['Station 9 score', 'ds-inspection/reports/2026-12-25-station-9-inspection.md'],
  ]
  for (const [question, path] of questions) {
    it(`answers "${question}" from ${path}, with a correct citation`, async () => {
      const {text} = await call('search_knowledge', {query: question})
      assert.ok(text.includes(path), text)
      for (const block of text.split(/^## (?=\d+\. )/m).slice(1)) {
        const [, file, start, end] = /^Cite as: (.+):(\d+)-(\d+)$/m.exec(block)!
        const cited = readFileSync(root + file, 'utf8')
          .split('\n')
          .slice(Number(start) - 1, Number(end))
        assert.ok(block.includes(cited.join('\n')) || block.includes('(line cut)'), `${file}:${start}-${end}`)
      }
    })
  }

  it('says so when the documents do not cover a question', async () => {
    const {text} = await call('search_knowledge', {query: 'parental leave policy'})
    assert.match(text, /No section matches/)
    assert.match(text, /Words found in no document: parental/)
  })

  it('reads part of a document with line numbers', async () => {
    const {text} = await call('read_document', {path: 'contributor-docs/principles.md', startLine: 1, endLine: 3})
    assert.match(text, /^1\t# Principles$/m)
    assert.match(text, /Lines 1-3 of \d+/)
  })

  it('refuses files that are not indexed', async () => {
    for (const path of ['../../../etc/passwd', '/etc/passwd', 'package.json', '.mcp.json']) {
      const {text, isError} = await call('read_document', {path})
      assert.ok(isError)
      assert.match(text, /There is no document/)
    }
  })

  it('warns about superseded decisions', async () => {
    const {text} = await call('read_document', {path: 'contributor-docs/adrs/adr-005-box-sx.md', endLine: 5})
    assert.match(text, /WARNING: Superseded by ADR 016\. Read contributor-docs\/adrs\/adr-016-css\.md instead\./)
  })

  it('lists every component document', async () => {
    const {text} = await call('list_documents', {category: 'component'})
    assert.match(text, /^## component \(96\)$/m)
    assert.equal(text.match(/\| OUTDATED$/gm)?.length, 14)
  })
})
