<template>
  <p class="flex flex-row justify-center items-center gap-2 px-4 py-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
    <span class="block text-[8px]">{{ "\u2726" }}</span>
    <slot />
    <span class="block text-[8px]">{{ "\u2726" }}</span>
  </p>
</template>
