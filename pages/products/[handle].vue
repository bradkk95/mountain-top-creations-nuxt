<template>
  <div class="min-h-screen bg-white dark:bg-zinc-950">

    <div v-if="pending" class="flex h-screen items-center justify-center">
      <div class="h-12 w-12 animate-spin rounded-full border-4 border-teal-100 border-t-teal-500" />
    </div>

    <div v-else-if="product">
      <!-- ── Breadcrumb ── -->
      <div class="border-b border-stone-100 bg-white dark:border-stone-800 dark:bg-zinc-950">
        <div class="mx-auto flex max-w-7xl items-center gap-1.5 px-6 py-3.5 lg:px-8">
          <NuxtLink to="/" class="text-xs font-semibold text-stone-400 transition hover:text-teal-600 dark:text-stone-500 dark:hover:text-teal-400">Home</NuxtLink>
          <svg class="h-3 w-3 flex-none text-stone-300 dark:text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          <NuxtLink to="/shop" class="text-xs font-semibold text-stone-400 transition hover:text-teal-600 dark:text-stone-500 dark:hover:text-teal-400">Shop</NuxtLink>
          <svg class="h-3 w-3 flex-none text-stone-300 dark:text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          <span class="truncate text-xs font-semibold text-stone-700 max-w-[220px] dark:text-stone-300">{{ product.title }}</span>
        </div>
      </div>

      <!-- ── Main Layout ── -->
      <div class="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-2">

          <!-- Gallery -->
          <div class="flex flex-col gap-3">
            <div class="relative overflow-hidden rounded-3xl bg-stone-50 aspect-square dark:bg-stone-800">
              <Transition name="img-fade" mode="out-in">
                <img :key="activeIdx" :src="activeImage" :alt="product.title" class="h-full w-full object-cover" />
              </Transition>
              <!-- availability badge -->
              <div class="absolute left-4 top-4">
                <span v-if="product.availableForSale" class="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-teal-700 shadow backdrop-blur-sm">
                  <span class="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
                  In Stock
                </span>
                <span v-else class="inline-flex items-center rounded-full bg-stone-800/80 px-3 py-1.5 text-xs font-bold text-stone-300 backdrop-blur-sm">
                  Out of Stock
                </span>
              </div>
            </div>
            <div class="grid grid-cols-5 gap-2">
              <button
                v-for="(img, i) in images" :key="i"
                @click="activeIdx = i"
                class="aspect-square overflow-hidden rounded-xl border-2 transition duration-200"
                :class="activeIdx === i ? 'border-teal-500 shadow-md shadow-teal-100' : 'border-transparent hover:border-stone-200 dark:hover:border-stone-600'"
              >
                <img :src="img.url" :alt="img.altText || product.title" class="h-full w-full object-cover" />
              </button>
            </div>
          </div>

          <!-- Info -->
          <div class="flex flex-col gap-7 lg:py-4">
            <!-- Title & price -->
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">Mountain Top Creations</p>
              <h1 class="mt-2 font-serif text-4xl font-black leading-tight tracking-tight text-stone-900 lg:text-5xl dark:text-white">
                {{ product.title }}
              </h1>
              <div class="mt-4 flex items-baseline gap-3">
                <span class="font-serif text-3xl font-black text-teal-700 dark:text-teal-400">
                  ${{ parseFloat(selectedVariant?.price?.amount ?? product.priceRange.minVariantPrice.amount).toFixed(2) }}
                </span>
                <span class="text-sm text-stone-400 dark:text-stone-500">USD</span>
              </div>
            </div>

            <!-- Options -->
            <div v-if="filteredOptions.length" class="space-y-5 rounded-2xl border border-stone-100 bg-stone-50/50 p-5 dark:border-stone-800 dark:bg-zinc-900">
              <div v-for="option in filteredOptions" :key="option.id">
                <div class="mb-3 flex items-center justify-between">
                  <p class="text-xs font-black uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{{ option.name }}</p>
                  <span v-if="selectedOptions[option.name]" class="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-400">{{ selectedOptions[option.name] }}</span>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="value in option.values" :key="value"
                    :disabled="isValueUnavailable(option.name, value)"
                    @click="selectOption(option.name, value)"
                    class="min-w-[48px] rounded-xl border-2 px-4 py-2 text-sm font-bold transition duration-150"
                    :class="selectedOptions[option.name] === value
                      ? 'border-teal-500 bg-teal-500 text-white shadow-md shadow-teal-200'
                      : isValueUnavailable(option.name, value)
                        ? 'cursor-not-allowed border-stone-100 bg-stone-50 text-stone-300 line-through dark:border-stone-800 dark:bg-zinc-900 dark:text-stone-600'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 dark:border-stone-700 dark:bg-zinc-800 dark:text-stone-300 dark:hover:border-teal-500 dark:hover:bg-teal-950 dark:hover:text-teal-400'"
                  >{{ value }}</button>
                </div>
              </div>
              <p v-if="hasOptions && !selectedVariantId" class="flex items-center gap-1.5 text-xs font-semibold text-amber-500">
                <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                Select {{ unselectedOptions.join(" & ") }} to continue
              </p>
            </div>

            <!-- Add to cart -->
            <div class="space-y-3">
              <button
                @click="handleAddToCart"
                :disabled="!selectedVariantId || !selectedVariantInStock || isLoading"
                class="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl py-4 text-sm font-bold transition-all duration-200"
                :class="!selectedVariantId || !selectedVariantInStock
                  ? 'cursor-not-allowed bg-stone-100 text-stone-400 dark:bg-stone-800 dark:text-stone-600'
                  : 'bg-teal-600 text-white shadow-lg shadow-teal-200 hover:bg-teal-500 active:scale-[0.98]'"
              >
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <span>{{ isLoading ? 'Adding to cart…' : !selectedVariantId ? 'Select options above' : !selectedVariantInStock ? 'Out of Stock' : 'Add to Cart' }}</span>
                <Transition name="added">
                  <span v-if="justAdded" class="absolute inset-0 flex items-center justify-center gap-2 bg-teal-500 text-white font-bold">
                    ✓ Added!
                  </span>
                </Transition>
              </button>
            </div>

            <!-- Description -->
            <div v-if="product.descriptionHtml" class="border-t border-stone-100 pt-5 dark:border-stone-800">
              <p class="mb-3 text-xs font-black uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">Product Details</p>
              <div class="prose prose-sm text-stone-600 dark:text-stone-400" v-html="product.descriptionHtml" />
            </div>

            <!-- Trust badges -->
            <div class="grid grid-cols-3 gap-3 rounded-2xl border border-stone-100 bg-stone-50 p-4 dark:border-stone-800 dark:bg-zinc-900">
              <div v-for="b in badges" :key="b.label" class="flex flex-col items-center gap-1.5 text-center">
                <span class="text-2xl">{{ b.icon }}</span>
                <span class="text-[10px] font-bold leading-tight text-stone-500 dark:text-stone-400">{{ b.label }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- ── Related / You may also like ── -->
        <div v-if="related?.length" class="mt-24">
          <BitsReveal>
            <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">You may also like</p>
            <h2 class="mt-2 font-serif text-3xl font-black text-stone-900 dark:text-white">More Products</h2>
          </BitsReveal>
          <div class="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            <BitsReveal v-for="(p, i) in related" :key="p.handle" :delay="i * 0.08">
              <ProductCard :product="p" :index="i" />
            </BitsReveal>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="flex h-screen flex-col items-center justify-center gap-4">
      <p class="font-serif text-3xl font-black text-stone-300">Product not found</p>
      <NuxtLink to="/shop" class="rounded-full bg-teal-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-teal-500">Back to Shop</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const handle = computed(() => route.params.handle as string);
const { data: product, pending } = await useFetch(() => `/api/shop/product/${handle.value}`);
const { addItem, isLoading } = useCart();

const { data: allProducts } = await useFetch("/api/shop/products", { query: { sort: "BEST_SELLING" } });
const related = computed(() =>
  (allProducts.value as any[] ?? []).filter((p: any) => p.handle !== handle.value).slice(0, 4)
);

const activeIdx = ref(0);
const selectedOptions = ref<Record<string, string>>({});
const justAdded = ref(false);

const LIFESTYLE = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
  "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
  "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&q=80",
  "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80",
  "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80",
];

const images = computed(() => {
  const imgs = product.value?.images?.edges?.map((e: any) => e.node) ?? [];
  const base = imgs.length > 0 ? imgs : product.value?.featuredImage ? [product.value.featuredImage] : [];
  // pad to at least 4 images using lifestyle shots
  const extras = LIFESTYLE.filter(url => !base.some((b: any) => b.url === url));
  const combined = [...base];
  let ei = 0;
  while (combined.length < 4 && ei < extras.length) {
    combined.push({ url: extras[ei++], altText: product.value?.title ?? "" });
  }
  return combined;
});
const activeImage = computed(() => images.value[activeIdx.value]?.url ?? "");
const filteredOptions = computed(() =>
  (product.value?.options ?? []).filter((o: any) => !(o.values.length === 1 && o.values[0] === "Default Title"))
);
const variants = computed(() => product.value?.variants?.edges?.map((e: any) => e.node) ?? []);
const selectedVariant = computed(() => {
  if (variants.value.length === 1) return variants.value[0];
  return variants.value.find((v: any) =>
    v.selectedOptions.every((o: any) => selectedOptions.value[o.name] === o.value)
  ) ?? null;
});
const selectedVariantId = computed(() => selectedVariant.value?.id ?? null);
const selectedVariantInStock = computed(() => selectedVariant.value?.availableForSale ?? false);
const hasOptions = computed(() => filteredOptions.value.length > 0);
const unselectedOptions = computed(() =>
  filteredOptions.value.filter((o: any) => !selectedOptions.value[o.name]).map((o: any) => o.name)
);
function isValueUnavailable(name: string, value: string) {
  return !variants.value.some((v: any) =>
    v.availableForSale && v.selectedOptions.some((o: any) => o.name === name && o.value === value)
  );
}
function selectOption(name: string, value: string) {
  selectedOptions.value = { ...selectedOptions.value, [name]: value };
}
async function handleAddToCart() {
  if (!selectedVariantId.value) return;
  await addItem(selectedVariantId.value);
  justAdded.value = true;
  setTimeout(() => { justAdded.value = false; }, 1800);
}

useHead({ title: () => product.value ? `${product.value.title} – Mountain Top Creations` : "Product" });


const badges = [
  { icon: "🚚", label: "Free over $75" },
  { icon: "🌿", label: "Sustainably made" },
  { icon: "↩️", label: "Easy returns" },
];
</script>

<style scoped>
.img-fade-enter-active, .img-fade-leave-active { transition: opacity 0.25s ease; }
.img-fade-enter-from, .img-fade-leave-to { opacity: 0; }

.added-enter-active, .added-leave-active { transition: all 0.2s ease; }
.added-enter-from, .added-leave-to { opacity: 0; transform: translateY(6px); }
</style>
