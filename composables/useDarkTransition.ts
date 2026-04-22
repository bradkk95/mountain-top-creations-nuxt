export function useDarkTransition() {
  const colorMode = useColorMode();
  const isDark = computed(() => colorMode.value === "dark");

  async function toggle(event: MouseEvent) {
    const x = event.clientX;
    const y = event.clientY;
    const next = isDark.value ? "light" : "dark";

    if (!document.startViewTransition) {
      colorMode.preference = next;
      return;
    }

    // Clip from brand-900 (dark) or brand-50 (light) depending on direction
    const transition = document.startViewTransition(() => {
      colorMode.preference = next;
    });

    await transition.ready;

    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${radius}px at ${x}px ${y}px)`,
    ];

    document.documentElement.animate(
      { clipPath: isDark.value ? [...clipPath].reverse() : clipPath },
      {
        duration: 500,
        easing: "ease-in-out",
        pseudoElement: isDark.value ? "::view-transition-old(root)" : "::view-transition-new(root)",
      },
    );
  }

  return { isDark, toggle };
}
