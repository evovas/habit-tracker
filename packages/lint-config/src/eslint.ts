import type { Linter } from 'eslint';
import checkFile from 'eslint-plugin-check-file';
import preferArrow from 'eslint-plugin-prefer-arrow-functions';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

// Общие для всех проектов монорепы части конфига ESLint. Готового пресета
// здесь нет: у web-nuxt базу задаёт @nuxt/eslint, у web-react и api —
// собственные наборы пресетов. Проекты собирают конфиг из этих частей.

// Опции для stylistic.configs.customize(); в web-nuxt — для eslint.config
// в nuxt.config.ts. Плагин @stylistic подключает сам проект.
export const stylisticOptions = {
  indent: 2,
  quotes: 'single',
  semi: true,
} as const;

// Плагины, которых нет в пресетах проектов
export const plugins = {
  'prefer-arrow': preferArrow,
  'check-file': checkFile,
  'simple-import-sort': simpleImportSort,
} satisfies Record<string, unknown>;

export const linterOptions = {
  reportUnusedDisableDirectives: 'error',
} satisfies Linter.LinterOptions;

export const maxLenOptions = {
  code: 80,
  ignoreComments: true,
  ignoreStrings: true,
  ignoreTemplateLiterals: true,
} as const;

// Форматирование (в OXLint его нет). Нужен подключённый плагин @stylistic.
export const formattingRules = {
  '@stylistic/arrow-parens': ['error', 'always'],
  '@stylistic/brace-style': ['error', '1tbs'],
  '@stylistic/max-len': ['error', maxLenOptions],
  // В @stylistic v6 пресет customize() включает list-style; вместо него —
  // привычные правила для пробелов в скобках
  '@stylistic/list-style': 'off',
  '@stylistic/array-bracket-spacing': ['error', 'never'],
  '@stylistic/object-curly-spacing': ['error', 'always'],
} satisfies Linter.RulesRecord;

export const codeStyleRules = {
  'prefer-arrow/prefer-arrow-functions': ['error', {
    disallowPrototype: true,
    singleReturnOnly: false,
    classPropertiesAllowed: false,
  }],
  'simple-import-sort/imports': 'error',
  'simple-import-sort/exports': 'error',
} satisfies Linter.RulesRecord;

// Правило использует типы: только для конфигов с typescript-eslint
// projectService (web-react, web-nuxt)
export const namingConventionRules = {
  '@typescript-eslint/naming-convention': ['error',
    {
      selector: 'default',
      format: ['camelCase'],
      leadingUnderscore: 'allow',
      trailingUnderscore: 'forbid',
    },
    {
      // PascalCase — для компонентов, UPPER_CASE — для констант
      selector: 'variable',
      format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
      leadingUnderscore: 'allow',
    },
    {
      selector: 'function',
      format: ['camelCase', 'PascalCase'],
    },
    {
      selector: 'parameter',
      format: ['camelCase', 'PascalCase'],
      leadingUnderscore: 'allow',
    },
    {
      selector: 'import',
      format: ['camelCase', 'PascalCase'],
    },
    {
      selector: 'objectLiteralProperty',
      format: null,
    },
    {
      selector: 'typeLike',
      format: ['PascalCase'],
    },
    {
      selector: 'enumMember',
      format: ['PascalCase', 'UPPER_CASE'],
    },
  ],
} satisfies Linter.RulesRecord;
