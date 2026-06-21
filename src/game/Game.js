export class Game {
  constructor() {
    this.board = [];
    this.currentPiece = null;
    this.score = 0;
    this.level = 1;
    this.lines = 0;
    this.isGameOver = false;
    this.isPaused = false;
  }

  init() {
    this.board = Array.from({ length: 20 }, () => Array(10).fill(null));
    this.score = 0;
    this.level = 1;
    this.lines = 0;
    this.isGameOver = false;
    this.isPaused = false;
  }

  update() {
    if (this.isGameOver || this.isPaused) return;
  }
}
