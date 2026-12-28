<template>
  <div>
    <h2
      class="text-base/7! font-semibold! text-gray-900! dark:text-white! mb-0!"
    >
      <slot name="title"></slot>
    </h2>
    <div class="flex items-start gap-2.5 text-left">
      <p
        class="flex-2 mt-0! text-sm/6! text-gray-600! dark:text-gray-400! mb-0!"
      >
        <slot name="text"></slot>
      </p>
      <div :class="useCols ? 'flex-1' : 'flex-none'">
        <slot name="action"></slot>
      </div>
    </div>
  </div>
</template>
<script setup>
defineProps({
  useCols: {
    type: Boolean,
    default: false,
  },
});
</script>
