<template>
  <div class="bg-white dark:bg-zinc-950">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-teal-950 pt-20 pb-16">
      <img
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800&q=80"
        alt="Mountain landscape"
        class="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-teal-950/50 via-teal-900/40 to-teal-950/80" />
      <BitsAurora />
      <BitsParticleField :count="35" color="255,255,255" :speed="0.3" :max-size="2" />
      <div class="relative mx-auto max-w-3xl px-6 text-center">
        <p class="animate-fade-up text-xs font-bold uppercase tracking-[0.35em] text-teal-400" style="animation-delay:.1s">Our Story</p>
        <h1 class="mt-4 font-serif font-black text-white animate-fade-up" style="font-size:clamp(3rem,7vw,6rem);line-height:.9;animation-delay:.2s">
          Rooted in<br /><BitsColorCycleText text="Nature." :delay="0.5" :duration="5" />
        </h1>
        <p class="mx-auto mt-8 max-w-xl text-lg leading-8 text-teal-100/70 animate-fade-up" style="animation-delay:.4s">
          Mountain Top Creations started with a simple belief — great outdoor clothing should feel as natural as the places you wear it.
        </p>
      </div>
    </section>

    <!-- Mission -->
    <section class="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <div class="grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">Who we are</p>
          <h2 class="mt-3 font-serif text-4xl font-black text-stone-900 lg:text-5xl dark:text-white">Built for the trail. Worn every day.</h2>
          <p class="mt-6 text-base leading-8 text-stone-500 dark:text-stone-400">
            We're a small team of outdoor enthusiasts who believe that the clothes you wear should reflect the values you live by. Every piece we make is designed with intention — from the stitching to the packaging.
          </p>
          <p class="mt-4 text-base leading-8 text-stone-500 dark:text-stone-400">
            We source natural, sustainable fabrics and work with small-batch manufacturers who care as much about quality as we do. No fast fashion. No shortcuts.
          </p>
        </div>
        <div class="overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=80"
            alt="Outdoors lifestyle"
            class="h-full w-full object-cover aspect-[4/3]"
          />
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="bg-stone-50 py-24 dark:bg-zinc-900">
      <div class="mx-auto max-w-5xl px-6 lg:px-8">
        <div class="mb-14 text-center">
          <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">What drives us</p>
          <h2 class="mt-3 font-serif text-4xl font-black text-stone-900 dark:text-white">Our values</h2>
        </div>
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <BitsReveal v-for="(v, i) in values" :key="v.title" :delay="i * 0.08">
            <BitsTiltCard :max="7">
              <BitsSpotlightCard class="h-full rounded-2xl bg-white shadow-sm ring-1 ring-stone-100 transition hover:shadow-md hover:ring-teal-100 dark:bg-zinc-800 dark:ring-stone-700 dark:hover:ring-teal-700">
                <div class="p-7">
                  <span class="text-3xl">{{ v.icon }}</span>
                  <h3 class="mt-4 text-base font-bold text-stone-900 dark:text-white">{{ v.title }}</h3>
                  <p class="mt-2 text-sm leading-7 text-stone-500 dark:text-stone-400">{{ v.body }}</p>
                </div>
              </BitsSpotlightCard>
            </BitsTiltCard>
          </BitsReveal>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <div class="mb-14 text-center">
        <p class="text-xs font-bold uppercase tracking-[0.28em] text-teal-500">The people behind the brand</p>
        <h2 class="mt-3 font-serif text-4xl font-black text-stone-900 dark:text-white">Meet the team</h2>
      </div>
      <div class="grid gap-8 sm:grid-cols-3">
        <div v-for="member in team" :key="member.name" class="text-center">
          <img :src="member.img" :alt="member.name" class="mx-auto h-32 w-32 rounded-full object-cover shadow-md" />
          <h3 class="mt-5 font-bold text-stone-900 dark:text-white">{{ member.name }}</h3>
          <p class="mt-1 text-sm font-semibold text-teal-600 dark:text-teal-400">{{ member.role }}</p>
          <p class="mt-2 text-xs leading-6 text-stone-500 dark:text-stone-400">{{ member.bio }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-teal-600 py-20 text-center">
      <h2 class="font-serif text-4xl font-black text-white">Ready to explore?</h2>
      <p class="mt-3 text-teal-100">Find pieces that carry the same spirit you do.</p>
      <NuxtLink to="/shop" class="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-teal-800 transition hover:bg-teal-50">
        Shop the Collection →
      </NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: "About – Mountain Top Creations" });

const values = [
  { icon: "🌿", title: "Sustainability", body: "We use earth-friendly materials and minimize waste at every step of our process." },
  { icon: "✦", title: "Craftsmanship", body: "Small-batch production means every piece gets the attention to detail it deserves." },
  { icon: "🏔️", title: "Adventure", body: "Designed for people who feel most alive when they're out in the wild." },
  { icon: "🤝", title: "Community", body: "We give back 1% of revenue to trail conservation and outdoor access programs." },
  { icon: "🎨", title: "Originality", body: "Our designs are inspired by the natural world — nothing is generic or mass-produced." },
  { icon: "♻️", title: "Longevity", body: "We build things to last. Quality over quantity, every single time." },
];

const team = [
  { name: "Jordan Riley", role: "Founder & Designer", bio: "Grew up hiking the Rockies. Started MTC to make gear that actually feels like the outdoors.", img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=300&q=80" },
  { name: "Sam Torres", role: "Head of Operations", bio: "Supply chain nerd and sustainability advocate. Makes sure everything ships on time.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80" },
  { name: "Casey Park", role: "Creative Director", bio: "Photographer, trail runner, and the person behind every piece of brand visuals.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
];
</script>
