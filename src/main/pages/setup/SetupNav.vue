<template>
  <div
    class="flex w-full justify-between items-center overflow-x-auto border-b border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-black/10"
  >
    <h1>Autojoy Setup</h1>
    <nav>
      <ul role="list" class="gap-2 flex flex-row">
        <li v-for="(item, idx) in navigation" :key="item.to">
          <span class="flex items-center gap-2">
            <NavButton :to="item.to" :title="item.title" :icon="item.icon" />
            <ChevronRightIcon
              v-if="idx < navigation.length - 1"
              class="size-6 text-indigo-600 dark:text-white"
            />
          </span>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import { computed } from "vue";
import {
  CheckCircleIcon,
  ChevronRightIcon,
  Cog8ToothIcon,
  FolderOpenIcon,
  HomeIcon,
} from "@heroicons/vue/16/solid";
import { usePlatform } from "../lib/composables";
import NavButton from "../lib/NavButton.vue";

const platform = usePlatform();

const navigation = computed(() => [
  { title: "Start", to: "/start-setup", icon: HomeIcon },
  { title: "Paths", to: "/paths", icon: FolderOpenIcon },
  ...(platform.value === "linux"
    ? [{ title: "Service", to: "/service", icon: Cog8ToothIcon }]
    : []),
  { title: "Finish", to: "/finish-setup", icon: CheckCircleIcon },
]);
</script>
