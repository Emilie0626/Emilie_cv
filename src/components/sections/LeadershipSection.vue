<template>
  <section id="leadership" class="section section--alt">
    <div class="section__container">
      <SectionHeading section="leadership" />
      <div class="leadership__timeline reveal">
        <TimelineItem
          v-for="(item, i) in leadership"
          :key="i"
          :item="item"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/layout/SectionHeading.vue'
import TimelineItem from '@/components/shared/TimelineItem.vue'
import { leadership } from '@/data/portfolio'
</script>

<style scoped>
.leadership__timeline {
  max-width: 640px;
  margin: 0 auto;
}
</style>
