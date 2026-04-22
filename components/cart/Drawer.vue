<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="isOpen" class="fixed inset-0 z-50 flex">
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="closeCart" />
        <Transition name="slide-right">
          <div v-if="isOpen" class="relative ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <!-- Header -->
            <div class="flex items-center justify-between border-b border-stone-100 px-6 py-4">
              <h2 class="text-lg font-black text-stone-900" style="font-family: Georgia, serif">
                Your Cart
                <span v-if="totalQuantity > 0" class="ml-2 rounded-full bg-teal-100 px-2 py-0.5 text-sm font-bold text-teal-700">
                  {{ totalQuantity }}
                </span>
              </h2>
              <button @click="closeCart" class="rounded-full p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition">
                <Icon name="heroicons:x-mark" class="h-5 w-5" />
              </button>
            </div>

            <!-- Lines -->
            <div class="flex-1 overflow-y-auto px-6 py-4">
              <div v-if="lines.length === 0" class="flex h-full flex-col items-center justify-center gap-4 text-center">
                <Icon name="heroicons:shopping-bag" class="h-16 w-16 text-stone-200" />
                <p class="text-stone-400 font-medium">Your cart is empty</p>
                <button @click="closeCart" class="rounded-full bg-teal-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-teal-500 transition">
                  Continue Shopping
                </button>
              </div>

              <ul v-else class="space-y-4">
                <li v-for="line in lines" :key="line.id" class="flex gap-4 rounded-2xl border border-stone-100 p-3">
                  <div class="h-20 w-20 flex-none overflow-hidden rounded-xl bg-stone-50">
                    <img
                      v-if="line.merchandise.product.featuredImage"
                      :src="line.merchandise.product.featuredImage.url"
                      :alt="line.merchandise.product.title"
                      class="h-full w-full object-cover"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-1">
                    <p class="text-sm font-bold text-stone-800">{{ line.merchandise.product.title }}</p>
                    <p class="text-xs text-stone-400">{{ line.merchandise.title }}</p>
                    <p class="text-sm font-semibold text-teal-700">
                      ${{ parseFloat(line.merchandise.price.amount).toFixed(2) }}
                    </p>
                    <div class="mt-auto flex items-center gap-2">
                      <button
                        @click="updateItem(line.id, line.quantity - 1)"
                        class="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 text-stone-500 hover:border-teal-400 hover:text-teal-600 transition"
                      >−</button>
                      <span class="min-w-[20px] text-center text-sm font-semibold">{{ line.quantity }}</span>
                      <button
                        @click="updateItem(line.id, line.quantity + 1)"
                        class="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 text-stone-500 hover:border-teal-400 hover:text-teal-600 transition"
                      >+</button>
                      <button @click="removeItem(line.id)" class="ml-auto text-stone-300 hover:text-red-400 transition">
                        <Icon name="heroicons:trash" class="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <!-- Footer -->
            <div v-if="lines.length > 0" class="border-t border-stone-100 px-6 py-5 space-y-3">
              <div class="flex items-center justify-between text-sm">
                <span class="font-semibold text-stone-500">Subtotal</span>
                <span class="font-black text-stone-900">${{ parseFloat(totalAmount.amount).toFixed(2) }}</span>
              </div>
              <a
                :href="cart?.checkoutUrl"
                class="flex w-full items-center justify-center rounded-full bg-teal-600 py-3.5 text-sm font-bold text-white transition hover:bg-teal-500 active:scale-[0.98]"
              >
                Checkout →
              </a>
              <button @click="closeCart" class="w-full text-center text-sm text-stone-400 hover:text-stone-600 transition">
                Continue Shopping
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { cart, lines, totalQuantity, totalAmount, isOpen, closeCart, updateItem, removeItem } = useCart();
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.slide-right-enter-active, .slide-right-leave-active { transition: transform 0.3s cubic-bezier(0.22,1,0.36,1); }
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(100%); }
</style>
