<template>
  <footer class="footer">
    <div class="footer__inner">
      <p class="footer__text">{{ t('footer.made') }}</p>
      <p class="footer__trilingual">{{ t('footer.trilingual') }}</p>
      <p class="footer__copy">&copy; {{ year }}</p>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  padding: 40px 24px;
  text-align: center;
  border-top: 1px solid var(--color-border);
}

.footer__inner {
  max-width: var(--max-width);
  margin: 0 auto;
}

.footer__text {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.footer__trilingual {
  font-size: 0.82rem;
  color: var(--color-text-light);
  letter-spacing: 0.08em;
  margin-bottom: 8px;
}

.footer__copy {
  font-size: 0.8rem;
  color: var(--color-text-light);
}
</style>
