<template>
  <div class="bg-white dark:bg-zinc-950">

    <!-- ═══ HERO ═══ -->
    <section class="relative min-h-[92vh] overflow-hidden bg-teal-950 pt-16">
      <img
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1800&q=85"
        alt="Forest"
        class="absolute inset-0 h-full w-full object-cover opacity-35 scale-105"
        style="animation: heroZoom 18s ease-in-out infinite alternate"
      />
      <BitsAurora />
      <BitsParticleField :count="55" color="255,255,255" :speed="0.35" />

      <!-- vignette -->
      <div class="absolute inset-0 bg-gradient-to-b from-teal-950/30 via-transparent to-teal-950/90" />

      <!-- pill badge -->
      <div class="absolute left-1/2 top-24 z-20 -translate-x-1/2 animate-fade-up">
        <span class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur-md">
          <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" />
          New Collection · Spring 2025
        </span>
      </div>

      <!-- headline -->
      <div class="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
        <div class="overflow-hidden">
          <p class="animate-fade-up text-xs font-bold uppercase tracking-[0.35em] text-teal-300/80" style="animation-delay:.1s">
            Mountain Top Creations
          </p>
        </div>

        <h1 class="mt-5 font-serif font-black leading-[0.88] tracking-tight text-white" style="font-size:clamp(4rem,11vw,10rem)">
          <BitsSplitText text="Wear the" :delay="0.15" :stagger="0.1" />
          <br />
          <BitsColorCycleText text="Wild." :delay="0.5" :duration="4" />
        </h1>

        <p class="mt-7 max-w-md text-base leading-relaxed text-white/70 sm:text-lg animate-fade-up" style="animation-delay:.95s">
          Nature-inspired apparel for those who feel most alive outdoors.
        </p>

        <div class="mt-9 flex flex-wrap items-center justify-center gap-3 animate-fade-up" style="animation-delay:1.15s">
          <BitsMagneticButton>
            <NuxtLink to="/shop" class="inline-flex h-12 items-center gap-2 rounded-full bg-teal-400 px-8 text-sm font-bold text-teal-950 shadow-lg shadow-teal-900/40 transition hover:bg-teal-300 hover:shadow-teal-400/30">
              Shop Now
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </NuxtLink>
          </BitsMagneticButton>
          <BitsMagneticButton>
            <NuxtLink to="/about" class="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/8 px-8 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white/40 hover:bg-white/15">
              Our Story
            </NuxtLink>
          </BitsMagneticButton>
        </div>
      </div>

      <!-- scroll indicator -->
      <div class="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 animate-float flex flex-col items-center gap-2">
        <span class="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">Scroll</span>
        <div class="h-10 w-5 rounded-full border border-white/30 p-1">
          <div class="mx-auto h-2 w-0.5 rounded-full bg-white/60" style="animation:scrollDot 1.8s ease-in-out infinite" />
        </div>
      </div>
    </section>

    <!-- ═══ MARQUEE ═══ -->
    <div class="overflow-hidden border-y border-stone-200 bg-stone-50 py-3.5 dark:border-stone-800 dark:bg-zinc-900">
      <div class="flex animate-marquee whitespace-nowrap">
        <span v-for="i in 8" :key="i" class="mx-8 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-stone-500 dark:text-stone-600">
          <span class="h-1 w-1 rounded-full bg-teal-400" />
          Free shipping over $75
          <span class="h-1 w-1 rounded-full bg-teal-400" />
          Sustainably made
          <span class="h-1 w-1 rounded-full bg-teal-400" />
          Custom orders welcome
          <span class="h-1 w-1 rounded-full bg-teal-400" />
          New drops every season
        </span>
      </div>
    </div>

    <!-- ═══ STATS ═══ -->
    <section class="relative overflow-hidden bg-teal-900 py-20">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_110%,rgba(47,179,160,0.35),transparent)]" />
      <div class="relative mx-auto max-w-5xl px-6 lg:px-8">
        <div class="grid grid-cols-2 gap-px bg-teal-800/60 sm:grid-cols-4 rounded-2xl overflow-hidden">
          <BitsReveal v-for="s in stats" :key="s.label" class="bg-teal-900 px-8 py-10 text-center">
            <p class="font-serif text-4xl font-black text-white lg:text-5xl">
              <BitsCountUp :to="s.value" :suffix="s.suffix" :duration="1800" />
            </p>
            <p class="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">{{ s.label }}</p>
          </BitsReveal>
        </div>
      </div>
    </section>

    <!-- ═══ COLLECTIONS ═══ -->
    <section class="mx-auto max-w-7xl px-6 py-24 lg:px-8 bg-white dark:bg-zinc-950">
      <BitsReveal class="mb-12">
        <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">Shop by category</p>
        <h2 class="mt-2 font-serif text-5xl font-black tracking-tight text-stone-900 lg:text-6xl dark:text-white">Collections</h2>
      </BitsReveal>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        <!-- Big left card -->
        <BitsReveal class="lg:row-span-2">
          <NuxtLink to="/shop?collection=t-shirts" class="group relative flex h-full min-h-[400px] overflow-hidden rounded-3xl lg:min-h-[600px]">
            <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80" alt="T-Shirts" class="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div class="relative mt-auto p-8">
              <span class="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">Collection</span>
              <h3 class="mt-3 font-serif text-4xl font-black text-white">T-Shirts</h3>
              <p class="mt-2 text-sm text-white/70">Everyday wear, built to last</p>
              <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition group-hover:gap-3">Shop now <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4-4 4M21 12H3"/></svg></span>
            </div>
          </NuxtLink>
        </BitsReveal>

        <!-- Top right -->
        <BitsReveal :delay="0.1">
          <NuxtLink to="/shop?collection=hats" class="group relative flex h-64 overflow-hidden rounded-3xl lg:h-auto lg:min-h-[285px]">
            <img src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700&q=80" alt="Hats" class="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div class="relative mt-auto p-6">
              <h3 class="font-serif text-3xl font-black text-white">Hats</h3>
              <span class="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 transition group-hover:gap-2.5">Shop now →</span>
            </div>
          </NuxtLink>
        </BitsReveal>

        <!-- Bottom right — CTA card -->
        <BitsReveal :delay="0.2">
          <NuxtLink to="/shop" class="group flex h-64 flex-col items-start justify-between overflow-hidden rounded-3xl bg-teal-600 p-8 lg:h-auto lg:min-h-[285px] transition hover:bg-teal-500">
            <span class="text-3xl">🌿</span>
            <div>
              <h3 class="font-serif text-3xl font-black text-white">Shop All</h3>
              <p class="mt-2 text-sm text-teal-100/80">Browse the full collection</p>
              <span class="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 text-xs font-bold text-white transition group-hover:bg-white/20">
                View all →
              </span>
            </div>
          </NuxtLink>
        </BitsReveal>
      </div>
    </section>

    <!-- ═══ NEW ARRIVALS ═══ -->
    <section class="bg-stone-50 py-24 dark:bg-zinc-900">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <BitsReveal class="mb-12 flex items-end justify-between">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">Fresh drops</p>
            <h2 class="mt-2 font-serif text-5xl font-black tracking-tight text-stone-900 lg:text-6xl dark:text-white">New Arrivals</h2>
          </div>
          <NuxtLink to="/shop" class="hidden items-center gap-1.5 rounded-full border border-stone-200 bg-white px-5 py-2.5 text-xs font-bold text-stone-600 transition hover:border-teal-300 hover:text-teal-700 sm:flex dark:border-stone-700 dark:bg-zinc-800 dark:text-stone-300 dark:hover:border-teal-500 dark:hover:text-teal-400">
            View all →
          </NuxtLink>
        </BitsReveal>

        <div v-if="pending" class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          <div v-for="i in 6" :key="i" class="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-zinc-800">
            <div class="aspect-[3/4] animate-pulse bg-stone-100 dark:bg-stone-700" />
            <div class="space-y-2 p-4">
              <div class="h-4 w-3/4 animate-pulse rounded-full bg-stone-100 dark:bg-stone-700" />
              <div class="h-3 w-1/3 animate-pulse rounded-full bg-stone-100 dark:bg-stone-700" />
            </div>
          </div>
        </div>
        <div v-else class="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          <BitsReveal v-for="(p, i) in products" :key="p.handle" :delay="(i % 3) * 0.07">
            <ProductCard :product="p" :index="i" />
          </BitsReveal>
        </div>
      </div>
    </section>

    <!-- ═══ FULL-BLEED FEATURE STRIP ═══ -->
    <section class="relative overflow-hidden bg-stone-900 py-28">
      <img
        src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1800&q=75"
        alt="Nature"
        class="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <BitsParticleField :count="35" color="47,179,160" :speed="0.25" :max-size="2" />
      <div class="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-2 lg:items-center">
          <BitsReveal>
            <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-400">Why Mountain Top</p>
            <h2 class="mt-3 font-serif text-5xl font-black leading-tight text-white lg:text-6xl">
              Made differently.<br /><span class="text-teal-400">On purpose.</span>
            </h2>
            <p class="mt-6 max-w-md text-base leading-8 text-stone-400">
              We believe what you wear should reflect what you value. Every fiber, every stitch — chosen with intention.
            </p>
            <NuxtLink to="/about" class="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-teal-500 px-7 text-sm font-bold text-white transition hover:bg-teal-400">
              Our story →
            </NuxtLink>
          </BitsReveal>

          <div class="grid gap-4 sm:grid-cols-2">
            <BitsReveal v-for="(f, i) in features" :key="f.title" :delay="i * 0.1" :class="i === 2 && 'sm:col-span-2 lg:col-span-1'">
              <BitsTiltCard :max="6">
                <BitsSpotlightCard color="rgba(47,179,160,0.12)" class="rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm">
                  <div class="p-6">
                    <span class="text-3xl">{{ f.emoji }}</span>
                    <h3 class="mt-4 text-base font-bold text-white">{{ f.title }}</h3>
                    <p class="mt-1.5 text-sm leading-6 text-stone-400">{{ f.body }}</p>
                  </div>
                </BitsSpotlightCard>
              </BitsTiltCard>
            </BitsReveal>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ TESTIMONIAL / BRAND QUOTE ═══ -->
    <section class="bg-white py-24 dark:bg-zinc-950">
      <div class="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <BitsReveal>
          <div class="mb-8 flex justify-center">
            <span class="inline-flex gap-0.5 text-teal-400 text-xl">★★★★★</span>
          </div>
          <blockquote class="font-serif text-3xl font-black italic leading-tight text-stone-900 lg:text-4xl dark:text-white">
            "The most comfortable hiking shirt I've owned. Wore it for a week straight on the PCT."
          </blockquote>
          <p class="mt-6 text-sm font-semibold text-stone-400 dark:text-stone-500">— Alex M., Colorado</p>
        </BitsReveal>
      </div>
    </section>

    <!-- ═══ BRAND BANNER ═══ -->
    <section class="relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80"
        alt="Mountain landscape"
        class="absolute inset-0 h-full w-full object-cover"
        style="animation: heroZoom 24s ease-in-out infinite alternate"
      />
      <div class="absolute inset-0 bg-gradient-to-br from-teal-950/90 via-teal-900/80 to-emerald-950/90" />
      <BitsParticleField :count="30" color="94,203,186" :speed="0.2" />
      <div class="relative mx-auto max-w-2xl px-6 py-36 text-center lg:px-8">
        <BitsReveal>
          <div class="mb-6 flex justify-center">
            <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-500/20 backdrop-blur-sm ring-1 ring-teal-400/30">
              <svg viewBox="0 0 48 40" class="h-8 w-8 fill-teal-300">
                <path d="M24 8L40 38H8L24 8Z" />
                <path d="M36 18L46 38H26L36 18Z" opacity="0.5" />
              </svg>
            </div>
          </div>
          <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-400">Our Mission</p>
          <h2 class="mt-4 font-serif text-5xl font-black tracking-tight text-white lg:text-6xl">
            Rooted in nature.<br />Built for the trail.
          </h2>
          <p class="mx-auto mt-6 max-w-md text-base leading-8 text-teal-100/70">
            Mountain Top Creations started with a simple belief — great outdoor clothing should feel as natural as the places you wear it.
          </p>
          <div class="mt-10 flex flex-wrap justify-center gap-3">
            <BitsMagneticButton>
              <NuxtLink to="/shop" class="inline-flex h-12 items-center rounded-full bg-teal-400 px-8 text-sm font-bold text-teal-950 transition hover:bg-teal-300">
                Shop the Collection
              </NuxtLink>
            </BitsMagneticButton>
            <NuxtLink to="/about" class="inline-flex h-12 items-center rounded-full border border-white/25 px-8 text-sm font-bold text-white transition hover:bg-white/10">
              Our Story
            </NuxtLink>
          </div>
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

const stats = [
  { value: 500, suffix: "+", label: "Happy Customers" },
  { value: 12, suffix: "", label: "Collections" },
  { value: 100, suffix: "%", label: "Sustainable" },
  { value: 5, suffix: "★", label: "Avg Rating" },
];

const features = [
  { emoji: "🌿", title: "Natural Materials", body: "Sustainably sourced, earth-friendly fabrics built for real life." },
  { emoji: "✦", title: "Handcrafted Quality", body: "Small-batch production means every piece is made with care." },
  { emoji: "🎨", title: "Custom Orders", body: "Have a vision? We love bringing one-of-a-kind ideas to life." },
  { emoji: "♻️", title: "Built to Last", body: "Quality over quantity — we make things you'll wear for years." },
];
</script>

<style>
@keyframes heroZoom {
  from { transform: scale(1.05); }
  to   { transform: scale(1.15); }
}
@keyframes scrollDot {
  0%, 100% { transform: translateY(0); opacity: 1; }
  80% { transform: translateY(14px); opacity: 0; }
}
</style>
