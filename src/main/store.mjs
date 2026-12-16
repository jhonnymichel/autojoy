import { logFromApp } from "../common/logger.mjs";
import { user } from "../common/settings.mjs";
import { getSystemSettings, updateSystemSettings } from "./system.mjs";

const store = {
  __cbs: [],
  subscribe(cb) {
    store.__cbs.push(cb);
  },
  dispatch(changes) {
    if (changes) {
      Object.defineProperties(
        store.__state,
        Object.getOwnPropertyDescriptors(changes),
      );
    }

    store.__cbs.forEach((cb) => {
      cb();
    });
  },
  actions: {
    message(msg) {
      const { type, data } = msg;
      switch (type) {
        case "joystickList":
          return {
            joystickList: data.filter((d) => d),
          };
        case "microphoneList":
          return {
            microphoneList: data.filter((d) => d),
          };
        default:
          break;
      }
    },
    restartingServer(context) {
      if (context?.isUserIssuedRestart) {
        return {
          serverStatus: "restarting",
        };
      }

      const lastRestartAfterCrash =
        Date.now() + (context?.serverRestartPadding ?? 0);
      return {
        lastRestartAfterCrash,
        serverStatus: "restarting",
      };
    },
    serverStarted() {
      return {
        serverStatus: "running",
      };
    },
    serverStopped(exitCode) {
      // exitCode is null when we killed the process ourselves (it has a signal instead).
      // Any other non-zero code is a crash, including native crashes on Windows, which
      // exit with NTSTATUS codes like 0xC0000005 / 0xC0000374 rather than 1. Treating
      // those as manual stops skipped the crash backoff and caused a tight restart loop.
      if (exitCode !== null && exitCode !== 0) {
        return {
          serverStatus: "crashed",
        };
      }

      return {
        serverStatus: "stopped-manually",
      };
    },
    serverNotInstalled() {
      return {
        serverStatus: "pending-install",
      };
    },
    toggleOpenAtLogin(openAtLogin = false) {
      updateSystemSettings({
        openAtLogin,
      });
    },
    toggleMicrophoneManagement(enabled) {
      user.settings = {
        ...user.settings,
        manageMicrophones: enabled,
      };

      return {
        manageMicrophones: enabled,
        serverStatus: "pending-user-issued-restart",
      };
    },
    dismissSteamInputNotice() {
      user.settings = {
        ...user.settings,
        steamInputNoticeDismissed: true,
      };

      return {
        steamInputNoticeDismissed: true,
      };
    },
    setDolphinWiimoteMode(mode) {
      user.settings = {
        ...user.settings,
        dolphinWiimoteMode: mode,
      };

      return {
        dolphinWiimoteMode: mode,
        serverStatus: "pending-user-issued-restart",
      };
    },
    toggleMicrophoneUse({ device, position }) {
      const unusedList = store.state.unusedMicrophones;

      const microphoneList = store.state.microphoneList;
      const connectedMicsWithCurrentDeviceName = microphoneList.filter(
        (d) => d.name === device.name,
      );

      const deviceInStore = microphoneList.find(
        (d, p) => d.name === device.name && p === position,
      );

      const positionOfCurrentDevice =
        connectedMicsWithCurrentDeviceName.indexOf(deviceInStore);

      const unusedListEntry = {
        name: device.name,
        position: positionOfCurrentDevice,
      };

      const newUnusedList = unusedList.find(
        (entry) =>
          entry.name === unusedListEntry.name &&
          entry.position === unusedListEntry.position,
      )
        ? unusedList.filter(
            (entry) =>
              entry.name !== unusedListEntry.name ||
              entry.position !== unusedListEntry.position,
          )
        : [...unusedList, unusedListEntry];

      user.settings = {
        ...user.settings,
        unusedMicrophones: newUnusedList,
      };

      return {
        unusedMicrophones: newUnusedList,
        serverStatus: "pending-user-issued-restart",
      };
    },
    setPaths(paths) {
      const validPaths = Object.values(paths).every(
        (value) => typeof value === "string",
      );
      if (validPaths) {
        user.paths = paths;
      } else {
        logFromApp(
          "Invalid paths provided, not saving.",
          JSON.stringify(paths, null, 2),
        );
      }

      return {
        paths: user.paths,
        serverStatus:
          validPaths && store.state.serverStatus !== "pending-install"
            ? "pending-user-issued-restart"
            : store.state.serverStatus,
      };
    },
    completeSetup() {
      user.settings = {
        ...user.settings,
        setupComplete: true,
      };

      return {
        serverStatus: "pending-user-issued-restart",
        setupComplete: true,
      };
    },
    manualSync() {
      return {
        serverStatus: "pending-user-issued-restart",
      };
    },
    resetSetup() {
      user.settings = {
        ...user.settings,
        setupComplete: false,
      };

      return {
        setupComplete: false,
      };
    },
  },
  __state: {
    serverStatus: "starting", // pending-install, starting, restarting, running, stopped-manually, crashed, pending-user-issued-restart
    get openAtLogin() {
      const settings = getSystemSettings();

      return settings.executableWillLaunchAtLogin && settings.openAtLogin;
    },
    lastRestartAfterCrash: 0,
    manageMicrophones: user.settings.manageMicrophones ?? false,
    joystickList: [],
    microphoneList: [],
    unusedMicrophones: user.settings.unusedMicrophones ?? [],
    paths: user.paths,
    setupComplete: user.settings.setupComplete ?? false,
    steamInputNoticeDismissed: user.settings.steamInputNoticeDismissed ?? false,
    dolphinWiimoteMode: user.settings.dolphinWiimoteMode ?? "emulated",
  },
  get state() {
    return store.__state;
  },
};

export default store;
