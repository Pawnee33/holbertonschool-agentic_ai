<script setup> 
import { computed } from "vue";

const props = defineProps({
  href: String,
  variant: { type: String, default: "primary" },
});

const classStyle = computed(() => {
  let classes = "px-4 py-2 font-semibold rounded-md text-violet-50 transition";

  if (props.variant === "primary") {
    classes += " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
  }

  if (props.variant === "secondary") {
    classes += " border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40";
  }

  return classes;
});
</script>

<template>
 <a :class="classStyle" :href="href" target="_blank" rel="noopener noreferrer">
  <slot />
 </a>
</template>
