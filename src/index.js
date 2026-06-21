import './styles/reset.css';
import './styles/layout.css';

import { Game } from './game/Game.js';
import { Renderer } from './render/Renderer.js';
import { InputManager } from './input/InputManager.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './game/constants.js';

const canvas = document.getElementById('game-canvas');
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

const game = new Game();
const renderer = new Renderer(canvas);
const input = new InputManager();

game.init();
renderer.render();

function gameLoop() {
  game.update();
  renderer.render();
  requestAnimationFrame(gameLoop);
}

gameLoop();
