<template>
  <footer class="flex-none bg-zero-orange-light bg-opacity-60 text-white font-bold py-2 px-safe-offset-2 flex justify-between items-center">
    <span class="text-sm">© Edison Santiago</span>
    <div class="flex space-x-3 items-center">
      <a v-for="network in socialNetworks" :href="network.url" :key="network.name"
        target="_blank" rel="noopener noreferrer" :aria-label="network.name"
        class="h-6 flex items-center text-white hover:text-black fill-current [&>svg]:size-6"
        v-html="network.icon" />
    </div>
  </footer>
</template>

<script setup lang="ts">
import githubIcon from '../assets/icons/github.svg?raw'
import blueskyIcon from '../assets/icons/bluesky.svg?raw'
import xIcon from '../assets/icons/x.svg?raw'

const socialNetworks = [
  {
    name: "GitHub",
    icon: githubIcon,
    url: "https://github.com/edisonlsm/receitas.santiago.dev.br"
  },
  {
    name: "Bluesky",
    icon: blueskyIcon,
    url: "https://bsky.app/profile/edison.santiago.dev"
  },
  {
    name: "X",
    icon: xIcon,
    url: "https://x.com/edisonlsm"
  },
]
</script>
