<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden">
    <!-- deep glow base -->
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(19,117,106,0.55),transparent)]" />
    <!-- animated blobs -->
    <div class="absolute -left-32 -top-32 h-[900px] w-[900px] rounded-full bg-teal-500/30 blur-[120px] animate-aurora1" />
    <div class="absolute -bottom-40 -right-20 h-[800px] w-[800px] rounded-full bg-emerald-400/25 blur-[130px] animate-aurora2" />
    <div class="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[100px]"
      style="animation: aurora1 18s ease-in-out infinite; animation-delay:-4s" />
    <div class="absolute bottom-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-teal-300/20 blur-[90px]"
      style="animation: aurora2 22s ease-in-out infinite; animation-delay:-9s" />
    <div class="absolute left-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-green-400/15 blur-[80px]"
      style="animation: aurora1 26s ease-in-out infinite; animation-delay:-14s" />
  </div>
</template>
