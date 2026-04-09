<template>
  <section id="education" class="section section--alt">
    <div class="section__container">
      <SectionHeading section="education" />
      <div class="edu-card reveal">
        <div class="edu-card__header">
          <h3 class="edu-card__university text-chinese">{{ t('edu.university') }}</h3>
          <UniBadge />
        </div>
        <p class="edu-card__desc">{{ t('edu.985.desc') }}</p>
        <div class="edu-card__details">
          <div class="edu-card__item">
            <span class="edu-card__label">📖</span>
            <span>{{ t('edu.major') }}</span>
          </div>
          <div class="edu-card__item">
            <span class="edu-card__label">🎓</span>
            <span>{{ t('edu.degree') }}</span>
          </div>
          <div class="edu-card__item">
            <span class="edu-card__label">📅</span>
            <span>{{ t('edu.period') }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
import SectionHeading from '@/components/layout/SectionHeading.vue'
import UniBadge from '@/components/shared/UniBadge.vue'

const { t } = useI18n()
</script>

<style scoped>
.edu-card {
  max-width: 640px;
  margin: 0 auto;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 40px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--color-border);
}

.edu-card__header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.edu-card__university {
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
}

[data-theme="light"] .edu-card__university {
  color: var(--color-primary);
}

.edu-card__desc {
  font-size: 0.88rem;
  color: var(--color-text-secondary);
  margin-bottom: 24px;
  font-style: italic;
  font-family: var(--font-serif);
}

.edu-card__details {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.edu-card__item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
  color: var(--color-text);
}

.edu-card__label {
  font-size: 1.1rem;
  width: 28px;
  text-align: center;
}

@media (max-width: 768px) {
  .edu-card {
    padding: 28px 24px;
  }

  .edu-card__university {
    font-size: 1.25rem;
  }
}
</style>
