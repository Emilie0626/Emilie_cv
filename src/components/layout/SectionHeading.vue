<template>
  <div class="section-heading">
    <h2 class="section-heading__title" :class="{ 'text-chinese': isChinese }">
      {{ t(titleKey) }}
    </h2>
    <p v-if="keywords.length" class="section-heading__keywords">
      <template v-for="(kw, i) in keywords" :key="i">
        <span>{{ kw }}</span>
        <span v-if="i < keywords.length - 1" class="section-heading__sep">·</span>
      </template>
    </p>
    <div class="section-heading__line"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'

const props = defineProps({
  section: { type: String, required: true },
})

const { locale, t } = useI18n()

const titleKeyMap = {
  about: 'about.title',
  education: 'edu.title',
  experience: 'exp.title',
  leadership: 'lead.title',
  awards: 'award.title',
  contact: 'contact.title',
}

// Section content keywords (2-4 per section, trilingual)
const sectionKeywords = {
  about: {
    zh: ['跨文化交流', '多语言表达', '法语学习'],
    en: ['Cross-cultural', 'Multilingual', 'French Studies'],
    fr: ['Interculturel', 'Multilingue', 'Études françaises'],
  },
  education: {
    zh: ['985工程', '法语专业', '外国语学院'],
    en: ['Project 985', 'French Major', 'Foreign Languages'],
    fr: ['Projet 985', 'Français', 'Langues étrangères'],
  },
  experience: {
    zh: ['Web 开发', 'UI/UX 设计', '内容创作'],
    en: ['Web Development', 'UI/UX Design', 'Content Creation'],
    fr: ['Développement Web', 'Design UI/UX', 'Création de contenu'],
  },
  leadership: {
    zh: ['领导能力', '团队管理', '新闻编辑', '学生工作'],
    en: ['Leadership', 'Team Management', 'Editorial', 'Student Affairs'],
    fr: ['Leadership', 'Gestion d\'équipe', 'Rédaction', 'Vie étudiante'],
  },
  awards: {
    zh: ['翻译竞赛', '语言能力', '学术荣誉', '奖学金'],
    en: ['Translation', 'Language Competitions', 'Academic Honors', 'Scholarships'],
    fr: ['Traduction', 'Concours de langues', 'Honneurs', 'Bourses'],
  },
  contact: {
    zh: ['邮件', '公众号'],
    en: ['Email', 'Official Account'],
    fr: ['E-mail', 'Compte officiel'],
  },
}

const titleKey = computed(() => titleKeyMap[props.section] || '')
const keywords = computed(() => sectionKeywords[props.section]?.[locale.value] || [])
const isChinese = computed(() => locale.value === 'zh')
</script>

<style scoped>
.section-heading {
  text-align: center;
  margin-bottom: 48px;
}

.section-heading__title {
  font-size: 2rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 10px;
  letter-spacing: 0.02em;
}

[data-theme="light"] .section-heading__title {
  color: var(--color-primary);
}

.section-heading__keywords {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  letter-spacing: 0.08em;
  font-family: var(--font-serif);
  font-style: italic;
}

.section-heading__sep {
  margin: 0 8px;
  color: var(--color-accent);
  opacity: 0.7;
}

.section-heading__line {
  width: 48px;
  height: 3px;
  background: linear-gradient(90deg, var(--color-accent), var(--color-accent-light));
  border-radius: 2px;
  margin: 16px auto 0;
}
</style>
