import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Game from "@/components/Game";
import { config } from "@/src/config";
import type { GameResult } from "@/src/game/game";
import { initGame } from "@/src/initGame";

// 캔버스 게임 엔진은 띄우지 않고, 게임 오버/클리어 콜백만 가로챈다
jest.mock("@/src/initGame", () => ({
  initGame: jest.fn(() => ({
    pause: jest.fn(),
    resume: jest.fn(),
    destroy: jest.fn(),
  })),
}));

// 번역은 "네임스페이스.키" 를 그대로 돌려준다
jest.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) =>
    `${namespace}.${key}`,
}));

const initGameMock = initGame as jest.MockedFunction<typeof initGame>;
const fetchMock = jest.fn();
const BASE_URL = config.rankingApi.baseUrl;
const TOKEN = "session-token-abc";

const RESULT: GameResult = {
  score: 15800,
  stage: 3,
  accuracy: 92.5,
  playTime: 312.4,
  totalPackages: 120,
  correctPackages: 111,
  wrongPackages: 9,
};

type Callbacks = {
  onGameOver: (result: GameResult) => void;
  onGameClear: (result: GameResult) => void;
};

function jsonResponse(body: unknown, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  });
}

/** 랭킹 API 가짜 서버 */
function mockApi({
  canEnter = true,
  submitStatus = 201,
  submitBody = { success: true, rank: 5, score: RESULT.score, message: "Score submitted" },
}: {
  canEnter?: boolean;
  submitStatus?: number;
  submitBody?: unknown;
} = {}) {
  fetchMock.mockImplementation((url: string) => {
    if (url.endsWith("/v1/game-sessions")) {
      return jsonResponse(
        { session_id: "s1", access_token: TOKEN, expires_in: 1800 },
        201
      );
    }

    if (url.includes("/v1/leaderboards/")) {
      // canEnter=false 면 TOP 100 이 이미 더 높은 점수로 가득 찬 상태
      const items = canEnter
        ? []
        : Array.from({ length: config.ranking.maxRank }, (_, i) => ({
            rank: i + 1,
            nickname: `p${i}`,
            score: 999_999 - i,
            duration_ms: 60_000,
            stage: 6,
            accuracy: 100,
          }));
      return jsonResponse({ game_id: config.game.id, total: items.length, items });
    }

    if (url.endsWith("/v1/scores")) {
      return jsonResponse(submitBody, submitStatus);
    }

    return Promise.reject(new Error(`unexpected url: ${url}`));
  });
}

function scoreRequests() {
  return fetchMock.mock.calls.filter(([url]) =>
    (url as string).endsWith("/v1/scores")
  );
}

/** 게임을 시작하고, 게임 엔진에 넘겨진 콜백을 돌려준다 */
async function startGame(): Promise<Callbacks> {
  const user = userEvent.setup();
  render(<Game />);

  await user.click(screen.getByRole("button", { name: /Home\.play/ }));

  await waitFor(() => expect(initGameMock).toHaveBeenCalled());

  const [, onGameOver, onGameClear] =
    initGameMock.mock.calls[initGameMock.mock.calls.length - 1];

  return { onGameOver, onGameClear } as Callbacks;
}

async function finishGame(
  callback: (result: GameResult) => void,
  result: GameResult = RESULT
) {
  await act(async () => {
    callback(result);
  });
}

beforeEach(() => {
  fetchMock.mockReset();
  initGameMock.mockClear();
  global.fetch = fetchMock as unknown as typeof fetch;
  jest.spyOn(window, "alert").mockImplementation(() => {});
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("랭킹 입력", () => {
  it("게임 시작 시 랭킹 API 세션을 발급받는다", async () => {
    mockApi();
    await startGame();

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/v1/game-sessions`);
    expect(JSON.parse(init.body)).toEqual({
      game_id: config.game.id,
      platform: config.game.platform,
      version: config.game.version,
    });
  });

  it("TOP 100 에 들면 등록 창이 뜨고, 입력한 별명으로 점수를 등록한다", async () => {
    mockApi();
    const user = userEvent.setup();
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);

    expect(await screen.findByText("🏆 TOP 100")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("Game.anonymous"), "택배왕");
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    await waitFor(() => expect(scoreRequests()).toHaveLength(1));

    const [url, init] = scoreRequests()[0];
    expect(url).toBe(`${BASE_URL}/v1/scores`);
    expect(init.headers.Authorization).toBe(`Bearer ${TOKEN}`);
    expect(JSON.parse(init.body)).toEqual({
      nickname: "택배왕",
      score: 15800,
      duration_ms: 312_400, // 초 → ms
      stage: 3,
      stats: {
        total_packages: 120,
        correct_packages: 111,
        wrong_packages: 9,
      },
    });

    // 등록 성공 후 창이 닫힌다
    await waitFor(() =>
      expect(screen.queryByText("🏆 TOP 100")).not.toBeInTheDocument()
    );
    expect(window.alert).not.toHaveBeenCalled();
  });

  it("게임 클리어 때도 점수를 등록할 수 있다", async () => {
    mockApi();
    const user = userEvent.setup();
    const { onGameClear } = await startGame();

    await finishGame(onGameClear, { ...RESULT, stage: 5 });

    await screen.findByText("🏆 TOP 100");
    await user.type(screen.getByPlaceholderText("Game.anonymous"), "클리어왕");
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    await waitFor(() => expect(scoreRequests()).toHaveLength(1));
    expect(JSON.parse(scoreRequests()[0][1].body)).toMatchObject({
      nickname: "클리어왕",
      stage: 5,
    });
  });

  it("별명을 비워두면 익명 이름으로 등록한다", async () => {
    mockApi();
    const user = userEvent.setup();
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);
    await screen.findByText("🏆 TOP 100");
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    await waitFor(() => expect(scoreRequests()).toHaveLength(1));
    expect(JSON.parse(scoreRequests()[0][1].body).nickname).toBe(
      "Game.anonymous"
    );
  });

  it("별명 앞뒤 공백은 제거한다", async () => {
    mockApi();
    const user = userEvent.setup();
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);
    await screen.findByText("🏆 TOP 100");
    await user.type(screen.getByPlaceholderText("Game.anonymous"), "  분류왕  ");
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    await waitFor(() => expect(scoreRequests()).toHaveLength(1));
    expect(JSON.parse(scoreRequests()[0][1].body).nickname).toBe("분류왕");
  });

  it("별명이 1글자면 등록하지 않고 안내한다", async () => {
    mockApi();
    const user = userEvent.setup();
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);
    await screen.findByText("🏆 TOP 100");
    await user.type(screen.getByPlaceholderText("Game.anonymous"), "a");
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    expect(window.alert).toHaveBeenCalledWith("Rankings.nicknameLength");
    expect(scoreRequests()).toHaveLength(0);
    // 다시 입력할 수 있게 창은 유지
    expect(screen.getByText("🏆 TOP 100")).toBeInTheDocument();
  });

  it("별명 입력은 16자까지만 된다", async () => {
    mockApi();
    const user = userEvent.setup();
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);
    await screen.findByText("🏆 TOP 100");

    const input = screen.getByPlaceholderText("Game.anonymous");
    await user.type(input, "a".repeat(20));

    expect(input).toHaveValue("a".repeat(16));
  });

  it("TOP 100 에 못 들면 등록 창이 뜨지 않는다", async () => {
    mockApi({ canEnter: false });
    const { onGameOver } = await startGame();

    await finishGame(onGameOver, { ...RESULT, score: 10 });

    await waitFor(() =>
      expect(
        fetchMock.mock.calls.some(([url]) =>
          (url as string).includes("/v1/leaderboards/")
        )
      ).toBe(true)
    );
    expect(screen.queryByText("🏆 TOP 100")).not.toBeInTheDocument();
  });

  it("세션 발급에 실패했으면 등록 창을 띄우지 않는다", async () => {
    mockApi();
    fetchMock.mockImplementationOnce(() =>
      jsonResponse({ success: false, message: "Too many requests" }, 429)
    );
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);

    // 랭킹 조회까지 가지 않는다
    await waitFor(() => expect(console.error).toHaveBeenCalled());
    expect(
      fetchMock.mock.calls.some(([url]) =>
        (url as string).includes("/v1/leaderboards/")
      )
    ).toBe(false);
    expect(screen.queryByText("🏆 TOP 100")).not.toBeInTheDocument();
  });

  it("이미 등록한 세션(409)이면 실패를 안내하고 창을 닫는다", async () => {
    mockApi({
      submitStatus: 409,
      submitBody: { success: false, message: "Score already submitted for this session" },
    });
    const user = userEvent.setup();
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);
    await screen.findByText("🏆 TOP 100");
    await user.type(screen.getByPlaceholderText("Game.anonymous"), "택배왕");
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    await waitFor(() =>
      expect(window.alert).toHaveBeenCalledWith("Rankings.submitFailed")
    );
    await waitFor(() =>
      expect(screen.queryByText("🏆 TOP 100")).not.toBeInTheDocument()
    );
  });

  it("일시적인 오류(500)면 실패를 안내하고 다시 시도할 수 있다", async () => {
    mockApi({ submitStatus: 500, submitBody: { message: "Internal Server Error" } });
    const user = userEvent.setup();
    const { onGameOver } = await startGame();

    await finishGame(onGameOver);
    await screen.findByText("🏆 TOP 100");
    await user.type(screen.getByPlaceholderText("Game.anonymous"), "택배왕");
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    await waitFor(() =>
      expect(window.alert).toHaveBeenCalledWith("Rankings.submitFailed")
    );
    expect(screen.getByText("🏆 TOP 100")).toBeInTheDocument();

    // 서버가 복구되면 같은 토큰으로 재시도
    mockApi();
    await user.click(screen.getByRole("button", { name: "Rankings.submit" }));

    // 실패한 1회 + 재시도 1회
    await waitFor(() => expect(scoreRequests()).toHaveLength(2));
    expect(scoreRequests()[1][1].headers.Authorization).toBe(`Bearer ${TOKEN}`);
    await waitFor(() =>
      expect(screen.queryByText("🏆 TOP 100")).not.toBeInTheDocument()
    );
  });
});

describe("시작 라인 선택", () => {
  it("기본값은 라인 1 이다", async () => {
    mockApi();
    await startGame();

    const args = initGameMock.mock.calls[0];
    expect(args[args.length - 1]).toBe(0);
  });

  it("선택한 라인으로 게임을 시작한다", async () => {
    mockApi();
    const user = userEvent.setup();
    render(<Game />);

    expect(screen.getByRole("radio", { name: "1" })).toHaveAttribute(
      "aria-checked",
      "true"
    );

    await user.click(screen.getByRole("radio", { name: "3" }));
    expect(screen.getByRole("radio", { name: "3" })).toHaveAttribute(
      "aria-checked",
      "true"
    );

    await user.click(screen.getByRole("button", { name: /Home\.play/ }));
    await waitFor(() => expect(initGameMock).toHaveBeenCalled());

    const args = initGameMock.mock.calls[0];
    expect(args[args.length - 1]).toBe(2);
  });
});
