/* eslint-disable max-len */
const fs = require('fs');
const path = require('path');
const {describe, it, expect} = require('@jest/globals');
const {Validator} = require('jsonschema');

const v = new Validator();

const schema = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../schema.json')));

describe('JSON schema Tests', () => {
  it('FROM is String', () => {
    const validationResult = v.validate({from_1: 'nginx:latest'}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('FROM is Number', () => {
    const validationResult = v.validate({from: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('FROM is Missing', () => {
    const validationResult = v.validate({}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('FROM is Empty Object', () => {
    const validationResult = v.validate({from: { }}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('FROM is Object with required attribs', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('FROM is Object with all attribs', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest', alias: 'nginx'}}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('RUN is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: 'test.run'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });
  it('RUN is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: ['echo', '-b', 'command']}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('RUN is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('RUN is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: {}}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });
  it('CMD is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: 'test.run', cmd: 'test.cmd'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });
  it('CMD is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: ['echo', '-b', 'command'], cmd: ['executable', 'param1', 'param2']}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('CMD is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: 'test.run', cmd: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('CMD is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, run: 'test.run', cmd: {}}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Label is String', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: 'aaa',
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Label is Array', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: ['echo', '-b', 'command'],
      cmd: ['executable', 'param1', 'param2'],
      labels: [],
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Label is Number', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: 2,
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Label is Object', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: {},
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });
  it('Expose is String', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: '80/tcp',
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });
  it('Expose is Array', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: ['80/tcp', '8080/tcp'],
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Expose is Number', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: 2,
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Expose is Object', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: {},
      expose: {},
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Env is String', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: [],
      env: 'a',
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Env is Array', () => {
    const envObject = {};
    envObject.key1 = 'value1';
    envObject.key2 = 'value2';

    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: ['80/tcp', '8080/tcp'],
      env: envObject,
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Env is Number', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: [],
      env: 2,
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Env is Object', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: {},
      expose: [],
      env: {key: 'value'},
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Add is String', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: [],
      env: [],
      add: 'a',
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Add is Array', () => {
    const envObject = {};
    envObject.key1 = 'value1';
    envObject.key2 = 'value2';

    const addObject = {};
    addObject.src1 = 'dest1';
    addObject.src2 = 'dest2';

    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: ['80/tcp', '8080/tcp'],
      env: envObject,
      add: addObject,
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Add is Number', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: [],
      env: [],
      add: 2,
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Add is Object', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: {},
      expose: [],
      env: {key: 'value'},
      add: {},
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Copy is String', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: [],
      env: [],
      copy: 'a',
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Copy is Array', () => {
    const envObject = {};
    envObject.key1 = 'value1';
    envObject.key2 = 'value2';

    const copyObject = {};
    copyObject.src1 = 'dest1';
    copyObject.src2 = 'dest2';

    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: ['80/tcp', '8080/tcp'],
      env: envObject,
      copy: copyObject,
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Copy is Number', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      run: 'test.run',
      cmd: 'test.cmd',
      labels: [],
      expose: [],
      env: [],
      copy: 2,
    }, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Copy is Object', () => {
    const validationResult = v.validate({
      from: {baseImage: 'nginx:latest'}, run: 'test.run', cmd: 'test.cmd', labels: {}, expose: [], env: {key: 'value'}, copy: {},
    }, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Entrypoint is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, entrypoint: '/app/test'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Entrypoint is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, entrypoint: ['/app/test']}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Entrypoint is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, entrypoint: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Entrypoint is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, entrypoint: {}}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Volumes is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, volumes: '/app/test'}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Volumes is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, volumes: ['/app/test']}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Volumes is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, volumes: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Volumes is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, volumes: {}}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('User is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, user: 'testuser'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('User is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, user: ['/app/test']}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('User is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, user: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('User is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, user: {}}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Working_dir is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, working_dir: '/app'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Working_dir is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, working_dir: ['/app/test']}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Working_dir is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, working_dir: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Working_dir is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, working_dir: {}}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Args is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, args: '/app'}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Args is Array', () => {
    const argObject = {};
    argObject.arg1 = 'arg_value1';
    argObject.args2 = 'args_value2';

    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, args: argObject}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Args is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, args: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Args is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, args: {arg1: 'arg1_value', arg2: 'arg2_value'}}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Onbuild is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, onbuild: '/app'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Onbuild is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, onbuild: ['param1', 'param2']}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Onbuild is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, onbuild: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Onbuild is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, onbuild: { }}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Healthcheck is NONE string', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, healthcheck: 'NONE'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Healthcheck is command object', () => {
    const healthcheck = {
      interval: '30s',
      timeout: '5s',
      retries: 3,
      test: 'curl -f http://localhost',
    };
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, healthcheck}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Healthcheck object requires NONE or a command', () => {
    const emptyResult = v.validate({from: {baseImage: 'nginx:latest'}, healthcheck: {}}, schema).errors.length;
    const falseNoneResult = v.validate({from: {baseImage: 'nginx:latest'}, healthcheck: {none: false}}, schema).errors.length;
    const conflictingResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      healthcheck: {none: true, test: 'curl'},
    }, schema).errors.length;

    expect(emptyResult).not.toEqual(0);
    expect(falseNoneResult).not.toEqual(0);
    expect(conflictingResult).not.toEqual(0);
  });

  it('Healthcheck command cannot be empty', () => {
    const whitespaceResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      healthcheck: ' ',
    }, schema).errors.length;
    const emptyArrayResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      healthcheck: {test: []},
    }, schema).errors.length;
    const whitespaceTestResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      healthcheck: {test: '  '},
    }, schema).errors.length;
    const emptyValueResult = v.validate({
      from: {baseImage: 'nginx:latest'},
      healthcheck: {test: ['curl', '']},
    }, schema).errors.length;

    expect(whitespaceResult).not.toEqual(0);
    expect(emptyArrayResult).not.toEqual(0);
    expect(whitespaceTestResult).not.toEqual(0);
    expect(emptyValueResult).toEqual(0);
  });

  it('Healthcheck is number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, healthcheck: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Maintainer is string', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, maintainer: 'Test User <test@example.com>'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Maintainer is number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, maintainer: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Stopsignal is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, stopsignal: '/app'}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Stopsignal is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, stopsignal: ['param1', 'param2']}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Stopsignal is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, stopsignal: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Stopsignal is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, stopsignal: { }}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Shell is String', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, shell: '/app'}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Shell is Array', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, shell: ['param1', 'param2']}, schema).errors.length;
    expect(validationResult).toEqual(0);
  });

  it('Shell is Number', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, shell: 2}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });

  it('Shell is Object', () => {
    const validationResult = v.validate({from: {baseImage: 'nginx:latest'}, shell: { }}, schema).errors.length;
    expect(validationResult).not.toEqual(0);
  });
});
