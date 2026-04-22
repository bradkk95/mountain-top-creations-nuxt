<template>
  <div class="flex min-h-screen flex-col bg-white">
    <!-- Hero banner -->
    <div class="relative overflow-hidden bg-teal-900 px-6 py-14 lg:px-8">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_120%,rgba(47,179,160,0.35),transparent)]" />
      <div class="relative mx-auto max-w-7xl">
        <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-300">Mountain Top Creations</p>
        <h1 class="mt-3 font-serif text-5xl font-black tracking-tight text-white lg:text-6xl">
          {{ title }}
        </h1>
        <p class="mt-3 text-base text-teal-200/80">Handcrafted, nature-inspired goods built to last.</p>
      </div>
    </div>

    <div class="mx-auto w-full max-w-7xl flex-1 px-6 py-10 lg:px-8">
      <div class="flex flex-col gap-10 lg:flex-row">
        <!-- Sidebar -->
        <aside class="w-full flex-none lg:w-52">
          <div class="sticky top-20 space-y-6">
            <div class="rounded-2xl border border-stone-100 bg-stone-50 p-5">
              <p class="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-stone-400">Collections</p>
              <ul class="space-y-1">
                <li>
                  <NuxtLink to="/shop" class="block rounded-lg px-3 py-2 text-sm font-semibold transition" :class="route.path === '/shop' ? 'bg-teal-50 text-teal-700' : 'text-stone-500 hover:bg-stone-100 hover:text-stone-800'">
                    All Products
                  </NuxtLink>
                </li>
                <li v-for="col in collectionLinks" :key="col.slug">
                  <NuxtLink :to="`/shop/${col.slug}`" class="block rounded-lg px-3 py-2 text-sm font-semibold transition" :class="route.path === `/shop/${col.slug}` ? 'bg-teal-50 text-teal-700' : 'text-stone-500 hover:bg-stone-100 hover:text-stone-800'">
                    {{ col.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
            <div class="rounded-2xl border border-stone-100 bg-stone-50 p-5">
              <p class="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-stone-400">Sort by</p>
              <ul class="space-y-1">
                <li v-for="s in sortOptions" :key="s.value">
                  <button
                    @click="sort = s.value"
                    class="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition"
                    :class="sort === s.value ? 'bg-teal-50 text-teal-700' : 'text-stone-500 hover:bg-stone-100 hover:text-stone-800'"
                  >{{ s.label }}</button>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        <!-- Products -->
        <main class="flex-1">
          <div v-if="pending" class="grid grid-cols-2 gap-5 lg:grid-cols-3">
            <div v-for="i in 6" :key="i" class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100">
              <div class="aspect-[3/4] animate-pulse bg-stone-100" />
              <div class="space-y-2 p-4">
                <div class="h-4 w-3/4 animate-pulse rounded-full bg-stone-100" />
                <div class="h-3 w-1/3 animate-pulse rounded-full bg-stone-100" />
              </div>
            </div>
          </div>
          <div v-else-if="products?.length === 0" class="py-20 text-center text-stone-400">No products found.</div>
          <div v-else class="grid grid-cols-2 gap-5 lg:grid-cols-3">
            <ProductCard v-for="(p, i) in products" :key="p.handle" :product="p" :index="i" />
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const sort = ref("BEST_SELLING");
const q = computed(() => route.query.q as string | undefined);
const title = computed(() => q.value ? `Search: "${q.value}"` : "Shop All");

const collectionLinks = [
  { slug: "t-shirts", label: "T-Shirts" },
  { slug: "hats", label: "Hats" },
];
const sortOptions = [
  { label: "Best Selling", value: "BEST_SELLING" },
  { label: "Newest", value: "CREATED_AT" },
  { label: "Price: Low → High", value: "PRICE" },
  { label: "Price: High → Low", value: "PRICE_DESC" },
];

const { data: products, pending } = await useFetch("/api/shop/products", {
  query: computed(() => ({ sort: sort.value, q: q.value })),
  watch: [sort, q],
});
</script>
