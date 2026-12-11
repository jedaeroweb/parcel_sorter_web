import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Game from "@/components/Game";
import { initGame } from "@/src/initGame";

const pause = jest.fn();
const resume = jest.fn();

// 엔진은 띄우지 않고, 일시정지 요청과 콜백만 흉내 낸다
jest.mock("@/src/initGame", () => ({ initGame: jest.fn() }));

jest.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) =>
    `${namespace}.${key}`,
}));

const initGameMock = initGame as unknown as jest.Mock;

function pressSpace(target: Element = document.body, init = {}) {
  const event = createEvent.keyDown(target, { code: "Space", key: " ", ...init });
  fireEvent(target, event);
  return event;
}

async function startGame() {
  render(<Game />);
  await userEvent.click(screen.getByRole("button", { name: /Home\.play/ }));

  const [, onGameOver, , onStageClear] = initGameMock.mock.calls[0];
  return { onGameOver, onStageClear };
}

beforeEach(() => {
  pause.mockClear();
  resume.mockClear();
  initGameMock.mockReset();
  initGameMock.mockImplementation((...args: unknown[]) => {
    const onPauseChange = args[4] as (paused: boolean) => void;

    return {
      pause: pause.mockImplementation(() => onPauseChange(true)),
      resume: resume.mockImplementation(() => onPauseChange(false)),
      destroy: jest.fn(),
    };
  });
  global.fetch = jest.fn(() => Promise.reject(new Error("offline"))) as typeof fetch;
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("스페이스 바 일시정지", () => {
  it("누르면 일시정지되고, 한 번 더 누르면 이어진다", async () => {
    await startGame();

    expect(pressSpace().defaultPrevented).toBe(true);
    expect(pause).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Game.resume")).toBeInTheDocument();

    pressSpace();
    expect(resume).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Game.resume")).not.toBeInTheDocument();
  });

  it("누르고 있어도 한 번만 바뀐다", async () => {
    await startGame();

    pressSpace();
    expect(pressSpace(document.body, { repeat: true }).defaultPrevented).toBe(true);

    expect(pause).toHaveBeenCalledTimes(1);
    expect(resume).not.toHaveBeenCalled();
  });

  it("라인 클리어, 게임 오버에서는 동작하지 않는다", async () => {
    const { onStageClear, onGameOver } = await startGame();

    act(() => onStageClear("clear"));
    pressSpace();

    act(() => onGameOver({ score: 0 }));
    pressSpace();

    expect(pause).not.toHaveBeenCalled();
    expect(resume).not.toHaveBeenCalled();
  });

  it("버튼이나 입력창에 포커스가 있으면 건드리지 않는다", async () => {
    await startGame();

    const input = document.body.appendChild(document.createElement("input"));
    expect(pressSpace(input).defaultPrevented).toBe(false);
    input.remove();

    expect(pause).not.toHaveBeenCalled();
  });
});
