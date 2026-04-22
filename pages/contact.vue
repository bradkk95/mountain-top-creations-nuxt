<template>
  <div class="bg-white dark:bg-zinc-950">
    <!-- Header -->
    <section class="bg-stone-50 px-6 pt-24 pb-12 text-center dark:bg-zinc-900">
      <p class="text-xs font-bold uppercase tracking-[0.3em] text-teal-500">Get in touch</p>
      <h1 class="mt-3 font-serif text-5xl font-black text-stone-900 dark:text-white">Contact Us</h1>
      <p class="mx-auto mt-4 max-w-md text-base text-stone-500 dark:text-stone-400">Have a question, custom order request, or just want to say hello? We'd love to hear from you.</p>
    </section>

    <section class="mx-auto max-w-5xl px-6 py-16 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-2">
        <!-- Contact info -->
        <div class="space-y-8">
          <div v-for="info in contactInfo" :key="info.label" class="flex gap-4">
            <div class="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-teal-50 text-2xl dark:bg-teal-950">
              {{ info.icon }}
            </div>
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 dark:text-stone-500">{{ info.label }}</p>
              <p class="mt-1 text-sm font-semibold text-stone-700 dark:text-stone-200">{{ info.value }}</p>
            </div>
          </div>

          <div class="rounded-3xl bg-teal-50 p-8 dark:bg-teal-950">
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-500">Custom orders</p>
            <h3 class="mt-2 font-serif text-2xl font-black text-stone-900 dark:text-white">Have a unique idea?</h3>
            <p class="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-400">We love bringing custom designs to life. Whether it's a personalized gift or a bulk order for your group, reach out and let's make something special.</p>
          </div>
        </div>

        <!-- Form -->
        <form @submit.prevent="submit" class="space-y-5 rounded-3xl border border-stone-100 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-zinc-900">
          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">First name</label>
              <input v-model="form.firstName" type="text" required placeholder="Jordan" class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none placeholder:text-stone-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition dark:border-stone-700 dark:bg-zinc-800 dark:text-stone-100 dark:placeholder:text-stone-600 dark:focus:border-teal-500 dark:focus:ring-teal-900" />
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">Last name</label>
              <input v-model="form.lastName" type="text" required placeholder="Smith" class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none placeholder:text-stone-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition dark:border-stone-700 dark:bg-zinc-800 dark:text-stone-100 dark:placeholder:text-stone-600 dark:focus:border-teal-500 dark:focus:ring-teal-900" />
            </div>
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">Email</label>
            <input v-model="form.email" type="email" required placeholder="you@example.com" class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none placeholder:text-stone-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition dark:border-stone-700 dark:bg-zinc-800 dark:text-stone-100 dark:placeholder:text-stone-600 dark:focus:border-teal-500 dark:focus:ring-teal-900" />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">Subject</label>
            <select v-model="form.subject" class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition dark:border-stone-700 dark:bg-zinc-800 dark:text-stone-100 dark:focus:border-teal-500 dark:focus:ring-teal-900">
              <option value="">Select a topic…</option>
              <option>Order question</option>
              <option>Custom order request</option>
              <option>Returns & exchanges</option>
              <option>Wholesale inquiry</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">Message</label>
            <textarea v-model="form.message" rows="5" required placeholder="Tell us what's on your mind…" class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none placeholder:text-stone-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition resize-none dark:border-stone-700 dark:bg-zinc-800 dark:text-stone-100 dark:placeholder:text-stone-600 dark:focus:border-teal-500 dark:focus:ring-teal-900" />
          </div>
          <button
            type="submit"
            :disabled="submitted"
            class="w-full rounded-full py-3.5 text-sm font-bold transition"
            :class="submitted ? 'bg-teal-100 text-teal-600 cursor-default' : 'bg-teal-600 text-white hover:bg-teal-500'"
          >
            {{ submitted ? '✓ Message sent!' : 'Send Message' }}
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: "Contact – Mountain Top Creations" });

const form = reactive({ firstName: "", lastName: "", email: "", subject: "", message: "" });
const submitted = ref(false);

function submit() {
  submitted.value = true;
  Object.assign(form, { firstName: "", lastName: "", email: "", subject: "", message: "" });
}

const contactInfo = [
  { icon: "✉️", label: "Email", value: "hello@mountaintopcreations.com" },
  { icon: "📍", label: "Location", value: "Colorado, United States" },
  { icon: "⏰", label: "Response time", value: "We reply within 1–2 business days" },
];
</script>
