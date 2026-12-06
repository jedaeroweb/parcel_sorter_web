import { config } from "@/src/config";

export type LeaderboardItem = {
  rank: number;
  nickname: string;
  score: number;
  duration_ms: number;
  // 도달한 라인(스테이지). 기록이 없으면 null
  stage: number | null;
  // 정확도(%). 기록이 없으면 null
  accuracy: number | null;
};

export type LeaderboardResponse = {
  game_id: string;
  total: number;
  items: LeaderboardItem[];
};

export type GameSession = {
  session_id: string;
  access_token: string;
  expires_in: number;
};

export type ScoreStats = {
  total_packages: number;
  correct_packages: number;
  wrong_packages: number;
};

export type ScoreSubmit = {
  nickname: string;
  score: number;
  duration_ms: number;
  stage: number;
  stats: ScoreStats;
};

export type ScoreResult = {
  success: boolean;
  rank: number;
  score: number;
  message: string;
};

export class RankingApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

async function request<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(
    `${config.rankingApi.baseUrl}${path}`,
    init
  );

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      (body && typeof body.message === "string" && body.message) ||
      `Ranking API error (${res.status})`;

    throw new RankingApiError(res.status, message);
  }

  return body as T;
}

/** 게임 시작 시 세션(토큰) 발급 */
export function issueGameSession() {
  return request<GameSession>("/v1/game-sessions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      game_id: config.game.id,
      platform: config.game.platform,
      version: config.game.version,
    }),
  });
}

/** 게임 종료 후 점수 등록 (세션당 1회) */
export function submitScore(
  accessToken: string,
  data: ScoreSubmit
) {
  return request<ScoreResult>("/v1/scores", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(data),
  });
}

/** 전체 랭킹 (limit 최대 100) */
export function getLeaderboard(
  limit: number = config.ranking.maxRank,
  init?: RequestInit
) {
  return request<LeaderboardResponse>(
    `/v1/leaderboards/${encodeURIComponent(config.game.id)}?limit=${limit}`,
    init
  );
}

/** 해당 점수가 TOP N 에 들어갈 수 있는지 */
export async function canEnterRanking(score: number) {
  const maxRank = config.ranking.maxRank;
  const { items } = await getLeaderboard(maxRank, { cache: "no-store" });

  if (items.length < maxRank) {
    return true;
  }

  return score > items[items.length - 1].score;
}
