<script setup>
import SectionBadge from "@/components/ui/SectionBadge.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
import StatCard from "@/components/cards/StatCard.vue";
import statsarea from "@/data/statsarea.js";
</script>

<template>
  <section id="hero-section"
    class="relative pt-36 pb-24 flex flex-col justify-center items-center border-b border-slate-900 bg-slate-950 overflow-hidden">
    <div class="absolute inset-0 hero-background"></div>
    <div class="absolute inset-0 hero-linear-background bg-size-[72px_72px] opacity-30"></div>
    <div class="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-black"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]"></div>

    <div class="relative w-full max-w-6xl mx-auto px-6 flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge>The future of coding</SectionBadge>

      <h1 class="text-5xl md:text-7xl text-slate-50 font-black tracking-tight leading-none">
        Build smarter workflows
        <span class="block text-violet-300">with Agentic AI</span>
      </h1>

      <p class="max-w-2xl text-sm md:text-base text-slate-300">
        Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with
        intelligent automation.
      </p>

      <div class="flex flex-col mt-8 sm:flex-row justify-center items-center gap-4">
        <BaseButton href="https://www.holbertonschool.fr/">
          Start learning with Holberton School →
        </BaseButton>

        <BaseButton href="https://www.holbertonschool.fr/methodologie" variant="secondary">
          Methodology
        </BaseButton>

      </div>

      <div class="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <StatCard v-for="statarea in statsarea" :key="statarea.title" :value="statarea.value" :title="statarea.title" />
      </div>
    </div>
  </section>
</template>
