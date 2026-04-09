<template>
  <section id="hero" class="hero">
    <div class="hero__content">
      <p class="hero__greeting">{{ t('hero.greeting') }}</p>
      <h1 class="hero__name text-chinese">{{ t('hero.name') }}</h1>
      <p class="hero__tagline text-serif">{{ t('hero.tagline') }}</p>
      <p class="hero__subtitle">{{ t('hero.subtitle') }}</p>
      <UniBadge />
    </div>
    <a href="#about" class="hero__scroll" :aria-label="t('hero.scroll')">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
      </svg>
    </a>
  </section>
</template>

<script setup>
import { useI18n } from '@/composables/useI18n'
import UniBadge from '@/components/shared/UniBadge.vue'

const { t } = useI18n()
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 80px 24px;
  position: relative;
  background:
    radial-gradient(ellipse at 30% 20%, rgba(106, 179, 242, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 70% 80%, rgba(201, 168, 76, 0.08) 0%, transparent 50%);
}

[data-theme="light"] .hero {
  background:
    radial-gradient(ellipse at 20% 50%, rgba(26, 54, 93, 0.04) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 50%, rgba(201, 168, 76, 0.04) 0%, transparent 50%);
}

.hero__content {
  animation: slideUp 0.8s ease both;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero__greeting {
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
  letter-spacing: 0.04em;
}

.hero__name {
  font-size: 4rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
  line-height: 1.1;
  text-shadow: 0 0 40px rgba(106, 179, 242, 0.3);
}

[data-theme="light"] .hero__name {
  color: var(--color-primary);
  text-shadow: none;
}

.hero__tagline {
  font-size: 1.25rem;
  color: var(--color-accent);
  margin-bottom: 12px;
  letter-spacing: 0.06em;
}

[data-theme="light"] .hero__tagline {
  color: var(--color-accent-dark);
}

.hero__subtitle {
  font-size: 1rem;
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}

.hero__scroll {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  color: var(--color-text-light);
  animation: bounce 2s ease infinite;
  transition: color var(--transition-fast);
}

.hero__scroll:hover {
  color: var(--color-primary);
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
  40% { transform: translateY(-8px) translateX(-50%); }
  60% { transform: translateY(-4px) translateX(-50%); }
}

@media (max-width: 768px) {
  .hero__name {
    font-size: 2.8rem;
  }

  .hero__tagline {
    font-size: 1.05rem;
  }
}
</style>
