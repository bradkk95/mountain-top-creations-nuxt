export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  nitro: {
    preset: "cloudflare-pages",
  },
  modules: ["@nuxt/ui", "@vueuse/nuxt"],
  colorMode: {
    classSuffix: "",
    preference: "dark",
  },
  css: ["~/assets/css/main.css"],
  runtimeConfig: {
    shopifyStorefrontToken: process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    public: {
      shopifyDomain: process.env.SHOPIFY_STORE_DOMAIN,
      siteName: process.env.SITE_NAME || "Mountain Top Creations",
    },
  },
  app: {
    head: {
      title: "Mountain Top Creations",
      htmlAttrs: { lang: "en" },
      meta: [
        { name: "description", content: "Nature-inspired clothing and handcrafted apparel." },
      ],
    },
  },
});
