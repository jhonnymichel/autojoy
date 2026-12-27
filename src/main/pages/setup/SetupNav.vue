<template>
  <nav class="menubar">
    <h1>Setup Wizard</h1>
    <ul>
      <li>
        <RouterLink to="/start-setup" active-class="active">
          <span>Start</span>
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/paths" active-class="active">
          <span>Paths</span>
        </RouterLink>
      </li>
      <li v-if="platform === 'linux'">
        <RouterLink to="/service" active-class="active">
          <span>Service</span>
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/finish-setup" active-class="active">
          <span>Finish</span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { onMounted, ref } from "vue";

const platform = ref("");

onMounted(async () => {
  platform.value = await window.autojoy("getPlatform");
});
</script>
