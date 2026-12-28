<template>
  <div class="space-y-3">
    <h3>Microphones</h3>

    <FieldSet>
      <CheckBox
        id="manage-microphones"
        label="Use Microphones"
        :model-value="props.manageMicrophones"
        description="Enable to auto-configure microphones in RPCS3 and GHWT:DE."
        @update:model-value="toggleMicrophoneManagement()"
      />
    </FieldSet>
    <EmptyState
      v-if="props.manageMicrophones && props.microphones.length === 0"
      icon-path="M24 6a6 6 0 0 1 6 6v10a6 6 0 0 1-12 0V12a6 6 0 0 1 6-6ZM12 22a12 12 0 0 0 24 0M24 34v8M17 42h14M12 4l24 40"
    >
      No microphone connected.
    </EmptyState>
    <ContentCard v-else-if="props.manageMicrophones">
      <template #heading>
        <FormSectionTitle id="filter-microphones">
          <template #title>Filter Microphones</template>
          <template #description
            >Uncheck microphones you wish NOT to use in games.</template
          >
        </FormSectionTitle>
      </template>
      <template #content>
        <FieldSet
          aria-labelledby="filter-microphones-title"
          aria-describedby="filter-microphones-description"
        >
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
import FieldSet from "../lib/form/FieldSet.vue";
import FormSectionTitle from "../lib/form/FormSectionTitle.vue";
import ContentCard from "../lib/ContentCard.vue";
import EmptyState from "../lib/EmptyState.vue";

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
