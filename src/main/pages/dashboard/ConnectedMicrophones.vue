<template>
  <div class="connected-devices">
    <SectionDivider heading="h3">Microphones</SectionDivider>

    <div class="flex justify-center">
      <FieldSet>
        <CheckBox
          id="manage-microphones"
          label="Use Microphones"
          :model-value="props.manageMicrophones"
          description="Enable to auto-configure microphones in RPCS3 and GHWT:DE."
          @update:model-value="toggleMicrophoneManagement()"
        />
      </FieldSet>
    </div>
    <ContentCard v-if="props.manageMicrophones">
      <template #heading>
        <FormSectionTitle>
          <template #title>Filter Microphones</template>
          <template #description
            >Uncheck microphones you wish NOT to use in games.</template
          >
        </FormSectionTitle>
      </template>
      <template #content>
        <FieldSet>
          <CheckBox
            v-for="(mic, index) in props.microphones"
            :id="`manage-microphones-${mic.name}-${index}`"
            :key="index"
            :label="mic.name"
            :model-value="checkMicrophoneInUse(mic, index)"
            @update:model-value="toggleMicrophoneInUse(mic, index)"
          />
        </FieldSet>
      </template>
    </ContentCard>
  </div>
</template>
<script setup>
import { toRaw } from "vue";
import { isMicrophoneInUse } from "../../../common/device-filters.mjs";
import CheckBox from "../lib/form/CheckBox.vue";
import SectionDivider from "../lib/SectionDivider.vue";
import FieldSet from "../lib/form/FieldSet.vue";
import FormSectionTitle from "../lib/form/FormSectionTitle.vue";
import ContentCard from "../lib/ContentCard.vue";

const props = defineProps({
  microphones: {
    type: Array,
    required: true,
  },
  unusedMicrophones: {
    type: Array,
    required: true,
  },
  manageMicrophones: {
    type: Boolean,
    required: true,
  },
});

function toggleMicrophoneManagement() {
  window.autojoy("dispatchAction", {
    action: "toggleMicrophoneManagement",
    payload: !props.manageMicrophones,
  });
}

function toggleMicrophoneInUse(mic, position) {
  window.autojoy("dispatchAction", {
    action: "toggleMicrophoneUse",
    payload: { device: toRaw(mic), position },
  });
}

function checkMicrophoneInUse(mic, position) {
  return isMicrophoneInUse(
    toRaw(mic),
    position,
    toRaw(props.microphones),
    toRaw(props.unusedMicrophones),
  );
}
</script>

<style scoped>
.joystick-list {
  display: flex;
  width: 100%;
  overflow: auto;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}

.joystick-item {
  position: relative;
  width: calc(25% - 10px);
  max-width: 200px;
}

img {
  max-width: 100%;
  height: auto;
}

.joystick-badge-container {
  position: absolute;
  width: 100%;
  bottom: 8px;
  left: 0px;
  display: flex;
  justify-content: center;
}

.joystick-badge-container.badge-top {
  top: 8px;
  justify-content: flex-start;
  bottom: initial;
}

.joystick-badge {
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  max-width: 100%;
  box-sizing: border-box;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
