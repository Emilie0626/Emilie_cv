<template>
  <section id="about" class="section">
    <div class="section__container">
      <SectionHeading section="about" />
      <div class="about__content reveal">
        <p class="about__text">{{ t('about.p1') }}</p>
        <p class="about__text">{{ t('about.p2') }}</p>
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
.about__content {
  max-width: 720px;
  margin: 0 auto;
}

.about__text {
  font-size: 1.05rem;
  line-height: 1.9;
  color: var(--color-text);
  margin-bottom: 20px;
  font-family: var(--font-serif);
}

.about__text:last-child {
  margin-bottom: 0;
}
</style>
