<template>
  <div class="project-card">
    <div class="project-card__icon">{{ project.icon }}</div>
    <div class="project-card__body">
      <h3 class="project-card__title">{{ td(project.title) }}</h3>
      <p class="project-card__org">{{ td(project.org) }}</p>
      <p class="project-card__desc">{{ td(project.description) }}</p>
      <div class="project-card__tags">
        <span v-for="tag in tags" :key="tag" class="project-card__tag">{{ tag }}</span>
      </div>
      <a v-if="project.link" :href="project.link" target="_blank" rel="noopener" class="project-card__link">
        {{ locale === 'zh' ? '查看项目 →' : locale === 'fr' ? 'Voir le projet →' : 'View Project →' }}
      </a>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'

const props = defineProps({
  project: { type: Object, required: true },
})

const { locale, td } = useI18n()

const tags = computed(() => {
  const t = props.project.tags
  if (Array.isArray(t)) return t
  if (t && typeof t === 'object') return t[locale.value] || t.zh || []
  return []
})
</script>

<style scoped>
.project-card {
  display: flex;
  gap: 20px;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
  transition: box-shadow var(--transition-medium), transform var(--transition-medium);
}

.project-card:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-2px);
}

.project-card__icon {
  font-size: 2rem;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-alt);
  border-radius: var(--radius-md);
}

.project-card__body {
  flex: 1;
  min-width: 0;
}

.project-card__title {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: 4px;
}

[data-theme="light"] .project-card__title {
  color: var(--color-primary-dark);
}

.project-card__org {
  font-size: 0.85rem;
  color: var(--color-text-light);
  margin-bottom: 10px;
}

.project-card__desc {
  font-size: 0.92rem;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 12px;
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.project-card__tag {
  padding: 3px 10px;
  background: var(--color-bg-alt);
  color: var(--color-text-secondary);
  border-radius: var(--radius-full);
  font-size: 0.76rem;
  font-weight: 500;
}

.project-card__link {
  display: inline-block;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-accent-dark);
  transition: color var(--transition-fast);
}

[data-theme="dark"] .project-card__link {
  color: var(--color-accent);
}

.project-card__link:hover {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .project-card {
    flex-direction: column;
    gap: 12px;
    padding: 20px;
  }

  .project-card__icon {
    width: 40px;
    height: 40px;
    font-size: 1.5rem;
  }
}
</style>
