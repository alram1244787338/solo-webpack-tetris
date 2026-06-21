import './styles/reset.css';
import './styles/layout.css';

import { Game } from './game/Game.js';
import { Renderer } from './render/Renderer.js';
import { InputManager } from './input/InputManager.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './game/constants.js';

const canvas = document.getElementById('game-canvas');
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

const scoreEl = document.getElementById('score-value');
const levelEl = document.getElementById('level-value');
const linesEl = document.getElementById('lines-value');
const gameOverOverlay = document.getElementById('game-over-overlay');
const finalScoreEl = document.getElementById('final-score');
const pauseOverlay = document.getElementById('pause-overlay');
const restartBtn = document.getElementById('restart-btn');

const game = new Game();
const renderer = new Renderer(canvas);
const input = new InputManager();

function updateUI(state) {
  scoreEl.textContent = state.score;
  levelEl.textContent = state.level;
  linesEl.textContent = state.lines;

  gameOverOverlay.style.display = state.isGameOver ? 'flex' : 'none';
  if (state.isGameOver) {
    finalScoreEl.textContent = state.score;
  }

  pauseOverlay.style.display = state.isPaused && !state.isGameOver ? 'flex' : 'none';
}

game.on('stateChange', updateUI);
game.on('gameOver', () => {
  gameOverOverlay.style.display = 'flex';
  finalScoreEl.textContent = game.score;
});

input.onKeyDown('ArrowLeft', () => game.moveLeft());
input.onKeyDown('ArrowRight', () => game.moveRight());
input.onKeyDown('ArrowDown', () => game.moveDown());
input.onKeyDown('ArrowUp', () => game.rotate());
input.onKeyDown('Space', (e) => {
  e.preventDefault();
  game.hardDrop();
});
input.onKeyDown('KeyP', () => game.togglePause());
input.onKeyDown('KeyR', () => {
  game.init();
});

restartBtn.addEventListener('click', () => {
  game.init();
});

game.init();

let lastTime = 0;
function gameLoop(timestamp) {
  const deltaTime = timestamp - lastTime;
  lastTime = timestamp;

  game.update(deltaTime);
  renderer.render(game);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
