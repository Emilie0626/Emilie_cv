<template>
  <section id="awards" class="section">
    <div class="section__container">
      <SectionHeading section="awards" />
      <div class="awards__grid">
        <AwardCard
          v-for="(award, i) in awards"
          :key="i"
          :award="award"
          class="reveal"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/layout/SectionHeading.vue'
import AwardCard from '@/components/shared/AwardCard.vue'
import { awards } from '@/data/portfolio'
</script>

<style scoped>
.awards__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
  max-width: 900px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .awards__grid {
    grid-template-columns: 1fr;
  }
}
</style>
