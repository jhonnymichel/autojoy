<template>
  <div
    class="flex grow flex-col overflow-y-auto border-r border-gray-200 bg-stone-100 p-6 dark:border-white/10 dark:bg-black/10"
  >
    <nav>
      <ul role="list" class="-mx-2 space-y-1">
        <li v-for="item in navigation" :key="item.to">
          <NavButton :to="item.to" :title="item.title" :icon="item.icon" />
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import { computed } from "vue";
import {
  Cog8ToothIcon,
  FolderOpenIcon,
  HomeIcon,
  InformationCircleIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/vue/16/solid";
import { usePlatform } from "./composables";
import NavButton from "./NavButton.vue";

const platform = usePlatform();

const navigation = computed(() => [
  { title: "Dashboard", to: "/", icon: HomeIcon },
  { title: "Paths", to: "/paths", icon: FolderOpenIcon },
  ...(platform.value === "linux"
    ? [{ title: "Service", to: "/service", icon: Cog8ToothIcon }]
    : []),
  { title: "Help", to: "/help", icon: QuestionMarkCircleIcon },
  { title: "About", to: "/about", icon: InformationCircleIcon },
]);
</script>
