<template>
  <div class="pl-4 pr-2">
    <div v-for="recipe in recipes" :key="recipe.path">
      <NuxtLink :to="recipe.path" class="hover:underline font-bold text-base"
        exact-active-class="underline text-orange-400">
        {{ recipe.title }}
      </NuxtLink>
    </div>
    <div v-for="directory in directories" :key="directory.path">
      <span class="block my-2 text-gray-500 capitalize text-xl">{{ directory.title }}</span>
      <ContentDir :items="directory.children ?? []" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const props = defineProps<{ items: ContentNavigationItem[] }>()

const directories = computed(() => props.items.filter(item => item.children?.length))
const recipes = computed(() => props.items.filter(item => !item.children?.length))
</script>
