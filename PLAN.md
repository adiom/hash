# PLAN.md

This file describes **proposed future work only**. Nothing here is implemented
in the repository. Current behavior is documented in `README.md`.

## Scope and constraints

- Preserve the original algorithm, research documentation, and authorship in
  git history; do not rewrite or erase the original Russian README or early
  implementation commits.
- Do not change the license (currently the Canfly Ultimate License v1.0) without
  an explicit decision by the author.
- Do not add source, package, or publishing changes as part of documentation
  maintenance.
- No OSF links, DOIs, or protocol relationships exist in this repository today.
  Add such references only if concrete, verified evidence is provided.
- `ATMV0` and `AI-research` are independent personal research, not Canfly
  projects. Do not invent a relationship between them and `@adiom/hash`.

## Documentation and verification

- Keep README badges truthful and derived from tracked facts (package version,
  algorithm, runtime, license). Avoid CI, coverage, npm-download, or "stable"
  badges unless corresponding measurements or workflows actually exist.
- Consider documenting the CommonJS-only build output and any future ESM support
  explicitly if the package exports change.
- Add examples showing byte-array input (`Uint8Array`) alongside string input,
  and clarify that the C CLI operates on command-line bytes up to NUL.
- Document the exact behavior of long inputs and embedded NUL bytes across
  TypeScript, JavaScript, and C implementations.

## Testing improvements

- Add automated tests for the TypeScript source itself when a test runner is
  chosen; current `make test` checks C, `src/hashGenerator.js`, and the built
  `dist/hash.js` if present, but does not directly import `src/hash.ts`.
- Keep the existing golden vectors intact; add new cases as additive parity
  checks rather than replacing them.
- Consider testing `./hash version`, `./hash help`, `node src/hash.js`, and
  missing-argument behavior.
- Consider running the regression suite in CI on pull requests in addition to
  the current publish workflow, without adding secrets or npm tokens.

## Packaging and publishing

- Verify the published npm package contents and OIDC trusted-publisher binding
  on npmjs.com before every release; keep the existing tokenless workflow.
- Decide whether future releases should create tags and update `package.json`
  version consistently; `0.1.1` and tag `v0.1.1` currently exist.
- If the exported API or hash output ever changes, treat it as a versioned
  behavior change and update C, JS, TS, tests, and README together.
- Do not introduce SplitMix, salts, base-29, big-endian output, or separators
  into `generateHash` without an explicit versioned API decision.

## Repository hygiene

- Keep build artifacts (`./hash`, `dist/`, `node_modules/`) untracked and
  ignored.
- Do not reintroduce the removed ASM experiment (`src/hash.asm`, `src/compile`)
  into the build.
- Keep `src/examples/HashInput.tsx` as documentation-only unless a deliberate
  packaging decision changes it.
- If licensing is revisited, clarify it with the original author rather than
  changing `LICENSE` implicitly.
