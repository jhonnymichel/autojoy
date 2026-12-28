<template>
  <RouterLink
    :to="to"
    :class="[
      isCurrent
        ? 'bg-gray-50 text-teal-600 dark:bg-white/5 dark:text-white border border-stone-300 dark:border-transparent'
        : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white border-transparent',
      'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold focus-ring border',
    ]"
  >
    <component
      :is="icon"
      :class="[
        isCurrent
          ? 'text-teal-600 dark:text-white'
          : 'text-gray-400 group-hover:text-teal-600 dark:group-hover:text-white',
        'size-6 shrink-0',
      ]"
      aria-hidden="true"
    />
    {{ title }}
  </RouterLink>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const props = defineProps({
  to: { type: String, required: true },
  title: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
});

const route = useRoute();
const isCurrent = computed(() => route.path === props.to);
</script>
