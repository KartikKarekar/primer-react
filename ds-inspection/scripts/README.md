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

To check that no new prop breaks Primer's naming guide:

    npm run build --workspace @primer/doc-gen
    node ds-inspection/scripts/check-prop-names.mts

The breaks that already existed are allowed, and listed in `known-prop-names.json`. The same workflow runs this check.

To publish Code Connect to the Primer Web (Community) file, first publish that file as a library in Figma, and create an access token with Code Connect write access and file content read access. Then, from `packages/react`, try it without publishing:

    FIGMA_ACCESS_TOKEN=<token> npx figma connect publish --dry-run -c ../../ds-inspection/figma.publish.config.json

Remove `--dry-run` to publish. The separate settings file leaves out the icons, which link to another Figma file. Never commit the token.
