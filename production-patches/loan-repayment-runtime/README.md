# Loan repayment runtime (production bundle patch)

Production does not rebuild premies_portal_front. The live bundle embeds the
loan-repayment modal as an esbuild CommonJS module (`const runtime=(function(React,dailyApiClient){…})`),
built from the sources in `src/` (paths match the original `.worktrees/daily-catalogue-live/frontend/src`).

- `build_runtime.mjs` rebuilds that module; with the baseline sources it reproduces the live module byte-for-byte.
- `build_front.mjs` swaps only that module inside the live `index-*.js` and asserts every other byte is unchanged.

Baseline: live bundle `index-mass-multicurrency-83987108171d.js` (2026-12-14).
