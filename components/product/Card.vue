<template>
  <BitsTiltCard :max="6" :scale="1.03">
    <BitsSpotlightCard class="rounded-2xl bg-white shadow-sm ring-1 ring-stone-100 transition duration-300 hover:shadow-xl hover:ring-teal-100 dark:bg-zinc-900 dark:ring-stone-800 dark:hover:ring-teal-800">
      <NuxtLink :to="`/products/${product.handle}`" class="group block overflow-hidden rounded-2xl">
        <div class="relative aspect-[3/4] overflow-hidden bg-stone-50 dark:bg-stone-800">
          <img :src="imgSrc" :alt="product.title" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.07]" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
          <div class="absolute bottom-0 left-0 right-0 flex translate-y-2 justify-center pb-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span class="rounded-full bg-white/95 px-5 py-2 text-xs font-bold text-teal-700 shadow-lg">View Product</span>
          </div>
          <div v-if="product.availableForSale" class="absolute left-3 top-3">
            <span class="rounded-full bg-teal-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">In Stock</span>
          </div>
        </div>
        <div class="p-3 sm:p-4">
          <h3 class="line-clamp-1 text-sm font-bold text-stone-800 transition-colors group-hover:text-teal-700 dark:text-stone-200 dark:group-hover:text-teal-400">
            {{ product.title }}
          </h3>
          <p class="mt-1 text-sm font-semibold text-teal-600 dark:text-teal-400">
            ${{ parseFloat(product.priceRange.maxVariantPrice.amount).toFixed(2) }}
          </p>
        </div>
      </NuxtLink>
    </BitsSpotlightCard>
  </BitsTiltCard>
</template>

<script setup lang="ts">
const FALLBACKS = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
  "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
  "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80",
  "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80",
  "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&q=80",
  "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80",
  "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
  "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&q=80",
];
const props = defineProps<{ product: any; index?: number }>();
const imgSrc = computed(() => props.product.featuredImage?.url ?? FALLBACKS[(props.index ?? 0) % FALLBACKS.length]);
</script>
