Run from the repo root, after `npm ci`:

    python3 ds-inspection/scripts/check-contrast.py .
    python3 ds-inspection/scripts/compare-figma-colors.py ds-inspection/evidence/figma-color-variables.txt . ds-inspection/evidence/figma-code-differences.json

The Figma export in `evidence/` is a snapshot from 2026-12-23. Export it again before re-inspecting.

To check that the values Code Connect passes to components exist in the code:

    node ds-inspection/scripts/check-figma-names.mts

It reads the `*.figma.tsx` files, not the live Figma file. It fails if a value doesn't exist, and lists translated names. The accepted ones are in `accepted-differences.json`, explained in `WORD-LIST.md`.
