<template>
  <nav class="sticky top-0 z-50 border-b border-stone-100 bg-white/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-6">
      <!-- Logo -->
      <NuxtLink to="/" class="flex flex-none items-center gap-2.5">
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600">
          <!-- Mountain logo placeholder -->
          <svg viewBox="0 0 48 40" class="h-5 w-5 fill-white">
            <path d="M24 8L40 38H8L24 8Z" />
            <path d="M36 18L46 38H26L36 18Z" opacity="0.6" />
          </svg>
        </div>
        <span class="hidden text-sm font-black uppercase tracking-[0.22em] text-teal-800 lg:block">
          {{ siteName }}
        </span>
      </NuxtLink>

      <!-- Desktop nav -->
      <ul class="hidden gap-7 text-sm md:flex md:items-center ml-6">
        <li v-for="item in navLinks" :key="item.href">
          <NuxtLink
            :to="item.href"
            class="font-semibold text-stone-500 underline-offset-4 transition-colors hover:text-teal-700"
            active-class="text-teal-700"
          >
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>

      <!-- Search -->
      <div class="hidden flex-1 justify-center md:flex">
        <form @submit.prevent="search" class="relative w-full max-w-xs">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search products…"
            class="w-full rounded-full border border-stone-200 bg-stone-50 py-2 pl-4 pr-10 text-sm text-stone-700 placeholder:text-stone-400 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-100"
          />
          <button type="submit" class="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-teal-600">
            <Icon name="heroicons:magnifying-glass" class="h-4 w-4" />
          </button>
        </form>
      </div>

      <!-- Cart button -->
      <button
        class="ml-auto flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-teal-300 hover:text-teal-700"
        @click="openCart"
      >
        <Icon name="heroicons:shopping-bag" class="h-4 w-4" />
        <span v-if="totalQuantity > 0" class="flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
          {{ totalQuantity }}
        </span>
        <span v-else>Cart</span>
      </button>

      <!-- Mobile menu -->
      <button class="flex md:hidden" @click="mobileOpen = !mobileOpen">
        <Icon :name="mobileOpen ? 'heroicons:x-mark' : 'heroicons:bars-3'" class="h-6 w-6 text-stone-700" />
      </button>
    </div>

    <!-- Mobile nav -->
    <Transition name="slide-down">
      <div v-if="mobileOpen" class="border-t border-stone-100 bg-white px-4 py-4 md:hidden">
        <ul class="space-y-3">
          <li v-for="item in navLinks" :key="item.href">
            <NuxtLink
              :to="item.href"
              class="block rounded-lg px-3 py-2 text-sm font-semibold text-stone-600 hover:bg-teal-50 hover:text-teal-700"
              @click="mobileOpen = false"
            >{{ item.label }}</NuxtLink>
          </li>
        </ul>
        <form @submit.prevent="search" class="mt-4">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search products…"
            class="w-full rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm focus:border-teal-400 focus:outline-none"
          />
        </form>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const siteName = config.public.siteName;
const { totalQuantity, openCart } = useCart();
const router = useRouter();
const searchQuery = ref("");
const mobileOpen = ref(false);

const navLinks = [
  { label: "Shop All", href: "/shop" },
  { label: "T-Shirts", href: "/shop/t-shirts" },
  { label: "Hats", href: "/shop/hats" },
];

function search() {
  if (searchQuery.value.trim()) {
    router.push(`/shop?q=${encodeURIComponent(searchQuery.value.trim())}`);
    searchQuery.value = "";
    mobileOpen.value = false;
  }
}
</script>

<style scoped>
.slide-down-enter-active, .slide-down-leave-active { transition: all 0.2s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
