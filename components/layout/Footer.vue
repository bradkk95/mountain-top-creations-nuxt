<template>
  <footer class="bg-teal-900 text-teal-100 dark:bg-zinc-950 dark:text-zinc-300">
    <div class="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div class="grid gap-12 md:grid-cols-4 lg:gap-16">
        <div class="md:col-span-2">
          <NuxtLink to="/" class="flex items-center gap-3">
            <img src="/images/logo_mountain.png" alt="Mountain Top Creations" class="h-10 w-auto brightness-0 invert" />
            <span class="text-sm font-black uppercase tracking-[0.2em] text-white">Mountain Top Creations</span>
          </NuxtLink>
          <p class="mt-5 max-w-xs text-sm leading-7 text-teal-300 dark:text-zinc-400">
            Premium nature-inspired clothing crafted for those who live close to the earth. Quality that lasts, style that endures.
          </p>
          <div class="mt-6 flex gap-4">
            <a v-for="s in socials" :key="s.label" :href="s.href" class="text-xs font-semibold text-teal-400 underline-offset-4 transition-colors hover:text-white hover:underline dark:text-zinc-500 dark:hover:text-zinc-200">{{ s.label }}</a>
          </div>
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-400 dark:text-zinc-500">Shop</p>
          <ul class="mt-4 space-y-3 text-sm text-teal-200 dark:text-zinc-400">
            <li v-for="link in shopLinks" :key="link.href">
              <NuxtLink :to="link.href" class="transition-colors underline-offset-4 hover:text-white hover:underline dark:hover:text-zinc-200">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-400 dark:text-zinc-500">Information</p>
          <ul class="mt-4 space-y-3 text-sm text-teal-200 dark:text-zinc-400">
            <li v-for="link in infoLinks" :key="link.href">
              <NuxtLink :to="link.href" class="transition-colors underline-offset-4 hover:text-white hover:underline dark:hover:text-zinc-200">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="border-t border-teal-800 dark:border-zinc-800">
      <div class="mx-auto flex max-w-7xl flex-col items-center gap-2 px-6 py-6 text-xs text-teal-500 dark:text-zinc-600 md:flex-row md:gap-0">
        <p>&copy; {{ year }} Mountain Top Creations. All rights reserved.</p>
        <p class="md:ml-auto">Powered by Shopify &amp; Nuxt</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
const socials = [{ label: "Instagram", href: "#" }, { label: "Pinterest", href: "#" }, { label: "TikTok", href: "#" }];
const shopLinks = [
  { label: "Shop All", href: "/shop" },
  { label: "T-Shirts", href: "/shop?collection=t-shirts" },
  { label: "Hats", href: "/shop?collection=hats" },
  { label: "New Arrivals", href: "/shop?sort=CREATED_AT" },
];
const infoLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Shipping & Returns", href: "/shipping" },
  { label: "Size Guide", href: "/size-guide" },
];
</script>
