import { CANVAS_H, CANVAS_W } from './config.js';
import { parseUrlParams } from './random.js';
import { SoundEngine } from './audio.js';
import { MirrorMarketGame } from './game.js';
import { renderFrame } from './render.js';
import { InputController } from './input.js';
import { applyShotScene } from './shots.js';

const canvas = document.getElementById('game');
const statusEl = document.getElementById('status');
const ctx = canvas.getContext('2d');

const { seed, shot } = parseUrlParams(window.location.search);
const isShotMode = Boolean(shot);

const sound = new SoundEngine();
if (isShotMode) {
  sound.setMuted(true);
}

const game = new MirrorMarketGame({
  seed,
  onEvent(type, payload) {
    if (type === 'found') sound.playFound(payload.combo);
    else if (type === 'wrong') sound.playWrong();
    else if (type === 'hint') sound.playHint();
    else if (type === 'clear') sound.playClear();
    else if (type === 'win') sound.playWin();
    else if (type === 'gameover') sound.playGameOver();
    announceStatus();
  },
});

function announceStatus() {
  if (!statusEl) return;
  statusEl.textContent = `Mirror Market: ${game.level.name}, state ${game.state}, found ${game.foundCount} of 7, score ${game.score}, hearts ${game.hearts}`;
}

if (isShotMode) {
  applyShotScene(game, shot);
}

let activeButtons = [];
const input = new InputController({
  canvas,
  game,
  sound,
  getButtons: () => activeButtons,
  isShotMode,
});

function resizeCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const scale = Math.min(canvas.width / CANVAS_W, canvas.height / CANVAS_H);
  const ox = (canvas.width - CANVAS_W * scale) / 2;
  const oy = (canvas.height - CANVAS_H * scale) / 2;
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
}

function draw() {
  resizeCanvas();
  activeButtons = renderFrame(ctx, game, { muted: sound.muted });
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
  lastTime = now;

  if (!isShotMode) {
    input.update(dt);
    game.tick(dt);
  }
  draw();

  if (!isShotMode) {
    requestAnimationFrame(loop);
  }
}

window.addEventListener('resize', draw);
announceStatus();
draw();
if (!isShotMode) {
  requestAnimationFrame(loop);
}
