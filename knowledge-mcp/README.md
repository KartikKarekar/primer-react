# Knowledge MCP

A read-only MCP server that lets AI agents search, read and cite this project's own documents. It runs on your computer and needs no API key.

The first version covers the Primer design system documents in this repository: component docs, decision records, contributor guides, principles, and inspection reports. It has no general company policies, such as HR or legal. See [Add your own documents](#add-your-own-documents).

## Connect it

Use Node 22.18 or later, and run `npm install` in the repository root first. Then, from the repository root, run:

```sh
claude mcp add knowledge -- node "$PWD/knowledge-mcp/src/stdio.ts"
```

For another MCP client, set the command to `node` and the argument to the full path of `knowledge-mcp/src/stdio.ts`.

Then ask a question, such as "What is our process for deprecating a component? Cite the source."

## Tools

| Tool               | What it does                                                                      |
| :----------------- | :-------------------------------------------------------------------------------- |
| `search_knowledge` | Finds the best matching sections, and returns quotes with the file and line range |
| `read_document`    | Reads a document, or some of its lines, with line numbers                         |
| `list_documents`   | Lists documents with their category, status and date                              |

The server finds and quotes text. The agent writes the answer.

## Outdated documents

The server adds a warning to these, and ranks them lower:

- Decision records marked as superseded, with the path of the replacement
- Deprecated components, with what to use instead
- Proposed decisions and draft components
- Dated reports, which describe one moment in time

It reads this from the documents. If a document is out of date but doesn't say so, there is no warning.

## Add your own documents

1. Put Markdown or JSON files anywhere under the root folder set in `knowledge.config.json`.
2. Add a source for them:

   ```json
   {
     "category": "hr",
     "description": "Leave, expenses and working hours",
     "include": ["company-docs/hr/**/*.md"]
   }
   ```

3. Restart the server. Later changes to documents are picked up automatically.

A file belongs to the first source that includes it. Optional front matter sets `title`, `status` and `lastUpdated`. To use a separate set of documents, set the `KNOWLEDGE_CONFIG` environment variable to the full path of another config file.

## Limits

- **Search matches words, not meaning.** "Holiday" doesn't find "vacation". The agent is told to try other words.
- **There are no permissions.** Anyone who can run the server can read every document in it. Don't add confidential files.
- **The agent sees what it retrieves.** The server sends nothing over the network, but quotes go to the AI service your agent uses.
- **Answers can still be wrong.** The server tells agents to cite sources and admit gaps, but can't force them to. Check the citation when it matters.

## Test it

```sh
cd knowledge-mcp
npm test
npm run type-check
```
