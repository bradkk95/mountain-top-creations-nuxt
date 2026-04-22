<template>
  <div class="bg-white dark:bg-zinc-950">
    <section class="bg-stone-50 px-6 pt-24 pb-12 text-center dark:bg-zinc-900">
      <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">Policies</p>
      <h1 class="mt-3 font-serif text-5xl font-black text-stone-900 dark:text-white">Shipping & Returns</h1>
      <p class="mx-auto mt-4 max-w-md text-base text-stone-500 dark:text-stone-400">Straightforward shipping, hassle-free returns. Here's everything you need to know.</p>
    </section>

    <section class="mx-auto max-w-3xl px-6 py-16 lg:px-8 space-y-12">
      <!-- Shipping -->
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Shipping</p>
        <h2 class="mt-2 font-serif text-3xl font-black text-stone-900 dark:text-white">Delivery Options</h2>
        <div class="mt-6 overflow-x-auto rounded-2xl border border-stone-100 shadow-sm dark:border-stone-800">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-teal-50 dark:bg-teal-950">
                <th class="px-5 py-3 text-left text-xs font-bold uppercase tracking-[0.15em] text-teal-700 dark:text-teal-400">Method</th>
                <th class="px-5 py-3 text-left text-xs font-bold uppercase tracking-[0.15em] text-teal-700 dark:text-teal-400">Estimated Time</th>
                <th class="px-5 py-3 text-left text-xs font-bold uppercase tracking-[0.15em] text-teal-700 dark:text-teal-400">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in shippingRows" :key="row[0]" :class="i % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-stone-50/50 dark:bg-zinc-800/50'">
                <td class="px-5 py-3 font-semibold text-stone-800 dark:text-stone-200">{{ row[0] }}</td>
                <td class="px-5 py-3 text-stone-600 dark:text-stone-400">{{ row[1] }}</td>
                <td class="px-5 py-3 text-stone-600 dark:text-stone-400">{{ row[2] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-xs text-stone-400 dark:text-stone-500">Orders are processed within 1–2 business days. Shipping times begin after processing.</p>
      </div>

      <!-- Returns -->
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Returns</p>
        <h2 class="mt-2 font-serif text-3xl font-black text-stone-900 dark:text-white">Return Policy</h2>
        <div class="mt-6 space-y-4">
          <div v-for="item in returnPolicy" :key="item.title" class="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-zinc-900">
            <div class="flex items-start gap-4">
              <span class="text-2xl">{{ item.icon }}</span>
              <div>
                <h3 class="font-bold text-stone-800 dark:text-stone-100">{{ item.title }}</h3>
                <p class="mt-1 text-sm leading-7 text-stone-500 dark:text-stone-400">{{ item.body }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- How to return -->
      <div class="rounded-3xl bg-teal-50 p-8 dark:bg-teal-950">
        <p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-500">How to return</p>
        <h3 class="mt-2 font-serif text-2xl font-black text-stone-900 dark:text-white">3 easy steps</h3>
        <ol class="mt-6 space-y-4">
          <li v-for="(step, i) in steps" :key="step" class="flex items-start gap-4">
            <span class="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">{{ i + 1 }}</span>
            <p class="text-sm leading-7 text-stone-600 dark:text-stone-400">{{ step }}</p>
          </li>
        </ol>
        <NuxtLink to="/contact" class="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-teal-500">
          Start a Return →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: "Shipping & Returns – Mountain Top Creations" });

const shippingRows = [
  ["Standard (US)", "5–7 business days", "Free over $75 / $5.99"],
  ["Expedited (US)", "2–3 business days", "$12.99"],
  ["Overnight (US)", "Next business day", "$24.99"],
  ["Canada", "10–14 business days", "$14.99"],
  ["International", "14–21 business days", "$19.99"],
];

const returnPolicy = [
  { icon: "✅", title: "30-day returns", body: "Return any unworn, unwashed item within 30 days of delivery for a full refund or exchange. Tags must be attached." },
  { icon: "🚫", title: "Final sale", body: "Sale and discounted items are final sale and cannot be returned or exchanged." },
  { icon: "🔄", title: "Exchanges", body: "Need a different size? We'll ship the replacement free of charge as long as the item is in stock." },
  { icon: "💳", title: "Refund timeline", body: "Refunds are issued to your original payment method within 3–5 business days of receiving your return." },
];

const steps = [
  "Email hello@mountaintopcreations.com with your order number and the item(s) you'd like to return.",
  "We'll send you a prepaid return shipping label within 1 business day.",
  "Drop off your package at any USPS location. Once received, your refund is processed within 3–5 business days.",
];
</script>
