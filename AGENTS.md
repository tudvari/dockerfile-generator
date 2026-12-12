# Instructions for AI coding agents

## Project overview

`dockerfile-generator` is a CommonJS Node.js library that generates Dockerfiles
from JSON and converts Dockerfile streams to JSON.

- `index.js` exposes the public API.
- `lib/dockerGenerator.js` and `lib/dockerProcessor.js` generate Dockerfile
  instructions.
- `lib/jsonGenerator.js` and `lib/jsonProcessor.js` parse Dockerfile
  instructions.
- `schema.json` defines the accepted input for generation.
- `tests/` contains the Jest test suite.
- `References.md` documents the supported JSON format.

## Working in this repository

- Read the relevant implementation, schema, tests, and `References.md` before
  changing behavior.
- Keep the CommonJS module style and existing formatting conventions.
- When changing accepted generator input, update `schema.json`, its tests, and
  the relevant reference documentation together.
- When adding or changing an instruction, keep generation and parsing behavior
  aligned where applicable, and add focused Jest coverage.
- Keep changes scoped to the request. Do not edit generated output, dependencies,
  or release notes unless the task calls for it.
- Do not add dependencies unless they are necessary for the requested change.
- Never commit credentials, secrets, or local environment files.

## Validation

Use the repository's existing scripts:

```sh
npm ci
npm test
npm run linter
```

Run tests and lint after code changes. If a check cannot be run, report that
clearly rather than implying it passed.

## Before finishing

- Review the diff for unrelated changes.
- Summarize the changes and list the validation commands run, including any
  failures or checks that were not run.
- Follow `CONTRIBUTING.md` for contribution and pull request expectations.
