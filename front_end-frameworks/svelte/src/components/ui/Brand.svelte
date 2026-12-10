<script>
  import { BrainCircuit } from "@lucide/svelte";

  let { href = "#top" } = $props();
</script>

<a class="flex flex-row justify-center items-center gap-2" {href}>
  <div
    class="w-7 h-7 flex flex-row justify-center items-center text-xs font-black bg-violet-500 rounded-lg shadow-lg shadow-violet-500/40"
  >
    <BrainCircuit class="w-4 h-4" color="white" />
  </div>
  <span class="text-white text-sm font-bold">Agentic AI</span>
</a>
