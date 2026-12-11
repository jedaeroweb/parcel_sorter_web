export const WAREHOUSE_W = 180;
export const WAREHOUSE_H = 310;
export const WAREHOUSE_MARGIN = 20;
export const WAREHOUSE_Y = 60;
export const WAREHOUSE_PADDING = 6;

export const DROP_ZONE_START_X = 250;
export const DROP_ZONE_END_MARGIN = 40;

export const BELT_Y = 130;
export const BELT_HEIGHT = 100;

export const ITEM_SIZE = 50;

/* 골판지 상자 색 (밝은 크라프트 ~ 짙은 크라프트) */
export const ITEM_COLORS = [
  "#d2a36c",
  "#c99860",
  "#c08d55",
  "#d8ad7a",
  "#b98650",
];

export const ITEM_FONT = "bold 18px Arial";
export const ITEM_TEXT_ALIGN = "center";

export const MAX_STACK = 30;

export const RT_CAPACITY = 20;
export const RT_CHANGE_THRESHOLD =
  Math.round(RT_CAPACITY * 0.9);

export const STACK_COLS = 4;
export const STACK_ROWS =
  Math.ceil(MAX_STACK / STACK_COLS);

export const STACK_SPACING = 40;

export const MAX_GROUP_SIZE = 3;

export const NO_SPAWN_RATE = 0.2;
export const MULTI_SPAWN_RATE = 0.1;