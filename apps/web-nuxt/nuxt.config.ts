// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 5,
  },
  compatibilityDate: '2025-07-15',
  typescript: {
    nodeTsConfig: {
      include: ['../eslint.config.ts', '../stylelint.config.js'],
    },
  },
  eslint: {
    config: {
      stylistic: {
        indent: 2,
        quotes: 'single',
        semi: true,
        braceStyle: '1tbs',
        arrowParens: true,
        commaDangle: 'always-multiline',
      },
      typescript: {
        strict: true,
        tsconfigPath: './tsconfig.json',
      },
    },
  },
});
