import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

// Flat config for ESLint 8. The site is plain JS/JSX; the stray .ts/.tsx files
// are unused leftovers from the Vite starter, so they are skipped.
export default [
  {
    ignores: ['dist/**', 'public/**', '.taste-skill/**', '**/*.ts', '**/*.tsx'],
  },

  js.configs.recommended,

  // React app (browser)
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: globals.browser,
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off',
      // React 18 only knows the lowercase attribute; fetchPriority arrives in React 19.
      'react/no-unknown-property': ['error', { ignore: ['fetchpriority'] }],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },

  // Serverless functions and build config (Node)
  {
    files: ['api/**/*.js', 'build/**/*.js', '*.config.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
    },
  },
]
