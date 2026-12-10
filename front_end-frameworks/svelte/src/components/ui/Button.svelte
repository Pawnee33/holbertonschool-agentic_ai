<script>
  let { children, href, variant = "primary" } = $props();

  let classStyle = $derived.by(() => {
    let classes =
      "px-4 py-2 font-semibold rounded-md text-violet-50 transition";

    if (variant === "primary") {
      classes +=
        " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
    }

    if (variant === "secondary") {
      classes +=
        " border border-slate-800 bg-slate-950 hover:bg-slate-900 shadow-lg shadow-slate-950/40";
    }
    return classes;
  });
</script>

<a class={classStyle} {href} target="_blank" rel="noopener noreferrer">
  {@render children()}
</a>
