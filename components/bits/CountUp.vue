<template>
  <span ref="el">{{ display }}</span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  to: number;
  duration?: number; // ms
  prefix?: string;
  suffix?: string;
}>(), {
  duration: 1800,
  prefix: "",
  suffix: "",
});

const el = ref<HTMLElement | null>(null);
const current = ref(0);
let started = false;

const display = computed(() => `${props.prefix}${Math.round(current.value)}${props.suffix}`);

function run() {
  const start = performance.now();
  function tick(now: number) {
    const t = Math.min((now - start) / props.duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    current.value = ease * props.to;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

onMounted(() => {
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !started) {
      started = true;
      run();
    }
  }, { threshold: 0.5 });
  if (el.value) obs.observe(el.value);
  onUnmounted(() => obs.disconnect());
});
</script>
