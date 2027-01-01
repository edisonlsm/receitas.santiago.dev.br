<template>
  <div class="m-safe-offset-6 m-6 lg:m-safe-offset-8">
    <article v-if="recipe" class="prose prose-base lg:prose-lg xl:prose-xl">
      <h1>{{ recipe.title }}</h1>
      <ContentRenderer :value="recipe" />
    </article>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'content' })

const route = useRoute()
const path = route.path.replace(/\/$/, '')
const { data: recipe, error } = await useAsyncData(`recipe:${path}`, () =>
  queryCollection('recipes').path(path).first()
)

if (error.value) throw error.value
if (!recipe.value) {
  throw createError({ statusCode: 404, message: 'Receita não encontrada' })
}

const description = () => recipe.value?.description || 'Receitas Zero Lactose'
useSeoMeta({
  title: () => recipe.value?.title,
  ogTitle: () => recipe.value?.title,
  description,
  ogDescription: description,
})
</script>

<style lang="postcss">
.footnote {
  @apply text-sm text-gray-600;
}
</style>
