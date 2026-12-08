<script setup>
import { computed } from "vue";

const props = defineProps({
  highlight: String,
  size: { type: String, default: "default" },
});

const classTitle = computed(() => {
  let classes = "max-w-4xl text-slate-50 font-black tracking-tight leading-none";

  if (props.size === "default") {
    classes += " text-4xl md:text-5xl";
  }

  if (props.size === "large") {
    classes += " text-5xl md:text-7xl";
  }

  return classes;
});
</script>

<template>
  <h2 :class="classTitle">
    <slot />

    <span v-if="highlight" class="block text-violet-300">
      {{ highlight }}
    </span>
  </h2>
</template>
