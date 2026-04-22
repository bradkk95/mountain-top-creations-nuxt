<template>
  <div class="min-h-screen bg-white dark:bg-zinc-950">

    <!-- ── Header ── -->
    <div class="relative overflow-hidden bg-teal-950 pt-20 pb-16">
      <img
        :src="heroImg"
        alt=""
        class="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div class="absolute inset-0 bg-gradient-to-br from-teal-950/80 via-teal-900/60 to-emerald-950/80" />
      <BitsParticleField :count="25" color="255,255,255" :speed="0.25" :max-size="2" />

      <div class="relative mx-auto max-w-7xl px-6 lg:px-8">
        <NuxtLink to="/shop" class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-teal-300 backdrop-blur-sm transition hover:bg-white/20 animate-fade-up">
          ← All Products
        </NuxtLink>
        <h1 class="mt-4 font-serif font-black tracking-tight text-white animate-fade-up" style="font-size:clamp(2.8rem,6vw,5rem);animation-delay:.15s">
          {{ data?.collection?.title || handle }}
        </h1>
        <p v-if="data?.collection?.description" class="mt-3 max-w-md text-base text-teal-200/70 animate-fade-up" style="animation-delay:.3s">
          {{ data.collection.description }}
        </p>
        <p v-else class="mt-3 text-base text-teal-200/70 animate-fade-up" style="animation-delay:.3s">
          Handcrafted, nature-inspired goods built to last.
        </p>
      </div>
    </div>

    <!-- ── Grid ── -->
    <div class="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8">
      <div v-if="pending" class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
        <div v-for="i in 6" :key="i" class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100 dark:bg-zinc-900 dark:ring-stone-800">
          <div class="aspect-[3/4] animate-pulse bg-stone-100 dark:bg-stone-800" />
          <div class="space-y-2 p-4">
            <div class="h-4 w-3/4 animate-pulse rounded-full bg-stone-100 dark:bg-stone-800" />
            <div class="h-3 w-1/3 animate-pulse rounded-full bg-stone-100 dark:bg-stone-800" />
          </div>
        </div>
      </div>
      <div v-else-if="!data?.products?.length" class="py-24 text-center">
        <p class="font-serif text-2xl font-black text-stone-300 dark:text-stone-600">No products in this collection yet</p>
        <NuxtLink to="/shop" class="mt-4 inline-flex text-sm font-semibold text-teal-600 hover:underline">Shop all →</NuxtLink>
      </div>
      <div v-else>
        <p class="mb-6 text-sm text-stone-400 dark:text-stone-500"><span class="font-semibold text-stone-700 dark:text-stone-200">{{ data.products.length }}</span> products</p>
        <div class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          <BitsReveal v-for="(p, i) in data.products" :key="p.handle" :delay="(i % 3) * 0.06">
            <ProductCard :product="p" :index="i" />
          </BitsReveal>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const handle = computed(() => route.params.collection as string);
const { data, pending } = await useFetch(() => `/api/shop/collection/${handle.value}`);

const heroImgs: Record<string, string> = {
  "t-shirts": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1400&q=80",
  "hats": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=1400&q=80",
};
const heroImg = computed(() => heroImgs[handle.value] ?? "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&q=80");

useHead({ title: () => `${data.value?.collection?.title || handle.value} – Mountain Top Creations` });
</script>
