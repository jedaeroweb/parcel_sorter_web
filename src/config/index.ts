/**
 * 앱 설정
 *
 * APP_ENV(.env) 값에 따라 랭킹 API 주소가 결정된다.
 *   - development → http://localhost:8000
 *   - production  → https://ranking-api.jedaeroweb.co.kr
 *
 * APP_ENV 는 next.config.ts 의 `env` 로 빌드 시 클라이언트 번들에도 주입된다.
 * 값을 바꾸면 다시 빌드해야 한다.
 */

export type AppEnv = "development" | "production";

function resolveAppEnv(): AppEnv {
  const value = process.env.APP_ENV;

  if (value === "production" || value === "development") {
    return value;
  }

  // APP_ENV 가 없으면 NODE_ENV 기준으로 판단
  return process.env.NODE_ENV === "production"
    ? "production"
    : "development";
}

export const APP_ENV: AppEnv = resolveAppEnv();

const RANKING_API_BASE_URLS: Record<AppEnv, string> = {
  development: "http://localhost:8000",
  production: "https://ranking-api.jedaeroweb.co.kr",
};

export const config = {
  appEnv: APP_ENV,

  rankingApi: {
    baseUrl: RANKING_API_BASE_URLS[APP_ENV],
  },

  game: {
    // 랭킹 API 에 등록된 게임 ID
    id: "parcel-sorter",
    // "web" | "android" | "ios"
    platform: "web" as "web" | "android" | "ios",
    // 게임 버전 (영문/숫자/.-+ 만 허용, 최대 20자)
    version: "0.1.0",
  },

  ranking: {
    // 랭킹에 등록 가능한 최대 순위
    maxRank: 100,
    // 랭킹 페이지 한 페이지당 표시 개수
    pageSize: 10,
  },
} as const;
