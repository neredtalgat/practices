# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository structure

This is a monorepo of itransition internship tasks, each task is a self-contained project under `itransition/taskN/`.

```
practices/
└── itransition/
    ├── node_modules/       # shared ts-node, js-sha3 for task2
    ├── task2/              # CLI script — file hashing & sorting
    │   ├── task2.ts        # main script (ts-node)
    │   └── lcs.js          # minified LCS helper (pure JS)
    └── task3/              # Express HTTP server — LCM endpoint
        ├── src/index.ts    # single-file server
        └── tsconfig.json   # strict TypeScript, nodenext modules
```

## Commands

### task2 (CLI)
```bash
cd itransition/task2
npx ts-node task2.ts <path_to_folder> <your@email.com>
```

### task3 (Express server)
```bash
cd itransition/task3
npx ts-node src/index.ts          # run directly
npx nodemon src/index.ts          # run with auto-reload
```

Test the endpoint:
```
GET http://localhost:3000/asanalitalgat.16@gmail.com?x=4&y=6
```

## Key details

**task2** — reads 256 binary files from a folder, computes SHA3-256 per file, sorts hashes by the product of `(hexDigitValue + 1)` for all 64 hex chars, concatenates them, appends the email, then hashes the result.

**task3** — Express 5 server with a single GET route `/:email` that computes LCM of two query params `x` and `y` (must be natural numbers). Returns plain text LCM or `'NaN'` on invalid input. Route path uses the author's email as a literal string.

## TypeScript config (task3)

`tsconfig.json` uses `"module": "nodenext"` — imports must use `.js` extensions when targeting ESM, but since `package.json` has `"type": "commonjs"`, ts-node handles this without explicit extensions. `@types/express` must be installed as a dev dependency for types to resolve.
