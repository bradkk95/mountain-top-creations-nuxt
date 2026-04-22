<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="isOpen" class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" @click="closeCart" />
    </Transition>

    <Transition name="drawer">
      <div v-if="isOpen" class="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-zinc-900">

        <!-- Header -->
        <div class="flex items-center justify-between border-b border-stone-100 px-5 py-4 dark:border-stone-800">
          <h2 class="font-serif text-lg font-black text-stone-900 dark:text-white">
            Your Cart
            <span v-if="totalQuantity > 0" class="ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-teal-100 px-1.5 text-xs font-bold text-teal-700 dark:bg-teal-900 dark:text-teal-300">
              {{ totalQuantity }}
            </span>
          </h2>
          <button @click="closeCart" class="flex h-8 w-8 items-center justify-center rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Empty -->
        <div v-if="lines.length === 0" class="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <div class="flex h-20 w-20 items-center justify-center rounded-full bg-stone-100 dark:bg-stone-800">
            <svg class="h-9 w-9 text-stone-300 dark:text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <p class="font-semibold text-stone-400 dark:text-stone-500">Your cart is empty</p>
          <button @click="closeCart" class="rounded-full bg-teal-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-teal-500">
            Continue Shopping
          </button>
        </div>

        <!-- Items -->
        <ul v-else class="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          <li v-for="line in lines" :key="line.id" class="flex gap-4 rounded-2xl border border-stone-100 bg-white p-3 dark:border-stone-800 dark:bg-zinc-800">
            <div class="h-20 w-20 flex-none overflow-hidden rounded-xl bg-stone-50 dark:bg-stone-700">
              <img
                :src="line.merchandise.product.featuredImage?.url ?? 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80'"
                :alt="line.merchandise.product.title"
                class="h-full w-full object-cover"
              />
            </div>
            <div class="flex flex-1 min-w-0 flex-col gap-1">
              <p class="truncate text-sm font-bold text-stone-800 dark:text-stone-100">{{ line.merchandise.product.title }}</p>
              <p class="text-xs text-stone-400 dark:text-stone-500">{{ line.merchandise.title }}</p>
              <p class="text-sm font-semibold text-teal-700 dark:text-teal-400">${{ parseFloat(line.merchandise.price.amount).toFixed(2) }}</p>
              <div class="mt-auto flex items-center gap-2">
                <button @click="updateItem(line.id, line.quantity - 1)" class="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition hover:border-teal-400 hover:text-teal-600 dark:border-stone-700 dark:text-stone-400 dark:hover:border-teal-500 dark:hover:text-teal-400">
                  <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" d="M20 12H4"/></svg>
                </button>
                <span class="min-w-[20px] text-center text-sm font-semibold text-stone-700 dark:text-stone-200">{{ line.quantity }}</span>
                <button @click="updateItem(line.id, line.quantity + 1)" class="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition hover:border-teal-400 hover:text-teal-600 dark:border-stone-700 dark:text-stone-400 dark:hover:border-teal-500 dark:hover:text-teal-400">
                  <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" d="M12 4v16m8-8H4"/></svg>
                </button>
                <button @click="removeItem(line.id)" class="ml-auto flex h-7 w-7 items-center justify-center rounded-full text-stone-300 transition hover:bg-red-50 hover:text-red-500 dark:text-stone-600 dark:hover:bg-red-950 dark:hover:text-red-400">
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>
            </div>
          </li>
        </ul>

        <!-- Footer -->
        <div v-if="lines.length > 0" class="space-y-3 border-t border-stone-100 bg-white px-5 py-5 dark:border-stone-800 dark:bg-zinc-900">
          <div class="flex items-center justify-between">
            <span class="text-sm font-semibold text-stone-500 dark:text-stone-400">Subtotal</span>
            <span class="text-base font-black text-stone-900 dark:text-white">${{ parseFloat(totalAmount.amount).toFixed(2) }}</span>
          </div>
          <a :href="cart?.checkoutUrl" target="_blank" class="flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 py-3.5 text-sm font-bold text-white transition hover:bg-teal-500 active:scale-[0.98]">
            Checkout →
          </a>
          <button @click="closeCart" class="w-full rounded-full py-2.5 text-sm font-semibold text-stone-500 transition hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200">
            Continue Shopping
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { cart, lines, totalQuantity, totalAmount, isOpen, closeCart, updateItem, removeItem } = useCart();
</script>

<style scoped>
.overlay-enter-active, .overlay-leave-active { transition: opacity 0.25s ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }
.drawer-enter-active, .drawer-leave-active { transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1); }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); }
</style>
