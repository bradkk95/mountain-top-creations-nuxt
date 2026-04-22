<template>
  <canvas ref="canvas" class="pointer-events-none absolute inset-0 h-full w-full" />
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  count?: number;
  color?: string;
  speed?: number;
  minSize?: number;
  maxSize?: number;
}>(), {
  count: 60,
  color: "255,255,255",
  speed: 0.4,
  minSize: 1,
  maxSize: 3,
});

const canvas = ref<HTMLCanvasElement | null>(null);
let raf = 0;

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number; alpha: number;
  alphaDir: number;
}

onMounted(() => {
  const el = canvas.value!;
  const ctx = el.getContext("2d")!;
  let W = 0, H = 0;
  const particles: Particle[] = [];

  function resize() {
    W = el.offsetWidth; H = el.offsetHeight;
    el.width = W; el.height = H;
  }

  function spawn(): Particle {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * props.speed,
      vy: (Math.random() - 0.5) * props.speed - props.speed * 0.3,
      r: props.minSize + Math.random() * (props.maxSize - props.minSize),
      alpha: Math.random() * 0.5 + 0.1,
      alphaDir: (Math.random() > 0.5 ? 1 : -1) * 0.003,
    };
  }

  resize();
  for (let i = 0; i < props.count; i++) particles.push(spawn());
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      p.alpha += p.alphaDir;
      if (p.alpha <= 0.05 || p.alpha >= 0.65) p.alphaDir *= -1;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${props.color},${p.alpha})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  }
  draw();

  onUnmounted(() => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
  });
});
</script>
