"use client";

import { useEffect, useRef, useState } from "react";
import SoundToggles from "@/components/SoundToggles";
import { initGame } from "@/src/initGame";
import { rewindBgm, startBgm, stopBgm } from "@/src/bgm";
import { bgmSetting, useSoundSetting } from "@/src/soundSettings";
import { useTranslations } from "next-intl";
import type { GameResult } from "@/src/game/game";
import { STAGES } from "@/src/game/stages";
import {
  RankingApiError,
  canEnterRanking,
  issueGameSession,
  submitScore,
} from "@/src/rankingApi";

const NICKNAME_MIN_LENGTH = 2;
const NICKNAME_MAX_LENGTH = 16;

export default function Game() {
const [gameStarted, setGameStarted] = useState(false);
// 시작 라인 (0-based, 기본 라인 1)
const [startStage, setStartStage] = useState(0);
const [isPortrait, setIsPortrait] = useState(false);
const [gameOver, setGameOver] = useState(false);
const [stageClear, setStageClear] = useState(false);
const [stageMessage, setStageMessage] = useState("");
const [rankingModal, setRankingModal] =
  useState(false);

const [rankingData, setRankingData] =
  useState<GameResult | null>(null);
const [submitting, setSubmitting] =
  useState(false);
const sessionTokenRef = useRef<string | null>(null);
const sessionPromiseRef =
  useRef<Promise<string | null> | null>(null);

const [nickname, setNickname] =
  useState("");
const [gameClear, setGameClear] = useState(false);
const canvasRef = useRef<HTMLCanvasElement>(null);
const gameRef = useRef<any>(null);
const [paused, setPaused] = useState(false);
const bgmEnabled = useSoundSetting(bgmSetting);
const t = useTranslations("Game");
const homeT = useTranslations("Home");
const rankingsT = useTranslations("Rankings");

function getCurrentTheme(): "light" | "dark" {
  return document.documentElement.classList.contains("dark")
    ? "dark"
    : "light";
}

async function startGameSession() {
  sessionTokenRef.current = null;

  const pending = issueGameSession()
    .then((session) => {
      sessionTokenRef.current = session.access_token;
      return session.access_token;
    })
    .catch((err) => {
      console.error("failed to issue game session", err);
      return null;
    });

  sessionPromiseRef.current = pending;

  return pending;
}

async function checkRanking(result: GameResult) {
  try {
    const token =
      sessionTokenRef.current ??
      (await sessionPromiseRef.current);

    // 세션이 없으면 점수를 등록할 수 없음
    if (!token) {
      return;
    }

    if (await canEnterRanking(result.score)) {
      setRankingModal(true);
    }
  } catch (err) {
    console.error(err);
  }
}

async function submitRanking() {
  if (!rankingData || submitting) {
    return;
  }

  const token = sessionTokenRef.current;

  if (!token) {
    alert(rankingsT("submitFailed"));
    setRankingModal(false);
    return;
  }

  const nicknameToSend =
    nickname.trim() || t("anonymous");

  // 랭킹 API 규칙: 별명 2~16자
  if (
    nicknameToSend.length < NICKNAME_MIN_LENGTH ||
    nicknameToSend.length > NICKNAME_MAX_LENGTH
  ) {
    alert(
      rankingsT("nicknameLength", {
        min: NICKNAME_MIN_LENGTH,
        max: NICKNAME_MAX_LENGTH,
      })
    );
    return;
  }

  setSubmitting(true);

  try {
    await submitScore(token, {
      nickname: nicknameToSend,
      score: Math.round(rankingData.score),
      duration_ms: Math.max(
        1,
        Math.round(rankingData.playTime * 1000)
      ),
      stage: rankingData.stage,
      stats: {
        total_packages: rankingData.totalPackages,
        correct_packages: rankingData.correctPackages,
        wrong_packages: rankingData.wrongPackages,
      },
    });

    // 세션은 1회용
    sessionTokenRef.current = null;
    setRankingModal(false);
  } catch (err) {
    console.error(err);

    alert(rankingsT("submitFailed"));

    if (
      err instanceof RankingApiError &&
      (err.status === 401 || err.status === 409)
    ) {
      // 재시도해도 성공할 수 없는 경우
      sessionTokenRef.current = null;
      setRankingModal(false);
    }
  } finally {
    setSubmitting(false);
  }
}


useEffect(() => {
  const observer = new MutationObserver(() => {
    console.log("테마 변경:", getCurrentTheme());
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme"],
  });

  return () => observer.disconnect();
}, []);

useEffect(() => {
  const handleVisibility = () => {
    if (document.hidden) {
      gameRef.current?.pause();
    }
  };

  document.addEventListener(
    "visibilitychange",
    handleVisibility
  );

  return () => {
    document.removeEventListener(
      "visibilitychange",
      handleVisibility
    );
  };
}, []);

// 게임 화면이 떠 있고 결과 화면이 가리지 않는 상태 (일시정지 포함)
const inPlay =
  gameStarted &&
  !isPortrait &&
  !gameOver &&
  !gameClear &&
  !stageClear &&
  !rankingModal;

// 배경 음악: 새 게임은 처음부터, 일시정지 후에는 이어서
useEffect(() => {
  if (gameStarted) rewindBgm();
}, [gameStarted]);

const bgmPlaying = inPlay && !paused && bgmEnabled;

useEffect(() => {
  if (!bgmPlaying) return;

  startBgm();

  return stopBgm;
}, [bgmPlaying]);

// 스페이스 바: 게임 중이면 일시정지, 일시정지 중이면 계속
useEffect(() => {
  if (!inPlay) return;

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.code !== "Space") return;

    // 입력창이나 버튼에 포커스가 있으면 원래 동작을 막지 않는다
    if (
      e.target instanceof Element &&
      e.target.closest(
        "input, textarea, select, button, a, [contenteditable]"
      )
    ) {
      return;
    }

    // 페이지 스크롤 방지
    e.preventDefault();

    // 누르고 있을 때 반복해서 바뀌지 않게
    if (e.repeat) return;

    if (paused) {
      gameRef.current?.resume();
    } else {
      gameRef.current?.pause();
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => window.removeEventListener("keydown", handleKeyDown);
}, [inPlay, paused]);

useEffect(() => {
  const update = () => {
    setIsPortrait(window.innerHeight > window.innerWidth);
  };

  update();

  window.addEventListener("resize", update);

  return () => window.removeEventListener("resize", update);
}, []);

useEffect(() => {
  if (!gameStarted) return;

  const canvas = canvasRef.current;
  if (!canvas) return;

// 게임마다 랭킹 API 세션 발급 (점수 등록 시 토큰 사용)
startGameSession();

console.log("Initializing game...");
console.log("Current theme:", getCurrentTheme());

gameRef.current = initGame(
  canvas,

  // 게임 오버
  (result) => {
    setRankingData(result);
    setGameOver(true);

    checkRanking(result);
  },

  // 게임 클리어
  (result) => {
    setRankingData(result);
    setGameClear(true);

    checkRanking(result);
  },

  // 스테이지 클리어
  (message: string) => {
    setStageMessage(message);
    setStageClear(true);
  },

  setPaused,

  t,
  getCurrentTheme,
  startStage
);

  return () => {
    gameRef.current?.destroy();
  };
}, [gameStarted]);


if (gameStarted && isPortrait) {
  return (
    <div className="flex h-[600px] max-w-[1200px] items-center justify-center">
      <div className="space-y-6 text-center">
        <div className="text-6xl">📱</div>

        <h2 className="text-2xl font-bold">
          {homeT("rotateToPlay")}
        </h2>
      </div>
    </div>
  );
}



if (!gameStarted) {
  return (
    <div className="flex h-[600px] max-w-[1200px] items-center justify-center">
      {isPortrait ? (
        <div className="text-center space-y-6">
          <div className="text-6xl">📱</div>

          <h2 className="text-2xl font-bold">
            {homeT("rotateToPlay")}
          </h2>
        </div>
      ) : (
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold">
            {homeT("title")}
          </h1>

          <div className="space-y-3">
            <p className="text-lg font-semibold">
              {t("line")}
            </p>

            <div
              role="radiogroup"
              aria-label={t("line")}
              className="flex flex-wrap justify-center gap-2"
            >
              {STAGES.map((_, index) => {
                const selected = startStage === index;

                return (
                  <button
                    key={index}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setStartStage(index)}
                    className={`
                      h-12
                      w-12
                      rounded-lg
                      border-2
                      text-lg
                      font-bold
                      transition
                      ${
                        selected
                          ? "border-sky-600 bg-sky-600 text-white"
                          : "border-gray-300 hover:border-sky-500 dark:border-gray-600"
                      }
                    `}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => setGameStarted(true)}
            className="
              rounded-xl
              bg-sky-600
              px-8
              py-4
              text-xl
              text-white
              hover:bg-sky-700
              transition
            "
          >
            ▶ {homeT("play")}
          </button>

          <SoundToggles variant="start" />
        </div>
      )}
    </div>
  );
}




return (

  <div
    className="
      relative
      w-full
      max-w-[1200px]
      mx-auto
      rounded-xl
      overflow-hidden
      shadow-2xl
      bg-white dark:bg-black
      select-none
      touch-none
      [-webkit-touch-callout:none]
      [-webkit-user-select:none]
    "
  >
<canvas
  ref={canvasRef}
  width={1160}
  height={400}
  className="
    touch-none
    block
    w-full
    h-auto
  "
/>

<SoundToggles variant="game" />


{rankingModal && rankingData && (
  <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
    <div className="rounded-2xl bg-white p-8 text-black w-[360px]">

      <h2 className="mb-4 text-2xl font-bold">
        🏆 TOP 100
      </h2>

      <p>{rankingsT("performance")}: {rankingData.score}</p>

      <p>{rankingsT("line")}: {rankingData.stage}</p>

      <p>{rankingsT("accuracy")}: {rankingData.accuracy}%</p>

      <input
        className="mt-4 w-full border p-2"
        maxLength={NICKNAME_MAX_LENGTH}
        value={nickname}
        placeholder={t("anonymous")}
        onChange={(e) =>
          setNickname(e.target.value)
        }
      />

      <button
        className="mt-4 w-full rounded bg-blue-600 p-2 text-white"
        onClick={submitRanking}
        disabled={submitting}
      >
        {rankingsT("submit")}
      </button>
    </div>
  </div>
)}

{gameClear && (
  <div
    className="
      absolute inset-0
      flex items-center justify-center
      bg-black/60
      z-10
    "
  >
    <div className="text-center space-y-6">
      <h2 className="text-5xl font-bold text-green-400">
        {t("gameClear")}
      </h2>

      <p className="text-xl text-white">
        {t("allStagesCleared")}
      </p>

      <button
        onClick={() => {
          setGameClear(false);
          setGameStarted(false);

          requestAnimationFrame(() => {
            setGameStarted(true);
          });
        }}
        className="
          rounded-xl
          bg-sky-600
          px-8
          py-4
          text-xl
          text-white
          hover:bg-sky-700
          transition
        "
      >
        ▶ {t("restart")}
      </button>
    </div>
  </div>
)}

{paused && !gameOver && !gameClear && (
<div
  className="
    absolute inset-0
    z-30
    flex cursor-pointer items-center justify-center
    bg-black/45
    backdrop-blur-[2px]
    select-none
  "
  onClick={() => {
    gameRef.current?.resume();
    setPaused(false);
  }}
>
<div className="text-center group">
  <div
    className="
      text-7xl
      text-white

      transition-all
      duration-150

      group-hover:text-yellow-300
      group-hover:scale-110

      drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]
    "
  >
    ▶
  </div>

  <p
    className="
      mt-4
      text-xl
      font-semibold
      text-white
      transition-colors
      duration-150
      group-hover:text-yellow-300
    "
  >
    {t("resume")}
  </p>

  <p className="mt-2 text-sm text-gray-300">
    {t("clickAnywhereToResume")}
  </p>
</div>
</div>
)}

{stageClear && (
  <div
    className="
      absolute inset-0
      flex items-center justify-center
      bg-black/60
      z-10
    "
  >
    <div className="text-center space-y-6">
      <h2 className="text-5xl font-bold text-green-400">
        {stageMessage}
      </h2>

      <button
        onClick={() => {
          setStageClear(false);
          gameRef.current?.nextStage();
        }}
        className="
          rounded-xl
          bg-sky-600
          px-8
          py-4
          text-xl
          text-white
          hover:bg-sky-700
          transition
        "
      >
        ▶ {t("nextStage")}
      </button>
    </div>
  </div>
)}

    {gameOver && (
      <div
        className="
          absolute inset-0
          flex items-center justify-center
          bg-black/60
          z-10
        "
      >
        <div className="text-center space-y-6">
          <h2 className="text-5xl font-bold text-red-500">
             {t("gameOver")}
          </h2>

          <button
            onClick={() => {
              setGameOver(false);
              setGameStarted(false);

              requestAnimationFrame(() => {
                setGameStarted(true);
              });
            }}
            className="
              rounded-xl
              bg-sky-600
              px-8
              py-4
              text-xl
              text-white
              hover:bg-sky-700
              transition
            "
          >
            ▶ {t("restart")}
          </button>
        </div>
      </div>
    )}
  </div>
);
}