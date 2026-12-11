import { RT_CHANGE_THRESHOLD } from "../src/game/constants";
import {
  REPLACE_FRAMES,
  startReplaceZone,
  updateDropZones,
  updateReplacingZones,
} from "../src/game/dropzone";
import { updateGame, type GameRuntime } from "../src/game/game";
import { createGameState } from "../src/game/state";

describe("RT 교체", () => {
  it.each([
    [17, 17],
    [18, 18],
    [19, 19],
    [20, 20],
    [22, 20],
  ])("%i개 채운 RT 는 교체가 끝난 뒤 %i점을 준다", (count, reward) => {
    const state = createGameState();
    state.itemNumbers = ["0"];
    updateDropZones(state, 1160, 940, key => key, 270);

    const zone = state.dropZones[0];
    zone.count = count;
    startReplaceZone(zone);

    while (zone.replacing) {
      expect(state.score).toBe(0);
      updateReplacingZones(state, 400);
    }

    expect(state.score).toBe(reward);
    expect(state.scoreEffects.map(e => e.text)).toEqual([`+${reward}`]);
  });

  it("교체는 126프레임 걸리고, 화면 밖에서 빈 RT 로 바뀐다", () => {
    const state = createGameState();
    state.itemNumbers = ["0", "1"];
    updateDropZones(state, 1160, 940, key => key, 270);

    for (const zone of state.dropZones) {
      zone.count = RT_CHANGE_THRESHOLD;
      startReplaceZone(zone);
    }

    let frames = 0;

    while (state.dropZones.some(z => z.replacing)) {
      const counts = state.dropZones.map(z => z.count);
      updateReplacingZones(state, 400);
      frames++;

      state.dropZones.forEach((zone, i) => {
        if (zone.count !== counts[i]) {
          expect(zone.y + zone.h < 0 || zone.y > 400).toBe(true);
        }
      });

      expect(frames).toBeLessThan(200);
    }

    /* 부동소수 누적 오차로 한 프레임 차이날 수 있다 */
    expect(Math.abs(frames - REPLACE_FRAMES)).toBeLessThanOrEqual(1);
    expect(state.dropZones.every(z => z.count === 0 && z.y === z.originalY)).toBe(true);
    expect(state.score).toBe(RT_CHANGE_THRESHOLD * state.dropZones.length);
  });

  it("일시정지 중에는 교체가 멈추고, 풀면 이어진다", () => {
    const state = createGameState();
    state.itemNumbers = ["0", "1"];
    updateDropZones(state, 1160, 940, key => key, 270);
    state.remainTime = 100;
    state.lastTick = Date.now();

    const runtime = {
      state,
      width: 1160,
      height: 400,
      beltEndX: 940,
    } as unknown as GameRuntime;

    const zone = state.dropZones[0];
    startReplaceZone(zone);

    state.paused = true;
    updateGame(runtime);
    expect(zone.replaceProgress).toBe(0);

    state.paused = false;
    updateGame(runtime);
    expect(zone.replaceProgress).toBeGreaterThan(0);
  });
});
