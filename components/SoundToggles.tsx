"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import {
  bgmSetting,
  sfxSetting,
  useSoundSetting,
  type SoundSetting,
} from "@/src/soundSettings";

/* 음표 = 배경 음악, 스피커 = 효과음. 색은 글자색을 따른다. */
const MUSIC_SHAPE = (
  <>
    <path d="M7 4h13.5v13.5H18V8H9.5v10H7z" />
    <ellipse cx="6" cy="18" rx="3.5" ry="3" />
    <ellipse cx="17" cy="17.5" rx="3.5" ry="3" />
  </>
);

const SPEAKER_SHAPE = (
  <>
    <path d="M2 8.5h4.5L13 3v18l-6.5-5.5H2z" />
    <path
      d="M16 8.5a5 5 0 0 1 0 7M18.8 5.5a9 9 0 0 1 0 13"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </>
);

type Variant = "start" | "game";

function Toggle({
  setting,
  shape,
  onLabel,
  offLabel,
  variant,
}: {
  setting: SoundSetting;
  shape: ReactNode;
  onLabel: string;
  offLabel: string;
  variant: Variant;
}) {
  const on = useSoundSetting(setting);
  const label = on ? offLabel : onLabel;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(e) => {
        setting.setEnabled(!on);

        // 포커스가 남으면 스페이스 바가 일시정지 대신 이 버튼을 누른다
        if (e.detail > 0) e.currentTarget.blur();
      }}
      className={
        variant === "start"
          ? "rounded-lg px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700"
          : "flex aspect-square min-w-6 flex-1 items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700"
      }
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="inline-block h-[1.25em] w-[1.25em] align-[-0.25em]"
      >
        {shape}
        {/* 꺼져 있으면 빨간 사선 */}
        {!on && (
          <path
            d="M3 3l18 18"
            stroke="#dc2626"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </svg>
      {variant === "start" && ` ${label}`}
    </button>
  );
}

/* 배경 음악 / 효과음 켜기·끄기 버튼 */
export default function SoundToggles({ variant }: { variant: Variant }) {
  const t = useTranslations("Game");

  return (
    <div
      className={
        variant === "start"
          ? "flex flex-wrap justify-center gap-2"
          : // 창고 제목 위 빈 모서리. 캔버스와 같은 비율로 줄어든다.
            "absolute right-0 top-0 z-40 flex w-[6.4%] min-w-12 overflow-hidden rounded-bl-lg bg-white/80 text-[clamp(12px,1.6vw,18px)] text-gray-900 dark:bg-black/60 dark:text-white"
      }
    >
      <Toggle
        setting={bgmSetting}
        shape={MUSIC_SHAPE}
        onLabel={t("musicOn")}
        offLabel={t("musicOff")}
        variant={variant}
      />
      <Toggle
        setting={sfxSetting}
        shape={SPEAKER_SHAPE}
        onLabel={t("sfxOn")}
        offLabel={t("sfxOff")}
        variant={variant}
      />
    </div>
  );
}
