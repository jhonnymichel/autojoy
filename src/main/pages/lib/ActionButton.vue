<template>
  <button
    class="inline-flex items-center gap-x-2 rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
    :class="{
      'bg-white! text-gray-900! inset-ring inset-ring-gray-300 hover:bg-gray-50! dark:bg-white/10! dark:text-white! dark:shadow-none! dark:inset-ring-white/5! dark:hover:bg-white/20!':
        secondary && !error,
      'bg-red-700/80! text-white! hover:bg-red-700/70! focus-visible:outline-red-700! dark:bg-red-600/80! dark:hover:bg-red-500/80! dark:focus-visible:outline-red-600!':
        error,
      'cursor-progress': loading,
      'cursor-not-allowed opacity-50': disabled || loading,
    }"
    :disabled="disabled || loading"
    :type="type"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
import { defineEmits } from "vue";
defineProps({
  type: { type: String, default: "button" },
  secondary: { type: Boolean, default: false },
  error: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
});
defineEmits(["click"]);
</script>
