<template>
  <div
    class="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-black/10"
  >
    <nav class="flex flex-1 flex-col">
      <ul role="list" class="flex flex-1 flex-col gap-y-7">
        <li>
          <ul role="list" class="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" class="-mx-2 space-y-1">
                <li v-for="item in navigation" :key="item.to">
                  <RouterLink
                    :to="item.to"
                    :class="[
                      isCurrentRoute(item.to)
                        ? 'bg-gray-50 text-indigo-600 dark:bg-white/5 dark:text-white'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white',
                      'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                    ]"
                  >
                    <component
                      :is="item.icon"
                      :class="[
                        isCurrentRoute(item.to)
                          ? 'text-indigo-600 dark:text-white'
                          : 'text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-white',
                        'size-6 shrink-0',
                      ]"
                      aria-hidden="true"
                    />
                    {{ item.title }}
                  </RouterLink>
                </li>
              </ul>
            </li>
          </ul>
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
import { useRoute } from "vue-router";

const platform = usePlatform();
const route = useRoute();

const isCurrentRoute = (path) => route.path === path;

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
