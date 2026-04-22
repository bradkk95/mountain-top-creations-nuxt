<template>
  <div class="min-h-screen bg-white dark:bg-zinc-950">

    <!-- ── Header ── -->
    <div class="relative overflow-hidden bg-teal-950 pt-24 pb-32">
      <img
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1800&q=85"
        alt=""
        class="absolute inset-0 h-full w-full object-cover opacity-30"
        style="animation: heroZoom 20s ease-in-out infinite alternate"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-teal-950/60 via-teal-900/40 to-teal-950/95" />
      <BitsAurora />
      <BitsParticleField :count="40" color="255,255,255" :speed="0.3" :max-size="2" />

      <div class="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="animate-fade-up text-xs font-bold uppercase tracking-[0.35em] text-teal-400" style="animation-delay:.1s">Mountain Top Creations</p>
          <h1 class="mt-4 font-serif font-black leading-[0.9] tracking-tight text-white animate-fade-up" style="font-size:clamp(3.5rem,8vw,7rem);animation-delay:.2s">
            Shop<br /><span class="text-teal-400">All</span>
          </h1>
          <p class="mt-5 max-w-sm text-base leading-7 text-teal-100/60 animate-fade-up" style="animation-delay:.35s">
            Handcrafted, nature-inspired goods built to last.
          </p>

          <!-- Stat pills -->
          <div class="mt-8 flex flex-wrap gap-3 animate-fade-up" style="animation-delay:.5s">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <span class="h-1.5 w-1.5 rounded-full bg-teal-400" /> Free shipping over $75
            </span>
            <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <span class="h-1.5 w-1.5 rounded-full bg-teal-400" /> Sustainably made
            </span>
            <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <span class="h-1.5 w-1.5 rounded-full bg-teal-400" /> Easy returns
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Body (overlaps header with card effect) ── -->
    <div class="relative -mt-10 rounded-t-3xl bg-white pt-10 dark:bg-zinc-950">
      <div class="mx-auto w-full max-w-7xl px-6 pb-16 lg:px-8">
      <div class="flex flex-col gap-10 lg:flex-row">

        <!-- Sidebar -->
        <aside class="hidden w-56 flex-none lg:block">
          <div class="sticky top-24 space-y-5">

            <!-- Filter -->
            <div class="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm dark:border-stone-800 dark:bg-zinc-900">
              <div class="border-b border-stone-100 px-5 py-4 dark:border-stone-800">
                <p class="text-[10px] font-black uppercase tracking-[0.25em] text-stone-400 dark:text-stone-500">Category</p>
              </div>
              <ul class="p-2">
                <li v-for="col in filterOptions" :key="col.value">
                  <button @click="activeFilter = col.value"
                    class="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition"
                    :class="activeFilter === col.value
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-400'
                      : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-200'">
                    <span class="h-1.5 w-1.5 flex-none rounded-full" :class="activeFilter === col.value ? 'bg-teal-500' : 'bg-stone-300 dark:bg-stone-600'" />
                    {{ col.label }}
                  </button>
                </li>
              </ul>
            </div>

            <!-- In Stock -->
            <div class="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm dark:border-stone-800 dark:bg-zinc-900">
              <div class="border-b border-stone-100 px-5 py-4 dark:border-stone-800">
                <p class="text-[10px] font-black uppercase tracking-[0.25em] text-stone-400 dark:text-stone-500">Availability</p>
              </div>
              <div class="p-4">
                <label class="flex cursor-pointer items-center gap-3">
                  <div class="relative">
                    <input type="checkbox" v-model="inStockOnly" class="sr-only" />
                    <div class="h-5 w-9 rounded-full transition" :class="inStockOnly ? 'bg-teal-500' : 'bg-stone-200 dark:bg-stone-700'" />
                    <div class="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform" :class="inStockOnly ? 'translate-x-4' : 'translate-x-0'" />
                  </div>
                  <span class="text-sm font-semibold text-stone-600 dark:text-stone-300">In Stock Only</span>
                </label>
              </div>
            </div>

            <!-- Sort -->
            <div class="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm dark:border-stone-800 dark:bg-zinc-900">
              <div class="border-b border-stone-100 px-5 py-4 dark:border-stone-800">
                <p class="text-[10px] font-black uppercase tracking-[0.25em] text-stone-400 dark:text-stone-500">Sort by</p>
              </div>
              <ul class="p-2">
                <li v-for="s in sortOptions" :key="s.value">
                  <button @click="sort = s.value"
                    class="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition"
                    :class="sort === s.value
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-400'
                      : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-200'">
                    <span class="h-1.5 w-1.5 flex-none rounded-full" :class="sort === s.value ? 'bg-teal-500' : 'bg-stone-300 dark:bg-stone-600'" />
                    {{ s.label }}
                  </button>
                </li>
              </ul>
            </div>

          </div>
        </aside>

        <!-- Main -->
        <main class="flex-1 min-w-0">

          <!-- Search bar -->
          <div class="mb-5 relative">
            <svg class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35"/>
            </svg>
            <input v-model="searchInput" type="search" placeholder="Search products…"
              class="w-full rounded-2xl border border-stone-200 bg-white py-3 pl-11 pr-10 text-sm text-stone-800 outline-none placeholder:text-stone-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition dark:border-stone-700 dark:bg-zinc-900 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-teal-500 dark:focus:ring-teal-900" />
            <button v-if="searchInput" @click="searchInput = ''" class="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition">
              <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <!-- Mobile controls -->
          <div class="mb-5 flex flex-wrap gap-2 lg:hidden">
            <button v-for="col in filterOptions" :key="col.value" @click="activeFilter = col.value"
              class="flex-none rounded-full border px-3.5 py-1.5 text-xs font-bold transition"
              :class="activeFilter === col.value ? 'border-teal-500 bg-teal-500 text-white' : 'border-stone-200 bg-white text-stone-600 dark:border-stone-700 dark:bg-zinc-900 dark:text-stone-400'">
              {{ col.label }}
            </button>
            <button @click="inStockOnly = !inStockOnly"
              class="flex-none rounded-full border px-3.5 py-1.5 text-xs font-bold transition"
              :class="inStockOnly ? 'border-teal-500 bg-teal-500 text-white' : 'border-stone-200 bg-white text-stone-600 dark:border-stone-700 dark:bg-zinc-900 dark:text-stone-400'">
              In Stock
            </button>
          </div>

          <!-- Top bar -->
          <div class="mb-8 flex items-center justify-between">
            <p class="text-sm text-stone-400 dark:text-stone-500">
              <span class="font-semibold text-stone-700 dark:text-stone-200">{{ totalCount }}</span> products
            </p>
            <div class="hidden gap-1 rounded-xl border border-stone-100 bg-stone-50 p-1 md:flex dark:border-stone-800 dark:bg-zinc-900">
              <button v-for="s in sortOptions" :key="s.value" @click="sort = s.value"
                class="rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap"
                :class="sort === s.value ? 'bg-white text-teal-700 shadow-sm dark:bg-zinc-800 dark:text-teal-400' : 'text-stone-400 hover:text-stone-700 dark:text-stone-500 dark:hover:text-stone-300'">
                {{ s.label }}
              </button>
            </div>
          </div>

          <!-- Loading -->
          <div v-if="pending" class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
            <div v-for="i in 6" :key="i" class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100 dark:bg-zinc-900 dark:ring-stone-800">
              <div class="aspect-[3/4] animate-pulse bg-stone-100 dark:bg-stone-800" />
              <div class="space-y-2 p-4">
                <div class="h-4 w-3/4 animate-pulse rounded-full bg-stone-100 dark:bg-stone-800" />
                <div class="h-3 w-1/3 animate-pulse rounded-full bg-stone-100 dark:bg-stone-800" />
              </div>
            </div>
          </div>

          <!-- Filtered / searched view — flat grid -->
          <template v-else-if="isFiltered">
            <div v-if="visibleProducts.length === 0" class="py-24 text-center">
              <p class="font-serif text-2xl font-black text-stone-300 dark:text-stone-600">No products found</p>
              <button @click="clearFilters" class="mt-4 inline-flex text-sm font-semibold text-teal-600 hover:underline">Clear filters →</button>
            </div>
            <div v-else class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
              <BitsReveal v-for="(p, i) in visibleProducts" :key="p.handle" :delay="(i % 3) * 0.06">
                <ProductCard :product="p" :index="i" />
              </BitsReveal>
            </div>
          </template>

          <!-- All products in sections -->
          <template v-else>
            <div v-for="section in sections" :key="section.label" class="mb-16 last:mb-0">
              <div class="mb-6 flex items-end justify-between border-b border-stone-100 pb-4 dark:border-stone-800">
                <div>
                  <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Collection</p>
                  <h2 class="mt-1 font-serif text-3xl font-black text-stone-900 dark:text-white">{{ section.label }}</h2>
                </div>
                <button @click="activeFilter = section.filterKey" class="text-xs font-bold text-stone-400 underline-offset-4 hover:text-teal-600 hover:underline dark:text-stone-500 dark:hover:text-teal-400 transition">
                  Filter by {{ section.label }} →
                </button>
              </div>
              <div v-if="section.products.length === 0" class="py-10 text-center text-sm text-stone-400 dark:text-stone-600">No products yet.</div>
              <div v-else class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
                <BitsReveal v-for="(p, i) in section.products" :key="p.handle" :delay="(i % 3) * 0.06">
                  <ProductCard :product="p" :index="i" />
                </BitsReveal>
              </div>
            </div>
          </template>

        </main>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
const route = useRoute();

const sort = ref("BEST_SELLING");
const activeFilter = ref((route.query.filter as string) ?? "");
const inStockOnly = ref(false);
const searchInput = ref((route.query.q as string) ?? "");

let debounceTimer: ReturnType<typeof setTimeout>;
watch(searchInput, (val) => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    router.replace({ query: { ...route.query, q: val || undefined } });
  }, 350);
});
watch(activeFilter, (val) => router.replace({ query: { ...route.query, filter: val || undefined } }));
watch(() => route.query.q, (val) => { searchInput.value = (val as string) ?? ""; });
watch(() => route.query.filter, (val) => { activeFilter.value = (val as string) ?? ""; });

const filterOptions = [
  { value: "", label: "All Products" },
  { value: "t-shirts", label: "T-Shirts" },
  { value: "hats", label: "Hats" },
];

const sortOptions = [
  { label: "Best Selling", value: "BEST_SELLING" },
  { label: "Newest", value: "CREATED_AT" },
  { label: "Price (Low to High)", value: "PRICE" },
  { label: "Price (High to Low)", value: "PRICE_DESC" },
];

// Fetch all products + collections in parallel
const [{ data: allProductsData, pending }, { data: tshirtsData }, { data: hatsData }] = await Promise.all([
  useFetch("/api/shop/products", { query: computed(() => ({ sort: sort.value })), watch: [sort] }),
  useFetch("/api/shop/collection/t-shirts"),
  useFetch("/api/shop/collection/hats"),
]);

const allProducts = computed(() => (allProductsData.value as any[]) ?? []);
const tshirts = computed(() => (tshirtsData.value as any)?.products ?? []);
const hats = computed(() => (hatsData.value as any)?.products ?? []);

function applySearch(list: any[]) {
  if (!searchInput.value) return list;
  const q = searchInput.value.toLowerCase();
  return list.filter(p =>
    p.title?.toLowerCase().includes(q) ||
    p.description?.toLowerCase().includes(q) ||
    p.tags?.some((t: string) => t.toLowerCase().includes(q))
  );
}
function applyStock(list: any[]) {
  return inStockOnly.value ? list.filter(p => p.availableForSale) : list;
}
function applySort(list: any[]) {
  if (sort.value === "PRICE") return [...list].sort((a, b) => parseFloat(a.priceRange.minVariantPrice.amount) - parseFloat(b.priceRange.minVariantPrice.amount));
  if (sort.value === "PRICE_DESC") return [...list].sort((a, b) => parseFloat(b.priceRange.minVariantPrice.amount) - parseFloat(a.priceRange.minVariantPrice.amount));
  return list;
}

const isFiltered = computed(() => activeFilter.value !== "" || !!searchInput.value || inStockOnly.value);

const visibleProducts = computed(() => {
  let list = activeFilter.value === "t-shirts" ? tshirts.value
           : activeFilter.value === "hats" ? hats.value
           : allProducts.value;
  return applySort(applyStock(applySearch(list)));
});

const sections = computed(() => {
  const tList = applySort(applyStock(tshirts.value));
  const hList = applySort(applyStock(hats.value));
  const tHandles = new Set([...tshirts.value.map((p: any) => p.handle), ...hats.value.map((p: any) => p.handle)]);
  const otherList = applySort(applyStock(allProducts.value.filter((p: any) => !tHandles.has(p.handle))));
  return [
    { label: "T-Shirts", filterKey: "t-shirts", products: tList },
    { label: "Hats", filterKey: "hats", products: hList },
    ...(otherList.length ? [{ label: "Everything Else", filterKey: "", products: otherList }] : []),
  ];
});

const totalCount = computed(() => isFiltered.value ? visibleProducts.value.length : allProducts.value.length);

function clearFilters() {
  activeFilter.value = "";
  searchInput.value = "";
  inStockOnly.value = false;
}

useHead({ title: "Shop – Mountain Top Creations" });
</script>

<style>
@keyframes heroZoom {
  from { transform: scale(1.05); }
  to   { transform: scale(1.15); }
}
</style>
