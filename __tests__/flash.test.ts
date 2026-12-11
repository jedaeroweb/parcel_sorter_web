import { checkDrop, updateDropZones } from "../src/game/dropzone";
import {
  FLASH_DURATION,
  getFlashMaxWidth,
  showFlash,
  updateFlash,
  wrapText,
} from "../src/game/flash";
import { createGameState } from "../src/game/state";

describe("파손 상자", () => {
  const broken = {broken: true, miss: false, itemNo: "0"};

  it("파손 RT 에서만 정답이고, 다른 RT 에서는 오답이다", () => {
    const state = createGameState();
    state.itemNumbers = ["0", "1"];
    updateDropZones(state, 1160, 940, key => key, 287);

    for (const zone of state.dropZones) {
      expect(checkDrop(broken, zone)).toBe(zone.itemNo === -1);
    }
  });
});

describe("플래시 메시지", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  function run(state: ReturnType<typeof createGameState>, ms: number) {
    for (let i = 0; i < ms; i += 50) {
      jest.advanceTimersByTime(50);
      updateFlash(state);
    }
  }

  it("정해진 시간 뒤 사라지고, 일시정지 중에는 멈춘다", () => {
    const state = createGameState();

    showFlash(state, "안내");
    run(state, FLASH_DURATION - 50);
    expect(state.flash?.text).toBe("안내");

    state.paused = true;
    run(state, 10000);
    expect(state.flash?.text).toBe("안내");

    state.paused = false;
    run(state, 50);
    expect(state.flash).toBeNull();
  });

  it("once 를 주면 한 번만, 안 주면 매번 보인다", () => {
    const state = createGameState();

    showFlash(state, "A", {once: "a", type: "warning", duration: 1000});
    expect(state.flash).toMatchObject({text: "A", type: "warning"});
    run(state, 1000);
    expect(state.flash).toBeNull();

    showFlash(state, "A", {once: "a"});
    expect(state.flash).toBeNull();

    showFlash(state, "B");
    showFlash(state, "C");
    expect(state.flash).toMatchObject({text: "C", type: "info"});
  });

  it("위쪽 RT 를 가리지 않는 너비로 줄을 바꾼다", () => {
    const state = createGameState();
    state.itemNumbers = Array.from({length: 12}, (_, i) => String(i));
    updateDropZones(state, 1160, 940, key => key, 287);

    const top = state.dropZones.filter(z => z.originalY < 100);
    expect(20 + getFlashMaxWidth(state)).toBeLessThan(
      Math.min(...top.map(z => z.x)),
    );

    const measure = (text: string) => text.length * 10;

    expect(wrapText("aaa bbb ccc", 70, measure)).toEqual(["aaa bbb", "ccc"]);
    expect(wrapText("破損した荷物", 40, measure)).toEqual(["破損した", "荷物"]);
  });
});
