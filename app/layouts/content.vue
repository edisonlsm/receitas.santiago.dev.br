<template>
  <div class="overflow-hidden h-dvh flex flex-col">
    <Header />
    <div class="grow flex max-h-screen overflow-y-hidden">
      <!-- FIXED DESKTOP MENU -->
      <!-- SHOWS FROM LG AND ABOVE -->
      <div class="shrink-0 lg:static lg:w-auto hidden lg:block overflow-y-auto border-sidebar-divider border-r">
        <TableOfContents />
      </div>
      <div class="grow overflow-y-scroll">
        <slot />
      </div>
    </div>
    <Footer class="hidden lg:flex" />
  </div>
</template>