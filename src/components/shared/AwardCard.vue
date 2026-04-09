<template>
  <div class="award-card" :style="{ '--accent': color }">
    <p class="award-card__name">{{ td(award.name) }}</p>
    <p class="award-card__year">{{ award.year }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { categoryColors } from '@/data/portfolio'

const props = defineProps({
  award: { type: Object, required: true },
})

const { td } = useI18n()

const color = computed(() => categoryColors[props.award.category] || '#718096')
</script>

<style scoped>
.award-card {
  position: relative;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: 18px 20px 18px 24px;
  border: 1px solid var(--color-border);
  transition: box-shadow var(--transition-medium), transform var(--transition-medium);
  overflow: hidden;
}

.award-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--accent);
}

.award-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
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
