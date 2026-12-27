<template>
  <div class="space-y-4">
    <SectionDivider heading="h1">Connected Joysticks</SectionDivider>
    <div
      v-if="props.joysticks.length === 0"
      class="relative w-full h-52 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 text-center hover:border-gray-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 dark:border-white/15 dark:hover:border-white/25 dark:focus:outline-indigo-500"
    >
      <svg
        class="mx-auto size-12 text-gray-400 dark:text-gray-500"
        stroke="currentColor"
        fill="none"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M29.6 10.4C30.4 9.8 31 9.5 31.8 9.5C34.8 9.5 37.9 11.2 39.1 13.8C41.6 19 44.2 25.5 44.2 30.7C44.2 34.9 41.4 37.8 38.6 37.8C37.9 37.8 37.3 37.6 36.7 37L31.4 31.8C31.1 31.5 30.8 31.4 30.4 31.4L17.3 31.4C16.8 31.4 16.5 31.5 16.2 31.8L10.9 37C10.3 37.6 9.8 37.8 9 37.8C6.3 37.8 3.4 34.9 3.4 30.7C3.4 25.5 6 19 8.5 13.8C9.8 11.2 12.8 9.5 15.9 9.5C16.7 9.5 17.3 9.8 18 10.4ZM12 4l24 40"
        />
      </svg>
      <span
        class="mt-2 block text-sm font-semibold text-gray-900 dark:text-gray-300"
        >No joystick connected.</span
      >
    </div>
    <ItemListContainer v-else class="justify-center">
      <ItemList
        v-for="(joystick, index) in props.joysticks"
        :key="index"
        :title="getName(joystick)"
        class="relative w-[calc((100%-3rem)/4)] min-w-36 max-w-56"
      >
        <img :src="`../assets/${getIcon(joystick)}`" />
        <BadgeElement
          v-if="getBadge(joystick)"
          color="indigo"
          class="absolute top-2 left-2"
          :title="getBadge(joystick).title"
        >
          {{ getBadge(joystick).label }}
        </BadgeElement>
        <div class="absolute inset-x-2 bottom-2 flex justify-center">
          <BadgeElement class="max-w-full" :title="getName(joystick)">
            <span class="truncate">{{ getName(joystick) }}</span>
          </BadgeElement>
        </div>
      </ItemList>
    </ItemListContainer>
  </div>
</template>
<script setup>
import { getHardwareInfo, joystickTypes } from "../../../common/joystick.mjs";
import BadgeElement from "../lib/BadgeElement.vue";
import ItemList from "../lib/ItemList.vue";
import ItemListContainer from "../lib/ItemListContainer.vue";
import SectionDivider from "../lib/SectionDivider.vue";

const props = defineProps({
  joysticks: {
    type: Array,
    required: true,
  },
});

const icons = {
  gamepad: "gamepad-icon.png",
  guitar: "guitar-icon.png",
  drums: "drums-icon.png",
};

const badges = {
  xbox: {
    label: "Xbox",
    title: "An xinput device. Made for Xbox and/or PC.",
  },
  pc: {
    label: "PC",
    title: "An xinput device. Made for Xbox and/or PC.",
  },
  ps: {
    label: "PS",
    title: "A PlayStation compatible device.",
  },
  wii: {
    label: "Wii",
    title: "A device made for the wii.",
  },
};

function getBadge(joystick) {
  const name = getName(joystick).toLowerCase();
  if (name.includes("xbox")) {
    return badges.xbox;
  }

  if (joystick.type.toLowerCase().includes("xinput")) {
    return badges.pc;
  }

  if (getName(joystick).toLowerCase().includes("wii")) {
    return badges.wii;
  }

  if (
    name.includes("playstation") ||
    name.includes("sony computer") ||
    name.includes("dualshock") ||
    name.includes("dualsense")
  ) {
    return badges.ps;
  }

  return null;
}

function getIcon(joystick) {
  switch (joystick.type) {
    case joystickTypes.crkdGuitarPCMode:
    case joystickTypes.ps3GuitarHeroGuitar:
    case joystickTypes.santrollerGuitar:
    case joystickTypes.xinputGuitar:
      return icons.guitar;
    case joystickTypes.wiiAndPs3RockBandDrumKit:
    case joystickTypes.xinputRockBandDrumKit:
      return icons.drums;
    default:
      return icons.gamepad;
  }
}

function getName(joystick) {
  const hardwareInfo = getHardwareInfo({
    manufacturerId: joystick.raw.vendor,
    productId: joystick.raw.product,
  });

  return hardwareInfo?.name || joystick.name;
}
</script>
