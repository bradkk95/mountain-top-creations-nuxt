<template>
  <div>
    <!-- HERO -->
    <section class="relative h-[92vh] min-h-[560px] overflow-hidden bg-teal-950">
      <img
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1800&q=85"
        alt="Forest backdrop"
        class="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <BitsAurora />
      <div class="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-transparent to-black/80" />

      <!-- Badge -->
      <div class="absolute left-1/2 top-10 z-20 -translate-x-1/2">
        <span class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm animate-fade-up">
          <span class="h-1.5 w-1.5 rounded-full bg-teal-300 animate-pulse" />
          New Collection · Spring 2025
        </span>
      </div>

      <!-- Copy -->
      <div class="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
        <h1 class="font-serif text-6xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[9rem]">
          <BitsSplitText text="Wear the" :delay="0.1" :stagger="0.12" />
          <br />
          <BitsSplitText text="Wild." :delay="0.45" :stagger="0.1" class="text-teal-300" />
        </h1>
        <p class="mt-6 max-w-md text-base leading-7 text-white/80 sm:text-lg animate-fade-up" style="animation-delay:0.9s">
          Nature-inspired apparel crafted for those who feel most alive outdoors.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-3 animate-fade-up" style="animation-delay:1.1s">
          <BitsMagneticButton>
            <NuxtLink to="/shop" class="rounded-full bg-teal-400 px-8 py-3.5 text-sm font-bold text-teal-950 transition hover:bg-teal-300">
              Shop Now
            </NuxtLink>
          </BitsMagneticButton>
          <BitsMagneticButton>
            <NuxtLink to="/shop" class="rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20">
              Explore Collections
            </NuxtLink>
          </BitsMagneticButton>
        </div>
      </div>

      <!-- Scroll cue -->
      <div class="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 animate-float">
        <div class="flex h-10 w-6 justify-center rounded-full border-2 border-white/40 pt-1.5">
          <div class="h-2 w-0.5 rounded-full bg-white/70" />
        </div>
      </div>
    </section>

    <!-- MARQUEE -->
    <div class="overflow-hidden border-y border-teal-100 bg-teal-50 py-4">
      <div class="flex animate-marquee whitespace-nowrap">
        <span v-for="i in 6" :key="i" class="mx-10 text-xs font-bold uppercase tracking-[0.25em] text-teal-700">
          Free shipping over $75 &nbsp;·&nbsp; Sustainably made &nbsp;·&nbsp; Custom orders welcome &nbsp;·&nbsp; New drops every season &nbsp;·&nbsp;
        </span>
      </div>
    </div>

    <!-- COLLECTIONS -->
    <section class="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <BitsReveal>
        <div class="mb-12">
          <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Shop by category</p>
          <h2 class="mt-2 font-serif text-4xl font-black tracking-tight text-stone-900 lg:text-5xl">Collections</h2>
        </div>
      </BitsReveal>
      <div class="grid gap-5 sm:grid-cols-2">
        <BitsReveal v-for="(col, i) in collections" :key="col.slug" :delay="i * 0.1">
          <NuxtLink :to="`/shop/${col.slug}`" class="group relative block aspect-[4/3] overflow-hidden rounded-3xl">
            <img :src="col.img" :alt="col.label" class="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div class="absolute bottom-0 left-0 p-7">
              <h3 class="font-serif text-3xl font-black text-white">{{ col.label }}</h3>
              <span class="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition group-hover:gap-2.5 group-hover:text-teal-300">
                Shop now →
              </span>
            </div>
          </NuxtLink>
        </BitsReveal>
      </div>
    </section>

    <!-- PRODUCT GRID -->
    <section class="bg-stone-50 py-24">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <BitsReveal>
          <div class="mb-12 flex items-end justify-between">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Fresh drops</p>
              <h2 class="mt-2 font-serif text-4xl font-black tracking-tight text-stone-900 lg:text-5xl">New Arrivals</h2>
            </div>
            <NuxtLink to="/shop" class="hidden items-center gap-1 text-sm font-semibold text-teal-700 underline-offset-4 hover:underline sm:flex">
              View all →
            </NuxtLink>
          </div>
        </BitsReveal>
        <div v-if="pending" class="grid grid-cols-2 gap-5 lg:grid-cols-3">
          <div v-for="i in 6" :key="i" class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100">
            <div class="aspect-[3/4] animate-pulse bg-stone-100" />
            <div class="space-y-2 p-4">
              <div class="h-4 w-3/4 animate-pulse rounded-full bg-stone-100" />
              <div class="h-3 w-1/3 animate-pulse rounded-full bg-stone-100" />
            </div>
          </div>
        </div>
        <div v-else class="grid grid-cols-2 gap-5 lg:grid-cols-3">
          <BitsReveal v-for="(p, i) in products" :key="p.handle" :delay="(i % 3) * 0.08">
            <ProductCard :product="p" :index="i" />
          </BitsReveal>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section class="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <BitsReveal>
        <div class="mb-14 text-center">
          <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Why Mountain Top</p>
          <h2 class="mt-3 font-serif text-4xl font-black tracking-tight text-stone-900 lg:text-5xl">
            Made differently.<br /><span class="text-teal-600">On purpose.</span>
          </h2>
        </div>
      </BitsReveal>
      <div class="grid gap-6 sm:grid-cols-3">
        <BitsReveal v-for="(f, i) in features" :key="f.title" :delay="i * 0.1">
          <div class="group rounded-3xl border border-stone-100 bg-white p-8 shadow-sm transition hover:border-teal-100 hover:shadow-md">
            <span class="text-4xl">{{ f.emoji }}</span>
            <h3 class="mt-5 text-lg font-bold text-stone-900">{{ f.title }}</h3>
            <p class="mt-2 text-sm leading-7 text-stone-500">{{ f.body }}</p>
          </div>
        </BitsReveal>
      </div>
    </section>

    <!-- BRAND BANNER -->
    <section class="relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80"
        alt="Mountain landscape"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-teal-900/80" />
      <div class="relative mx-auto max-w-3xl px-6 py-32 text-center lg:px-8">
        <BitsReveal>
          <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-300">Our story</p>
          <h2 class="mt-4 font-serif text-5xl font-black tracking-tight text-white lg:text-6xl">
            Rooted in nature.<br />Built for the trail.
          </h2>
          <p class="mx-auto mt-6 max-w-xl text-base leading-8 text-teal-100/80">
            Mountain Top Creations started with a simple belief — great outdoor clothing should feel as natural as the places you wear it.
          </p>
          <NuxtLink to="/about" class="mt-10 inline-flex items-center gap-2 rounded-full border border-teal-300/50 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-teal-900">
            Learn our story
          </NuxtLink>
        </BitsReveal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: products, pending } = await useFetch("/api/shop/products", {
  query: { sort: "CREATED_AT" },
  transform: (data: any[]) => data.slice(0, 6),
});

const collections = [
  { slug: "t-shirts", label: "T-Shirts", img: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=900&q=80" },
  { slug: "hats", label: "Hats", img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900&q=80" },
];

const features = [
  { emoji: "🌿", title: "Natural Materials", body: "Sustainably sourced, earth-friendly fabrics built for real life outdoors." },
  { emoji: "✦", title: "Handcrafted Quality", body: "Small-batch production so every piece gets the care it deserves." },
  { emoji: "🎨", title: "Custom Orders", body: "Have an idea? We love bringing one-of-a-kind visions to life." },
];
</script>
