import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  // Global ignores
  {
    ignores: [
      '**/node_modules/**',
      '**/.next/**',
      '**/dist/**',
      '**/coverage/**',
      '**/.turbo/**',
      '**/src/generated/**',
    ],
  },

  // Shared JavaScript rules
  js.configs.recommended,

  // Shared typed TypeScript rules
  {
    files: ['**/*.ts', '**/*.tsx'],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
  },

  // Next.js and React rules — web workspace only
  {
    files: ['apps/web/**/*.{js,jsx,ts,tsx,mjs,cjs}'],
    extends: nextVitals,
  },

  // Disable rules conflicting with Prettier
  eslintConfigPrettier,
]);
