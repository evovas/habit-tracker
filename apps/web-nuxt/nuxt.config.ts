import { z } from 'zod';
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/devtools',
    '@nuxt/fonts',
    '@nuxt/a11y',
    '@vueuse/nuxt/module',
    '@vee-validate/nuxt',
    'nuxt-toastflow',
  ],
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Daymark',
      htmlAttrs: {
        lang: 'en',
      },
    },
  },
  css: [
    '@habit-tracker/styles/variables.css',
    '@habit-tracker/styles/scaffolding.css',
  ],
  runtimeConfig: {
    apiUrl: z.string().default('http://localhost:3000'),
  },
  devServer: {
    port: 5173,
  },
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
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
      styles: ['normal'],
    },
  },
  toastflow: {
    config: {
      position: 'top-right',
      duration: 5000,
      maxVisible: 5,
      preventDuplicates: true,
    },
  },
  veeValidate: {
    autoImports: true,
    componentNames: {
      Form: 'VeeForm',
      Field: 'VeeField',
      FieldArray: 'VeeFieldArray',
      ErrorMessage: 'VeeErrorMessage',
    },
  },
});
