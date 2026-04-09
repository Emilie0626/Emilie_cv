<template>
  <div class="award-card">
    <div class="award-card__badge" :style="{ backgroundColor: color }">
      {{ categoryLabel }}
    </div>
    <p class="award-card__name">{{ td(award.name) }}</p>
    <p class="award-card__year">{{ award.year }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { categoryLabels, categoryColors } from '@/data/portfolio'

const props = defineProps({
  award: { type: Object, required: true },
})

const { td } = useI18n()

const categoryLabel = computed(() => td(categoryLabels[props.award.category]))
const color = computed(() => categoryColors[props.award.category] || '#718096')
</script>

<style scoped>
.award-card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: 20px;
  border: 1px solid var(--color-border);
  transition: box-shadow var(--transition-medium), transform var(--transition-medium);
}

.award-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.award-card__badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: var(--radius-full);
  font-size: 0.72rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 10px;
  letter-spacing: 0.04em;
}

.award-card__name {
  font-size: 0.92rem;
  color: var(--color-text);
  line-height: 1.5;
  margin-bottom: 8px;
  font-weight: 500;
}

.award-card__year {
  font-size: 0.8rem;
  color: var(--color-text-light);
  font-family: var(--font-serif);
}
</style>
