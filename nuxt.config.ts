// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@element-plus/nuxt", "@vueuse/nuxt", "@nuxt/icon"],
  css: ["@/assets/css/index.css"],
  app: {
    head: {
      title: "Nuxt 3 + Element Plus",
      meta: [
        {
          name: "description",
          content: "A Nuxt 3 project with Element Plus UI library",
        },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      htmlAttrs: { lang: "en", class: "dark" },
    },
  },
});