Run from the repo root, after `npm ci`:

    python3 ds-inspection/scripts/check-contrast.py .
    python3 ds-inspection/scripts/compare-figma-colors.py ds-inspection/evidence/figma-color-variables.txt . ds-inspection/evidence/figma-code-differences.json

The Figma export in `evidence/` is a snapshot from 2026-12-23. Export it again before re-inspecting.

To check that the values Code Connect passes to components exist in the code:

    node ds-inspection/scripts/check-figma-names.mts

It also checks that the property and layer names those files look up are in `evidence/figma-names.json`, a list saved from Figma. It doesn't read the live file, so export the list again after renaming anything in Figma: the steps are at the top of `export-figma-names.js`. Files that link to another Figma file are skipped.

It also checks that the import line Code Connect suggests is one the package exports.

It fails if a value, name or import doesn't exist, and lists translated names. The accepted ones are in `accepted-differences.json`, explained in `WORD-LIST.md`.

On GitHub, `.github/workflows/check_figma_names.yml` runs it on pull requests that change component code, Code Connect files or this folder.

It also fails if the code allows an option that Figma doesn't have, such as a new `StateLabel` status. This covers the props Code Connect maps to a fixed list of values.

To compare Figma's token values with the ones in `@primer/primitives`, in all nine themes:

    node ds-inspection/scripts/check-figma-tokens.mts

It reads `evidence/figma-tokens.json`, a list saved from Figma. Save it again after changing variables in Figma: the steps are at the top of `export-figma-tokens.js`.

To compare the heights, corners, text sizes and text weights of components with their CSS:

    node ds-inspection/scripts/check-figma-sizes.mts

It covers Button, LoadingButton, IconButton, Label, StateLabel, CounterLabel and BranchName, in their resting state. It reads `evidence/figma-sizes.json`, a list saved from Figma. Save it again after changing one of these in Figma: the steps are at the top of `export-figma-sizes.js`. To cover another component, add it to both scripts.

It doesn't compare widths, padding or line heights. It fails if it can't work out a size, so a component is never skipped without anyone knowing.

The same workflow runs both checks. The gaps that already existed are allowed, and listed in `known-figma-gaps.json`. After closing some, run any of the three scripts with `--update` to save the ones that are left. Run them one at a time, because both write to that file.

To check that no new prop breaks Primer's naming guide:

    npm run build --workspace @primer/doc-gen
    node ds-inspection/scripts/check-prop-names.mts

The breaks that already existed are allowed, and listed in `known-prop-names.json`. The same workflow runs this check.

To publish Code Connect to the Primer Web (Community) file, first publish that file as a library in Figma, and create an access token with Code Connect write access and file content read access. Then, from `packages/react`, try it without publishing:

    FIGMA_ACCESS_TOKEN=<token> npx figma connect publish --dry-run -c ../../ds-inspection/figma.publish.config.json

Remove `--dry-run` to publish. The separate settings file leaves out the icons, which link to another Figma file. Never commit the token.
