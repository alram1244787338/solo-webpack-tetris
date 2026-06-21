export const COLS = 10;
export const ROWS = 20;
export const BLOCK_SIZE = 30;
export const CANVAS_WIDTH = COLS * BLOCK_SIZE;
export const CANVAS_HEIGHT = ROWS * BLOCK_SIZE;

export const COLORS = {
  background: '#0f0f1e',
  gridLine: 'rgba(255, 255, 255, 0.05)',
  border: '#4a4e69',
  I: '#00f0f0',
  O: '#f0f000',
  T: '#a000f0',
  S: '#00f000',
  Z: '#f00000',
  J: '#0000f0',
  L: '#f0a000',
};

export const SHAPES = {
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ],
};

export const PIECE_TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

export const LINE_SCORES = {
  1: 100,
  2: 300,
  3: 500,
  4: 800,
};

export const DROP_INTERVAL = {
  1: 1000,
  2: 900,
  3: 800,
  4: 700,
  5: 600,
  6: 500,
  7: 400,
  8: 300,
  9: 200,
  10: 100,
};

export const LINES_PER_LEVEL = 10;
