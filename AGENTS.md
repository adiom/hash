# AGENTS.md — hash

Small repository containing the original djb2-variant hash and its TypeScript,
JavaScript, and C parity ports. The npm package is `@adiom/hash` (current
package version `0.1.1`).

## Provenance and scope

- Preserve the original research, Russian documentation, algorithm, golden
  vectors, and authorship by Adiom Timur in git history; do not rewrite or
  erase historical commits.
- The tracked license is the Canfly Ultimate License (CUL) v1.0. The initial
  MIT license was replaced in commit `baed263`; do not change `LICENSE` unless
  explicitly asked to make a license decision.
- No OSF links, DOIs, or protocol relationships are present in the tracked
  source or history. Do not invent or infer any.
- `ATMV0` and `AI-research` are independent personal research, not Canfly
  projects. This repository does not reference them and must not be linked to
  them without evidence.
- Distinguish current behavior (see `README.md`) from proposals (see
  `PLAN.md`). `PLAN.md` is not implemented functionality.

## Source of truth

- `src/hash.ts` is the npm/package source of truth.
- `src/hashGenerator.js` and `hash.c` must remain behaviorally equivalent to it
  for unsalted inputs.
- The algorithm is intentionally non-cryptographic: start at `5381`, process
  UTF-8 bytes with `hash = hash * 33 + byte` in unsigned 64-bit arithmetic,
  then emit 12 little-endian base-36 digits using `a-z0-9`.
- Do not add SplitMix, salts, base-29, big-endian output, or separators to
  `generateHash` without an explicit versioned API decision. They change the
  existing algorithm.

## Commands

Documented commands; do not run builds or installs for documentation-only work.

```bash
make               # build the C parity binary ./hash
make test          # build C and run C/JS golden + parity tests
pnpm build         # compile src/hash.ts to dist/
pnpm test          # same regression suite
npm pack --dry-run # inspect exactly what would be published
```

`pnpm build` requires TypeScript from `pnpm install`; no global `tsc` is
assumed. `npm pack --dry-run` must contain only `package.json`, `README.md`,
`LICENSE`, `dist/hash.js`, and `dist/hash.d.ts`.

## Publishing

Publication happens only from `.github/workflows/publish.yml` (trusted
publishing / OIDC). Never add an npm token, OTP, or `--otp` step: npm 11.5+
mints a short-lived credential from the runner's `id-token: write`. Do not add
`registry-url` to `setup-node` or export `NODE_AUTH_TOKEN` in that workflow —
both disable OIDC and revert publishing to a password/OTP flow. Trigger is a
`v*` tag or manual `workflow_dispatch`. Never commit secrets.

## Package rules

- `package.json` publishes only `dist/`; do not broaden its `files` list
  casually.
- The compiled `hash` binary, `dist/`, and `node_modules/` are artifacts and are
  ignored. Do not commit them.
- `src/compile` and `src/hash.asm` were the broken, unused ASM attempt and were
  removed. Do not reintroduce them into the build.
- `src/examples/HashInput.tsx` is documentation/example code, not package input;
  the npm package intentionally excludes it.
- README badges must remain truthful to tracked facts; do not add unverified
  status, CI, coverage, publication, or OSF claims.

## Verification

Golden vectors currently include `ADIOM -> lnn2b2ycaaaa`,
`adiomtimur -> yo3fp69ffox0`, `Richu Scented candle 1 -> o28aw95godsh`,
UTF-8 input `Привет -> 1ly7y5007tcq`, empty input `rfeaaaaaaaaa`, and
`x -> 7d3daaaaaaaa`. If the algorithm changes intentionally, update C, JS, TS,
tests, and README together and treat it as a versioned behavior change.
