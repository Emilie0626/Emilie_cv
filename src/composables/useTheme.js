import { ref, watchEffect } from 'vue'

const STORAGE_KEY = 'portfolio_theme'

function detectTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) return saved
  // Default to dark (deep blue starry theme)
  return 'dark'
}

const theme = ref(detectTheme())

export function useTheme() {
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme.value)
    localStorage.setItem(STORAGE_KEY, theme.value)
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  watchEffect(applyTheme)

  return { theme, toggleTheme }
}
