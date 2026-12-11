import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Game from "@/components/Game";
import { startBgm, stopBgm } from "@/src/bgm";
import { playCorrectSound, playWrongSound } from "@/src/sound";
import { bgmSetting, sfxSetting } from "@/src/soundSettings";
import { initGame } from "@/src/initGame";

jest.mock("@/src/initGame", () => ({ initGame: jest.fn() }));

// 재생만 가로채고, 켜기/끄기 설정은 실제 코드를 쓴다
jest.mock("@/src/bgm", () => ({
  rewindBgm: jest.fn(),
  startBgm: jest.fn(),
  stopBgm: jest.fn(),
}));

jest.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) =>
    `${namespace}.${key}`,
}));

const initGameMock = initGame as unknown as jest.Mock;
const start = startBgm as jest.Mock;
const stop = stopBgm as jest.Mock;

async function startGame() {
  render(<Game />);
  await userEvent.click(screen.getByRole("button", { name: /Home\.play/ }));
  return initGameMock.mock.calls[0];
}

beforeEach(() => {
  start.mockClear();
  stop.mockClear();
  localStorage.clear();
  bgmSetting.setEnabled(true);
  sfxSetting.setEnabled(true);
  initGameMock.mockReset();
  initGameMock.mockImplementation((...args: unknown[]) => {
    const onPauseChange = args[4] as (paused: boolean) => void;
    return {
      pause: () => onPauseChange(true),
      resume: () => onPauseChange(false),
      destroy: jest.fn(),
    };
  });
  global.fetch = jest.fn(() => Promise.reject(new Error("offline"))) as typeof fetch;
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("배경 음악", () => {
  it("게임을 시작하면 켜지고, 일시정지와 게임 오버에서 멈춘다", async () => {
    const [, onGameOver] = await startGame();
    expect(start).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(document.body, { code: "Space" });
    expect(stop).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(document.body, { code: "Space" });
    expect(start).toHaveBeenCalledTimes(2);

    act(() => onGameOver({ score: 0 }));
    expect(stop).toHaveBeenCalledTimes(2);
  });

  it("버튼으로 끄고 켤 수 있고, 선택을 저장하며, 스페이스 바를 가로채지 않는다", async () => {
    await startGame();

    const button = screen.getByRole("button", { name: "Game.musicOff" });
    await userEvent.click(button);

    expect(stop).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem("bgm")).toBe("off");
    expect(button).not.toHaveFocus();

    await userEvent.click(screen.getByRole("button", { name: "Game.musicOn" }));
    expect(start).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem("bgm")).toBe("on");
  });
});

describe("효과음", () => {
  afterEach(() => {
    delete (globalThis as { AudioContext?: unknown }).AudioContext;
  });

  it("음악과 따로 끄고 켤 수 있고, 끄면 소리를 내지 않는다", async () => {
    const createOscillator = jest.fn(() => ({
      frequency: {},
      connect: jest.fn(),
      start: jest.fn(),
      stop: jest.fn(),
    }));

    (globalThis as { AudioContext?: unknown }).AudioContext = class {
      currentTime = 0;
      createOscillator = createOscillator;
      createGain = () => ({
        connect: jest.fn(),
        gain: {
          setValueAtTime: jest.fn(),
          exponentialRampToValueAtTime: jest.fn(),
        },
      });
    };

    await startGame();
    await userEvent.click(screen.getByRole("button", { name: "Game.sfxOff" }));

    expect(localStorage.getItem("sfx")).toBe("off");
    expect(stop).not.toHaveBeenCalled();

    playCorrectSound();
    playWrongSound();
    expect(createOscillator).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "Game.sfxOn" }));

    playWrongSound();
    expect(createOscillator).toHaveBeenCalledTimes(1);
  });
});
