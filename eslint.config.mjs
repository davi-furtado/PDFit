import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import astro from 'eslint-plugin-astro'
import globals from 'globals'

/* O ESLint cuida de erros no código; a formatação é do Prettier (.prettierrc.json). */
export default defineConfig([
  globalIgnores(['dist/', '.astro/', 'public/assets/vendor/']),
  js.configs.recommended,
  astro.configs.recommended,
  {
    files: ['public/assets/js/**/*.js'],
    languageOptions: {
      sourceType: 'module',
      globals: { ...globals.browser, html2pdf: 'readonly' }
    }
  },
  {
    files: ['*.mjs', 'ferramentas/**/*.mjs', 'integracoes/**/*.mjs'],
    languageOptions: { globals: globals.node }
  }
])
