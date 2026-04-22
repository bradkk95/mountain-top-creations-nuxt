<template>
  <nav class="fixed left-0 right-0 top-0 z-50 border-b border-stone-100 bg-white shadow-sm dark:border-stone-800 dark:bg-zinc-950">
    <div class="mx-auto flex h-16 max-w-7xl items-center px-4 lg:px-8">

      <!-- Logo -->
      <NuxtLink to="/" class="group flex flex-none items-center gap-3">
        <img src="/images/logo_mountain.png" alt="Mountain Top Creations" class="h-9 w-auto transition-transform duration-300 group-hover:scale-110" />
        <span class="hidden font-black uppercase tracking-widest text-teal-900 text-xs dark:text-teal-300 lg:block">
          Mountain Top Creations
        </span>
      </NuxtLink>

      <!-- Center links -->
      <ul class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
        <li v-for="item in navLinks" :key="item.href">
          <NuxtLink
            :to="item.href"
            class="text-sm font-semibold text-stone-500 transition-colors hover:text-teal-600 dark:text-stone-400 dark:hover:text-teal-400"
            active-class="text-teal-700 dark:text-teal-400"
          >{{ item.label }}</NuxtLink>
        </li>
      </ul>

      <!-- Right -->
      <div class="ml-auto flex items-center gap-2">

        <!-- Dark mode toggle -->
        <button
          @click="toggle"
          class="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <!-- Sun -->
          <svg v-if="isDark" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/>
            <path stroke-linecap="round" d="M12 2v2m0 16v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M2 12h2m16 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
          </svg>
          <!-- Moon -->
          <svg v-else class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
          </svg>
        </button>

        <!-- Cart -->
        <button
          @click="openCart"
          class="relative flex h-9 items-center gap-2 rounded-full bg-teal-600 px-4 text-sm font-bold text-white transition hover:bg-teal-500"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span>Cart</span>
          <span v-if="totalQuantity > 0" class="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-black text-teal-700 shadow">
            {{ totalQuantity }}
          </span>
        </button>

        <!-- Mobile toggle -->
        <button
          class="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800 md:hidden"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <Transition name="slide-down">
      <div v-if="mobileOpen" class="border-t border-stone-100 bg-white px-4 pb-4 pt-2 dark:border-stone-800 dark:bg-zinc-950 md:hidden">
        <ul class="space-y-1">
          <li v-for="item in navLinks" :key="item.href">
            <NuxtLink
              :to="item.href"
              class="block rounded-xl px-4 py-2.5 text-sm font-semibold text-stone-600 transition-colors hover:bg-teal-50 hover:text-teal-700 dark:text-stone-300 dark:hover:bg-teal-950 dark:hover:text-teal-400"
              @click="mobileOpen = false"
            >{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
const { totalQuantity, openCart } = useCart();
const { isDark, toggle: toggleDark } = useDarkTransition();
const mobileOpen = ref(false);

function toggle(e: MouseEvent) { toggleDark(e); }

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
</script>

<style scoped>
.slide-down-enter-active, .slide-down-leave-active { transition: all 0.2s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
