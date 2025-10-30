import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

const jsConfig = pluginJs.configs.recommended;
const tsConfig = tseslint.configs.recommended;

export default [
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        process: true, // Define 'process' as a global variable
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...jsConfig.rules,
      // Additional JavaScript-specific rules
      'no-empty-pattern': 'off',  // Allow empty destructuring patterns
      'no-console': 'warn',
      'no-debugger': 'error',
      'no-unused-vars': ['warn', { args: 'none', varsIgnorePattern: '^(_|req|res|next)$', ignoreRestSiblings: true }],
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'all'],
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'consistent-return': 'error',
      // 'indent': ['error', 2],
      // 'quotes': ['error', 'single', { allowTemplateLiterals: true, avoidEscape: true }],
      'quotes' : 'off',
      'semi': ['error', 'always'],
      // 'comma-dangle': ['error', 'always-multiline'],
      'brace-style': ['error', '1tbs'],
      'max-len': ['warn', { code: 200 }],
      'prefer-const': 'error',
      'arrow-spacing': ['error', { before: true, after: true }],
      'no-var': 'error',
      'object-shorthand': 'error',
      'no-duplicate-imports': 'error',
      'no-shadow': 'warn',
      'no-trailing-spaces': 'error',
      // 'space-before-function-paren': ['error', 'always'],
      'keyword-spacing': ['error', { before: true, after: true }],
      'eol-last': ['error', 'always'],
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.browser,
        process: true, // Define 'process' as a global variable
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...tsConfig.rules,
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_|req|res|next', ignoreRestSiblings: true }],
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'off', // Allow any to be used as a type
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/no-empty-interface': ['error', { allowSingleExtends: true }],
      'no-empty-pattern': 'off',  // Allow empty destructuring patterns
      '@typescript-eslint/no-empty-object-type': 'off', // Disable the rule
      // 'space-before-function-paren': ['error', 'always'],
    },
  },
];
