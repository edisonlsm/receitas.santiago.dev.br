<template>
  <a href="/menu">Ver todas as receitas</a>
</template>

<script setup lang="ts">
const { data: recipes, error } = await useAsyncData('recipe-paths', () =>
  queryCollection('recipes').select('path').all()
)

if (error.value) throw error.value

const paths = recipes.value?.map(recipe => recipe.path) ?? []

if (import.meta.server) {
  // Pick on each visit, before Nuxt hydrates the static homepage.
  const destinations = JSON.stringify(paths).replaceAll('<', '\\u003c')
  useHead({
    script: [{
      tagPriority: 'critical',
      textContent: `{
        const paths = ${destinations};
        location.replace(paths[Math.floor(Math.random() * paths.length)] ?? '/menu');
      }`,
    }],
  })
} else if (!useNuxtApp().isHydrating) {
  // Client-side navigation to / does not reload the document.
  onMounted(() => navigateTo(paths[Math.floor(Math.random() * paths.length)] ?? '/menu', { replace: true }))
}
</script>
