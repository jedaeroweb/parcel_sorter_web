import type {
  GameState,
  Item,
} from "./types";

import {
  ITEM_SIZE,
  MAX_STACK,
  STACK_COLS,
  STACK_ROWS,
  WAREHOUSE_H,
  WAREHOUSE_MARGIN,
  WAREHOUSE_PADDING,
  WAREHOUSE_W,
  WAREHOUSE_Y,
} from "./constants";

import { normalizeGroup } from "./item";

/* 묶음 상자는 뒤쪽 상자가 좌상단으로 6px씩 밀려 그려진다. */
const GROUP_OFFSET = 6;

export function getWarehouseX(
  canvasWidth: number
) {
  return (
    canvasWidth -
    WAREHOUSE_W -
    WAREHOUSE_MARGIN
  );
}

export function isInWarehouse(
  x: number,
  y: number,
  canvasWidth: number
) {
  const wx = getWarehouseX(canvasWidth);

  return (
    x >= wx &&
    x <= wx + WAREHOUSE_W &&
    y >= WAREHOUSE_Y &&
    y <= WAREHOUSE_Y + WAREHOUSE_H
  );
}

/*
 * 자동 적재용 슬롯 좌표 (아래 줄부터 채운다).
 * 4열 × 8행 = 32칸으로 MAX_STACK(30)을 모두 담는다.
 */
function getSlot(
  index: number,
  canvasWidth: number,
  size: number
) {
  const wx = getWarehouseX(canvasWidth);

  const innerW =
    WAREHOUSE_W - WAREHOUSE_PADDING * 2 - size;
  const innerH =
    WAREHOUSE_H - WAREHOUSE_PADDING * 2 - size;

  const stepX = innerW / (STACK_COLS - 1);
  const stepY = innerH / (STACK_ROWS - 1);

  const col = index % STACK_COLS;
  const row = Math.floor(index / STACK_COLS);

  return {
    x: wx + WAREHOUSE_PADDING + col * stepX,
    y:
      WAREHOUSE_Y +
      WAREHOUSE_PADDING +
      innerH -
      row * stepY,
    stepX,
    stepY,
  };
}

/* 다른 상자와 겹치지 않는 첫 번째 빈 슬롯을 찾는다. */
function findFreeSlot(
  state: GameState,
  canvasWidth: number,
  size: number
) {
  const slotCount = STACK_COLS * STACK_ROWS;

  for (let i = 0; i < slotCount; i++) {
    const slot = getSlot(i, canvasWidth, size);

    const occupied = state.stackedItems.some(
      (other) =>
        Math.abs(other.x - slot.x) <
          slot.stepX * 0.6 &&
        Math.abs(other.y - slot.y) <
          slot.stepY * 0.6
    );

    if (!occupied) {
      return slot;
    }
  }

  return getSlot(
    state.stackedItems.length % slotCount,
    canvasWidth,
    size
  );
}

/* 상자(묶음 포함)가 창고 안에 완전히 들어오도록 위치를 보정한다. */
export function clampToWarehouse(
  item: Item,
  canvasWidth: number
) {
  const wx = getWarehouseX(canvasWidth);

  const back =
    ((item.group?.items.length ?? 1) - 1) *
    GROUP_OFFSET;

  const minX = wx + WAREHOUSE_PADDING + back;
  const maxX =
    wx + WAREHOUSE_W - WAREHOUSE_PADDING - item.size;

  const minY = WAREHOUSE_Y + WAREHOUSE_PADDING + back;
  const maxY =
    WAREHOUSE_Y +
    WAREHOUSE_H -
    WAREHOUSE_PADDING -
    item.size;

  item.x = Math.min(Math.max(item.x, minX), maxX);
  item.y = Math.min(Math.max(item.y, minY), maxY);

  if (item.group) {
    normalizeGroup(item.group);
  }
}

/* 스테이지 초기화 등에서 창고 상자를 슬롯에 다시 정렬한다. */
export function restackWarehouse(
  state: GameState,
  canvasWidth: number
) {
  state.stackedItems.forEach((item, i) => {
    const slot = getSlot(
      i,
      canvasWidth,
      item.size || ITEM_SIZE
    );

    item.x = slot.x;
    item.y = slot.y;
  });
}

export function storeItem(
  state: GameState,
  item: Item,
  canvasWidth: number
) {
  const itemsToStore =
    item.group
      ? [...item.group.items]
      : [item];

  for (const groupItem of itemsToStore) {
    if (
      state.stackedItems.length >=
      MAX_STACK
    ) {
      break;
    }

    const slot = findFreeSlot(
      state,
      canvasWidth,
      groupItem.size
    );

    state.stackedItems.push({
      color: groupItem.color,
      size: groupItem.size,
      itemNo: groupItem.itemNo,

      revealed:
        groupItem.revealed,

      revealAttempts: 0,

      broken: groupItem.broken,
      miss: groupItem.miss,

      group: undefined,

      x: slot.x,
      y: slot.y,
    });

    groupItem.group = undefined;
  }

  for (const groupItem of itemsToStore) {
    const index =
      state.items.indexOf(groupItem);

    if (index >= 0) {
      state.items.splice(index, 1);
    }
  }
}

export function removeFromWarehouse(
  state: GameState,
  item: Item
) {
  const index =
    state.stackedItems.indexOf(item);

  if (index >= 0) {
    state.stackedItems.splice(
      index,
      1
    );
  }
}

export function addToBelt(
  state: GameState,
  item: Item,
  x: number
) {
  item.x =
    x - item.size / 2;

  item.y = 150;

  const oldIndex =
    state.items.indexOf(item);

  if (oldIndex >= 0) {
    state.items.splice(
      oldIndex,
      1
    );
  }

  state.items.push(item);

  state.items.sort(
    (a, b) => a.x - b.x
  );
}
