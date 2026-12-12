
/**
 * Generate string from the params.
 * @param {string} cmdName - Name of the command.
 * @param {string} param - Parameter of the command.
 * @return {string} The generated string.
 */
function processString(cmdName, param) {
  return `${cmdName} ${param}`;
}

/**
 * Process Cmd, Run, Entrypoint, Shell commands.
 * @param {string} cmdName - Name of the command.
 * @param {*} params - Parameters of the command.
 * @return {string} - The generated string.
 */
function processCmdAndRunAndEntryPointAndShell(cmdName, params) {
  if (typeof params === 'string') {
    return `${cmdName} [ "${params}" ]`;
  }
  if (Array.isArray(params)) {
    let paramsList = '';

    params.forEach((param) => {
      paramsList += `"${param}", `;
    });

    // remove tailing colon
    paramsList = paramsList.replace(/, $/, '');
    return `${cmdName} [ ${paramsList} ]`;
  }
  return null;
}

/**
 * Process Label, Env commands.
 * @param {*} cmdName - Name of the command.
 * @param {*} params - Parameters of the command.
 * @return {string} - The generated string.
 */
function processLabelAndEnv(cmdName, params) {
  let lines = '';
  if (Array.isArray(params)) {
    Object.keys(params).forEach((key) => {
      lines += `${cmdName} ${key}=${params[key]}`;
      lines += '\n';
    });
  } else if (typeof params === 'object') {
    Object.keys(params).forEach((key) => {
      lines += `${cmdName} ${key}=${params[key]}`;
      lines += '\n';
    });
  }
  lines = lines.substring(0, lines.length - 1);
  return lines;
}

/**
 * Process Arg, Expose commands.
 * @param {string} cmdName - Name of the command.
 * @param {*} params - Parameters of the command.
 * @return {string} - The generated string.
 */
function processSimpleArrays(cmdName, params) {
  let lines = '';

  params.forEach((param) => {
    lines += `${cmdName} ${param}`;
    lines += '\n';
  });

  lines = lines.substring(0, lines.length - 1);
  return lines;
}

/**
 * Process CMD command.
 * @param {*} params - parameters of the CMD command.
 * @return {string} - The generated string.
 */
function processSingleCmd(params) {
  return processCmdAndRunAndEntryPointAndShell('CMD', params);
}

/**
 * Process RUN command.
 * @param {*} params - parameters of the RUN command.
 * @return {string} - The generated string.
 */
function processSingleRun(params) {
  return processCmdAndRunAndEntryPointAndShell('RUN', params);
}

/**
 * Process LABEL command.
 * @param {*} params - parameters of the LABEL command.
 * @return {string} - The generated string.
 */
function processLabels(params) {
  return processLabelAndEnv('LABEL', params);
}

/**
 * Process ENV command.
 * @param {*} params - parameters of the ENV command.
 * @return {string} - The generated string.
 */
function processEnvs(params) {
  return processLabelAndEnv('ENV', params);
}

/**
 * Process ADD command.
 * @param {*} params - parameters of the ADD command.
 * @return {string} - The generated string.
 */
function processAdd(params) {
  let lines = '';

  Object.keys(params).forEach((key) => {
    lines += `ADD ${key} ${params[key]}`;
    lines += '\n';
  });
  lines = lines.substring(0, lines.length - 1);
  return lines;
}

/**
 * Process COPY command.
 * @param {*} params - parameters of the COPY command.
 * @return {string} - The generated string.
 */
function processCopy(params) {
  let lines = '';

  Object.keys(params).filter((key) => {
    return key !== 'from';
  }).forEach((key) => {
    let command = 'COPY';

    if (params.from) {
      command = `COPY --from=${params.from}`;
    }

    lines += `${command} ${key} ${params[key]}`;
    lines += '\n';
  });
  lines = lines.substring(0, lines.length - 1);
  return lines;
}

/**
 * Process ENTRYPOINT command.
 * @param {*} params - parameters of the ENTRYPOINT command.
 * @return {string} - The generated string.
 */
function processEntryPoint(params) {
  return processCmdAndRunAndEntryPointAndShell('ENTRYPOINT', params);
}

/**
 * Process FROM command.
 * @param {*} params - parameters of the FROM command.
 * @return {string} - The generated string.
 */
function processFrom(params) {
  let response = processString('FROM', params.baseImage);

  if (params.alias) {
    response = `${response} AS ${params.alias}`;
  }

  return response;
}

/**
 * Process USER command.
 * @param {*} params - parameters of the USER command.
 * @return {string} - The generated string.
 */
function processUser(params) {
  return processString('USER', params);
}

/**
 * Process WORKDIR command.
 * @param {*} params - parameters of the FROM command.
 * @return {string} - The generated string.
 */
function processWorkDir(params) {
  return processString('WORKDIR', params);
}

/**
 * Process STOPSIGNAL command.
 * @param {*} params - parameters of the STOPSIGNAL command.
 * @return {string} - The generated string.
 */
function processStopSignal(params) {
  return processString('STOPSIGNAL', params);
}

/**
 * Process EXPOSE command.
 * @param {*} params - parameters of the EXPOSE command.
 * @return {string} - The generated string.
 */
function processExposes(params) {
  return processSimpleArrays('EXPOSE', params);
}

/**
 * Process ARG command.
 * @param {*} params - parameters of the ARG command.
 * @return {string} - The generated string.
 */
function processArgs(params) {
  return processSimpleArrays('ARG', params);
}

/**
 * Process VOLUME command.
 * @param {*} params - parameters of the VOLUME command.
 * @return {string} - The generated string.
 */
function processVolumes(params) {
  return processSimpleArrays('VOLUME', params);
}
/**
 * Process SHELL command.
 * @param {*} params - parameters of the SHELL command.
 * @return {string} - The generated string.
 */
function processShell(params) {
  return processCmdAndRunAndEntryPointAndShell('SHELL', params);
}

/**
 * Process HEALTHCHECK command.
 * @param {*} params - parameters of the HEALTHCHECK command.
 * @return {string} - The generated string.
 */
function processHealthCheck(params) {
  if (typeof params === 'string') {
    if (params.trim().length === 0) {
      throw new TypeError('Invalid HEALTHCHECK configuration');
    }
    return processString('HEALTHCHECK', params);
  }

  if (!params || typeof params !== 'object' || Array.isArray(params)) {
    throw new TypeError('Invalid HEALTHCHECK configuration');
  }

  if (params.none === true) {
    if (Object.keys(params).length !== 1) {
      throw new TypeError('Invalid HEALTHCHECK configuration');
    }
    return 'HEALTHCHECK NONE';
  }

  const allowedParams = [
    'interval',
    'timeout',
    'start_period',
    'start_interval',
    'retries',
    'test',
  ];

  if (Object.keys(params).some((name) => !allowedParams.includes(name))) {
    throw new TypeError('Invalid HEALTHCHECK configuration');
  }

  if (!params.test) {
    throw new TypeError('Invalid HEALTHCHECK configuration');
  }

  let options = '';
  const optionNames = [
    'interval',
    'timeout',
    'start_period',
    'start_interval',
    'retries',
  ];

  optionNames.forEach((name) => {
    if (params[name] !== undefined) {
      const dockerName = name.replace(/_/g, '-');
      options += `--${dockerName}=${params[name]} `;
    }
  });

  if (typeof params.test === 'string') {
    if (params.test.trim().length === 0) {
      throw new TypeError('Invalid HEALTHCHECK configuration');
    }
    return `HEALTHCHECK ${options}CMD ${params.test}`;
  }

  if (Array.isArray(params.test)) {
    if (
      params.test.length === 0 ||
      params.test.some((param) => typeof param !== 'string')
    ) {
      throw new TypeError('Invalid HEALTHCHECK configuration');
    }
    const testParams = params.test
        .map((param) => JSON.stringify(param))
        .join(', ');
    return `HEALTHCHECK ${options}CMD [ ${testParams} ]`;
  }

  throw new TypeError('Invalid HEALTHCHECK configuration');
}

/**
 * Process ONBUILD command.
 * @param {*} params - parameters of the ONBUILD command.
 * @return {string} - The generated string.
 */
function processOnBuild(params) {
  const onBuildLines = (value) => `ONBUILD ${value}`;

  if (typeof params === 'string') {
    return onBuildLines(params);
  }

  if (Array.isArray(params)) {
    return params.map(onBuildLines).join('\n');
  }

  return null;
}

/**
 * Process MAINTAINER command.
 * @param {*} params - parameters of the MAINTAINER command.
 * @return {string} - The generated string.
 */
function processMaintainer(params) {
  return processString('MAINTAINER', params);
}

/**
 * Process COMMENT symbol.
 * @param {*} params - parameters of the COMMENT symbol.
 * @return {string} - The generated string.
 */
function processComment(params) {
  return `# ${params}`;
}

/**
 * Determine the name of the corresponding function.
 * @param {string} functionName - Name of the function.
 * @return {*} - The callable function.
 */
function determineFunction(functionName) {
  const normalizedName = functionName.toLowerCase();
  const fName = /^from[-_]\d+$/.test(normalizedName) ?
    'from' : normalizedName;

  const functions = {
    from: processFrom,
    run: processSingleRun,
    cmd: processSingleCmd,
    labels: processLabels,
    expose: processExposes,
    env: processEnvs,
    add: processAdd,
    copy: processCopy,
    entrypoint: processEntryPoint,
    volumes: processVolumes,
    user: processUser,
    working_dir: processWorkDir,
    args: processArgs,
    stopsignal: processStopSignal,
    shell: processShell,
    healthcheck: processHealthCheck,
    onbuild: processOnBuild,
    maintainer: processMaintainer,
    comment: processComment,
  };

  return functions[fName] || functions.comment;
}

module.exports = {
  processFrom,
  processRun: processSingleRun,
  processCmd: processSingleCmd,
  processLabels,
  processEnvs,
  processExposes,
  processAdd,
  processCopy,
  processEntryPoint,
  processUser,
  processWorkDir,
  processStopSignal,
  processArgs,
  processVolumes,
  processShell,
  processHealthCheck,
  processOnBuild,
  processMaintainer,
  determineFunction,
  processComment,
};
