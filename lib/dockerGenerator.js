const {Validator} = require('jsonschema');
const v = new Validator();
const dockerProcessor = require('./dockerProcessor');
const Schema = require('../schema.json');

/**
 * Generate Dockerfile from JSON.
 * @param {string} inputJSON - The JSON representation of the Dockerfile.
 * @return {string} The generated Dockerfile.
 */
function generateDockerFileFromJSON(inputJSON) {
  const validationResult = v.validate(inputJSON, Schema);

  if (validationResult.errors.length !== 0) {
    throw Error('Input Validation error');
  }

  let resp = '';
  Object.keys(inputJSON).forEach((key) => {
    const callableFunction = dockerProcessor.determineFunction(key);
    resp += callableFunction(inputJSON[key]);
    resp += '\n';
  });

  return resp;
}
/**
 * Generate Dockerfile from an Array.
 * @param {Array} inputArray - Array representation of the Dockerfile.
 * @return {string}The generated Dockerfile.
 */
function generateDockerFileFromArray(inputArray) {
  if (!Array.isArray(inputArray)) {
    throw Error('Input Validation error');
  }

  inputArray.forEach((item) => {
    if (
      !item ||
      typeof item !== 'object' ||
      Array.isArray(item) ||
      Object.keys(item).length === 0
    ) {
      throw Error('Input Validation error');
    }

    const validationInput = Object.assign(
        {from: {baseImage: 'validation'}},
        item,
    );
    const validationResult = v.validate(validationInput, Schema);

    if (validationResult.errors.length !== 0) {
      throw Error('Input Validation error');
    }
  });

  let resp = '';
  inputArray.forEach((item) => {
    Object.keys(item).forEach((key) => {
      const callableFunction = dockerProcessor.determineFunction(key);
      resp += callableFunction(item[key]);
      resp += '\n';
    });
  });
  return resp;
}

module.exports = {
  generateDockerFile: generateDockerFileFromJSON,
  generateDockerFileFromArray,
};
