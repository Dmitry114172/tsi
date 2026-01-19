// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Разработка сайтов для бизнеса', // default fallback title
      htmlAttrs: {
        lang: 'ru',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/img/svg/logo.svg' },
      ],
    },
  },
   modules: [
    '@pinia/nuxt',
  ],
  
  imports: {
    dirs: ['stores']
  },
  
  
  nitro: {
    compressPublicAssets: true,
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: [
    '~/assets/css/main.css',
  ],
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3001/api'
    }
  }
})