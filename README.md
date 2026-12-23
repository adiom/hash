# @adiom/hash

![Package](https://img.shields.io/badge/package-%40adiom%2Fhash-0.1.1-blue)
![Algorithm](https://img.shields.io/badge/algorithm-djb2%20variant-informational)
![Output](https://img.shields.io/badge/output-12--char%20lowercase%20base36-purple)
![Runtime](https://img.shields.io/badge/runtime-Node.js%20%3E%3D18%20%7C%20browsers-339933)
![Publishing](https://img.shields.io/badge/publishing-GitHub%20OIDC-informational)
![License](https://img.shields.io/badge/license-CUL%20v1.0-lightgrey)

A small zero-dependency deterministic hash package for Node.js, browsers, and
Next.js, with independent JavaScript and C parity implementations in the same
repository. The package is `@adiom/hash`; the current package metadata version
is `0.1.1`.

> **Provenance and scope.** The original algorithm, C implementation, Russian
> documentation, and golden vectors were authored by Adiom Timur and remain in
> the public git history. This repository contains no OSF link, DOI, or protocol
> relationship in its tracked source, documentation, or history. `ATMV0` and
> `AI-research` are independent personal research projects, not Canfly projects;
> this repository is unrelated to them and does not reference them.

## Current functionality

### Algorithm

The implementation keeps the original djb2 variant:

```text
hash = 5381
for each UTF-8 byte c:
  hash = hash * 33 + c  (unsigned 64-bit, wraps at 2^64)
```

The final value is encoded as 12 little-endian base-36 characters using
lowercase letters and digits (`a-z0-9`). The first character is the least
significant digit. The hash is deterministic and non-cryptographic; it must not
be used for passwords, signatures, or other security-sensitive purposes.

The original C implementation emitted uppercase `A-Z0-9`; the current package,
C CLI, and JS implementation use lowercase `a-z0-9`. The original uppercase
golden vectors remain in git history.

### TypeScript and JavaScript package

- `src/hash.ts` is the npm/package source of truth. It exports `generateHash`
  (also default and as `hash`), `customHash`, `toBytes`, `CHARS`, `BASE`,
  `LENGTH`, and `MASK`.
- `generateHash(input)` accepts a string or `Uint8Array` and returns the
  12-character token. Strings are encoded as UTF-8 with `TextEncoder`.
- `customHash(input)` returns the raw unsigned 64-bit `bigint`.
- `src/hashGenerator.js` is the CommonJS parity implementation exporting the
  same helpers.
- `src/hash.js` is a small Node CLI wrapper around `src/hashGenerator.js`.
  `node src/hash.js <input>` prints the input and hash; `version` prints
  `Hash Generator Version 2.0` and `help` points to this README.
- `src/examples/HashInput.tsx` is a Next.js/React usage example only. It is not
  included in the published npm package.

Package metadata:

- Node.js `>=18`; CommonJS build output in `dist/` with `dist/hash.js` and
  `dist/hash.d.ts`.
- Only `dist/` is included in the npm package (`files: ["dist"]`).
- `pnpm build` compiles `src/hash.ts` with the local TypeScript `5.9.3`
  devDependency into `dist/`.
- `pnpm test` runs `make test`.

### C parity CLI

`hash.c` is an independent C11 parity port:

```bash
make
./hash adiomtimur
# Input: adiomtimur
# Generated Hash: yo3fp69ffox0
```

It uses `uint64_t` arithmetic and accepts the same `version` and `help`
commands. It processes command-line bytes up to the first NUL byte, whereas the
TypeScript/JavaScript versions accept strings and byte arrays. For unsalted
string inputs the three implementations are intended to match.

### Tests

`make test` builds `./hash` and runs `test.sh`. The test script checks the C
and JS implementations against golden vectors:

- `ADIOM` → `lnn2b2ycaaaa`
- `adiomtimur` → `yo3fp69ffox0`
- `Richu Scented candle 1` → `o28aw95godsh`
- `Привет` → `1ly7y5007tcq`
- empty string → `rfeaaaaaaaaa`
- `x` → `7d3daaaaaaaa`

It also checks the 12-character lowercase `a-z0-9` shape and, when `dist/hash.js`
exists, verifies the built package artifact against `adiomtimur`.

## Usage

```ts
import { generateHash } from '@adiom/hash';

const token = generateHash('adiomtimur');
console.log(token); // yo3fp69ffox0
```

The function has no runtime dependencies and also works in a Next.js Server
Component, Route Handler, Server Action, or Client Component. A Client Component
still needs `'use client'` for React state, not for the hash function itself:

```tsx
'use client';

import { useState } from 'react';
import { generateHash } from '@adiom/hash';

export function HashInput() {
  const [value, setValue] = useState('');

  return (
    <>
      <input value={value} onChange={(event) => setValue(event.target.value)} />
      <code>{generateHash(value)}</code>
    </>
  );
}
```

Use `generateHash` for the stable 12-character token and `customHash` only when
the raw 64-bit `bigint` is needed.

## Repository layout

- `src/hash.ts` — TypeScript package source of truth.
- `src/hashGenerator.js` — CommonJS parity implementation.
- `src/hash.js` — Node CLI.
- `src/examples/HashInput.tsx` — documentation/example React component.
- `hash.c` — C parity CLI implementation.
- `makefile`, `test.sh` — C build and regression/parity test harness.
- `package.json`, `tsconfig.pkg.json`, `pnpm-lock.yaml` — npm package metadata,
  TypeScript build config, and pinned dev dependency.
- `.github/workflows/publish.yml` — tokenless npm publish workflow.
- `AGENTS.md` — repository guidance for agents.
- `PLAN.md` — proposed future work only, separate from current functionality.

The compiled `hash` binary, `dist/`, and `node_modules/` are build artifacts and
are ignored.

## Local development

These are the documented commands; they were not executed as part of a
documentation-only inspection.

```bash
pnpm install
pnpm build
pnpm test
npm pack --dry-run
```

`pnpm build` requires TypeScript from `pnpm install`; no global `tsc` is
assumed. `npm pack --dry-run` should contain only `package.json`, `README.md`,
`LICENSE`, `dist/hash.js`, and `dist/hash.d.ts`.

## Publishing

Publishing is configured to happen only from `.github/workflows/publish.yml`,
triggered by a `v*` tag or manual `workflow_dispatch`. It uses npm trusted
publishing (OIDC) with `id-token: write`: the workflow runs `pnpm test` and
`pnpm pack --dry-run`, then `npm publish --access public --provenance`. The
repository tag `v0.1.1` exists.

On npmjs.com, the package's trusted publisher must select repository
`adiom/hash` and workflow file `publish.yml`. No npm token, OTP, `--otp` step,
`registry-url` on `setup-node`, or `NODE_AUTH_TOKEN` is part of the workflow;
those would disable OIDC and revert to a password/OTP flow.

## History and authorship

Public history starts with commit `249ab40` on 2023-12-10 by Adiom Timur,
containing the initial MIT license and `.gitignore`. The same day added the C
hash generator (`15f7502`), makefile (`4f86c1d`, `037e14d`), Russian algorithm
documentation (`0ba8633`), and the current Canfly Ultimate License (`baed263`).

Later 2023–2024 commits attempted an x86-64 assembly version
(`480dd05`, `d240907`, `45e5758`) and an early JS version whose notes mention
Cyrillic and `adiomtimur` hashing problems. Commit `2e4f5aa` on 2026-08-08
replaced those attempts with the current TypeScript package, lowercase base-36
C/JS/TS parity implementations, regression tests, and removed the dead ASM
files. Commit `b2db7d2` added the OIDC publish workflow; `7bd269a` set package
version `0.1.1`. The original research text, algorithms, and authorship are
preserved in git history rather than rewritten.

## License

The tracked `LICENSE` is the **Canfly Ultimate License (CUL)**, version 1.0
(12 April 2023, in Russian). The initial commit used MIT; commit `baed263`
replaced it with the CUL. This documentation update does not change the
license. Consult `LICENSE` for the actual terms.

## Status and plans

Current functionality is described above. See [`PLAN.md`](PLAN.md) for proposed
future work; nothing there is implemented. See [`AGENTS.md`](AGENTS.md) for
repository rules when working on the code.
