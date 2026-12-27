<template>
  <div
    class="relative w-full h-48 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 text-center hover:border-gray-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 dark:border-white/15 dark:hover:border-white/25 dark:focus:outline-indigo-500"
  >
    <svg
      class="mx-auto size-12 text-gray-400 dark:text-gray-500"
      stroke="currentColor"
      fill="none"
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        :d="iconPath"
      />
    </svg>
    <span
      class="mt-2 block text-sm font-semibold text-gray-900 dark:text-gray-300"
      ><slot
    /></span>
  </div>
</template>

<script setup>
defineProps({
  // SVG path data, drawn on a 48x48 viewBox
  iconPath: { type: String, required: true },
});
</script>
