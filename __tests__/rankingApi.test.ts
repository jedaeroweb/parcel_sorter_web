import { config } from "@/src/config";
import {
  RankingApiError,
  canEnterRanking,
  getLeaderboard,
  issueGameSession,
  submitScore,
  type LeaderboardItem,
} from "@/src/rankingApi";

const BASE_URL = config.rankingApi.baseUrl;

const fetchMock = jest.fn();

function jsonResponse(body: unknown, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  });
}

function leaderboardItems(count: number, lowestScore = 1000): LeaderboardItem[] {
  return Array.from({ length: count }, (_, i) => ({
    rank: i + 1,
    nickname: `player${i + 1}`,
    score: lowestScore + (count - 1 - i) * 10,
    duration_ms: 60_000,
    stage: 3,
    accuracy: 95.5,
  }));
}

function lastCall() {
  const [url, init] = fetchMock.mock.calls[fetchMock.mock.calls.length - 1];
  return {
    url: url as string,
    init: init as RequestInit,
    body: init?.body ? JSON.parse(init.body as string) : undefined,
  };
}

beforeEach(() => {
  fetchMock.mockReset();
  global.fetch = fetchMock as unknown as typeof fetch;
});

describe("issueGameSession", () => {
  it("설정의 game_id / platform / version 으로 세션을 발급한다", async () => {
    fetchMock.mockReturnValue(
      jsonResponse(
        { session_id: "s1", access_token: "token-123", expires_in: 1800 },
        201
      )
    );

    const session = await issueGameSession();

    expect(session.access_token).toBe("token-123");

    const { url, init, body } = lastCall();
    expect(url).toBe(`${BASE_URL}/v1/game-sessions`);
    expect(init.method).toBe("POST");
    expect(body).toEqual({
      game_id: config.game.id,
      platform: config.game.platform,
      version: config.game.version,
    });
  });
});

describe("submitScore", () => {
  const score = {
    nickname: "택배왕",
    score: 12345,
    duration_ms: 250_000,
    stage: 3,
    stats: {
      total_packages: 100,
      correct_packages: 90,
      wrong_packages: 10,
    },
  };

  it("Bearer 토큰과 함께 점수·라인·통계를 보낸다", async () => {
    fetchMock.mockReturnValue(
      jsonResponse(
        { success: true, rank: 7, score: 12345, message: "Score submitted" },
        201
      )
    );

    const result = await submitScore("token-123", score);

    expect(result.rank).toBe(7);

    const { url, init, body } = lastCall();
    expect(url).toBe(`${BASE_URL}/v1/scores`);
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({
      Authorization: "Bearer token-123",
      "Content-Type": "application/json",
    });
    expect(body).toEqual(score);
  });

  it("API 에러 메시지와 상태 코드를 RankingApiError 로 던진다", async () => {
    fetchMock.mockReturnValue(
      jsonResponse(
        { success: false, message: "Score already submitted for this session" },
        409
      )
    );

    const error = await submitScore("token-123", score).catch((e) => e);

    expect(error).toBeInstanceOf(RankingApiError);
    expect(error.status).toBe(409);
    expect(error.message).toBe("Score already submitted for this session");
  });

  it("응답 본문이 JSON 이 아니어도 상태 코드로 에러를 만든다", async () => {
    fetchMock.mockReturnValue(
      Promise.resolve({
        ok: false,
        status: 502,
        json: () => Promise.reject(new SyntaxError("bad json")),
      })
    );

    const error = await submitScore("token-123", score).catch((e) => e);

    expect(error).toBeInstanceOf(RankingApiError);
    expect(error.status).toBe(502);
  });
});

describe("getLeaderboard", () => {
  it("설정의 game_id 로 랭킹을 조회한다", async () => {
    fetchMock.mockReturnValue(
      jsonResponse({ game_id: "parcel-sorter", total: 1, items: leaderboardItems(1) })
    );

    const data = await getLeaderboard(50);

    expect(data.items[0]).toMatchObject({ stage: 3, accuracy: 95.5 });
    expect(lastCall().url).toBe(
      `${BASE_URL}/v1/leaderboards/${config.game.id}?limit=50`
    );
  });
});

describe("canEnterRanking", () => {
  const maxRank = config.ranking.maxRank;

  function mockLeaderboard(items: LeaderboardItem[]) {
    fetchMock.mockReturnValue(
      jsonResponse({ game_id: "parcel-sorter", total: items.length, items })
    );
  }

  it("랭킹이 다 차지 않았으면 등록할 수 있다", async () => {
    mockLeaderboard(leaderboardItems(maxRank - 1, 5000));

    await expect(canEnterRanking(0)).resolves.toBe(true);
  });

  it("꼴찌 점수보다 높으면 등록할 수 있다", async () => {
    mockLeaderboard(leaderboardItems(maxRank, 1000));

    await expect(canEnterRanking(1001)).resolves.toBe(true);
  });

  it("꼴찌 점수와 같거나 낮으면 등록할 수 없다", async () => {
    mockLeaderboard(leaderboardItems(maxRank, 1000));

    await expect(canEnterRanking(1000)).resolves.toBe(false);
    await expect(canEnterRanking(999)).resolves.toBe(false);
  });

  it(`TOP ${maxRank} 를 캐시 없이 조회한다`, async () => {
    mockLeaderboard([]);

    await canEnterRanking(100);

    const { url, init } = lastCall();
    expect(url).toContain(`limit=${maxRank}`);
    expect(init.cache).toBe("no-store");
  });
});
