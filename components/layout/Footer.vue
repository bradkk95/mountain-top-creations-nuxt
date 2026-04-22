<template>
  <footer class="bg-teal-900 text-teal-100">
    <div class="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div class="grid gap-12 md:grid-cols-3 lg:gap-16">
        <div>
          <NuxtLink to="/" class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600">
              <svg viewBox="0 0 48 40" class="h-5 w-5 fill-white">
                <path d="M24 8L40 38H8L24 8Z" />
                <path d="M36 18L46 38H26L36 18Z" opacity="0.6" />
              </svg>
            </div>
            <span class="text-sm font-black uppercase tracking-[0.2em] text-white">Mountain Top Creations</span>
          </NuxtLink>
          <p class="mt-5 max-w-xs text-sm leading-7 text-teal-300">
            Premium nature-inspired clothing crafted for those who live close to the earth. Quality that lasts, style that endures.
          </p>
          <div class="mt-6 flex gap-4">
            <a v-for="s in socials" :key="s" href="#" class="text-xs font-semibold text-teal-400 underline-offset-4 hover:text-white hover:underline transition-colors">{{ s }}</a>
          </div>
        </div>

        <div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">Explore</p>
          <ul class="mt-4 space-y-3 text-sm text-teal-200">
            <li v-for="link in exploreLinks" :key="link.href">
              <NuxtLink :to="link.href" class="underline-offset-4 hover:text-white hover:underline transition-colors">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">Information</p>
          <ul class="mt-4 space-y-3 text-sm text-teal-200">
            <li v-for="item in infoLinks" :key="item">
              <a href="#" class="underline-offset-4 hover:text-white hover:underline transition-colors">{{ item }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="border-t border-teal-800">
      <div class="mx-auto flex max-w-7xl flex-col items-center gap-2 px-6 py-6 text-xs text-teal-500 md:flex-row md:gap-0">
        <p>&copy; {{ year }} Mountain Top Creations. All rights reserved.</p>
        <p class="md:ml-auto">Powered by Shopify &amp; Nuxt</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
const socials = ["Instagram", "Pinterest", "TikTok"];
const exploreLinks = [
  { label: "Shop All", href: "/shop" },
  { label: "T-Shirts", href: "/shop/t-shirts" },
  { label: "Hats", href: "/shop/hats" },
];
const infoLinks = ["Shipping & Returns", "Size Guide", "Sustainability", "Privacy Policy"];
</script>
