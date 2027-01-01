<template>
  <div
    :class="[
      'rounded-md dark:outline p-4 shadow-sm dark:shadow-none',
      {
        'bg-yellow-50 dark:bg-yellow-500/10 dark:outline-yellow-500/15':
          level === 'warning',
        'bg-red-50 dark:bg-red-500/15 dark:outline-red-500/25':
          level === 'danger',
        'bg-green-50 dark:bg-green-500/10 dark:outline dark:outline-green-500/20':
          level === 'success',
        'bg-blue-50 dark:bg-blue-500/10 dark:outline dark:outline-blue-500/20':
          level === 'info',
      },
    ]"
  >
    <div class="flex">
      <div class="shrink-0">
        <ExclamationTriangleIcon
          v-if="level === 'warning'"
          class="size-5 text-yellow-400 dark:text-yellow-300"
          aria-hidden="true"
        />
        <XCircleIcon
          v-if="level === 'danger'"
          class="size-5 text-red-400"
          aria-hidden="true"
        />
        <CheckCircleIcon
          v-if="level === 'success'"
          class="size-5 text-green-400"
          aria-hidden="true"
        />
        <InformationCircleIcon
          v-if="level === 'info'"
          class="size-5 text-blue-400"
          aria-hidden="true"
        />
      </div>
      <div class="ml-3">
        <h3
          :class="[
            'text-sm!',
            {
              'text-yellow-800! dark:text-yellow-100!': level === 'warning',
              'text-red-800! dark:text-red-200!': level === 'danger',
              'text-green-800! dark:text-green-200!': level === 'success',
              'text-blue-800! dark:text-blue-200!': level === 'info',
            },
          ]"
        >
          <slot name="title"></slot>
        </h3>
        <div
          :class="[
            'mt-2! text-sm! space-y-4',
            {
              'text-yellow-700! dark:text-yellow-100/80!': level === 'warning',
              'text-red-700! dark:text-red-200/80!': level === 'danger',
              'text-green-700! dark:text-green-200/85!': level === 'success',
              'text-blue-700! dark:text-blue-300!': level === 'info',
            },
          ]"
        >
          <slot name="content"></slot>
        </div>
        <div v-if="actions.length > 0" class="mt-4">
          <div class="-mx-2 -my-1.5 flex">
            <button
              v-for="(action, index) in actions"
              :key="index"
              type="button"
              :class="[
                'rounded-md px-2 py-1.5 text-sm font-bold focus-ring dark:bg-transparent dark:hover:bg-white/10',
                { 'ml-3': index > 0 },
                {
                  'bg-green-50 text-green-800 hover:bg-green-100 [--focus-ring-color:var(--color-green-600)] dark:text-green-200 dark:[--focus-ring-color:var(--color-green-500)]':
                    level === 'success',
                  'bg-yellow-50 text-yellow-800 hover:bg-yellow-100 [--focus-ring-color:var(--color-yellow-600)] dark:text-yellow-100 dark:[--focus-ring-color:var(--color-yellow-500)]':
                    level === 'warning',
                  'bg-red-50 text-red-800 hover:bg-red-100 [--focus-ring-color:var(--color-red-600)] dark:text-red-200 dark:[--focus-ring-color:var(--color-red-500)]':
                    level === 'danger',
                  'bg-blue-50 text-blue-800 hover:bg-blue-100 [--focus-ring-color:var(--color-blue-600)] dark:text-blue-200 dark:[--focus-ring-color:var(--color-blue-500)]':
                    level === 'info',
                },
              ]"
              @click="action.onClick"
            >
              {{ action.text }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <div>
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
import {
  CheckCircleIcon,
  InformationCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/vue/16/solid";

defineProps({
  level: {
    default: "info",
    type: String,
    validator: (value) =>
      ["info", "warning", "danger", "success"].includes(value),
  },
  // [{ text: string, onClick: () => void }]
  actions: { type: Array, default: () => [] },
});
</script>
