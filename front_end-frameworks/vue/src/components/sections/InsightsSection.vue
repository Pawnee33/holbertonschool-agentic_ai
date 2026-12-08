<script setup>
import { ref, onMounted } from "vue";
import SectionBadge from "@/components/ui/SectionBadge.vue";
import SectionTitle from "@/components/ui/SectionTitle.vue";
import InsightCard from "@/components/cards/InsightCard.vue";
import getInsights from "@/services/insightsService.js";

const insights = ref([]);
const error = ref("");

async function loadInsights() {
  try {
    const dataInsights = await getInsights();
    insights.value = dataInsights;
  } catch (catchError) {
    error.value = "Can't load insights.";
    console.error(catchError);
  }
}

onMounted(loadInsights);
</script>

<template>
  <section id="insights-section"
    class="scroll-mt-24 relative pb-24 flex flex-col justify-center items-center bg-black overflow-hidden">
    <div class="relative max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge>Insights</SectionBadge>

      <SectionTitle highlight="Through real-world scenes">
        Explore Agentic AI
      </SectionTitle>

      <div class="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <p v-if="error" class="text-sm text-slate-500">{{ error }}</p>
        <template v-else>
          <InsightCard v-for="(insight, index) in insights" :key="insight.title" :insight="insight" :index="index" />
        </template>
      </div>
    </div>
  </section>
</template>
