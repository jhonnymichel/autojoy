<template>
  <div class="flex items-center">
    <div
      class="w-full border-t border-gray-300 dark:border-white/15"
      aria-hidden="true"
    ></div>
    <div class="relative flex justify-center">
      <component
        :is="heading"
        class="whitespace-nowrap px-3 text-base font-semibold text-gray-900 dark:bg-gray-900 dark:text-white"
      >
        <slot />
      </component>
    </div>
    <div
      class="w-full border-t border-gray-300 dark:border-white/15"
      aria-hidden="true"
    ></div>
  </div>
</template>

<script setup>
defineProps({
  heading: {
    type: /** @type {import("vue").PropType<"h1" | "h2" | "h3" | "h4" | "h5" | "h6">} */ (
      String
    ),
    default: "h1",
  },
});
</script>
