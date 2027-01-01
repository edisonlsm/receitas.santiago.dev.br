<template>
  <div>
    <span class="block font-bold text-zero-orange px-safe-offset-4 pt-4 pb-0 text-2xl">Todas as Receitas</span>
    <div class="pl-4">
      <ContentDir v-if="navigation" :items="navigation" />
    </div>
  </div>
</template>

<script setup lang="ts">
const { data: navigation, error } = await useAsyncData('recipe-navigation', () =>
  queryCollectionNavigation('recipes')
)

if (error.value) throw error.value
</script>
