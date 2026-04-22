<template>
  <span class="shiny-text" :style="cssVars">
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  speed?: number; // seconds for one cycle
  color?: string; // highlight colour
}>(), {
  speed: 2.5,
  color: "#5ecbba",
});

const cssVars = computed(() => ({
  "--shiny-speed": `${props.speed}s`,
  "--shiny-color": props.color,
}));
</script>

<style scoped>
.shiny-text {
  position: relative;
  display: inline-block;
  background: linear-gradient(
    90deg,
    currentColor 0%,
    currentColor 30%,
    var(--shiny-color) 50%,
    currentColor 70%,
    currentColor 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shiny-sweep var(--shiny-speed) linear infinite;
}

@keyframes shiny-sweep {
  from { background-position: 100% center; }
  to   { background-position: -100% center; }
}
</style>
