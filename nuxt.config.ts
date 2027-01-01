import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  app: {
    head: {
      title: 'Receitas Zero Lactose',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ],
      meta: [
        { name: 'theme-color', content: '#da966b' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }
      ]
    },
  },

  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  modules: [
    "@nuxt/content",
    '@nuxtjs/google-fonts'
  ],

  content: {
    experimental: { sqliteConnector: 'native' },
    renderer: {
      anchorLinks: false,
    }
  },

  googleFonts: {
    families: {
      Raleway: {
        wght: [700],
      },
      Merriweather: true,
    }
  }

})
