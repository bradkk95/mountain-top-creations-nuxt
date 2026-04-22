<template>
  <div class="flex min-h-screen flex-col">
    <LayoutNavbar />
    <main class="flex-1">
      <slot />
    </main>
    <LayoutFooter />
    <CartDrawer />
  </div>
</template>
