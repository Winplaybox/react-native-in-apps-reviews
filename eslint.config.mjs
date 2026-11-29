import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import unusedImports from 'eslint-plugin-unused-imports';

export default [
  { ignores: ['node_modules/', 'Example/', 'android/', 'ios/'] },
  js.configs.recommended,
  {
    languageOptions: { sourceType: 'module', globals: { ...globals.node } },
    plugins: { 'react-hooks': reactHooks, 'unused-imports': unusedImports },
    rules: { 'unused-imports/no-unused-imports': 'warn' },
  },
];
