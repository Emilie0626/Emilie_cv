<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="header__inner">
      <a href="#hero" class="header__logo text-chinese">{{ locale === 'zh' ? '文榆' : 'Émilie' }}</a>

      <nav class="header__nav" :class="{ 'header__nav--open': menuOpen }">
        <a
          v-for="id in sections"
          :key="id"
          :href="'#' + id"
          class="header__link"
          :class="{ 'header__link--active': activeSection === id }"
          @click="menuOpen = false"
        >
          {{ t('nav.' + id) }}
        </a>
      </nav>

      <div class="header__actions">
        <!-- Language Pill -->
        <div class="lang-pill">
          <button
            v-for="code in locales"
            :key="code"
            class="lang-pill__btn"
            :class="{ 'lang-pill__btn--active': locale === code }"
            @click="setLocale(code)"
          >
            {{ localeNames[code] }}
          </button>
        </div>

        <!-- Theme Toggle -->
        <button class="theme-toggle" @click="toggleTheme" :title="t(theme === 'light' ? 'theme.dark' : 'theme.light')">
          {{ theme === 'light' ? '🌙' : '☀️' }}
        </button>

        <!-- Mobile Menu -->
        <button class="menu-toggle" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Close menu' : 'Open menu'">
          <span class="menu-toggle__bar" :class="{ 'menu-toggle__bar--open': menuOpen }"></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'

const props = defineProps({
  activeSection: { type: String, default: '' },
})

const sections = ['about', 'education', 'experience', 'leadership', 'awards', 'contact']
const { locale, locales, localeNames, t, setLocale } = useI18n()
const { theme, toggleTheme } = useTheme()

const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--header-height);
  transition: background-color var(--transition-medium), box-shadow var(--transition-medium);
}

.header--scrolled {
  background-color: rgba(10, 22, 40, 0.85);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
}

[data-theme="light"] .header--scrolled {
  background-color: rgba(255, 255, 255, 0.9);
}

.header__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header__logo {
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.02em;
}

[data-theme="light"] .header__logo {
  color: var(--color-primary);
}

.header__nav {
  display: flex;
  gap: 8px;
}

.header__link {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}

.header__link:hover {
  color: var(--color-primary);
  background-color: var(--color-bg-alt);
}

.header__link--active {
  color: var(--color-bg);
  background-color: var(--color-primary);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* Language Pill */
.lang-pill {
  display: flex;
  background: var(--color-bg-alt);
  border-radius: var(--radius-full);
  padding: 3px;
}

.lang-pill__btn {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}

.lang-pill__btn--active {
  background: var(--color-primary);
  color: #fff;
}

/* Theme Toggle */
.theme-toggle {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  font-size: 1.1rem;
  transition: background-color var(--transition-fast);
}

.theme-toggle:hover {
  background-color: var(--color-bg-alt);
}

/* Mobile Menu */
.menu-toggle {
  display: none;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  position: relative;
}

.menu-toggle__bar,
.menu-toggle__bar::before,
.menu-toggle__bar::after {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  transition: all var(--transition-fast);
}

.menu-toggle__bar::before,
.menu-toggle__bar::after {
  content: '';
  position: absolute;
}

.menu-toggle__bar::before { top: -6px; left: 8px; }
.menu-toggle__bar::after { top: 6px; left: 8px; }

.menu-toggle__bar--open {
  background: transparent;
}

.menu-toggle__bar--open::before {
  top: 0;
  transform: rotate(45deg);
}

.menu-toggle__bar--open::after {
  top: 0;
  transform: rotate(-45deg);
}

/* Mobile */
@media (max-width: 768px) {
  .header__nav {
    position: fixed;
    top: var(--header-height);
    left: 0;
    right: 0;
    bottom: 0;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    background: var(--color-surface);
    transform: translateX(100%);
    transition: transform var(--transition-medium);
  }

  .header__nav--open {
    transform: translateX(0);
  }

  .header__link {
    font-size: 1.1rem;
    padding: 10px 24px;
  }

  .menu-toggle {
    display: flex;
  }
}
</style>
