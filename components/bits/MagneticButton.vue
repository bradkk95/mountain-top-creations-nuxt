<template>
  <div
    ref="el"
    class="inline-block"
    @mousemove="onMove"
    @mouseleave="onLeave"
    :style="{ transform: `translate(${x}px, ${y}px)`, transition: moving ? 'transform 0.1s' : 'transform 0.4s cubic-bezier(0.22,1,0.36,1)' }"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
const el = ref<HTMLElement>();
const x = ref(0);
const y = ref(0);
const moving = ref(false);

function onMove(e: MouseEvent) {
  if (!el.value) return;
  const rect = el.value.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  x.value = (e.clientX - cx) * 0.3;
  y.value = (e.clientY - cy) * 0.3;
  moving.value = true;
}

function onLeave() {
  x.value = 0;
  y.value = 0;
  moving.value = false;
}
</script>
