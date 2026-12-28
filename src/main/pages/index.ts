import "./index.css";
import { createApp, nextTick } from "vue";
import { createRouter, createWebHashHistory, START_LOCATION } from "vue-router";
import App from "./App.vue";
import IndexPage from "./IndexPage.vue";
import PathsPage from "./PathsPage.vue";
import ServicePage from "./ServicePage.vue";
import EndSetupPage from "./setup/EndSetupPage.vue";
import StartSetupPage from "./setup/StartSetupPage.vue";
import AboutPage from "./AboutPage.vue";
import HelpPage from "./HelpPage.vue";
import type {} from "./types/global.d.ts";

async function start() {
  const platform = await window.autojoy("getPlatform");
  const routes = [
    { path: "/", component: IndexPage },
    { path: "/paths", component: PathsPage },
    { path: "/start-setup", component: StartSetupPage },
    { path: "/finish-setup", component: EndSetupPage },
    ...(platform === "linux"
      ? [{ path: "/service", component: ServicePage }]
      : []),
    { path: "/help", component: HelpPage },
    { path: "/about", component: AboutPage },
  ];

  const router = createRouter({
    history: createWebHashHistory(),
    routes,
  });

  // Move focus to the new page, so keyboard and screen reader users start there
  router.afterEach(async (_to, from, failure) => {
    // skip failed navigations and the app's initial load
    if (failure || from === START_LOCATION) return;
    await nextTick();
    const main = document.querySelector("main");
    main?.focus();
    main?.scrollTo(0, 0);
  });

  createApp(App).use(router).mount("#app");
}

start();
