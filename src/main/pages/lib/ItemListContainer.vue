<template>
  <ul
    role="list"
    :class="[
      'flex gap-4',
      direction === 'vertical' ? 'flex-col' : 'flex-row flex-wrap',
    ]"
  >
    <slot />
  </ul>
</template>

<script setup>
defineProps({
  direction: {
    type: String,
    default: "horizontal",
    validator: (value) => ["horizontal", "vertical"].includes(value),
  },
});
</script>
