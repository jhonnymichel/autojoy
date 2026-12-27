<template>
  <button
    class="inline-flex items-center gap-x-2 rounded-md px-3.5 py-2.5 text-sm font-semibold shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 bg-white text-gray-900! inset-ring inset-ring-gray-300 hover:bg-gray-100"
    :type="type"
    @click="$emit('click')"
  >
    <span
      ><img src="../assets/github-icon.svg" alt="GitHub" width="24px" /></span
    ><span><slot /></span>
  </button>
</template>

<script setup>
import { defineEmits } from "vue";

defineProps({
  type: { type: String, default: "button" },
});
defineEmits(["click"]);
</script>
