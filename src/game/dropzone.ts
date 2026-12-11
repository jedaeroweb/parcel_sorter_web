import type {
  DropZone,
  GameState,
} from "./types";

import {
  RT_CAPACITY,
  RT_CHANGE_THRESHOLD,
} from "./constants";

import { STAGES } from "./stages";

export function getZoneAccuracy(
  zone: DropZone
) {
  const total =
    zone.success + zone.fail;

  if (total === 0) {
    return "0";
  }

  return (
    (zone.success / total) *
    100
  ).toFixed(0);
}

/* 위/아래 줄 y. 오분류/파손도 같은 줄에 맞춰야 교체 버튼이 벨트나 화면 밖에 걸리지 않는다. */
const TOP_ZONE_Y = 20;
const BOTTOM_ZONE_Y = 280;

/* RT 사이 간격 */
const ZONE_GAP = 30;

/* 일반 RT 와 오분류/파손 사이 간격 */
const SPECIAL_ZONE_GAP = ZONE_GAP * 2;

/* 위쪽 RT 가 왼쪽 HUD 와 띄울 최소 간격 */
const HUD_GAP = 20;

/*
 * RT 를 오른쪽(오분류/파손) 쪽으로 붙여 배치한다.
 * 위쪽 줄은 왼쪽 HUD(라인/성과/퇴근까지) 영역(hudRight)을
 * 넘지 않는 개수만 두고, 나머지는 아래쪽 줄로 보낸다.
 */
export function updateDropZones(
  state: GameState,
  canvasWidth: number,
  beltEndX: number,
  t: (key: string) => string,
  hudRight = 0
) {
  state.dropZones.length = 0;

  const itemNumbers =
    state.itemNumbers;

  const zoneWidth = 70;

  const gap = ZONE_GAP;

  // 오분류/파손: 각 줄의 맨 오른쪽 칸
  const specialX =
    beltEndX - zoneWidth;

  // 숫자 RT 의 오른쪽 끝: 오분류/파손 바로 왼쪽
  const rightEdge =
    specialX - SPECIAL_ZONE_GAP;

  // 위쪽 줄에 HUD 를 가리지 않고 들어가는 RT 수
  const topAvailable =
    rightEdge - (hudRight + HUD_GAP);

  const topFit = Math.max(
    1,
    Math.floor(
      (topAvailable + gap) /
        (zoneWidth + gap)
    )
  );

  const topCount = Math.min(
    Math.ceil(itemNumbers.length / 2),
    topFit
  );

  itemNumbers.forEach(
    (itemNo, i) => {
      const isTop = i < topCount;

      const rowCount = isTop
        ? topCount
        : itemNumbers.length - topCount;

      const col = isTop
        ? i
        : i - topCount;

      const rowWidth =
        rowCount * zoneWidth +
        (rowCount - 1) * gap;

      const zoneX =
        rightEdge -
        rowWidth +
        col * (zoneWidth + gap);

      const zoneY = isTop
        ? TOP_ZONE_Y
        : BOTTOM_ZONE_Y;

      state.dropZones.push({
        itemNo,
        name: String(itemNo),

        x: zoneX,
        y: zoneY,

        w: zoneWidth,
        h: 50,

        count: 0,
        capacity: RT_CAPACITY,

        success: 0,
        fail: 0,

        replacing: false,

        targetX: zoneX,
        replaceProgress: 0,
        replaceReward: 0,

        originalY: zoneY,
      });
    }
  );

  state.dropZones.push({
    itemNo: -1,
    name: t("broken"),

    x: specialX,

    y: BOTTOM_ZONE_Y,

    w: zoneWidth,
    h: 50,

    count: 0,
    capacity: RT_CAPACITY,

    success: 0,
    fail: 0,

    replacing: false,

    targetX: specialX,

    replaceProgress: 0,
    replaceReward: 0,

    originalY: BOTTOM_ZONE_Y,
  });

  state.dropZones.push({
    itemNo: -2,
    name: t("miss"),

    x: specialX,

    y: TOP_ZONE_Y,

    w: zoneWidth,
    h: 50,

    count: 0,
    capacity: RT_CAPACITY,

    success: 0,
    fail: 0,

    replacing: false,

    targetX: specialX,

    replaceProgress: 0,
    replaceReward: 0,

    originalY: TOP_ZONE_Y,
  });
}

export function isDropZoneHit(
  item: any,
  zone: DropZone
) {
  return (
    item.x <
      zone.x + zone.w &&
    item.x + item.size >
      zone.x &&
    item.y <
      zone.y + zone.h &&
    item.y + item.size >
      zone.y
  );
}

export function checkDrop(
  item: any,
  zone: DropZone
) {
  /* 파손 상자는 어느 RT 에나 들어가지만, 파손 RT 가 아니면 오답이다 */
  if (item.broken && zone.itemNo !== -1) {
    return false;
  }

  if (
    !item.broken &&
    zone.itemNo === -1
  ) {
    return null;
  }

  if (
    zone.itemNo === -2
  ) {
    return item.miss;
  }

  if (
    zone.itemNo === -1
  ) {
    return item.broken;
  }

  return (
    !item.broken &&
    !item.miss &&
    item.itemNo === zone.itemNo
  );
}

export function canReplaceZone(
  zone: DropZone
) {
  return (
    zone.count >=
      RT_CHANGE_THRESHOLD &&
    !zone.replacing
  );
}

/*
 * RT 교체에 걸리는 시간 (60fps 기준 프레임, 약 2.1초).
 * 아래 구간 값은 전체를 1로 본 진행도다.
 */
export const REPLACE_FRAMES = 126;

const LIFT_END = 0.14;
const OUT_END = 0.42;
const SWAP_AT = 0.46;
const IN_START = 0.5;

/* 새 RT 가 제자리에 닿는 시점. 이후는 완료 표시 구간이다. */
export const REPLACE_LANDED = 0.86;

/*
 * 교체 진행도(0~1)에 따른 카드 움직임.
 * offset: 0 이면 제자리, 1 이면 화면 밖. tilt: 기울기(라디안).
 */
export function getReplaceMotion(progress: number) {
  /* 덜컹거리며 반대쪽으로 살짝 당겨진다 */
  if (progress < LIFT_END) {
    const u = progress / LIFT_END;

    return {
      offset: -0.06 * Math.sin((u * Math.PI) / 2),
      tilt: 0.04 * Math.sin(u * Math.PI * 4),
    };
  }

  /* 기울어지며 점점 빠르게 빠져나간다 */
  if (progress < OUT_END) {
    const u = (progress - LIFT_END) / (OUT_END - LIFT_END);

    return {offset: -0.06 + 1.06 * u * u * u, tilt: 0.12 * u};
  }

  if (progress < IN_START) {
    return {offset: 1, tilt: 0};
  }

  /* 새 RT 가 들어와 살짝 지나쳤다가 자리 잡는다 */
  if (progress < REPLACE_LANDED) {
    const u = (progress - IN_START) / (REPLACE_LANDED - IN_START);
    const v = u - 1;

    return {offset: -2.2 * v * v * v - 1.2 * v * v, tilt: 0.12 * v};
  }

  return {offset: 0, tilt: 0};
}

export function startReplaceZone(zone: DropZone) {
  zone.replacing = true;
  zone.replaceProgress = 0;

  /* 묶음 상자 때문에 정원을 넘겨도 보상은 정원까지만 준다 */
  zone.replaceReward = Math.min(zone.count, zone.capacity);
}

export function updateReplacingZones(
  state: GameState,
  height: number
) {
  for (const zone of state.dropZones) {
    if (!zone.replacing) {
      continue;
    }

    const before = zone.replaceProgress;

    zone.replaceProgress = Math.min(1, before + 1 / REPLACE_FRAMES);

    /* 화면 밖에 있을 때 빈 RT 로 바꾼다 */
    if (before < SWAP_AT && zone.replaceProgress >= SWAP_AT) {
      zone.count = 0;
      zone.success = 0;
      zone.fail = 0;
    }

    if (zone.replaceProgress >= 1) {
      zone.replacing = false;
      zone.replaceProgress = 0;
      zone.y = zone.originalY;

      state.score += zone.replaceReward;
      state.scoreBounce = 12;

      state.scoreEffects.push({
        text: `+${zone.replaceReward}`,
        x: state.scoreEffectX,
        y: 30,
        life: 50,
      });

      continue;
    }

    const outsideY = zone.originalY < height / 2 ? -100 : height + 100;

    zone.y =
      zone.originalY +
      (outsideY - zone.originalY) *
        getReplaceMotion(zone.replaceProgress).offset;
  }
}
