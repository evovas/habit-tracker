import eslint from '@eslint/js';
import {
  codeStyleRules,
  formattingRules,
  linterOptions,
  namingConventionRules,
  plugins,
  stylisticOptions,
} from '@habit-tracker/lint-config/eslint';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import oxlint from 'eslint-plugin-oxlint';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Для правил с типизацией typescript-eslint использует TS 6
// (см. .pnpmfile.cjs), поскольку TS 7 пока не имеет совместимого JS API.
export default defineConfig(
  globalIgnores([
    '**/node_modules/**',
  ]),
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  stylistic.configs.customize(stylisticOptions),
  {
    linterOptions,
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['**/*.{js,mjs,ts,mts}'],
    plugins,
    rules: {
      ...formattingRules,
      ...namingConventionRules,
      ...codeStyleRules,

      'check-file/filename-naming-convention': ['error', {
        'src/**/*.ts': 'KEBAB_CASE',
      }, {
        ignoreMiddleExtensions: true,
      }],
      'check-file/folder-naming-convention': ['error', {
        'src/**/': 'KEBAB_CASE',
      }],
    },
  },
  {
    files: ['*.config.{js,mjs,ts,mts}'],
    languageOptions: {
      globals: globals.node,
    },
  },
  // Всё, что умеет OXLint (включая type-aware), ESLint не проверяет.
  // Должно идти последним.
  ...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json', {
    typeAware: true,
  }),
);
