<template>
  <div class="connected-devices">
    <h3 id="wiimote-mode-title">Dolphin Wiimote Mode</h3>
    <InlineFieldSet aria-labelledby="wiimote-mode-title">
      <RadioButton
        id="wiimote-mode-emulated"
        name="wiimote-mode"
        value="emulated"
        label="Emulated Controller"
        :model-value="props.mode"
        @update:model-value="setMode"
      />
      <RadioButton
        id="wiimote-mode-real"
        name="wiimote-mode"
        value="real"
        label="Real Wiimote (Dolphin Bar)"
        :model-value="props.mode"
        @update:model-value="setMode"
      />
    </InlineFieldSet>
  </div>
</template>
<script setup>
import InlineFieldSet from "../lib/form/InlineFieldSet.vue";
import RadioButton from "../lib/form/RadioButton.vue";

const props = defineProps({
  mode: {
    type: String,
    required: true,
  },
});

function setMode(mode) {
  window.autojoy("dispatchAction", {
    action: "setDolphinWiimoteMode",
    payload: mode,
  });
}
</script>
