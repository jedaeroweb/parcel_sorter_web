import type {
  GameState,
  Item,
  DropZone,
} from "./types";

import {
  BELT_Y,
  BELT_HEIGHT,
  MAX_STACK,
  WAREHOUSE_H,
  WAREHOUSE_W,
  WAREHOUSE_Y,
  RT_CHANGE_THRESHOLD,
} from "./constants";

import {
  getWarehouseX,
  isInWarehouse,
} from "./warehouse";

import {
  getZoneAccuracy,
} from "./dropzone";

export type GameTheme = "light" | "dark";

export type RenderContext = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  state: GameState;

  beltEndX: number;

  pauseButton: {
    x: number;
    y: number;
    w: number;
    h: number;
  };

  timeArea: {
    x: number;
    y: number;
    w: number;
    h: number;
  };

  t: (key: string) => string;
  getTheme: () => GameTheme;
};

export const THEME_COLORS = {
  light: {
    defaultText: "#333333",
    itemGroupText: "#ffffff",
    background: "#f3f4f6",
    warehouse: "#e7e5e4",
    warehouseLine: "#d6d3d1",
    warehouseBorder: "#a8a29e",
    warehouseHover: "#fef3c7",
    warehouseHoverBorder: "#d97706",
    warehouseText: "#374151",
    label: "#fffdf7",
    labelText: "#1c1917",
    labelHiddenText: "#78716c",
    badge: "#1c1917",
    badgeText: "#ffffff",
    conveyor: "#9ca3af",
    conveyorLine: "#d1d5db",
    zone: "#e5e7eb",
    zoneBorder: "#6b7280",
    zoneText: "#111827",
    itemBorder: "#374151",
    itemText: "#111827",
    secondaryText: "#4b5563",
    pauseButton: "#374151",
    pauseButtonHover: "#ca8a04",
  },

  dark: {
    defaultText: "#ffffff",
    itemGroupText: "#ffffff",
    background: "#17191d",
    warehouse: "#30343b",
    warehouseLine: "#3a3f47",
    warehouseBorder: "#4b525d",
    warehouseHover: "#3a3524",
    warehouseHoverBorder: "#facc15",
    warehouseText: "#f3f4f6",
    label: "#f8f6f0",
    labelText: "#111827",
    labelHiddenText: "#6b7280",
    badge: "#facc15",
    badgeText: "#111827",
    conveyor: "#454a54",
    conveyorLine: "#626975",
    zone: "#252930",
    zoneBorder: "#737b87",
    zoneText: "#f9fafb",
    itemBorder: "#111827",
    itemText: "#111827",
    secondaryText: "#d1d5db",
    pauseButton: "#f3f4f6",
    pauseButtonHover: "#fde047",
  },
} satisfies Record<GameTheme, Record<string, string>>;

export function drawBackground(rc: RenderContext) {
  const { ctx, canvas, getTheme } = rc;
  const colors = THEME_COLORS[getTheme()];

  ctx.fillStyle = colors.background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

export function drawConveyor(
  rc: RenderContext
) {
  const {
    ctx,
    state,
    beltEndX,
    getTheme
  } = rc;

  const colors = THEME_COLORS[getTheme()];

  ctx.fillStyle = colors.conveyor;

  ctx.fillRect(
    0,
    BELT_Y,
    beltEndX,
    BELT_HEIGHT
  );

  ctx.save();

  ctx.beginPath();

  ctx.rect(
    0,
    BELT_Y,
    beltEndX,
    BELT_HEIGHT
  );

  ctx.clip();

  ctx.strokeStyle = colors.conveyorLine;
  ctx.lineWidth = 2;

  for (
    let x = -40;
    x < beltEndX + 40;
    x += 40
  ) {
    ctx.beginPath();

    ctx.moveTo(
      x + state.beltOffset,
      BELT_Y
    );

    ctx.lineTo(
      x +
        20 +
        state.beltOffset,
      BELT_Y + BELT_HEIGHT
    );

    ctx.stroke();
  }

  ctx.restore();
}

export function drawWarehouse(
  rc: RenderContext
) {
  const {
    ctx,
    canvas,
    state,
    getTheme,
    t,
  } = rc;

  const warehouseX =
    getWarehouseX(canvas.width);

  const colors = THEME_COLORS[getTheme()];

  /* 창고 상자를 끌고 창고 위에 있으면 바닥을 강조한다. */
  const dragging = state.draggingItem;

  const hovering =
    !!dragging &&
    state.draggingSource === state.stackedItems &&
    isInWarehouse(
      dragging.x + dragging.size / 2,
      dragging.y + dragging.size / 2,
      canvas.width
    );

  ctx.save();

  ctx.beginPath();
  ctx.roundRect(
    warehouseX,
    WAREHOUSE_Y,
    WAREHOUSE_W,
    WAREHOUSE_H,
    8
  );

  ctx.fillStyle = hovering
    ? colors.warehouseHover
    : colors.warehouse;
  ctx.fill();

  /* 바닥 타일 줄눈 */
  ctx.clip();
  ctx.strokeStyle = colors.warehouseLine;
  ctx.lineWidth = 1;

  for (
    let gx = warehouseX + 45;
    gx < warehouseX + WAREHOUSE_W;
    gx += 45
  ) {
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, WAREHOUSE_Y);
    ctx.lineTo(gx + 0.5, WAREHOUSE_Y + WAREHOUSE_H);
    ctx.stroke();
  }

  for (
    let gy = WAREHOUSE_Y + 45;
    gy < WAREHOUSE_Y + WAREHOUSE_H;
    gy += 45
  ) {
    ctx.beginPath();
    ctx.moveTo(warehouseX, gy + 0.5);
    ctx.lineTo(warehouseX + WAREHOUSE_W, gy + 0.5);
    ctx.stroke();
  }

  ctx.restore();

  ctx.save();

  ctx.beginPath();
  ctx.roundRect(
    warehouseX + 0.5,
    WAREHOUSE_Y + 0.5,
    WAREHOUSE_W - 1,
    WAREHOUSE_H - 1,
    8
  );

  ctx.lineWidth = hovering ? 2 : 1;
  ctx.setLineDash(hovering ? [6, 4] : []);
  ctx.strokeStyle = hovering
    ? colors.warehouseHoverBorder
    : colors.warehouseBorder;
  ctx.stroke();

  ctx.restore();

  ctx.fillStyle = colors.warehouseText;

  ctx.font =
    "bold 18px Arial";

  ctx.textAlign = "center";

  ctx.fillText(
    `${t("floor")} (${state.stackedItems.length}/${MAX_STACK})`,
    warehouseX +
      WAREHOUSE_W / 2,
    WAREHOUSE_Y - 10
  );
}

/* "#rrggbb" 색을 amount(-1~1)만큼 어둡게/밝게 */
function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);

  const mix = (c: number) =>
    Math.round(
      amount < 0
        ? c * (1 + amount)
        : c + (255 - c) * amount
    );

  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);

  return `rgb(${r}, ${g}, ${b})`;
}

export function drawBrokenMark(
  ctx: CanvasRenderingContext2D,
  item: Item
) {
  if (!item.broken) {
    return;
  }

  ctx.save();

  const x = item.x;
  const y = item.y;
  const s = item.size;

  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = "#dc2626";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";

  const pad = 8;

  ctx.beginPath();

  ctx.moveTo(
    x + pad,
    y + pad
  );

  ctx.lineTo(
    x + s - pad,
    y + s - pad
  );

  ctx.moveTo(
    x + s - pad,
    y + pad
  );

  ctx.lineTo(
    x + pad,
    y + s - pad
  );

  ctx.stroke();

  ctx.restore();
}

/* 상자 한 개의 몸통: 그림자, 본체, 덮개 접힌 선, 테이프 */
function drawBoxBody(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  color: string,
  lifted: boolean
) {
  const r = 5;

  ctx.save();

  ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
  ctx.shadowBlur = lifted ? 14 : 3;
  ctx.shadowOffsetY = lifted ? 8 : 2;

  ctx.beginPath();
  ctx.roundRect(x, y, s, s, r);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.restore();

  ctx.save();

  ctx.beginPath();
  ctx.roundRect(x, y, s, s, r);
  ctx.clip();

  /* 위는 밝게, 아래는 어둡게 해서 입체감 */
  const grad = ctx.createLinearGradient(0, y, 0, y + s);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.18)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0.14)");
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, s, s);

  /* 덮개 접힌 선 */
  ctx.strokeStyle = shade(color, -0.25);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.26 + 0.5);
  ctx.lineTo(x + s, y + s * 0.26 + 0.5);
  ctx.stroke();

  /* 가운데 테이프 */
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.fillRect(x + s / 2 - 5, y, 10, s * 0.26);

  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x + 0.5, y + 0.5, s - 1, s - 1, r);
  ctx.strokeStyle = shade(color, -0.4);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

export function drawItem(
  ctx: CanvasRenderingContext2D,
  item: Item,
  theme: GameTheme,
  lifted = false
) {
  const colors = THEME_COLORS[theme];

  const groupSize =
    item.group?.items.length ?? 1;

  const s = item.size;

  /* 묶음은 뒤 상자부터 그린다 */
  for (
    let i = groupSize - 1;
    i >= 0;
    i--
  ) {
    drawBoxBody(
      ctx,
      item.x - i * 6,
      item.y - i * 6,
      s,
      item.color,
      lifted && i === groupSize - 1
    );
  }

  /* 운송장 라벨 */
  const labelX = item.x + 5;
  const labelY = item.y + s * 0.38;
  const labelW = s - 10;
  const labelH = s * 0.42;

  ctx.save();

  ctx.beginPath();
  ctx.roundRect(labelX, labelY, labelW, labelH, 3);
  ctx.fillStyle = colors.label;
  ctx.fill();
  ctx.strokeStyle = "rgba(0, 0, 0, 0.18)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = item.revealed
    ? colors.labelText
    : colors.labelHiddenText;

  ctx.font = "bold 15px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillText(
    item.revealed
      ? item.itemNo
      : "???",
    labelX + labelW / 2,
    labelY + labelH / 2 + 1
  );

  ctx.restore();

  drawBrokenMark(
    ctx,
    item
  );

  /* 묶음 개수 배지 (오른쪽 위) */
  if (groupSize > 1) {
    ctx.save();

    const cx = item.x + s - 2;
    const cy = item.y + 2;

    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fillStyle = colors.badge;
    ctx.fill();
    ctx.strokeStyle = colors.label;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = colors.badgeText;
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
      String(groupSize),
      cx,
      cy + 1
    );

    ctx.restore();
  }
}

function isDragging(
  state: GameState,
  item: Item
) {
  const dragging = state.draggingItem;

  return (
    !!dragging &&
    (item === dragging ||
      (!!item.group &&
        item.group === dragging.group))
  );
}

function drawItemList(
  rc: RenderContext,
  list: Item[]
) {
  const {
    ctx,
    state,
    getTheme
  } = rc;

  for (const item of list) {
    if (
      item.group &&
      item.group.leader !== item
    ) {
      continue;
    }

    if (isDragging(state, item)) {
      continue;
    }

    drawItem(
      ctx,
      item,
      getTheme()
    );
  }
}

export function drawItems(
  rc: RenderContext
) {
  drawItemList(rc, rc.state.items);
}

export function drawStackedItems(
  rc: RenderContext
) {
  drawItemList(rc, rc.state.stackedItems);
}

/* 끌고 있는 상자는 모든 것 위에, 들려 있는 느낌으로 그린다. */
export function drawDraggingItem(
  rc: RenderContext
) {
  const {
    ctx,
    state,
    getTheme
  } = rc;

  const dragging = state.draggingItem;

  if (!dragging) {
    return;
  }

  const item =
    dragging.group?.leader ?? dragging;

  drawItem(
    ctx,
    item,
    getTheme(),
    true
  );
}

export function drawDropZones(
  rc: RenderContext
) {
  const {
    ctx,
    state,
    getTheme,
    t,
  } = rc;

  const colors = THEME_COLORS[getTheme()];

  ctx.fillStyle = colors.zone;
  ctx.font =
    "bold 18px Arial";

  ctx.textAlign =
    "center";

  for (
    const zone of state.dropZones
  ) {
    ctx.fillStyle = colors.zone;
      "#1b1616";

    ctx.fillRect(
      zone.x,
      zone.y,
      zone.w,
      zone.h
    );

    ctx.strokeStyle = colors.zoneBorder;

    ctx.strokeRect(
      zone.x,
      zone.y,
      zone.w,
      zone.h
    );

    ctx.fillStyle =
      THEME_COLORS[getTheme()].zoneText;

    ctx.font =
      "bold 16px Arial";

    ctx.textAlign =
      "center";

    ctx.fillText(
      zone.name,
      zone.x +
        zone.w / 2,
      zone.y + 20
    );

    ctx.font =
      "12px Arial";

    ctx.fillText(
      `${zone.count}/${zone.capacity}`,
      zone.x +
        zone.w / 2,
      zone.y - 5
    );

    ctx.fillText(
      `${getZoneAccuracy(zone)}%`,
      zone.x +
        zone.w / 2,
      zone.y + 65
    );

    if (zone.replacing) {
      ctx.fillStyle =
        "#888";

      ctx.font =
        "bold 12px Arial";

      ctx.fillText(
        t("changingRt"),
        zone.x +
          zone.w / 2,
        zone.y + 85
      );
    } else if (
      zone.count >=
      RT_CHANGE_THRESHOLD
    ) {
      ctx.fillStyle =
        "#facc15";

      ctx.fillRect(
        zone.x + 5,
        zone.y + 72,
        zone.w - 10,
        24
      );

      ctx.fillStyle =
        "#000";

      ctx.font =
        "bold 12px Arial";

      ctx.fillText(
        t("changeRt"),
        zone.x +
          zone.w / 2,
        zone.y + 88
      );
    }
  }
}

export function drawPausedButton(
  rc: RenderContext,
  hovered: boolean
) {
  const {
    ctx,
    pauseButton,
    getTheme
  } = rc;

  ctx.save();

  ctx.textAlign =
    "center";

  ctx.textBaseline =
    "middle";

  const colors = THEME_COLORS[getTheme()];

  ctx.fillStyle =
    hovered
      ? colors.pauseButtonHover
      : colors.pauseButton;

  const barWidth = 6;
  const barHeight = 22;
  const gap = 6;

  const centerX =
    pauseButton.x +
    pauseButton.w / 2;

  const centerY =
    pauseButton.y +
    pauseButton.h / 2;

  ctx.fillRect(
    centerX -
      gap / 2 -
      barWidth,
    centerY -
      barHeight / 2,
    barWidth,
    barHeight
  );

  ctx.fillRect(
    centerX +
      gap / 2,
    centerY -
      barHeight / 2,
    barWidth,
    barHeight
  );

  ctx.restore();

  ctx.textAlign =
    "left";
}

export function drawScoreEffects(
  rc: RenderContext
) {
  const {
    ctx,
    state,
  } = rc;

  for (
    let i =
      state.scoreEffects.length - 1;
    i >= 0;
    i--
  ) {
    const effect =
      state.scoreEffects[i];

    ctx.save();

    ctx.globalAlpha =
      effect.life / 40;

    ctx.font =
      "bold 20px Arial";

    ctx.fillStyle =
      effect.text.startsWith("+")
        ? "#4ade80"
        : "#ef4444";

    ctx.textAlign =
      "left";

    ctx.fillText(
      effect.text,
      effect.x,
      effect.y
    );

    ctx.restore();

    effect.y -= 1.5;
    effect.life--;

    if (effect.life <= 0) {
      state.scoreEffects.splice(
        i,
        1
      );
    }
  }
}