import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    recipes: defineCollection({
      type: 'page',
      source: { include: 'pt-BR/**/*.md', prefix: '/' },
      schema: z.object({
        category: z.string().optional(),
      }),
    }),
  },
})
