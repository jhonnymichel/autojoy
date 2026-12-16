import {
  getXinputVendorAndProductIds,
  joystickTypes,
} from "../../common/joystick.mjs";

/*
Matches SDL devices to XInput slots (the "XInput/<slot>" devices in emulators).

SDL and XInput don't share an identifier, so we compare the clues both sides report:
device type, vendor ID and product ID.

Rules are tried strongest first, across ALL devices, before any weaker rule is tried.
That way a device can't take a slot on a weak match (e.g. only vendor + product)
when another device matches that same slot exactly. This matters for adapters that
expose several instruments under one vendor/product ID, like the MiniHost adapter.
*/

// SDL types and XInput subtypes use different names, so both sides are compared as families.
const familyBySDLType = {
  [joystickTypes.xinputGuitar]: "guitar",
  [joystickTypes.santrollerGuitar]: "guitar",
  [joystickTypes.crkdGuitarPCMode]: "guitar",
  [joystickTypes.xinputRockBandDrumKit]: "drums",
  [joystickTypes.gamepad]: "gamepad",
};

const familyByXinputSubtype = {
  XINPUT_DEVSUBTYPE_GUITAR: "guitar",
  XINPUT_DEVSUBTYPE_GUITAR_ALTERNATE: "guitar",
  XINPUT_DEVSUBTYPE_GUITAR_BASS: "guitar",
  XINPUT_DEVSUBTYPE_DRUM_KIT: "drums",
  XINPUT_DEVSUBTYPE_GAMEPAD: "gamepad",
};

function isSameFamily(sdlDevice, xinputSlot) {
  const sdlFamily = familyBySDLType[sdlDevice.type];
  return sdlFamily !== undefined && sdlFamily === xinputSlot.family;
}

function isSameVendor(sdlDevice, xinputSlot) {
  return sdlDevice.raw.vendor === xinputSlot.vendorId;
}

function isSameProduct(sdlDevice, xinputSlot) {
  return sdlDevice.raw.product === xinputSlot.productId;
}

// strongest first
const matchRules = [
  {
    name: "type + vendor + product",
    matches: (sdlDevice, xinputSlot) =>
      isSameFamily(sdlDevice, xinputSlot) &&
      isSameVendor(sdlDevice, xinputSlot) &&
      isSameProduct(sdlDevice, xinputSlot),
  },
  {
    name: "vendor + product",
    matches: (sdlDevice, xinputSlot) =>
      isSameVendor(sdlDevice, xinputSlot) &&
      isSameProduct(sdlDevice, xinputSlot),
  },
  {
    name: "type + vendor",
    matches: (sdlDevice, xinputSlot) =>
      isSameFamily(sdlDevice, xinputSlot) &&
      isSameVendor(sdlDevice, xinputSlot),
  },
];

// Returns the connected XInput slots, e.g.:
// { index: 0, subtype: "XINPUT_DEVSUBTYPE_DRUM_KIT", family: "drums", vendorId: 4617, productId: 10370 }
// Empty slots, and devices XInput couldn't identify, are left out.
export async function getConnectedXinputSlots() {
  const xinput = await import("xinput-ffi");
  const xinputSlots = [];

  for (let index = 0; index < xinput.constants.XUSER_MAX_COUNT; index++) {
    try {
      const device = await xinput.getCapabilitiesEx(index);
      const subtype = device.capabilities.dubType;
      const { vendorId, productId } = getXinputVendorAndProductIds(
        device.vendorId,
        device.productId,
      );

      xinputSlots.push({
        index,
        subtype,
        family: familyByXinputSubtype[subtype],
        vendorId,
        productId,
      });
    } catch {
      // either the slot is empty or the device could not be identified
    }
  }

  // DEBUG: remove once matching is confirmed
  console.log(
    "XInput matching - connected slots:",
    JSON.stringify(xinputSlots),
  );

  return xinputSlots;
}

// Returns a Map from each matched SDL device to its XInput slot.
// SDL devices without a matching slot are not in the Map.
export function matchSDLDevicesToXinputSlots(sdlDevices, xinputSlots) {
  const xinputSlotBySDLDevice = new Map();
  const takenSlots = new Set();

  for (const rule of matchRules) {
    const unmatchedDevices = sdlDevices.filter(
      (sdlDevice) => !xinputSlotBySDLDevice.has(sdlDevice),
    );

    for (const sdlDevice of unmatchedDevices) {
      const freeSlots = xinputSlots.filter(
        (xinputSlot) => !takenSlots.has(xinputSlot),
      );
      const matchingSlot = freeSlots.find((xinputSlot) =>
        rule.matches(sdlDevice, xinputSlot),
      );

      if (matchingSlot) {
        xinputSlotBySDLDevice.set(sdlDevice, matchingSlot);
        takenSlots.add(matchingSlot);

        // DEBUG: remove once matching is confirmed
        console.log(
          `XInput matching - "${sdlDevice.name}" -> slot ${matchingSlot.index} (${rule.name})`,
        );
      }
    }
  }

  // DEBUG: remove once matching is confirmed
  for (const sdlDevice of sdlDevices) {
    if (!xinputSlotBySDLDevice.has(sdlDevice)) {
      console.log(`XInput matching - "${sdlDevice.name}" -> no XInput slot`);
    }
  }

  return xinputSlotBySDLDevice;
}
