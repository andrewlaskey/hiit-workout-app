const title = 'HIIT Generator'
const appName = 'hiit-workout-app'
const description = 'Easily generate random HIIT workouts'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  // Keep the pages, components, etc. folders at the project root
  srcDir: '.',
  telemetry: false,

  app: {
    head: {
      title,
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'author', content: 'Andrew Laskey' },
        { name: 'theme-color', content: '#fff' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-title', content: appName },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: appName },
        { property: 'og:site_name', content: appName },
        { property: 'og:description', content: description },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'manifest', href: '/manifest.json' },
        {
          rel: 'apple-touch-icon',
          href: '/icons/icon_512.png',
          sizes: '512x512',
        },
      ],
    },
  },

  css: ['~/assets/styles/main.scss'],

  // Server-only: these are used while generating and never sent to the browser
  runtimeConfig: {
    datocmsToken: process.env.DATOCMS_TOKEN,
    datocmsGraphql: process.env.DATOCMS_GRAPHQL,
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/content.json', '/workout', '/workouts', '/exercises'],
      // Never publish a site that is missing its content
      failOnError: true,
    },
  },

  vue: {
    // Keep the spaces between neighbouring buttons, as Vue 2 did
    compilerOptions: { whitespace: 'preserve' }
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bulma 0.8 predates Sass modules
          quietDeps: true,
          silenceDeprecations: ['import', 'global-builtin', 'if-function'],
        },
      },
    },
  },
})
