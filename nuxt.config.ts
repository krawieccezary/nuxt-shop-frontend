import { resolve } from 'path'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  nitro: {
    routeRules: {
      '/api/**': {
        proxy: 'http://localhost:3000/**'
      }
    }
  },
  alias: {
    '@': resolve(__dirname, './app'),
  },
  css: [
    '@/assets/scss/reset.scss',  
    '@/assets/scss/main.scss',  
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/assets/scss/_variables.scss" as *;'
        }
      }
    }
  }
})
