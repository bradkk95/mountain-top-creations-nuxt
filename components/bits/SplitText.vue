<template>
  <span :aria-label="text">
    <span
      v-for="(word, wi) in words"
      :key="wi"
      class="inline-block overflow-hidden"
    >
      <span
        class="inline-block transition-all duration-700"
        :style="{
          transform: visible ? 'translateY(0)' : 'translateY(110%)',
          opacity: visible ? 1 : 0,
          transitionDelay: `${delay + wi * stagger}s`,
          transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)',
        }"
      >{{ word }}</span>
      <span v-if="wi < words.length - 1" class="inline-block">&nbsp;</span>
    </span>
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  text: string;
  delay?: number;
  stagger?: number;
}>(), { delay: 0, stagger: 0.1 });

const words = computed(() => props.text.split(" "));
const el = ref<HTMLElement>();
const visible = ref(false);

onMounted(() => {
  setTimeout(() => { visible.value = true; }, 50);
});
</script>
