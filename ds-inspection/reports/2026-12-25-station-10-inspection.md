# Inspection Report: Primer, Station 10

_Inspected: 2026-12-25 · Technician: Claude Code (Opus 5.6) · First inspection of this station_

## The short version

**Station 10 scores 7/10, yellow.** AI tools can reach Primer: it has a documented server, install instructions and links from Figma to code. A test page built from the server's answers rendered correctly with Primer components. But the server returns an empty error for 26 of the 87 component names it lists, and following its own example put an accessibility mistake in the test page.

## Inspection sheet

|   # | Station                                      | Quality      | Light | Score |
| --: | :------------------------------------------- | :----------- | :---: | ----: |
|   1 | Coverage & gaps (2026-12-23)                 | Complete     |  🟡   |  7/10 |
|   4 | Shared language (2026-12-24)                 | Sound        |  🟡   |  7/10 |
|   6 | Orchestration (2026-12-24)                   | Synchronized |  🟡   |  7/10 |
|   7 | Governance & version control                 | –            |   –   |   N/I |
|   8 | Feedback & adoption                          | –            |   –   |   N/I |
|   9 | Machine-readable docs & context (2026-12-25) | AI-Ready     |  🟡   |  7/10 |
|  10 | Agent access (2026-12-25)                    | AI-Ready     |  🟡   |  7/10 |

Stations 2, 3 and 5 have not been inspected either, so there is no overall score.

## Evidence basis

| Asset         | Access | What was read                                                                                               |
| :------------ | :----- | :---------------------------------------------------------------------------------------------------------- |
| AI server     | live   | `@primer/mcp` 1.1.4: docs, usage and accessibility for all 87 listed names, one pattern, two token searches |
| Code          | live   | The server's source, install skills, project config and 51 Code Connect files                               |
| Docs          | live   | The MCP server page on primer.style, and the package README                                                 |
| Figma to code | live   | The published links for Button, TextInput and Label                                                         |

All findings are `[verified]`.

## Station record

### Station 10 — Agent access: YELLOW (7/10)

#### What works

- **A server to ask:** `@primer/mcp` has 20 tools for components, patterns, tokens, icons and CSS checks
- **Documented:** primer.style has an MCP server page with setup for VS Code and GitHub Copilot CLI. This repo's `.mcp.json` already includes the server
- **Two more routes:** docs ship inside the package, and `skills/primer-react` tells AI tools how to find them
- **Figma to code:** Button and Label return correct React code for every variant, with `secondary` translated to `default`
- **Right version:** when a name has an old and a current version, such as Tooltip or Dialog, the server returns the current one

#### What doesn't

- **26 of 87 listed names return no docs.** Twenty are current, including LinkButton, IssueLabel, VisuallyHidden, Hidden and AriaStatus. The server fetches each doc from the website, and these have no AI page there
- **The error is empty.** The server puts its explanation in a field that isn't part of the reply, so an AI tool sees a failure with no reason (`packages/mcp/src/server.ts`, `get_component`)
- **Deprecated components aren't marked.** The list includes eight that are only deprecated, such as Flash and SideNav, and shows eight names twice with no explanation. CircleBadge's docs don't say it is deprecated
- **The Filter pattern recommends an internal component.** `Filter` isn't in `@primer/react`, so teams outside GitHub can't use it
- **TextInput's Figma link loses the label.** All variants except the disabled ones show `{/* Code Connect Logic Instance */}` where the label should be

#### The build test

- **Task:** a repository list with a text filter, a visibility menu, a table, pages and an empty state, built only from the server's answers
- **Result:** no type errors or invented props, and it rendered correctly in a browser. Typing a filter with no matches showed the empty state. Deliberate mistakes were caught, so the type check works
- **Accessibility mistake:** the page had two nested banner regions. Four of the server's PageHeader examples use `role="banner"`, and `PageLayout.Header` is already a banner. The accessibility tool does say to use only one
- **Skipped advice:** the Filter pattern says to keep filters in the page address. The test page didn't
- **Grade:** good, with one real mistake
- **Limit:** the technician already knew this system. An AI tool starting fresh hasn't been tested, so a green would only have been provisional

#### Also noted

- The Figma links checked here were published from the owner's fork to the community file. GitHub's internal library may differ
- `knowledge-mcp/`, added in this fork on 2026-12-25, also covers the 26 missing components. It isn't part of Primer, so it didn't affect the score

- **Not inspected:** how often teams use these tools, GitHub's internal setup, other AI tools such as Cursor or Copilot, and the other 48 Code Connect files' live links
- **Deviations noted:** none
- **First move:** make `get_component` answer for all listed names

## Related course lessons

- [Station 10: Agent Access](https://learn.bradfrost.com/lessons/76569538) (AI and Design Systems, paid course; enrollment required): connecting system knowledge to AI tools, as with the gaps in the server here.

## Next service

- Work order: `work-orders/2026-12-25-station-10-work-order.md`
- Not inspected yet: Stations 2, 3 and 5. Skipped for now: 7 and 8
- Re-inspect by: 2027-03-25
