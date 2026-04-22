<template>
  <div class="bg-white dark:bg-zinc-950">
    <section class="bg-stone-50 px-6 pt-24 pb-12 text-center dark:bg-zinc-900">
      <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">Help Center</p>
      <h1 class="mt-3 font-serif text-5xl font-black text-stone-900 dark:text-white">FAQs</h1>
      <p class="mx-auto mt-4 max-w-md text-base text-stone-500 dark:text-stone-400">Everything you need to know about our products and process.</p>
    </section>

    <section class="mx-auto max-w-3xl px-6 py-16 lg:px-8">
      <div v-for="(group, gi) in faqGroups" :key="group.title" :class="gi > 0 && 'mt-14'">
        <p class="mb-6 text-xs font-bold uppercase tracking-[0.28em] text-teal-500">{{ group.title }}</p>
        <div class="space-y-3">
          <div
            v-for="item in group.items"
            :key="item.q"
            class="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm dark:border-stone-800 dark:bg-zinc-900"
          >
            <button
              @click="toggle(item.q)"
              class="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <span class="text-sm font-bold text-stone-800 dark:text-stone-100">{{ item.q }}</span>
              <svg
                class="h-4 w-4 flex-none text-stone-400 transition-transform duration-200 dark:text-stone-500"
                :class="open === item.q && 'rotate-180'"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div v-if="open === item.q" class="border-t border-stone-100 px-6 py-4 dark:border-stone-800">
              <p class="text-sm leading-7 text-stone-500 dark:text-stone-400">{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-16 rounded-3xl bg-teal-50 p-8 text-center dark:bg-teal-950">
        <p class="font-serif text-2xl font-black text-stone-900 dark:text-white">Still have questions?</p>
        <p class="mt-2 text-sm text-stone-500 dark:text-stone-400">Our team is always happy to help.</p>
        <NuxtLink to="/contact" class="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-teal-500">
          Contact Us →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: "FAQ – Mountain Top Creations" });

const open = ref<string | null>(null);
function toggle(q: string) { open.value = open.value === q ? null : q; }

const faqGroups = [
  {
    title: "Orders & Shipping",
    items: [
      { q: "How long does shipping take?", a: "Standard shipping takes 5–7 business days. Expedited options (2–3 days) are available at checkout. Free standard shipping on orders over $75." },
      { q: "Do you ship internationally?", a: "Yes! We ship to Canada, the UK, Australia, and most of Europe. International shipping typically takes 10–14 business days." },
      { q: "Can I track my order?", a: "Absolutely. You'll receive a tracking number via email as soon as your order ships." },
      { q: "Can I change or cancel my order?", a: "Orders can be modified or cancelled within 2 hours of placing them. After that, we begin processing and can't guarantee changes." },
    ],
  },
  {
    title: "Returns & Exchanges",
    items: [
      { q: "What is your return policy?", a: "We accept returns within 30 days of delivery for unworn, unwashed items with original tags attached. Sale items are final sale." },
      { q: "How do I start a return or exchange?", a: "Email us at hello@mountaintopcreations.com with your order number and reason. We'll send a prepaid return label within 1 business day." },
      { q: "When will I get my refund?", a: "Refunds are processed within 3–5 business days of us receiving your return. It may take an additional 3–5 days to appear on your statement." },
    ],
  },
  {
    title: "Products & Sizing",
    items: [
      { q: "How do I find my size?", a: "Check our Size Guide page for detailed measurements. When in doubt between sizes, we recommend sizing up for a relaxed fit." },
      { q: "Are your products true to size?", a: "Yes — our garments are cut to standard US sizing. All product pages include size-specific measurements." },
      { q: "How should I care for my garments?", a: "Machine wash cold, tumble dry low. Avoid bleach and fabric softener to preserve the natural fibers and print quality." },
      { q: "Do you offer custom or bulk orders?", a: "Yes! We love custom projects. Reach out through our contact page with your vision and quantity needs." },
    ],
  },
];
</script>
