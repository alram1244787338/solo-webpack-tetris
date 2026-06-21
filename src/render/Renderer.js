import { COLS, ROWS, BLOCK_SIZE, COLORS } from '../game/constants.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  render(game) {
    this.clear();
    this.drawGrid();
    this.drawBoard(game.board);
    if (game.currentPiece) {
      this.drawPiece(game.currentPiece);
    }
    this.drawBorder();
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

  drawBlock(x, y, color) {
    const px = x * BLOCK_SIZE;
    const py = y * BLOCK_SIZE;
    const size = BLOCK_SIZE;

    this.ctx.fillStyle = color;
    this.ctx.fillRect(px + 1, py + 1, size - 2, size - 2);

    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    this.ctx.fillRect(px + 1, py + 1, size - 2, 3);
    this.ctx.fillRect(px + 1, py + 1, 3, size - 2);

    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    this.ctx.fillRect(px + 1, py + size - 4, size - 2, 3);
    this.ctx.fillRect(px + size - 4, py + 1, 3, size - 2);
  }

  drawBoard(board) {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (board[row][col]) {
          this.drawBlock(col, row, board[row][col]);
        }
      }
    }
  }

  drawPiece(piece) {
    const { shape, x, y, color } = piece;

    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          const boardY = y + row;
          if (boardY >= 0) {
            this.drawBlock(x + col, boardY, color);
          }
        }
      }
    }
  }
}
