<template>
  <div class="flex min-h-screen flex-col bg-white">
    <div class="relative overflow-hidden bg-teal-900 px-6 py-14 lg:px-8">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_120%,rgba(47,179,160,0.35),transparent)]" />
      <div class="relative mx-auto max-w-7xl">
        <NuxtLink to="/shop" class="text-xs font-semibold text-teal-400 hover:text-teal-200 transition">← All Products</NuxtLink>
        <h1 class="mt-3 font-serif text-5xl font-black tracking-tight text-white lg:text-6xl">
          {{ data?.collection?.title || handle }}
        </h1>
        <p v-if="data?.collection?.description" class="mt-3 text-base text-teal-200/80">{{ data.collection.description }}</p>
      </div>
    </div>
    <div class="mx-auto w-full max-w-7xl flex-1 px-6 py-10 lg:px-8">
      <div v-if="pending" class="grid grid-cols-2 gap-5 lg:grid-cols-3">
        <div v-for="i in 6" :key="i" class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100">
          <div class="aspect-[3/4] animate-pulse bg-stone-100" />
          <div class="space-y-2 p-4">
            <div class="h-4 w-3/4 animate-pulse rounded-full bg-stone-100" />
            <div class="h-3 w-1/3 animate-pulse rounded-full bg-stone-100" />
          </div>
        </div>
      </div>
      <div v-else-if="!data?.products?.length" class="py-20 text-center text-stone-400">No products in this collection.</div>
      <div v-else class="grid grid-cols-2 gap-5 lg:grid-cols-3">
        <ProductCard v-for="(p, i) in data.products" :key="p.handle" :product="p" :index="i" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const handle = computed(() => route.params.collection as string);
const { data, pending } = await useFetch(() => `/api/shop/collection/${handle.value}`);

useHead({ title: () => data.value?.collection?.title || handle.value });
</script>
