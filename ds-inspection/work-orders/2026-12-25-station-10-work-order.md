# Work Order: Primer, Station 10 (Agent access)

_From inspection: `reports/2026-12-25-station-10-inspection.md` · Written: 2026-12-25_

No reds. These are recommendations, in the order that helps most. All evidence is `[verified]`.

## Can be done in this repo

### 1. Make the server answer for every component it lists

- **Evidence:** 26 of 87 names return an error with no content
- **First move:** in `packages/mcp/src/server.ts`, fall back to the component data in the installed package when the website has no page. Put any error message in the reply's `content`
- **Done when:** a test asks for every listed name, and each returns docs or a readable reason · **Effort:** M

### 2. Mark deprecated and duplicate names

- **Evidence:** eight listed names are only deprecated, and eight appear twice
- **First move:** add the status and import path to each line of `list_components`, and the status to each component's docs
- **Done when:** an AI tool can tell from the list which Tooltip to use · **Effort:** S

### 3. Fix the PageHeader examples

- **Evidence:** they use `role="banner"`, which creates a second banner inside `PageLayout.Header`
- **First move:** remove the role from the basic stories, and add one story that shows PageHeader inside PageLayout. A person confirms the right roles
- **Done when:** the build test produces one banner · **Effort:** S

### 4. Fix TextInput's label in Code Connect

- **Evidence:** most variants show a placeholder comment where the label should be
- **First move:** find out why the label resolves only in disabled variants, then check Select and Textarea, which map it in a similar way
- **Done when:** every TextInput variant shows its label · **Effort:** S

### 5. Repeat the build test with a fresh AI tool

- **Evidence:** both build tests so far were done by a technician who knew the code
- **First move:** give a new session only the `primer` server and the same task. Log every wrong guess
- **Done when:** the result and mistakes are recorded. This also closes item 1 of the Station 9 work order · **Effort:** S

## Needs Primer's docs team

### 6. Offer an alternative to the internal Filter component

- **Evidence:** the Filter pattern recommends `Filter`, which isn't in `@primer/react`
- **Done when:** the pattern says what teams outside GitHub should use · **Effort:** S

## Keep it working

- Run the all-names test from item 1 in CI
- Repeat the build test after each major release
