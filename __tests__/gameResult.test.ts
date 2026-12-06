import { getGameResult } from "@/src/game/game";
import { STAGES } from "@/src/game/stages";
import { createGameState } from "@/src/game/state";

describe("getGameResult", () => {
  it("랭킹 등록에 필요한 점수·라인·정확도·택배 통계를 만든다", () => {
    const state = createGameState();
    state.score = 4321;
    state.currentStage = 1; // 두 번째 라인
    state.remainTime = 40;
    state.dropSuccess = 18;
    state.dropFail = 2;

    expect(getGameResult(state)).toEqual({
      score: 4321,
      stage: 2,
      accuracy: 90,
      playTime: STAGES[0].time + STAGES[1].time - 40,
      totalPackages: 20,
      correctPackages: 18,
      wrongPackages: 2,
    });
  });

  it("처리한 택배가 없으면 정확도는 100 이고 통계는 0 이다", () => {
    const state = createGameState();

    expect(getGameResult(state)).toMatchObject({
      stage: 1,
      accuracy: 100,
      totalPackages: 0,
      correctPackages: 0,
      wrongPackages: 0,
    });
  });

  it("전체 택배 수는 항상 정답 + 오답 이다 (API 검증 규칙)", () => {
    const state = createGameState();
    state.dropSuccess = 7;
    state.dropFail = 5;

    const result = getGameResult(state);

    expect(result.totalPackages).toBe(
      result.correctPackages + result.wrongPackages
    );
  });
});
