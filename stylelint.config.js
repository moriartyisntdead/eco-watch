/* eslint-disable */
const selectorClassPattern = '^[a-z]+(-[a-z0-9]+)*(__[a-z]+(-[a-z0-9]+)*)?$';

export default {
  plugins: ['@stylistic/stylelint-plugin'],
  extends: [
    'stylelint-config-standard',
    'stylelint-config-standard-scss',
    '@stylistic/stylelint-config',
  ],
  rules: {
    'selector-class-pattern': [
      selectorClassPattern,
      { resolveNestedSelectors: true },
    ],
    'unit-allowed-list': [
      ['rem', 'em', 'px', '%', 'vh', 'vw', 's', 'ms', 'deg', 'fr'],
    ],

    'declaration-block-single-line-max-declarations': 1,
    '@stylistic/declaration-block-trailing-semicolon': 'always',
    '@stylistic/block-opening-brace-newline-after': 'always',
    '@stylistic/block-closing-brace-newline-before': 'always',
    '@stylistic/declaration-colon-space-after': 'always',
    '@stylistic/max-line-length': 120,
    '@stylistic/string-quotes': 'single',
    '@stylistic/number-leading-zero': 'never',
    'no-descending-specificity': null,
  },
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
    {
      files: ['**/*.scss'],
      customSyntax: 'postcss-scss',
    },
  ],
};