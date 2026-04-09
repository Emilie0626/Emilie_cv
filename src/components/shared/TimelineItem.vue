<template>
  <div class="timeline-item">
    <div class="timeline-item__marker">
      <span class="timeline-item__icon">{{ item.icon }}</span>
    </div>
    <div class="timeline-item__content">
      <h4 class="timeline-item__role">{{ td(item.role) }}</h4>
      <p class="timeline-item__org">{{ td(item.org) }}</p>
      <p class="timeline-item__period">{{ td(item.period) }}</p>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'

defineProps({
  item: { type: Object, required: true },
})

const { td } = useI18n()
</script>

<style scoped>
.timeline-item {
  display: flex;
  gap: 20px;
  position: relative;
  padding-bottom: 32px;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 23px;
  top: 48px;
  bottom: 0;
  width: 2px;
  background: var(--color-border);
}

.timeline-item__marker {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  border: 2px solid var(--color-accent);
  border-radius: var(--radius-full);
  font-size: 1.2rem;
  z-index: 1;
}

.timeline-item__content {
  flex: 1;
  padding-top: 4px;
}

.timeline-item__role {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: 4px;
}

[data-theme="light"] .timeline-item__role {
  color: var(--color-primary-dark);
}

.timeline-item__org {
  font-size: 0.88rem;
  color: var(--color-text-secondary);
  margin-bottom: 4px;
  line-height: 1.5;
}

.timeline-item__period {
  font-size: 0.82rem;
  color: var(--color-text-light);
  font-family: var(--font-serif);
  font-style: italic;
}
</style>
