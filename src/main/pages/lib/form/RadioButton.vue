<template>
  <div class="flex items-center px-5 py-3 focus-within-bg">
    <input
      :id="id"
      v-model="selected"
      :name="name"
      :value="value"
      type="radio"
      class="relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-600 checked:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 dark:border-white/10 dark:bg-white/5 dark:checked:border-indigo-500 dark:checked:bg-indigo-500 dark:focus-visible:outline-indigo-500 dark:disabled:border-white/5 dark:disabled:bg-white/10 dark:disabled:before:bg-white/20 forced-colors:appearance-auto forced-colors:before:hidden"
    />
    <label
      :for="id"
      class="ml-3 block text-sm/6 font-medium text-gray-900 dark:text-white"
      >{{ label }}</label
    >
  </div>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  name: { type: String, required: true },
  value: { type: String, required: true },
  label: { type: String, required: true },
});

const selected = defineModel({ type: String, default: "" });
</script>
