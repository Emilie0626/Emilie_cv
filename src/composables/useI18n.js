import { ref, computed } from 'vue'
import { messages } from '../data/i18n'

const STORAGE_KEY = 'portfolio_locale'
const LOCALES = ['zh', 'en', 'fr']
const LOCALE_NAMES = { zh: '中', en: 'EN', fr: 'FR' }
const LOCALE_FULL = { zh: '中文', en: 'English', fr: 'Français' }

function detectLocale() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved && messages[saved]) return saved
  const lang = (navigator.language || navigator.languages?.[0] || 'zh').toLowerCase()
  if (lang.startsWith('zh')) return 'zh'
  if (lang.startsWith('fr')) return 'fr'
  return 'en'
}

const locale = ref(detectLocale())

export function useI18n() {
  function t(key) {
    return messages[locale.value]?.[key] || messages.zh?.[key] || key
  }

  /** Get trilingual text from a data object: { zh, en, fr } */
  function td(obj) {
    if (!obj) return ''
    return obj[locale.value] || obj.zh || ''
  }

  function setLocale(code) {
    if (LOCALES.includes(code)) {
      locale.value = code
      localStorage.setItem(STORAGE_KEY, code)
      document.documentElement.lang = code === 'zh' ? 'zh-CN' : code
    }
  }

  const localeName = computed(() => LOCALE_FULL[locale.value])

  return { locale, locales: LOCALES, localeNames: LOCALE_NAMES, localeName, t, td, setLocale }
}
