<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen">
    <div class="absolute -top-32 left-[10%] h-[700px] w-[700px] rounded-full bg-teal-400/70 blur-[90px] animate-aurora1" />
    <div class="absolute -bottom-20 right-[5%] h-[600px] w-[600px] rounded-full bg-emerald-400/60 blur-[100px] animate-aurora2" />
    <div
      class="absolute top-[20%] left-[40%] h-[500px] w-[500px] rounded-full bg-cyan-300/50 blur-[80px]"
      style="animation: aurora1 14s ease-in-out infinite; animation-delay: 5s"
    />
    <div
      class="absolute top-[50%] right-[30%] h-[350px] w-[350px] rounded-full bg-teal-300/50 blur-[70px]"
      style="animation: aurora2 18s ease-in-out infinite; animation-delay: 8s"
    />
  </div>
</template>
