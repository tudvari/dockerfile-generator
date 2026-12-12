/* eslint-disable max-len */
const Stream = require('stream');
const {describe, it, expect} = require('@jest/globals');
const jsonGenerator = require('../lib/jsonGenerator');

describe('JSONGenerator Tests', () => {
  it('Valid Dockerfile - FROM ', async () => {
    const buf = Buffer.from('FROM nginx:latest\n');
    const bufferStream = new Stream.PassThrough();
    bufferStream.end(buf);

    const generateResult = await jsonGenerator.generateJSON(bufferStream);
    expect(generateResult).toEqual({from: {baseImage: 'nginx:latest'}});
  });

  it('Valid JSON - FROM, CMD Array', async () => {
    const buf = Buffer.from('FROM nginx:latest\nCMD [ "test.cmd", "-b" ]\nCMD [ "test2.cmd", "-b2" ]\n');
    const bufferStream = new Stream.PassThrough();
    bufferStream.end(buf);

    const generateResult = await jsonGenerator.generateJSON(bufferStream);
    expect(generateResult).toEqual({from: {baseImage: 'nginx:latest'}, cmd: ['test.cmd', '-b', 'test2.cmd', '-b2']});
  });

  it('Valid JSON - FROM, ENV', async () => {
    const buf = Buffer.from('FROM nginx:latest\nENV env1=value1\nENV env2=value2\n');
    const bufferStream = new Stream.PassThrough();
    bufferStream.end(buf);

    const generateResult = await jsonGenerator.generateJSON(bufferStream);
    const env = {};
    env.env1 = 'value1';
    env.env2 = 'value2';

    const resp = {};
    const from = {};
    from.baseImage = 'nginx:latest';
    resp.from = from;
    resp.env = env;

    expect(generateResult).toEqual(resp);
  });

  it('Valid JSON - FROM, COMMENT', async () => {
    const buf = Buffer.from('FROM nginx:latest\n# Some Value\n');
    const bufferStream = new Stream.PassThrough();
    bufferStream.end(buf);

    const generateResult = await jsonGenerator.generateJSON(bufferStream);

    const expectedValue = 'Some Value';
    expect(generateResult[Object.keys(generateResult)[1]]).toEqual(expectedValue);
  });

  it('Valid Dockerfile - HEALTHCHECK, ONBUILD, MAINTAINER', async () => {
    const buf = Buffer.from(
        'FROM nginx:latest\n' +
        'MAINTAINER Test User <test@example.com>\n' +
        'HEALTHCHECK NONE\n' +
        'ONBUILD RUN npm install\n' +
        'ONBUILD COPY . /app\n',
    );
    const bufferStream = new Stream.PassThrough();
    bufferStream.end(buf);

    const generateResult = await jsonGenerator.generateJSON(bufferStream);
    expect(generateResult).toEqual({
      from: {baseImage: 'nginx:latest'},
      maintainer: 'Test User <test@example.com>',
      healthcheck: 'NONE',
      onbuild: ['RUN npm install', 'COPY . /app'],
    });
  });
});
