<template>
  <section id="awards" class="section">
    <div class="section__container">
      <SectionHeading section="awards" />
      <div class="awards__groups">
        <div
          v-for="group in groupedAwards"
          :key="group.category"
          class="awards__group reveal"
        >
          <h3 class="awards__group-title">
            <span class="awards__group-dot" :style="{ backgroundColor: group.color }"></span>
            {{ td(group.label) }}
          </h3>
          <div class="awards__grid">
            <AwardCard
              v-for="(award, i) in group.items"
              :key="i"
              :award="award"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import SectionHeading from '@/components/layout/SectionHeading.vue'
import AwardCard from '@/components/shared/AwardCard.vue'
import { awards, categoryLabels, categoryColors } from '@/data/portfolio'
import { useI18n } from '@/composables/useI18n'

const { td } = useI18n()

// Display order of categories
const categoryOrder = ['language', 'translation', 'scholarship', 'academic']

const groupedAwards = computed(() => {
  const groups = {}
  for (const award of awards) {
    if (!groups[award.category]) {
      groups[award.category] = []
    }
    groups[award.category].push(award)
  }
  // Sort items within each group: newer year first
  for (const cat in groups) {
    groups[cat].sort((a, b) => (b.year || '').localeCompare(a.year || ''))
  }
  return categoryOrder
    .filter((cat) => groups[cat])
    .map((cat) => ({
      category: cat,
      label: categoryLabels[cat],
      color: categoryColors[cat],
      items: groups[cat],
    }))
})
</script>

<style scoped>
.awards__groups {
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.awards__group-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 16px;
  padding-left: 4px;
  letter-spacing: 0.04em;
}

.awards__group-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow: 0 0 12px currentColor;
}

.awards__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

@media (max-width: 768px) {
  .awards__grid {
    grid-template-columns: 1fr;
  }
}
</style>
