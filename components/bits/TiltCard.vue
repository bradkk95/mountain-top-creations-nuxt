<template>
  <div
    ref="el"
    class="tilt-card"
    :style="style"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  max?: number;   // max tilt degrees
  scale?: number; // scale on hover
}>(), {
  max: 10,
  scale: 1.03,
});

const el = ref<HTMLElement | null>(null);
const rx = ref(0);
const ry = ref(0);
const hovering = ref(false);

function onMove(e: MouseEvent) {
  if (!el.value) return;
  const { left, top, width, height } = el.value.getBoundingClientRect();
  const x = (e.clientX - left) / width - 0.5;
  const y = (e.clientY - top) / height - 0.5;
  rx.value = -y * props.max;
  ry.value = x * props.max;
  hovering.value = true;
}

function onLeave() {
  rx.value = 0;
  ry.value = 0;
  hovering.value = false;
}

const style = computed(() => ({
  transform: `perspective(800px) rotateX(${rx.value}deg) rotateY(${ry.value}deg) scale(${hovering.value ? props.scale : 1})`,
  transition: hovering.value ? "transform 0.08s ease-out" : "transform 0.4s ease-out",
  transformStyle: "preserve-3d",
  willChange: "transform",
}));
</script>
