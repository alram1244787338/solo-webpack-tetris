import { COLS, ROWS, SHAPES, PIECE_TYPES, COLORS, LINE_SCORES, DROP_INTERVAL, LINES_PER_LEVEL } from './constants.js';

export class Game {
  constructor() {
    this.board = [];
    this.currentPiece = null;
    this.score = 0;
    this.level = 1;
    this.lines = 0;
    this.isGameOver = false;
    this.isPaused = false;
    this._dropTimer = 0;
    this._lastTime = 0;
    this._listeners = {};
  }

  on(event, callback) {
    if (!this._listeners[event]) {
      this._listeners[event] = [];
    }
    this._listeners[event].push(callback);
  }

  _emit(event, data) {
    if (this._listeners[event]) {
      this._listeners[event].forEach(cb => cb(data));
    }
  }

  init() {
    this.board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    this.score = 0;
    this.level = 1;
    this.lines = 0;
    this.isGameOver = false;
    this.isPaused = false;
    this._dropTimer = 0;
    this._lastTime = 0;
    this._spawnPiece();
    this._emitStateChange();
  }

  update(deltaTime) {
    if (this.isGameOver || this.isPaused) return;

    this._dropTimer += deltaTime;
    const interval = this._getDropInterval();

    if (this._dropTimer >= interval) {
      this._dropTimer = 0;
      this._stepDown();
    }
  }

  _getDropInterval() {
    const level = Math.min(this.level, 10);
    return DROP_INTERVAL[level] || 100;
  }

  _spawnPiece() {
    const type = PIECE_TYPES[Math.floor(Math.random() * PIECE_TYPES.length)];
    const shape = SHAPES[type].map(row => [...row]);
    const piece = {
      type,
      shape,
      x: Math.floor((COLS - shape[0].length) / 2),
      y: 0,
      color: COLORS[type],
    };

    if (this._isColliding(piece, piece.x, piece.y)) {
      this.isGameOver = true;
      this._emit('gameOver');
      return;
    }

    this.currentPiece = piece;
  }

  _isColliding(piece, offsetX, offsetY) {
    const { shape } = piece;

    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (!shape[row][col]) continue;

        const boardX = offsetX + col;
        const boardY = offsetY + row;

        if (boardX < 0 || boardX >= COLS || boardY >= ROWS) {
          return true;
        }

        if (boardY >= 0 && this.board[boardY][boardX]) {
          return true;
        }
      }
    }

    return false;
  }

  _stepDown() {
    if (!this.currentPiece) return;

    const { x, y } = this.currentPiece;
    const newY = y + 1;

    if (this._isColliding(this.currentPiece, x, newY)) {
      this._lockPiece();
      return;
    }

    this.currentPiece.y = newY;
  }

  _lockPiece() {
    const { shape, x, y, color } = this.currentPiece;

    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (!shape[row][col]) continue;

        const boardX = x + col;
        const boardY = y + row;

        if (boardY >= 0 && boardY < ROWS && boardX >= 0 && boardX < COLS) {
          this.board[boardY][boardX] = color;
        }
      }
    }

    this._clearLines();
    this._spawnPiece();
    this._emitStateChange();
  }

  _clearLines() {
    let linesCleared = 0;

    for (let row = ROWS - 1; row >= 0; row--) {
      if (this.board[row].every(cell => cell !== null)) {
        this.board.splice(row, 1);
        this.board.unshift(Array(COLS).fill(null));
        linesCleared++;
        row++;
      }
    }

    if (linesCleared > 0) {
      this.lines += linesCleared;
      this.score += LINE_SCORES[linesCleared] || 0;

      const newLevel = Math.floor(this.lines / LINES_PER_LEVEL) + 1;
      if (newLevel > this.level) {
        this.level = newLevel;
      }
    }

    return linesCleared;
  }

  moveLeft() {
    if (this.isGameOver || this.isPaused || !this.currentPiece) return;

    const { x, y } = this.currentPiece;
    if (!this._isColliding(this.currentPiece, x - 1, y)) {
      this.currentPiece.x = x - 1;
    }
  }

  moveRight() {
    if (this.isGameOver || this.isPaused || !this.currentPiece) return;

    const { x, y } = this.currentPiece;
    if (!this._isColliding(this.currentPiece, x + 1, y)) {
      this.currentPiece.x = x + 1;
    }
  }

  moveDown() {
    if (this.isGameOver || this.isPaused || !this.currentPiece) return;

    this._dropTimer = 0;
    this._stepDown();
  }

  hardDrop() {
    if (this.isGameOver || this.isPaused || !this.currentPiece) return;

    let { x, y } = this.currentPiece;
    while (!this._isColliding(this.currentPiece, x, y + 1)) {
      y++;
    }

    this.currentPiece.y = y;
    this._lockPiece();
  }

  rotate() {
    if (this.isGameOver || this.isPaused || !this.currentPiece) return;
    if (this.currentPiece.type === 'O') return;

    const piece = this.currentPiece;
    const rotated = this._rotateMatrix(piece.shape);
    const originalShape = piece.shape;

    piece.shape = rotated;

    const kicks = [0, -1, 1, -2, 2];
    let valid = false;

    for (const kick of kicks) {
      if (!this._isColliding(piece, piece.x + kick, piece.y)) {
        piece.x += kick;
        valid = true;
        break;
      }
    }

    if (!valid) {
      piece.shape = originalShape;
    }
  }

  _rotateMatrix(matrix) {
    const N = matrix.length;
    const result = Array.from({ length: N }, () => Array(N).fill(0));

    for (let row = 0; row < N; row++) {
      for (let col = 0; col < N; col++) {
        result[col][N - 1 - row] = matrix[row][col];
      }
    }

    return result;
  }

  _emitStateChange() {
    this._emit('stateChange', {
      score: this.score,
      level: this.level,
      lines: this.lines,
      isGameOver: this.isGameOver,
      isPaused: this.isPaused,
    });
  }

  togglePause() {
    if (this.isGameOver) return;
    this.isPaused = !this.isPaused;
    this._emitStateChange();
  }
}
