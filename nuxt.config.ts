// https://nuxt.com/docs/api/configuration/nuxt-config
  // import 'bootstrap/dist/css/bootstrap.css'
  // import 'bootstrap'

//   import { NuxtConfig } from '@nuxt/types';
// import { NuxtAxiosInstance } from '@nuxtjs/axios';

// const config: NuxtConfig = {
//   modules: [
//     '@nuxtjs/axios',
//   ],
//   axios: {
//     // Axios module options
//   },
// };

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/main.css','bootstrap/dist/css/bootstrap.css','bootstrap-icons/font/bootstrap-icons.css'],
  // modules: ['@nuxtjs/supabase'],
// supabase: {
//   url: process.env.SUPABASE_URL,
//   key: process.env.SUPABASE_KEY,
//   redirect: false
// },
  plugins: [
    { src: '~/plugins/bootstrap.js', mode: 'client' }
  ],

  // modules: ["@nuxt/ui"]
})