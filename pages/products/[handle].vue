<template>
  <div class="mx-auto max-w-6xl px-4 py-10 lg:px-8">
    <div v-if="pending" class="flex h-96 items-center justify-center">
      <div class="h-10 w-10 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600" />
    </div>

    <div v-else-if="product" class="flex flex-col gap-10 rounded-3xl border border-stone-100 bg-white p-6 shadow-sm md:p-10 lg:flex-row lg:gap-12">
      <!-- Gallery -->
      <div class="w-full lg:w-3/5">
        <div class="relative aspect-square overflow-hidden rounded-2xl bg-stone-50">
          <img :src="activeImage" :alt="product.title" class="h-full w-full object-cover" />
        </div>
        <div v-if="images.length > 1" class="mt-3 grid grid-cols-5 gap-2">
          <button
            v-for="(img, i) in images"
            :key="i"
            @click="activeIdx = i"
            class="aspect-square overflow-hidden rounded-xl border-2 transition"
            :class="activeIdx === i ? 'border-teal-500' : 'border-transparent hover:border-teal-200'"
          >
            <img :src="img.url" :alt="img.altText || product.title" class="h-full w-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Info -->
      <div class="flex w-full flex-col gap-6 lg:w-2/5">
        <div class="border-b border-stone-100 pb-6">
          <h1 class="font-serif text-3xl font-black tracking-tight text-stone-900 lg:text-4xl">{{ product.title }}</h1>
          <div class="mt-3 inline-flex items-center rounded-full bg-teal-50 px-4 py-2">
            <span class="text-lg font-bold text-teal-700">
              ${{ parseFloat(product.priceRange.maxVariantPrice.amount).toFixed(2) }}
            </span>
          </div>
        </div>

        <!-- Variants -->
        <div v-for="option in filteredOptions" :key="option.id">
          <p class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-stone-400">{{ option.name }}</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="value in option.values"
              :key="value"
              @click="selectOption(option.name, value)"
              class="min-w-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition"
              :class="selectedOptions[option.name] === value
                ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
                : 'border-stone-200 bg-white text-stone-700 hover:border-teal-400 hover:text-teal-700'"
            >{{ value }}</button>
          </div>
        </div>

        <!-- Description -->
        <div v-if="product.descriptionHtml" class="border-t border-stone-100 pt-4">
          <p class="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-stone-400">Details</p>
          <div class="prose prose-sm text-stone-600" v-html="product.descriptionHtml" />
        </div>

        <!-- Add to cart -->
        <button
          @click="handleAddToCart"
          :disabled="!selectedVariantId || isLoading"
          class="flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition"
          :class="selectedVariantId
            ? 'bg-teal-600 text-white hover:bg-teal-500 active:scale-[0.98]'
            : 'cursor-not-allowed bg-stone-100 text-stone-400'"
        >
          <Icon name="heroicons:shopping-bag" class="h-4 w-4" />
          {{ isLoading ? 'Adding…' : selectedVariantId ? 'Add to Cart' : 'Select an option' }}
        </button>

        <!-- Trust badges -->
        <div class="grid grid-cols-3 gap-3 border-t border-stone-100 pt-4">
          <div v-for="b in badges" :key="b.label" class="flex flex-col items-center gap-1 text-center">
            <span class="text-xl">{{ b.icon }}</span>
            <span class="text-[10px] font-semibold text-stone-400">{{ b.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="py-20 text-center text-stone-400">Product not found.</div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const handle = computed(() => route.params.handle as string);
const { data: product, pending } = await useFetch(() => `/api/shop/product/${handle.value}`);
const { addItem, isLoading } = useCart();

const activeIdx = ref(0);
const selectedOptions = ref<Record<string, string>>({});

const images = computed(() => {
  const imgs = product.value?.images?.edges?.map((e: any) => e.node) ?? [];
  if (imgs.length > 0) return imgs;
  if (product.value?.featuredImage) return [product.value.featuredImage];
  return [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80", altText: "" }];
});

const activeImage = computed(() => images.value[activeIdx.value]?.url ?? "");

const filteredOptions = computed(() =>
  (product.value?.options ?? []).filter((o: any) => !(o.values.length === 1 && o.values[0] === "Default Title"))
);

const variants = computed(() => product.value?.variants?.edges?.map((e: any) => e.node) ?? []);

const selectedVariantId = computed(() => {
  if (variants.value.length === 1) return variants.value[0]?.id;
  return variants.value.find((v: any) =>
    v.selectedOptions.every((o: any) => selectedOptions.value[o.name] === o.value)
  )?.id;
});

function selectOption(name: string, value: string) {
  selectedOptions.value = { ...selectedOptions.value, [name]: value };
}

async function handleAddToCart() {
  if (!selectedVariantId.value) return;
  await addItem(selectedVariantId.value);
}

useHead({ title: () => product.value?.title ?? "Product" });

const badges = [
  { icon: "🚚", label: "Free shipping over $75" },
  { icon: "🌿", label: "Sustainably made" },
  { icon: "↩️", label: "Easy returns" },
];
</script>
