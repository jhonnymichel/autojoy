import path from "path";
import { loaders, savers } from "../../common/file.mjs";
import { joystickTypes } from "../../common/joystick.mjs";
import { user } from "../../common/settings.mjs";

// PATH TO CONFIG:
// INPUTS
// <User Documents Path>\My Games\Guitar Hero World Tour Definitive Edition\GHWTDEInput.ini"
// Can only bind 3 controllers, keyboard is always controller 1. will be vocals if in launcher settings a mic is selected.
// Input settings are as follows:
// Preferences: { Device1: "deviceGUID", Device2: "", Device3: "" }, [deviceGUID]: {...settings}, [XINPUT_DEVICE_#]: {...settings} }
// In Preferences, maybe turn FillEmptySlots to 0 since we're taking over the settings, to increase compatibility.
// in SDL mode, use convertSDLToGameGUID for IDs.
// in Xinput mode, use the XINPUT_DEVICE_# starts with 0.
// MICROPHONE
// "<User Documents Path>\My Games\Guitar Hero World Tour Definitive Edition\GHWTDE.ini"
// {Audio: MicDevice: ""}

const configTemplates = loaders.ini("config-templates/ghwtde.ini");
const gameSettingsPath = user.paths.ghwtde;
const inputConfigFileName = "GHWTDEInput.ini";
// for microphone support
const mainConfigFileName = "GHWTDE.ini";

const assignedControllersKey = "Preferences";
const xinputPlayerIdentifiers = [
  "XINPUT_DEVICE_0",
  "XINPUT_DEVICE_1",
  "XINPUT_DEVICE_2",
  "XINPUT_DEVICE_3",
];

/*
SDL GUID is 16 bytes: bus, CRC16(name), VID, 0, PID, 0, version, driver_signature, driver_data.
The CRC16(name) bytes vary per connection: SDL reports a
different name string for the same physical controller depending on how it's plugged
in (e.g. wired vs Bluetooth), so its hash changes even though the hardware didn't.
The same controller reports the same bus byte
wired and wireless, only the CRC16(name) moved.
GHWTDE expects the prefix 03000000 regardless of that CRC/name.
Forces this prefix by zeroing bytes 1–3 (CRC16(name), plus the always-zero upper byte
of "bus"), keeping VID/PID/version and the backend bytes intact.
The last two bytes differ based on SDL backend: HIDAPI/GameController vs evdev, hence _...010000 vs _...7200 forms
Because I'm not sure it is safe to trust the SDL backend will be consistent at the OS level, we generate both forms and duplicate the config.
When the raw GUID already ends in 7200 (e.g. SDL's rawinput driver on Windows), both forms are identical:
they're deduped so each device consumes a single _N suffix, otherwise the next device with the same GUID
would be shifted (device 1 taking _0 and _1, device 2 landing on _2 instead of _1).
*/
function createGameGUIDs(arr) {
  return arr.map((device) => {
    const gameGUID =
      device.raw.guid.substring(0, 2) + "000000" + device.raw.guid.substring(8);
    return {
      ...device,
      ghwtdeGUIDs: [...new Set([gameGUID, gameGUID.replace(/0000$/, "7200")])],
    };
  });
}

function appendNumbersToSDLDeviceIds(arr) {
  const counts = {};
  return arr.map((item) => {
    return {
      ...item,
      ghwtdeGUIDs: item.ghwtdeGUIDs.map((guid, index) => {
        counts[guid] = (counts[guid] ?? -1) + 1;
        return `${guid}_${counts[guid]}`;
      }),
    };
  });
}

function handleSDLJoystickListUpdate(joystickList) {
  let newConfig;
  try {
    newConfig = loaders.ini(
      path.resolve(gameSettingsPath, inputConfigFileName),
    );
  } catch (e) {
    newConfig = {};
  }

  // updating device IDs to match what the game uses
  const fixedList = appendNumbersToSDLDeviceIds(createGameGUIDs(joystickList));

  newConfig[assignedControllersKey] = { FillEmptySlots: 1 };

  // we loop the SDL joystick list instead of the player positions
  // because in SDL mode, we won't assign players directly.
  // we just make sure controllers are setup correctly and enable
  // FillEmptySlots so the game fills the positions.
  // Doing it like this because assigning two sdl devices with the same ID is broken.
  fixedList.forEach((selectedDevice, position) => {
    selectedDevice.ghwtdeGUIDs.forEach((ghwtdeGUID) => {
      newConfig[ghwtdeGUID] = structuredClone(
        configTemplates[selectedDevice.type] ??
          configTemplates[joystickTypes.xinputGuitar], // since we don't want to use gamepads here as the vocal is keyboard...
      );

      // we disable regular gamepads to open space for full band (2 guitars + drums).
      // player 1 is always the keyboard and it can't be changed, and when a mic is selected,
      // the keyboard becomes the vocals controller.
      // FIXME: this doesn't do anything. but I tried lol
      if (selectedDevice.type === joystickTypes.gamepad) {
        newConfig[ghwtdeGUID].Enabled = 0;
      }

      newConfig[ghwtdeGUID].DeviceName = selectedDevice.name;
    });
  });

  // deactivating all xinput positions to avoid xinput devices to be enabled twice (one as SDL once as Xinput), causing double inputs
  xinputPlayerIdentifiers.forEach((xinputIdentifier) => {
    // FIXME: The "Enabled" key just doesn't work in the game.
    newConfig[xinputIdentifier] = structuredClone(configTemplates.Empty);
  });

  savers.ini(newConfig, path.resolve(gameSettingsPath, inputConfigFileName));

  console.log(
    "GHWTDE - Input settings saved at",
    path.resolve(gameSettingsPath, inputConfigFileName),
  );
}

const ghwtde = {
  handleJoystickListUpdate(joystickList) {
    handleSDLJoystickListUpdate(joystickList);
  },
  handleMicrophoneListUpdate(microphoneList) {
    const config = loaders.ini(
      path.resolve(gameSettingsPath, mainConfigFileName),
    );

    // this game only supports one microphone;
    const [firstMicrophone] = microphoneList;

    if (!config.Audio) {
      config.Audio = {};
    }

    if (firstMicrophone) {
      config.Audio.MicDevice = firstMicrophone.name;
    } else {
      config.Audio.MicDevice = "";
    }

    savers.ini(config, path.resolve(gameSettingsPath, mainConfigFileName));

    console.log(
      "GHWTDE - Microphone settings saved at",
      path.resolve(gameSettingsPath, mainConfigFileName),
    );
  },
};

export default ghwtde;
