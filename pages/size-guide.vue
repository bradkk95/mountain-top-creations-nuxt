<template>
  <div class="bg-white dark:bg-zinc-950">
    <section class="bg-stone-50 px-6 pt-24 pb-12 text-center dark:bg-zinc-900">
      <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">Fit Guide</p>
      <h1 class="mt-3 font-serif text-5xl font-black text-stone-900 dark:text-white">Size Guide</h1>
      <p class="mx-auto mt-4 max-w-md text-base text-stone-500 dark:text-stone-400">Find your perfect fit. All measurements are in inches unless noted.</p>
    </section>

    <section class="mx-auto max-w-4xl px-6 py-16 lg:px-8 space-y-16">
      <!-- How to measure -->
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">How to measure yourself</p>
        <div class="mt-6 grid gap-5 sm:grid-cols-3">
          <div v-for="m in measurements" :key="m.name" class="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-zinc-900">
            <span class="text-2xl">{{ m.icon }}</span>
            <h3 class="mt-3 font-bold text-stone-800 dark:text-stone-100">{{ m.name }}</h3>
            <p class="mt-1 text-xs leading-6 text-stone-500 dark:text-stone-400">{{ m.how }}</p>
          </div>
        </div>
      </div>

      <!-- T-Shirt chart -->
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">T-Shirts</p>
        <h2 class="mt-2 font-serif text-3xl font-black text-stone-900 dark:text-white">Sizing Chart</h2>
        <div class="mt-6 overflow-x-auto rounded-2xl border border-stone-100 shadow-sm dark:border-stone-800">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-teal-50 dark:bg-teal-950">
                <th v-for="col in tshirtCols" :key="col" class="px-5 py-3 text-left text-xs font-bold uppercase tracking-[0.15em] text-teal-700 dark:text-teal-400">{{ col }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in tshirtRows" :key="row[0]" :class="i % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-stone-50/50 dark:bg-zinc-800/50'">
                <td v-for="cell in row" :key="cell" class="px-5 py-3 text-stone-700 font-medium dark:text-stone-300">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Hats -->
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Hats</p>
        <h2 class="mt-2 font-serif text-3xl font-black text-stone-900 dark:text-white">Hat Sizing</h2>
        <div class="mt-6 overflow-x-auto rounded-2xl border border-stone-100 shadow-sm dark:border-stone-800">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-teal-50 dark:bg-teal-950">
                <th v-for="col in hatCols" :key="col" class="px-5 py-3 text-left text-xs font-bold uppercase tracking-[0.15em] text-teal-700 dark:text-teal-400">{{ col }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in hatRows" :key="row[0]" :class="i % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-stone-50/50 dark:bg-zinc-800/50'">
                <td v-for="cell in row" :key="cell" class="px-5 py-3 text-stone-700 font-medium dark:text-stone-300">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-xs text-stone-400 dark:text-stone-500">Most of our hats are one-size-fits-most with an adjustable strap.</p>
      </div>

      <!-- Tips -->
      <div class="rounded-3xl bg-teal-50 p-8 dark:bg-teal-950">
        <p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-500">Fit tips</p>
        <h3 class="mt-2 font-serif text-2xl font-black text-stone-900 dark:text-white">Not sure which size?</h3>
        <ul class="mt-5 space-y-3 text-sm leading-7 text-stone-600 dark:text-stone-400">
          <li class="flex gap-2"><span class="text-teal-500 font-bold">→</span> When between sizes, size up for a relaxed fit or down for a fitted look.</li>
          <li class="flex gap-2"><span class="text-teal-500 font-bold">→</span> Our tees are pre-shrunk but may shrink slightly — wash cold and air dry to minimize.</li>
          <li class="flex gap-2"><span class="text-teal-500 font-bold">→</span> Still not sure? <NuxtLink to="/contact" class="font-semibold text-teal-600 underline underline-offset-4">Contact us</NuxtLink> and we'll help you find the right fit.</li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: "Size Guide – Mountain Top Creations" });

const measurements = [
  { icon: "📏", name: "Chest", how: "Measure around the fullest part of your chest, keeping the tape parallel to the ground." },
  { icon: "📐", name: "Length", how: "Measure from the highest point of the shoulder straight down to the hem." },
  { icon: "🔄", name: "Sleeve", how: "Measure from the center back neck, over the shoulder and down to the wrist." },
];

const tshirtCols = ["Size", "Chest (in)", "Length (in)", "Sleeve (in)"];
const tshirtRows = [
  ["XS", "34–36", "27", "31"],
  ["S", "36–38", "28", "32"],
  ["M", "38–40", "29", "33"],
  ["L", "41–43", "30", "34"],
  ["XL", "44–46", "31", "35"],
  ["2XL", "47–49", "32", "36"],
  ["3XL", "50–52", "33", "37"],
];

const hatCols = ["Size", "Head Circumference (in)", "Head Circumference (cm)"];
const hatRows = [
  ["S/M", "21¼ – 22⅛", "54 – 56"],
  ["M/L", "22½ – 23¼", "57 – 59"],
  ["L/XL", "23⅝ – 24⅜", "60 – 62"],
  ["One Size", "Adjustable", "Adjustable"],
];
</script>
