// import tailwindcss from "@tailwindcss/vite";
// export default defineNuxtConfig({
//   modules: ['@nuxtjs/tailwindcss'],
//   css: ['~/app/assets/css/main.css'],
//   app: {
//     head: {
//       htmlAttrs: {
//         lang: 'ru',
//       },
//       title: 'Skyway — авиабилеты для ваших планов',
//       meta: [
//         {
//           name: 'description',
//           content: 'Найдите выгодные авиабилеты на популярные направления.',
//         },
//         {
//           name: 'theme-color',
//           content: '#f6f8fc',
//         },
//       ],
//     },
//   },
// })

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  app: {
    baseURL: '/SkyWayFlight/',
    head: {
      link: [
        {rel: 'icon', type: "image/png", href: "favicon.png"}
      ],
      htmlAttrs: {
        lang: 'ru',
      },
      title: 'Skyway — авиабилеты для ваших планов',
      meta: [
        {
          name: 'description',
          content: 'Найдите выгодные авиабилеты на популярные направления.',
        },
        {
          name: 'theme-color',
          content: '#f6f8fc',
        },
      ],
    },
  },
});
