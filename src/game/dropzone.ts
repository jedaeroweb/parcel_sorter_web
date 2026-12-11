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

/* RT 와 오분류/파손 사이 간격 */
const SPECIAL_ZONE_GAP = 20;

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

  const brokenZoneWidth = 100;
  const wrongZoneWidth = 100;

  const gap = ZONE_GAP;

  // 모든 RT 의 오른쪽 끝: 오분류/파손 바로 왼쪽
  const rightEdge =
    beltEndX -
    Math.max(brokenZoneWidth, wrongZoneWidth) -
    SPECIAL_ZONE_GAP;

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
        targetY: zoneY,

        originalY: zoneY,
      });
    }
  );

  state.dropZones.push({
    itemNo: -1,
    name: t("broken"),

    x:
      beltEndX -
      brokenZoneWidth,

    y: BOTTOM_ZONE_Y,

    w: brokenZoneWidth,
    h: 50,

    count: 0,
    capacity: RT_CAPACITY,

    success: 0,
    fail: 0,

    replacing: false,

    targetX:
      beltEndX -
      brokenZoneWidth,

    targetY: BOTTOM_ZONE_Y,

    originalY: BOTTOM_ZONE_Y,
  });

  state.dropZones.push({
    itemNo: -2,
    name: t("miss"),

    x:
      beltEndX -
      wrongZoneWidth,

    y: TOP_ZONE_Y,

    w: wrongZoneWidth,
    h: 50,

    count: 0,
    capacity: RT_CAPACITY,

    success: 0,
    fail: 0,

    replacing: false,

    targetX:
      beltEndX -
      wrongZoneWidth,

    targetY: TOP_ZONE_Y,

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
  if (item.broken && zone.itemNo !== -1) {
    return null;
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

export function startReplaceZone(
  zone: DropZone,
  height: number
) {
  zone.replacing = true;

  zone.targetY =
    zone.y < height / 2
      ? -100
      : height + 100;
}

export function updateReplacingZones(
  state: GameState,
  width: number,
  height: number
) {
  for (const zone of state.dropZones) {
    if (!zone.replacing) {
      continue;
    }

    zone.y +=
      (zone.targetY - zone.y) *
      0.1;

    if (
      Math.abs(
        zone.targetY - zone.y
      ) < 2
    ) {
      if (
        zone.targetY < 0 ||
        zone.targetY > height
      ) {
        zone.count = 0;
        zone.success = 0;
        zone.fail = 0;

        state.score += 30;
        state.scoreBounce = 12;

        state.scoreEffects.push({
          text: "+30",
          x: state.scoreEffectX,
          y: 30,
          life: 50,
        });

        zone.y =
          zone.originalY <
          height / 2
            ? -100
            : height + 100;

        zone.targetY =
          zone.originalY;
      } else {
        zone.replacing = false;
        zone.y =
          zone.originalY;
      }
    }
  }
}