<template>
  <div
    ref="el"
    class="transition-all duration-700"
    :style="{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(32px)',
      transitionDelay: `${delay}s`,
      transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)',
    }"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ delay?: number }>(), { delay: 0 });
const el = ref<HTMLElement>();
const visible = ref(false);

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) { visible.value = true; observer.disconnect(); } },
    { rootMargin: "-60px" },
  );
  if (el.value) observer.observe(el.value);
});
</script>
