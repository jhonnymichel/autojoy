<template>
  <RootLayout v-if="ready">
    <template #sidebar-content>
      <SetupNav v-if="isSetup" />
      <MainNav v-else />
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

<style>
/* .page {
  background: #ddd;
  color: #444;
  height: 100vh;
  display: flex;
  flex-direction: row;
}

.page.setup {
  flex-direction: column;
}

.page.setup main {
  flex: 1;
  overflow: auto;
}

.content {
  max-width: 1200px;
  margin: auto;
  width: calc(100% - 40px);
  padding: 20px;
}

main {
  width: 100%;
  height: 100%;
  overflow: auto;
} */
</style>
