import jseslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import pluginVue from 'eslint-plugin-vue';
import stylisticConfig from './eslint-stylistic.js';

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'public/**',
      '.vscode/**',
      '.env*',
      'stylelint.config.js',
      'eslint.config.js',
      'eslint-stylistic.js',
      'components.d.ts',
      'env.d.ts',
      'src/env.d.ts'
    ],
  },
  jseslint.configs.recommended,
  ...tseslint.configs.recommended,
  stylisticConfig,

  ...pluginVue.configs['flat/strongly-recommended'],

  {
    files: ['**/*.{js,ts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        parser: tseslint.parser,
        project: ['./tsconfig.json'],
        extraFileExtensions: ['.vue'],
      },
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'curly': 'error',
      'prefer-template': 'error',
      'object-shorthand': 'error',
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  }
);