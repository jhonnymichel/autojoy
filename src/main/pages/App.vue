<template v-if="ready">
  <SetupLayout v-if="isSetup">
    <template #sidebar-content>
      <SetupNav />
    </template>
    <template #main-content><RouterView /></template>
  </SetupLayout>
  <RootLayout v-else>
    <template #sidebar-content>
      <MainNav />
    </template>
    <template #main-content><RouterView /></template>
  </RootLayout>
</template>

<script setup>
import MainNav from "./lib/MainNav.vue";
import { ref, onMounted } from "vue";
import SetupNav from "./setup/SetupNav.vue";
import { useRouter } from "vue-router";
import RootLayout from "./layout/RootLayout.vue";
import SetupLayout from "./layout/SetupLayout.vue";

const isSetup = ref(false);
const ready = ref(false);

const toggleTutorial = async () => {
  const state = await window.autojoy("getStoreState");

  isSetup.value = !state.setupComplete;

  ready.value = true;
};

onMounted(toggleTutorial);
const router = useRouter();
router.afterEach(toggleTutorial);
</script>
