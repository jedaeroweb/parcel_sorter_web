/* 소리 켜기/끄기 설정. 브라우저에 저장하고, 바뀌면 구독자에게 알린다. */

import { useSyncExternalStore } from "react";

function createSoundSetting(storageKey: string) {
  const listeners = new Set<() => void>();
  let enabled: boolean | null = null;

  return {
    isEnabled() {
      if (enabled === null) {
        try {
          enabled = localStorage.getItem(storageKey) !== "off";
        } catch {
          enabled = true;
        }
      }

      return enabled;
    },

    setEnabled(value: boolean) {
      enabled = value;

      try {
        localStorage.setItem(storageKey, value ? "on" : "off");
      } catch {
        /* 저장이 막힌 브라우저에서는 이번에만 적용한다 */
      }

      listeners.forEach((listener) => listener());
    },

    subscribe(listener: () => void) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export type SoundSetting = ReturnType<typeof createSoundSetting>;

export const bgmSetting = createSoundSetting("bgm");
export const sfxSetting = createSoundSetting("sfx");

/* 설정이 바뀌면 다시 그려진다 */
export function useSoundSetting(setting: SoundSetting) {
  return useSyncExternalStore(
    setting.subscribe,
    setting.isEnabled,
    () => true
  );
}
