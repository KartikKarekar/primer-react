import assert from 'node:assert/strict'
import {mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'
import {afterAll, beforeAll, describe, it} from 'vitest'
import {createKnowledge} from '../src/server.ts'
import {tokenize} from '../src/search.ts'

describe('a small set of company documents', () => {
  let folder: string
  let configPath: string
  const write = (path: string, lines: string[]) => {
    const full = join(folder, 'company', path)
    mkdirSync(dirname(full), {recursive: true})
    writeFileSync(full, `${lines.join('\n')}\n`)
  }

  beforeAll(() => {
    folder = mkdtempSync(join(tmpdir(), 'knowledge-mcp-'))
    write('policies/leave.md', [
      '---',
      'title: Leave policy',
      'lastUpdated: 2026-03-01',
      '---',
      '',
      '# Leave',
      '',
      '## Vacation',
      '',
      'Everyone gets 25 vacation days a year.',
      '',
      '```sh',
      '# not a heading',
      '```',
    ])
    write('decisions/adr-001.md', [
      '# Use paper forms',
      '',
      '| Stage | State |',
      '| --- | --- |',
      '| Status | Superseded by [ADR 002](./adr-002.md) ⚠️ |',
      '',
      '## Decision',
      '',
      'Expenses are filed on paper forms.',
    ])
    write('decisions/adr-002.md', [
      '# Use online forms',
      '',
      '## Decision',
      '',
      'Expenses are filed with online forms.',
    ])
    write('reports/2026-01-01-audit.md', ['# Audit', '', 'Laptop inventory was incomplete.'])
    write('reports/2026-02-01-audit.md', ['# Audit', '', 'Laptop inventory was complete.'])
    writeFileSync(join(folder, 'secret.md'), '# Secret\n\nSalaries of everyone.\n')
    symlinkSync(join(folder, 'secret.md'), join(folder, 'company', 'policies', 'link.md'))
    configPath = join(folder, 'config.json')
    writeFileSync(
      configPath,
      JSON.stringify({
        name: 'Test company',
        root: 'company',
        sources: [
          {category: 'policy', description: 'Policies', include: ['policies/*.md', '../secret.md']},
          {category: 'governance', description: 'Decisions', include: ['decisions/*.md']},
          {category: 'report', description: 'Reports', snapshot: true, include: ['reports/*.md']},
        ],
      }),
    )
  })
  afterAll(() => rmSync(folder, {recursive: true}))

  it('quotes the exact lines it cites', () => {
    const [result] = createKnowledge(configPath).index().search('How many vacation days?').results
    assert.ok(result)
    assert.equal(result.document.path, 'policies/leave.md')
    assert.deepEqual(result.section.headings, ['Leave', 'Vacation'])
    assert.equal(result.text, result.document.lines.slice(result.startLine - 1, result.endLine).join('\n'))
    assert.match(result.text, /25 vacation days/)
  })

  it('reports words that no document contains', () => {
    const {results, unknownWords} = createKnowledge(configPath).index().search('pension contributions')
    assert.deepEqual(results, [])
    assert.deepEqual(unknownWords, ['pension', 'contributions'])
  })

  it('ranks superseded decisions below current ones, and names the replacement', () => {
    const index = createKnowledge(configPath).index()
    const paths = index.search('expenses forms').results.map(result => result.document.path)
    assert.deepEqual(paths, ['decisions/adr-002.md', 'decisions/adr-001.md'])
    const old = index.documents.find(document => document.path === 'decisions/adr-001.md')
    assert.equal(old?.warning, 'Superseded by ADR 002. Read decisions/adr-002.md instead.')
    const current = index.search('expenses forms', {includeOutdated: false}).results
    assert.deepEqual(
      current.map(result => result.document.path),
      ['decisions/adr-002.md'],
    )
  })

  it('labels dated reports, and says when newer ones exist', () => {
    const {documents} = createKnowledge(configPath).index()
    const warning = (path: string) => documents.find(document => document.path === path)?.warning
    assert.match(warning('reports/2026-01-01-audit.md')!, /Snapshot from 2026-01-01.*Newer records exist/)
    assert.doesNotMatch(warning('reports/2026-02-01-audit.md')!, /Newer/)
  })

  it('leaves out files outside the root, including through links', () => {
    const {documents} = createKnowledge(configPath).index()
    assert.ok(documents.every(document => !/secret|link/.test(document.path)))
  })

  it('picks up new documents without a restart', () => {
    const knowledge = createKnowledge(configPath)
    assert.equal(knowledge.index().search('parking').results.length, 0)
    write('policies/parking.md', ['# Parking', '', 'Parking is free.'])
    assert.equal(knowledge.index().search('parking').results.length, 1)
  })
})

it('splits component names into words', () => {
  assert.deepEqual(tokenize('ActionMenu'), ['actionmenu', 'action', 'menu'])
  assert.deepEqual(tokenize('policies'), tokenize('policy'))
  assert.deepEqual(tokenize('deprecating'), tokenize('deprecated'))
})
