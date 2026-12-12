# dockerfile-generator

Generate Dockerfiles from JSON or convert an existing Dockerfile into JSON.

[![Node.js CI](https://github.com/tudvari/dockerfile-generator/workflows/Node.js%20CI/badge.svg)](https://github.com/tudvari/dockerfile-generator/actions)
[![npm version](https://badge.fury.io/js/dockerfile-generator.svg)](https://badge.fury.io/js/dockerfile-generator)

## Latest release

### 6.0.0 (December 12, 2026)

- Added `HEALTHCHECK`, `ONBUILD`, and `MAINTAINER` support.
- Added the public `generateFromArray` API with input validation.
- Migrated ESLint to flat config and added linting to GitHub Actions.

See [ReleaseNotes.md](ReleaseNotes.md) for earlier releases.

## Installation

```shell
npm install dockerfile-generator
```

## Supported Dockerfile instructions

The package supports the following instructions:

- `FROM`
- `RUN`
- `CMD`
- `LABEL`
- `EXPOSE`
- `ENV`
- `ADD`
- `COPY`
- `ENTRYPOINT`
- `VOLUME`
- `USER`
- `WORKDIR`
- `ARG`
- `STOPSIGNAL`
- `SHELL`
- `HEALTHCHECK`
- `ONBUILD`
- `MAINTAINER`
- `COMMENTS`

See [References.md](References.md) for the JSON schema and examples for each instruction.

## Generate a Dockerfile

The `generate` function accepts a JSON object. The `from` property is required.

```javascript
const generator = require('dockerfile-generator');

const dockerfile = await generator.generate({
  from: {
    baseImage: 'nginx:latest',
  },
  run: [
    'apt-get',
    'update',
  ],
  env: {
    APP_ENV: 'production',
  },
  expose: ['80/tcp'],
  cmd: ['nginx', '-g', 'daemon off;'],
});

console.log(dockerfile);
```

Output:

```dockerfile
FROM nginx:latest
RUN [ "apt-get", "update" ]
ENV APP_ENV=production
EXPOSE 80/tcp
CMD [ "nginx", "-g", "daemon off;" ]
```

The accepted JSON shape varies by instruction. Arrays are rendered in exec form where the instruction supports exec form; see [References.md](References.md) for details.

### Multiple stages and repeated instructions

Use an array of instruction objects with `generateFromArray` when the Dockerfile needs repeated instructions or multiple build stages.
Each array item must be a non-empty object, and its values are validated against the same instruction schema as `generate`.

```javascript
const dockerfile = await generator.generateFromArray([
  {
    'from-1': {
      baseImage: 'node:20',
      alias: 'builder',
    },
  },
  {
    workdir: '/app',
  },
  {
    copy: {
      '.': '/app',
    },
  },
  {
    run: ['npm', 'install'],
  },
  {
    'from-2': {
      baseImage: 'node:20-alpine',
    },
  },
  {
    copy: {
      from: 'builder',
      '/app': '/app',
    },
  },
]);
```

Output:

```dockerfile
FROM node:20 AS builder
WORKDIR /app
COPY . /app
RUN [ "npm", "install" ]
FROM node:20-alpine
COPY --from=builder /app /app
```

Keys with a numeric suffix, such as `from-1` and `from-2`, use the same processor as `from`.

## Convert a Dockerfile to JSON

`convertToJSON` accepts a readable stream containing Dockerfile text.

```javascript
const fs = require('fs');
const generator = require('dockerfile-generator');

const dockerfileStream = fs.createReadStream('Dockerfile');
const dockerfileJson = await generator.convertToJSON(dockerfileStream);

console.log(dockerfileJson);
```

Example result:

```json
{
  "from": {
    "baseImage": "nginx:latest"
  },
  "run": [
    "apt-get",
    "update"
  ],
  "env": {
    "APP_ENV": "production"
  },
  "expose": [
    "80/tcp"
  ],
  "cmd": [
    "nginx",
    "-g",
    "daemon off;"
  ]
}
```

The converter concatenates repeated array instructions and merges repeated key-value instructions. Repeated single-value instructions use the last value. For example, repeated `ONBUILD` instructions become an array.

## Generate a `.dockerignore` file

```javascript
const generator = require('dockerfile-generator');

const content = await generator.generateIgnoreFile([
  'node_modules',
  '.git',
  'dist',
]);
```

Output:

```text
node_modules
.git
dist
```

## Error handling

The `generate` and `generateFromArray` functions reject with `Input Validation error` when the input does not satisfy the JSON schema.

```javascript
try {
  await generator.generate({});
} catch (error) {
  console.error(error.message);
  // Input Validation error
}

try {
  await generator.generateFromArray([{run: 1}]);
} catch (error) {
  console.error(error.message);
  // Input Validation error
}
```

## Development

See the [contribution guide](https://github.com/tudvari/dockerfile-generator/blob/master/CONTRIBUTING.md)
for setup, testing, and pull request guidance. AI coding agents should also
read the repository's [agent instructions](https://github.com/tudvari/dockerfile-generator/blob/master/AGENTS.md).

```shell
npm ci
npm test
npm run linter
```

## Release information

See [ReleaseNotes.md](ReleaseNotes.md) for previous releases.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
