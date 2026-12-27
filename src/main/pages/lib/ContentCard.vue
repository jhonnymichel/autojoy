<template>
  <div
    class="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm dark:divide-white/10 dark:bg-gray-800/50 dark:shadow-none dark:outline dark:-outline-offset-1 dark:outline-white/10"
  >
    <div v-if="$slots.heading" class="px-4 py-5 sm:px-6">
      <slot name="heading" />
    </div>
    <div class="px-4 py-5 sm:p-6">
      <slot name="content" />
    </div>
  </div>
</template>
