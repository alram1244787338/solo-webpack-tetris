import { COLS, ROWS, BLOCK_SIZE, COLORS } from '../game/constants.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  clear() {
    this.ctx.fillStyle = COLORS.background;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawGrid() {
    this.ctx.strokeStyle = COLORS.gridLine;
    this.ctx.lineWidth = 1;

    for (let col = 0; col <= COLS; col++) {
      const x = col * BLOCK_SIZE;
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, ROWS * BLOCK_SIZE);
      this.ctx.stroke();
    }

    for (let row = 0; row <= ROWS; row++) {
      const y = row * BLOCK_SIZE;
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(COLS * BLOCK_SIZE, y);
      this.ctx.stroke();
    }
  }

  drawBorder() {
    this.ctx.strokeStyle = COLORS.border;
    this.ctx.lineWidth = 3;
    this.ctx.strokeRect(0, 0, this.canvas.width, this.canvas.height);
  }

  render() {
    this.clear();
    this.drawGrid();
    this.drawBorder();
  }
}
