<template>
  <section id="contact" class="section section--alt">
    <div class="section__container">
      <SectionHeading section="contact" />
      <div class="contact__content reveal">
        <p class="contact__cta text-serif">{{ t('contact.cta') }}</p>
        <div class="contact__links">
          <a href="mailto:1550649191@qq.com" class="contact__item">
            <span class="contact__icon">✉️</span>
            <span>1550649191@qq.com</span>
          </a>
          <div class="contact__item">
            <span class="contact__icon">💬</span>
            <span>{{ t('contact.wechat') }}：小榆成长日记</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
import SectionHeading from '@/components/layout/SectionHeading.vue'

const { t } = useI18n()
</script>

<style scoped>
.contact__content {
  text-align: center;
  max-width: 560px;
  margin: 0 auto;
}

.contact__cta {
  font-size: 1.15rem;
  color: var(--color-text-secondary);
  margin-bottom: 32px;
  font-style: italic;
}

.contact__links {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
}

.contact__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 28px;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  font-size: 0.95rem;
  color: var(--color-text);
  transition: all var(--transition-medium);
  min-width: 280px;
  justify-content: center;
}

a.contact__item:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
  border-color: var(--color-accent);
}

.contact__icon {
  font-size: 1.2rem;
}
</style>
