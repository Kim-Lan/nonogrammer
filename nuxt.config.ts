import './lib/env.ts';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/a11y',
    '@nuxt/test-utils',
    // '@nuxtjs/better-auth',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    'nuxt-simple-cookie-consent',
  ],

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  devtools: {
    enabled: true,
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true },
  },

  future: {
    compatibilityVersion: 5,
  },

  experimental: {
    nitroAutoImports: true,
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      standalone: false,
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
    ],
  },

  piniaPluginPersistedstate: {
    storage: 'localStorage',
  },

  cookieConsent: {
    expiresInDays: 180,
    consentVersion: '1.0.0',
    cookieName: 'nonogrammer-cookie-consent',
    categories: {
      necessary: {
        label: 'Strictly Necessary',
        description: 'Required for the basic functionality of the website.',
        required: true,
      },
      testing: {
        label: 'Testing',
        description: 'This is a test.',
        required: false,
      },
    },
  },
});
