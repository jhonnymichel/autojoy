<template>
  <SectionDivider :heading="h1">Help</SectionDivider>
  <div class="mt-6 space-y-6">
    <ContentCard>
      <template #heading>
        <h3 class="my-0!">
          Joystick is detected by AutoJoy, settings were updated, but game is
          not responding to button presses?
        </h3>
      </template>
      <template #content>
        <div class="flex flex-col gap-4">
          <p class="my-0!">
            1. Most emulators and games need to be restarted after joystick
            settings are updated.
          </p>
          <p class="my-0!">2. You might need to update the emulator.</p>
          <div class="flex items-start gap-4 text-left">
            <p class="my-0! flex-1">
              3. If launching games or emulators through steam, Steam Input must
              be disabled.
            </p>
            <div class="shrink-0">
              <ActionButton
                @click="showSteamInstructions = !showSteamInstructions"
              >
                {{
                  showSteamInstructions ? "Hide Instructions" : "Show Me How"
                }}
              </ActionButton>
            </div>
          </div>
          <HowToAccordion
            :src="disableSteamVideo"
            :open="showSteamInstructions"
          />
        </div>
      </template>
    </ContentCard>
    <ContentCard>
      <template #heading>
        <h3 class="my-0!">Joystick is not detected by AutoJoy?</h3>
      </template>
      <template #content>
        <div class="flex items-start gap-4 text-left">
          <p class="my-0! flex-1">
            If you want AutoJoy to support the joystick you're using, please
            open a feature request on Github.
          </p>
          <div class="shrink-0">
            <GithubButton @click="openFeatureRequestPage()"
              >Request a Feature</GithubButton
            >
          </div>
        </div>
      </template>
    </ContentCard>
    <ContentCard>
      <template #heading>
        <h3 class="my-0!">Want to report a bug?</h3>
      </template>
      <template #content>
        <div class="flex items-start gap-4 text-left">
          <p class="my-0! flex-1">
            Open a bug report on Github including steps to reproduce the issue
            and logs from the app
            {{ platform === "linux" ? "and the joystick backend service" : "" }}
            (see below).
          </p>
          <div class="shrink-0">
            <GithubButton @click="openBugReportPage()"
              >Report a Bug</GithubButton
            >
          </div>
        </div>
      </template>
    </ContentCard>
    <ContentCard>
      <template #heading>
        <h3 class="my-0!">App Logs</h3>
      </template>
      <template #content>
        <div class="flex flex-col gap-4">
          <div class="flex items-start gap-4 text-left">
            <p class="my-0! flex-1">
              The user folder contains a <b>logs.txt</b> file for
              troubleshooting and support. Please provide logs when reporting a
              bug.
            </p>
            <div class="shrink-0">
              <ActionButton @click="openUserFolder()"
                >Open User Folder</ActionButton
              >
            </div>
          </div>
          <div
            v-if="platform === 'linux'"
            class="flex items-start gap-4 text-left"
          >
            <p class="my-0! flex-1">
              On Linux, the joystick backend runs separately from the app, as a
              system service. The logs can be found on the Service Menu.
            </p>
            <div class="shrink-0">
              <ActionButton @click="router.push('/service')"
                >Manage service</ActionButton
              >
            </div>
          </div>
        </div>
      </template>
    </ContentCard>
    <ContentCard>
      <template #heading>
        <h3 class="my-0!">Change bindings</h3>
      </template>
      <template #content>
        <div class="flex items-start gap-4 text-left">
          <p class="my-0! flex-1">
            You can find the joystick bindings in the files inside the
            <b>config-templates</b> folder, located inside the user folder. Exit
            and reopen the app
            <span v-if="platform === 'linux'">
              and the joystick backend service</span
            >
            after editing the files.
          </p>
          <div class="shrink-0">
            <ActionButton @click="openUserFolder()"
              >Open User Folder</ActionButton
            >
          </div>
        </div>
      </template>
    </ContentCard>
    <ContentCard v-if="platform === 'linux'">
      <template #heading>
        <h3 class="my-0!">Uninstalling</h3>
      </template>
      <template #content>
        <div class="flex items-start gap-4 text-left">
          <p class="my-0! flex-1">
            Before deleting the AppImage, uninstall the joystick backend service
            from the Service page, then delete the AppImage file.
          </p>
          <div class="shrink-0">
            <ActionButton @click="router.push('/service')"
              >Manage Service</ActionButton
            >
          </div>
        </div>
      </template>
    </ContentCard>
  </div>
</template>
<script setup>
import ActionButton from "./lib/ActionButton.vue";
import ContentCard from "./lib/ContentCard.vue";
import { useRouter } from "vue-router";
import GithubButton from "./lib/GithubButton.vue";
import { usePlatform } from "./lib/composables";
import { ref } from "vue";
import HowToAccordion from "./lib/HowToAccordion.vue";
import disableSteamVideo from "./assets/disable-steam-input-instructions.mp4";
import SectionDivider from "./lib/SectionDivider.vue";

const router = useRouter();
const platform = usePlatform();
const showSteamInstructions = ref(false);

function openUserFolder() {
  window.autojoy("openUserFolder");
}

function openFeatureRequestPage() {
  window.autojoy(
    "openExternalLink",
    "https://github.com/jhonnymichel/autojoy/issues/new#feature-request",
  );
}

function openBugReportPage() {
  window.autojoy(
    "openExternalLink",
    "https://github.com/jhonnymichel/autojoy/issues/new#bug-report",
  );
}
</script>
