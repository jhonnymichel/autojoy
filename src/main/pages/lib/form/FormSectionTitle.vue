<template>
  <h2
    :id="id ? `${id}-title` : undefined"
    class="text-base/7! font-semibold! text-gray-900! dark:text-white!"
  >
    <slot name="title"></slot>
  </h2>
  <p
    :id="id ? `${id}-description` : undefined"
    class="mt-0! text-sm/6! text-gray-600! dark:text-gray-400! mb-0!"
  >
    <slot name="description"></slot>
  </p>
</template>

<script setup>
defineProps({
  id: { type: String, default: "" },
});
</script>
