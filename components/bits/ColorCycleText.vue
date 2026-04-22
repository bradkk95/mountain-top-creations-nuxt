<template>
  <span ref="el" class="color-cycle-text" :style="style">{{ text }}</span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  text: string;
  delay?: number;
  duration?: number;
}>(), { delay: 0, duration: 4 });

const el = ref<HTMLElement | null>(null);
const visible = ref(false);

onMounted(() => {
  setTimeout(() => { visible.value = true; }, props.delay * 1000 + 50);
});

const style = computed(() => ({
  '--cycle-duration': `${props.duration}s`,
  transform: visible.value ? 'translateY(0)' : 'translateY(110%)',
  opacity: visible.value ? 1 : 0,
  transition: `transform 0.85s cubic-bezier(0.22,1,0.36,1) ${props.delay}s, opacity 0.85s ease ${props.delay}s`,
  display: 'inline-block',
}));
</script>

<style scoped>
.color-cycle-text {
  background: linear-gradient(
    90deg,
    #5ecbba,
    #a3e6b0,
    #67e8f9,
    #2fb3a0,
    #5ecbba
  );
  background-size: 300% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: colorCycle var(--cycle-duration, 4s) linear infinite;
}

@keyframes colorCycle {
  0%   { background-position: 0% center; }
  100% { background-position: 300% center; }
}
</style>
