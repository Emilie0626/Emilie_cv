<template>
  <!-- Stars background -->
  <div class="stars-bg" ref="starsRef"></div>

  <AppHeader :activeSection="activeSection" />
  <main>
    <router-view />
  </main>
  <AppFooter />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { useScrollSpy } from '@/composables/useScrollSpy'
import { useTheme } from '@/composables/useTheme'

useTheme()

const starsRef = ref(null)

const { activeSection } = useScrollSpy([
  'hero', 'about', 'education', 'experience', 'leadership', 'awards', 'contact'
])

onMounted(() => {
  // Generate stars
  if (starsRef.value) {
    const count = 80
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div')
      star.classList.add('star')
      const size = Math.random() * 3 + 1
      star.style.width = `${size}px`
      star.style.height = `${size}px`
      star.style.left = `${Math.random() * 100}%`
      star.style.top = `${Math.random() * 100}%`
      star.style.setProperty('--duration', `${Math.random() * 4 + 2}s`)
      star.style.setProperty('--delay', `${Math.random() * 5}s`)
      starsRef.value.appendChild(star)
    }
  }

  // Scroll reveal observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    { threshold: 0.1 }
  )

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

  const mutationObs = new MutationObserver(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => observer.observe(el))
  })
  mutationObs.observe(document.body, { childList: true, subtree: true })
})
</script>

<style>
main {
  min-height: 100vh;
  position: relative;
  z-index: 1;
}
</style>
