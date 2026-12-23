import { GameEngine } from './engine/GameEngine.js';
import { GameStates } from './engine/StateManager.js';

const canvas = document.getElementById('game-canvas');
const engine = new GameEngine(canvas);

// Simple player state for verifying input, loop, and responsive rendering.
const player = {
  x: 0,
  y: 0,
  radius: 16,
  speed: 260,
};

function drawCenteredText(ctx, text, y, size = 24, color = '#e2e8f0') {
  ctx.fillStyle = color;
  ctx.font = `600 ${size}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, engine.width / 2, y);
}

engine.states.register(GameStates.MENU, {
  update(_dt, eng) {
    if (eng.input.wasKeyPressed('Enter') || eng.input.wasKeyPressed('Space') || eng.input.wasMousePressed(0)) {
      eng.states.change(GameStates.PLAYING);
    }
  },
  render(ctx, eng) {
    ctx.fillStyle = '#0b0f19';
    ctx.fillRect(0, 0, eng.width, eng.height);

    drawCenteredText(ctx, 'ALGORITHM MAZE', eng.height / 2 - 28, 36, '#38bdf8');
    drawCenteredText(ctx, 'Press Enter, Space, or Click to Start', eng.height / 2 + 18, 18, '#94a3b8');
  },
});

engine.states.register(GameStates.PLAYING, {
  enter() {
    player.x = engine.width / 2;
    player.y = engine.height / 2;
  },
  update(dt, eng) {
    if (eng.input.wasKeyPressed('Escape') || eng.input.wasKeyPressed('KeyP')) {
      eng.states.change(GameStates.PAUSED);
      return;
    }

    let dx = 0;
    let dy = 0;
    if (eng.input.isKeyDown('KeyW') || eng.input.isKeyDown('ArrowUp')) dy -= 1;
    if (eng.input.isKeyDown('KeyS') || eng.input.isKeyDown('ArrowDown')) dy += 1;
    if (eng.input.isKeyDown('KeyA') || eng.input.isKeyDown('ArrowLeft')) dx -= 1;
    if (eng.input.isKeyDown('KeyD') || eng.input.isKeyDown('ArrowRight')) dx += 1;

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      player.x += (dx / len) * player.speed * dt;
      player.y += (dy / len) * player.speed * dt;
    }

    player.x = Math.max(player.radius, Math.min(eng.width - player.radius, player.x));
    player.y = Math.max(player.radius, Math.min(eng.height - player.radius, player.y));
  },
  render(ctx, eng) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, eng.width, eng.height);

    // Draw player
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();

    // Draw mouse reticle
    ctx.beginPath();
    ctx.arc(eng.input.mouse.x, eng.input.mouse.y, 6, 0, Math.PI * 2);
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Playing (${eng.width}x${eng.height}) — WASD/Arrows to move, Esc/P to pause`, 16, 16);
  },
});

engine.states.register(GameStates.PAUSED, {
  update(_dt, eng) {
    if (eng.input.wasKeyPressed('Escape') || eng.input.wasKeyPressed('KeyP')) {
      eng.states.change(GameStates.PLAYING);
    } else if (eng.input.wasKeyPressed('KeyQ')) {
      eng.states.change(GameStates.MENU);
    }
  },
  render(ctx, eng) {
    ctx.fillStyle = '#0b0f19';
    ctx.fillRect(0, 0, eng.width, eng.height);

    drawCenteredText(ctx, 'PAUSED', eng.height / 2 - 20, 32, '#facc15');
    drawCenteredText(ctx, 'Press Esc/P to Resume or Q for Menu', eng.height / 2 + 20, 16, '#94a3b8');
  },
});

engine.states.register(GameStates.GAME_OVER, {
  update(_dt, eng) {
    if (eng.input.wasKeyPressed('Enter') || eng.input.wasKeyPressed('Space')) {
      eng.states.change(GameStates.MENU);
    }
  },
  render(ctx, eng) {
    ctx.fillStyle = '#0b0f19';
    ctx.fillRect(0, 0, eng.width, eng.height);

    drawCenteredText(ctx, 'GAME OVER', eng.height / 2 - 20, 32, '#f87171');
    drawCenteredText(ctx, 'Press Enter or Space to return to Menu', eng.height / 2 + 20, 16, '#94a3b8');
  },
});

engine.states.change(GameStates.MENU);
engine.start();
