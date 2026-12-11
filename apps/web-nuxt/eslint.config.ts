import {
  codeStyleRules,
  formattingRules,
  linterOptions,
  maxLenOptions,
  namingConventionRules,
  plugins,
} from '@habit-tracker/lint-config/eslint';
import type { Linter } from 'eslint';
import compat from 'eslint-plugin-compat';
import oxlint from 'eslint-plugin-oxlint';
import pluginVueA11y from 'eslint-plugin-vuejs-accessibility';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import { withNuxt } from './.nuxt/eslint.config.mjs';

const TS_AND_VUE_FILES = ['**/*.{ts,mts,cts,vue}'];
const SCRIPT_FILES = ['**/*.{js,mjs,cjs,ts,mts,cts}'];
const OXLINT_CONFIG = './.oxlintrc.json';

// Ограничивает конфиги без `files` (общие, не overrides) списком файлов
const withFiles = (
  configs: Linter.Config[],
  files: string[],
): Linter.Config[] => configs.map((config) => {
  if (config.files) {
    return config;
  }

  return { ...config, files };
});

// Базовый пресет (JS, TS strict-type-checked, Vue recommended, stylistic,
// Nuxt-правила) приходит из @nuxt/eslint — настройки в nuxt.config.ts.
// Здесь только то, чего в нём нет, чтобы строгость совпадала с web-react.
export default withNuxt(
  // В @nuxt/eslint нет stylistic-пресетов typescript-eslint
  {
    name: 'app/typescript-stylistic',
    files: TS_AND_VUE_FILES,
    rules: Object.fromEntries(
      tseslint.configs.stylisticTypeChecked.flatMap(
        (config) => Object.entries(config.rules ?? {}),
      ),
    ),
  },
  ...pluginVueA11y.configs['flat/recommended'],
  compat.configs['flat/recommended'],
  {
    name: 'app/setup',
    linterOptions,
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2021,
      },
    },
    plugins,
  },
  {
    name: 'app/rules',
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    rules: {
      ...formattingRules,
      '@stylistic/max-len': ['error', {
        ...maxLenOptions,
        ignoreUrls: true,
        ignorePattern: 'd=.*|<!--.*|class=.*|src=.*|href=.*',
      }],

      ...codeStyleRules,
    },
  },
  {
    // Правило использует типы, поэтому только для TS и Vue
    name: 'app/naming-convention',
    files: TS_AND_VUE_FILES,
    rules: namingConventionRules,
  },
  {
    name: 'app/vue',
    files: ['**/*.vue'],
    rules: {
      // В @nuxt/eslint для Vue зашит stroustrup, у нас 1tbs
      'vue/brace-style': ['error', '1tbs'],
      'vue/max-len': ['error', {
        code: 80,
        template: 120,
        ignoreComments: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
        ignoreUrls: true,
        ignoreHTMLAttributeValues: true,
      }],
      // ESLint-правило не понимает разметку шаблона, его заменяет vue/max-len
      '@stylistic/max-len': 'off',

      // Как в urbanportal
      'vue/component-name-in-template-casing': ['error', 'PascalCase', {
        registeredComponentsOnly: false,
      }],
      'vue/html-self-closing': ['error', {
        html: {
          void: 'always',
          normal: 'never',
          component: 'always',
        },
        svg: 'always',
        math: 'always',
      }],
      'vue/max-attributes-per-line': ['error', {
        singleline: { max: 3 },
        multiline: { max: 1 },
      }],
      'vue/singleline-html-element-content-newline': 'off',
      // В web-react аналог (react/no-danger) — ошибка
      'vue/no-v-html': 'error',

      // Строже recommended: аналоги правил React-проекта и Composition API
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/block-order': ['error', { order: ['template', 'script', 'style'] }],
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/define-macros-order': ['error', {
        order: ['defineOptions', 'defineModel', 'defineProps', 'defineEmits', 'defineSlots'],
        defineExposeLast: true,
      }],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-literal'],
      'vue/require-macro-variable-name': 'error',
      'vue/require-typed-ref': 'error',
      'vue/prefer-use-template-ref': 'error',
      'vue/no-ref-object-reactivity-loss': 'error',
      'vue/no-unused-refs': 'error',
      'vue/no-unused-properties': 'error',
      'vue/no-unused-emit-declarations': 'error',
      'vue/no-required-prop-with-default': 'error',
      'vue/require-explicit-slots': 'error',
      'vue/no-root-v-if': 'error',
      'vue/no-useless-v-bind': 'error',
      'vue/no-useless-mustaches': 'error',
      'vue/prefer-true-attribute-shorthand': 'error',
      'vue/prefer-separate-static-class': 'error',
      'vue/no-static-inline-styles': 'error',
      'vue/no-multiple-objects-in-class': 'error',
      'vue/html-button-has-type': 'error',
      'vue/no-template-target-blank': 'error',
      'vue/no-v-text': 'error',
      'vue/v-for-delimiter-style': ['error', 'in'],
      'vue/eqeqeq': ['error', 'always'],
      'vue/no-console': ['error', { allow: ['warn', 'error', 'info'] }],

      // По умолчанию требуется и вложенный контрол, и атрибут for одновременно
      'vuejs-accessibility/label-has-for': ['error', {
        required: { some: ['nesting', 'id'] },
      }],
    },
  },
  {
    // Имена файлов и папок: компоненты — PascalCase, composables (useFoo.ts) —
    // camelCase, остальное (страницы, layouts, middleware, плагины, server) —
    // kebab-case. Динамические сегменты Nuxt ([id], [...slug]) пропускаются.
    name: 'app/file-naming',
    files: ['app/**/*', 'server/**/*', 'shared/**/*'],
    rules: {
      'check-file/filename-naming-convention': ['error', {
        'app/components/**/*.vue': 'PASCAL_CASE',
        'app/{pages,layouts}/**/!(\\[*\\]).vue': 'KEBAB_CASE',
        'app/*.vue': 'KEBAB_CASE',
        '{app,server,shared}/**/!(use[A-Z]*|\\[*\\]*).ts': 'KEBAB_CASE',
        'app/composables/**/use[A-Z]*.ts': 'CAMEL_CASE',
      }, {
        ignoreMiddleExtensions: true,
      }],
      'check-file/folder-naming-convention': ['error', {
        '{app,server,shared}/**/!(\\[*\\])/': 'KEBAB_CASE',
      }],
    },
  },
  {
    // Переменные окружения читаются только через runtimeConfig
    name: 'app/runtime-config',
    files: ['app/**/*.{ts,vue}', 'server/**/*.ts', 'shared/**/*.ts'],
    rules: {
      'no-restricted-syntax': ['error',
        {
          selector: 'MemberExpression[object.type="MetaProperty"][property.name="env"]',
          message: 'Use useRuntimeConfig() — add the variable to runtimeConfig in nuxt.config.ts',
        },
        {
          selector: 'MemberExpression[object.name="process"][property.name="env"]',
          message: 'Use useRuntimeConfig() — add the variable to runtimeConfig in nuxt.config.ts',
        },
      ],
    },
  },
  {
    files: ['app/**/*.{ts,vue}'],
    ignores: ['app/utils/icons.ts', 'app/components/ui/HugeIcon.tsx'],
    rules: {
      'no-restricted-imports': ['error', {
        paths: [{
          name: '@hugeicons/core-free-icons',
          message: 'Use IconName from @/shared/ui — add icon to shared/ui/icons.ts',
        }],
      }],
    },
  },
  {
    name: 'app/configs',
    files: ['*.config.{js,mjs,cjs,ts,mts}'],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      'compat/compat': 'off',
    },
  },
  // Всё, что умеет OXLint, ESLint не проверяет. Type-aware проверки OXLint
  // работают только в TS-файлах, поэтому во .vue их делает ESLint.
  // Должно идти последним.
  ...withFiles(
    oxlint.buildFromOxlintConfigFile(OXLINT_CONFIG, { typeAware: true }),
    SCRIPT_FILES,
  ),
  ...withFiles(
    oxlint.buildFromOxlintConfigFile(OXLINT_CONFIG, { typeAware: false }),
    ['**/*.vue'],
  ),
);
