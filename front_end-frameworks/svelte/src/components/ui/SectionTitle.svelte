<script>
  let { children, highlight, size = "default" } = $props();

  let classTitle = $derived.by(() => {
    let classes =
      "max-w-4xl text-slate-50 font-black tracking-tight leading-none";

    if (size === "default") {
      classes += " text-4xl md:text-5xl";
    }

    if (size === "large") {
      classes += " text-5xl md:text-7xl";
    }
    return classes;
  });
</script>

<h2 class={classTitle}>
  {@render children()}

  {#if highlight}
    <span class="block text-violet-300">
      {highlight}
    </span>
  {/if}
</h2>
