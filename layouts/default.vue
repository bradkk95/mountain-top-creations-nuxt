<template>
  <div class="flex min-h-screen flex-col bg-white dark:bg-zinc-950">
    <LayoutNavbar />
    <main class="flex-1">
      <slot />
    </main>
    <LayoutFooter />
    <CartDrawer />
  </div>
</template>
