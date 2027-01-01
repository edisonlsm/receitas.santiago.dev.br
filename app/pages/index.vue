<template>
  <div />
</template>

<script setup lang="ts">
const { data: recipes, error } = await useAsyncData('recipe-paths', () =>
  queryCollection('recipes').select('path').all()
)

if (error.value) throw error.value

onMounted(() => {
  const paths = recipes.value ?? []
  const recipe = paths[Math.floor(Math.random() * paths.length)]
  return navigateTo(recipe?.path ?? '/menu', { replace: true })
})
</script>
