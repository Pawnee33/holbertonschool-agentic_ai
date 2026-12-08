<script setup>
defineProps({ href: String, label: String, iconName: String });
</script>

<template>
  <a class="flex flex-row justify-center items-center w-8 h-8 rounded-md bg-slate-950 hover:bg-violet-500 border border-slate-800 shadow-xl shadow-slate-950/40 hover:shadow-violet-500/40 transition" :href="href" target="_blank" rel="noopener noreferrer" :aria-label="label">
    <i :class="iconName"></i>
  </a>
</template>
