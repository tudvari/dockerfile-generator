const googleConfig = require('eslint-config-google');

const rules = {...googleConfig.rules};
delete rules['valid-jsdoc'];
delete rules['require-jsdoc'];

module.exports = [
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
    },
    rules,
  },
];
