# Contributing

Thanks for helping improve `dockerfile-generator`. Contributions should be
focused, tested, and consistent with the library's existing API and style.

## Before making a change

- For a substantial or behavior-changing proposal, open an issue first to
  discuss the intended behavior and compatibility.
- Check the existing tests, `References.md`, and `schema.json` to understand
  current behavior before implementing a change.
- Keep pull requests focused; avoid unrelated refactors.

## Set up the project

The project is tested in CI with Node.js 22, 24, and 26. From the repository
root, install the locked dependencies and run the test suite and linter:

```sh
npm ci
npm test
npm run linter
```

## Tests and implementation

- Add or update focused Jest tests in `tests/` for behavior changes and bug
  fixes.
- For changes to accepted JSON input, update `schema.json` and the corresponding
  schema tests.
- Keep `References.md` and the README examples accurate when public behavior or
  supported instructions change.
- Preserve the public API unless a breaking change has been discussed.
- Do not commit generated files, `node_modules`, coverage output, secrets, or
  local environment configuration.

## Pull requests

Open a pull request against the default branch and include:

- A concise description of the user-visible change and its motivation.
- Tests or other validation performed; identify any checks that could not be
  run.
- Relevant issue links, if applicable.

Keep the change and its documentation aligned, and respond to review feedback
with focused follow-up commits.

Please also follow the project's [Code of Conduct](CODE_OF_CONDUCT.md).
