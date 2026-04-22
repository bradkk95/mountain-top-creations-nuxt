<template>
  <div
    ref="el"
    class="spotlight-card"
    :style="cardStyle"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  color?: string;
  size?: number;  // px radius of spotlight
}>(), {
  color: "rgba(47,179,160,0.15)",
  size: 280,
});

const el = ref<HTMLElement | null>(null);
const x = ref(50);
const y = ref(50);
const hovering = ref(false);

function onMove(e: MouseEvent) {
  if (!el.value) return;
  const rect = el.value.getBoundingClientRect();
  x.value = ((e.clientX - rect.left) / rect.width) * 100;
  y.value = ((e.clientY - rect.top) / rect.height) * 100;
  hovering.value = true;
}

function onLeave() {
  hovering.value = false;
}

const cardStyle = computed(() => ({
  "--x": `${x.value}%`,
  "--y": `${y.value}%`,
  "--color": props.color,
  "--size": `${props.size}px`,
  "--opacity": hovering.value ? "1" : "0",
}));
</script>

<style scoped>
.spotlight-card {
  position: relative;
  overflow: hidden;
}
.spotlight-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(var(--size) circle at var(--x) var(--y), var(--color), transparent 70%);
  opacity: var(--opacity);
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 0;
}
.spotlight-card > * {
  position: relative;
  z-index: 1;
}
</style>
