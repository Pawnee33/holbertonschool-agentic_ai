<script setup>
import TheHeader from "@/components/layout/TheHeader.vue";
import HeroSection from "@/components/sections/HeroSection.vue";
import AboutSection from "@/components/sections/AboutSection.vue";
import FeaturesSection from "@/components/sections/FeaturesSection.vue";
import InsightsSection from "@/components/sections/InsightsSection.vue";
import ContactSection from "@/components/sections/ContactSection.vue";
import TheFooter from "@/components/layout/TheFooter.vue";
</script>

<template>
  <TheHeader />

  <main>
    <HeroSection />
    <AboutSection />
    <FeaturesSection />
    <InsightsSection />
    <ContactSection />
  </main>

  <TheFooter />
</template>
