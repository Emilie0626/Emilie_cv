<template>
  <div class="badge" :title="t('edu.985.desc')">
    <span class="badge__icon">🎓</span>
    <span class="badge__label">{{ t('edu.985') }}</span>
  </div>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #fff;
  border-radius: var(--radius-full);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: help;
  transition: transform var(--transition-fast);
}

.badge:hover {
  transform: scale(1.05);
}

.badge__icon {
  font-size: 0.9rem;
}
</style>
