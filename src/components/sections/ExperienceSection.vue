<template>
  <section id="experience" class="section">
    <div class="section__container">
      <SectionHeading section="experience" />
      <div class="experience__grid">
        <ProjectCard
          v-for="exp in experiences"
          :key="exp.id"
          :project="exp"
          class="reveal"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/layout/SectionHeading.vue'
import ProjectCard from '@/components/shared/ProjectCard.vue'
import { experiences } from '@/data/portfolio'
</script>

<style scoped>
.experience__grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 720px;
  margin: 0 auto;
}
</style>
