# Work Order: Primer, Station 9 (Machine-readable docs)

_From inspection: `reports/2026-12-25-station-9-inspection.md` · Written: 2026-12-25_

No reds. These are recommendations, in the order that helps most. All evidence is `[verified]`.

## Can be done in this repo or Figma file

### 1. Repeat the build test with a fresh AI tool

- **Evidence:** the first test passed, but the technician already knew the code
- **First move:** give a new AI session only the `primer` server, and ask for a settings form and a list page with filters. Log every wrong guess
- **Done when:** both are built and the mistakes are listed · **Effort:** S

### 2. Make the AI server honest about missing guidelines

- **Evidence:** it says Checkbox-type components have no usage guidelines when the advice is on their overview page
- **First move:** in `packages/mcp/src/server.ts`, fall back to the overview page, and add a test
- **Done when:** asking about Checkbox returns its best practices · **Effort:** S

### 3. Give usage rules a place in the description files

- **Evidence:** `component.schema.json` has no field for when to use a component, or when not to
- **First move:** try optional "use when" and "avoid when" fields on Button, FormControl and Label. A person reviews the wording
- **Done when:** the three are in the built data, and the format is agreed · **Effort:** M

### 4. Fill in the Figma descriptions

- **Evidence:** 69 of 155 current public components have none
- **First move:** start with Banner, ActionList, FormControl's parts and Pagination, reusing the sentence from the docs
- **Done when:** every current public component has one · **Effort:** M

## Needs Primer's docs team

The website's code isn't in this repo.

### 5. Stop cutting off descriptions on the AI pages

- **Evidence:** 285 of 1,121 end in "..."
- **Done when:** none do · **Effort:** S

### 6. Link the rules, and add an index

- **Evidence:** none of the 61 AI pages links to its guidelines, and `primer.style/llms.txt` doesn't exist
- **Done when:** each page links to its guidelines, and one index lists them all · **Effort:** S
