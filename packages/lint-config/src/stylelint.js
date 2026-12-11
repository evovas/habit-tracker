import { fileURLToPath } from 'node:url';

// Конфиги и плагины резолвятся относительно этого пакета, а не проекта,
// поэтому проекту не нужно ставить их у себя
const resolve = (name) => fileURLToPath(import.meta.resolve(name));

/**
 * Общий конфиг Stylelint.
 * @param {{ extends?: string[] }} [options]
 *   `extends` — конфиги проекта (например, для Vue). Встают сразу после
 *   stylelint-config-standard-scss, чтобы правила ниже их переопределяли.
 * @returns {import('stylelint').Config}
 */
export const createStylelintConfig = (options = {}) => ({
  extends: [
    resolve('stylelint-config-standard-scss'),
    ...(options.extends ?? []),
    resolve('@stylistic/stylelint-config'),
    resolve('stylelint-config-clean-order'),
  ],
  plugins: [resolve('stylelint-no-unsupported-browser-features')],
  rules: {
    'plugin/no-unsupported-browser-features': [
      true,
      {
        severity: 'warning',
        ignorePartialSupport: true,
        ignore: ['css-masks', 'css-appearance', 'css-nesting', 'css-media-range-syntax', 'css-scrollbar', 'css3-cursors-grab'],
      },
    ],
    '@stylistic/at-rule-name-space-after': 'always',
    '@stylistic/block-closing-brace-newline-before': 'always',
    '@stylistic/block-opening-brace-newline-after': 'always',
    '@stylistic/declaration-block-semicolon-newline-after': 'always',
    '@stylistic/function-comma-newline-before': 'never-multi-line',
    '@stylistic/max-empty-lines': 2,
    '@stylistic/media-query-list-comma-newline-before': 'never-multi-line',
    '@stylistic/selector-list-comma-space-before': 'never',
    '@stylistic/value-list-comma-newline-before': 'never-multi-line',
    'scss/double-slash-comment-whitespace-inside': null,
    'scss/at-rule-no-unknown': true,
    'alpha-value-notation': 'number',
    'max-nesting-depth': [
      3,
      {
        ignore: ['blockless-at-rules', 'pseudo-classes'],
        ignorePseudoClasses: ['before', 'after'],
        ignoreAtRules: ['media', 'include'],
      },
    ],
    'selector-class-pattern': null,
    'color-hex-length': 'long',
    'declaration-property-value-no-unknown': null,
    'declaration-block-no-redundant-longhand-properties': [true, {
      ignoreShorthands: ['grid-template'],
    }],
  },
  overrides: [
    {
      // В обычном CSS `font: 18px/145%` — не деление
      files: ['**/*.css'],
      rules: {
        'scss/operator-no-unspaced': null,
      },
    },
  ],
});
