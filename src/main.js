import { GameEngine } from './engine/GameEngine.js';
import { GameStates } from './engine/StateManager.js';
import { AudioManager } from './engine/AudioManager.js';
import { AnimatedBackground } from './engine/AnimatedBackground.js';
import { Maze } from './game/Maze.js';
import { Player } from './game/Player.js';

const canvas = document.getElementById('game-canvas');
const engine = new GameEngine(canvas);
const audio = new AudioManager();
const background = new AnimatedBackground();

// DOM UI Elements
const menuOverlay = document.getElementById('menu-overlay');
const instructionsModal = document.getElementById('instructions-modal');
const settingsModal = document.getElementById('settings-modal');

const btnPlay = document.getElementById('btn-play');
const btnInstructions = document.getElementById('btn-instructions');
const btnSettings = document.getElementById('btn-settings');
const btnSound = document.getElementById('btn-sound');
const btnSettingsSound = document.getElementById('btn-settings-sound');
const btnCloseInstructions = document.getElementById('btn-close-instructions');
const btnCloseSettings = document.getElementById('btn-close-settings');
const levelButtons = document.querySelectorAll('.level-btn');

const commandHud = document.getElementById('command-hud');
const execStatusEl = document.getElementById('exec-status');
const instructionCounterEl = document.getElementById('instruction-counter');
const tutorialTipEl = document.getElementById('tutorial-tip');
const commandQueueEl = document.getElementById('command-queue');
const cmdButtons = document.querySelectorAll('.cmd-btn[data-cmd]');
const btnExecute = document.getElementById('btn-execute');
const btnClear = document.getElementById('btn-clear');
const btnRestart = document.getElementById('btn-restart');
const btnHome = document.getElementById('btn-home');
const btnSpeed = document.getElementById('btn-speed');
const btnPreview = document.getElementById('btn-preview');
const btnSaveMacro = document.getElementById('btn-save-macro');
const btnUseMacro = document.getElementById('btn-use-macro');
const timerBadgeEl = document.getElementById('timer-badge');

let timeRemaining = 60;

let execSpeed = 1;
let showPreview = true;
let savedMacro = [];

const levelCompleteModal = document.getElementById('level-complete-modal');
const completeTitleEl = document.getElementById('complete-title');
const completeStarsEl = document.getElementById('complete-stars');
const completeStatsEl = document.getElementById('complete-stats');
const btnNextLevel = document.getElementById('btn-next-level');
const btnReplayLevel = document.getElementById('btn-replay-level');
const btnCompleteMenu = document.getElementById('btn-complete-menu');

const btnVictoryRestart = document.getElementById('btn-victory-restart');
const btnVictoryMenu = document.getElementById('btn-victory-menu');
const victoryModal = document.getElementById('victory-modal');
const victoryStarsEl = document.getElementById('victory-stars');
const victoryStatsEl = document.getElementById('victory-stats');
const menuProgressEl = document.getElementById('menu-progress');

let levelProgress = {};
try {
  levelProgress = JSON.parse(localStorage.getItem('algomaze_progress') || '{}');
} catch {
  levelProgress = {};
}

function saveProgress() {
  try {
    localStorage.setItem('algomaze_progress', JSON.stringify(levelProgress));
  } catch {
    // ignore storage errors
  }
}

function updateMenuProgress() {
  const completedCount = [1, 2, 3, 4, 5].filter((l) => levelProgress[l]?.completed).length;
  const totalScore = Object.values(levelProgress).reduce((sum, r) => sum + (r.bestScore || 0), 0);
  const totalStars = Object.values(levelProgress).reduce((sum, r) => sum + (r.bestStars || 0), 0);
  menuProgressEl.textContent = `Completed: ${completedCount}/5 | Total Score: ${totalScore} | Stars: ${totalStars}★`;
}

function showVictoryScreen() {
  const totalScore = Object.values(levelProgress).reduce((sum, r) => sum + (r.bestScore || 0), 0);
  const totalStars = Object.values(levelProgress).reduce((sum, r) => sum + (r.bestStars || 0), 0);
  const bestTimes = Object.values(levelProgress)
    .map((r) => r.bestTime)
    .filter((t) => typeof t === 'number');
  const fastest = bestTimes.length ? Math.min(...bestTimes).toFixed(1) + 's' : 'N/A';

  victoryStarsEl.textContent = `${totalStars} ★`;
  victoryStatsEl.innerHTML = `
    <div><strong>Levels Completed:</strong> ${[1, 2, 3, 4, 5].filter((l) => levelProgress[l]?.completed).length}/5</div>
    <div><strong>Total Score:</strong> ${totalScore}</div>
    <div><strong>Best Completion Time:</strong> ${fastest}</div>
  `;
  victoryModal.classList.remove('hidden');
}

btnVictoryRestart.addEventListener('click', () => {
  audio.playStart();
  victoryModal.classList.add('hidden');
  selectedLevel = 1;
  syncLevelButtons();
  engine.states.change(GameStates.PLAYING, { level: 1 });
});

btnVictoryMenu.addEventListener('click', () => {
  audio.playClick();
  victoryModal.classList.add('hidden');
  engine.states.change(GameStates.MENU);
});
let selectedLevel = 1;
let unlockedLevel = 6;

const LEVEL_NAMES = {
  1: '1. BFS Basics',
  2: '2. DFS Labyrinth',
  3: "3. Dijkstra's Path",
  4: '4. A* Horizon',
  5: '5. Extreme Logic',
  6: '6. Master Circuit',
};

const PAR_STEPS = { 1: 14, 2: 18, 3: 20, 4: 22, 5: 32, 6: 36 };
const MAX_SLOTS = { 1: 16, 2: 22, 3: 24, 4: 26, 5: 36, 6: 40 };
const LEVEL_TIME_LIMITS = { 1: 60, 2: 75, 3: 90, 4: 105, 5: 135, 6: 150 };

let collectedStars = 0;
let collectedCoins = 0;
let collisionPenalties = 0;

function syncLevelButtons() {
  levelButtons.forEach((btn) => {
    const lvl = Number(btn.dataset.level) || 1;
    const isLocked = lvl > unlockedLevel;
    btn.disabled = isLocked;
    btn.classList.toggle('locked', isLocked);
    btn.textContent = isLocked ? `${LEVEL_NAMES[lvl]} 🔒` : LEVEL_NAMES[lvl];
    btn.classList.toggle('active', lvl === selectedLevel && !isLocked);
  });
}

btnNextLevel.addEventListener('click', () => {
  audio.playStart();
  levelCompleteModal.classList.add('hidden');
  const nextLvl = Math.min(6, selectedLevel + 1);
  selectedLevel = nextLvl;
  syncLevelButtons();
  engine.states.change(GameStates.PLAYING, { level: nextLvl });
});

btnReplayLevel.addEventListener('click', () => {
  audio.playStart();
  levelCompleteModal.classList.add('hidden');
  engine.states.change(GameStates.PLAYING, { level: selectedLevel });
});

btnCompleteMenu.addEventListener('click', () => {
  audio.playClick();
  levelCompleteModal.classList.add('hidden');
  engine.states.change(GameStates.MENU);
});
let maze = null;
let player = null;

const commandQueue = [];
let isExecuting = false;
let execIndex = -1;
let goalReached = false;

function setStatus(text, type = 'info') {
  execStatusEl.textContent = text;
  execStatusEl.classList.remove('success', 'error');
  if (type === 'success' || type === 'error') {
    execStatusEl.classList.add(type);
  }
}

const CMD_LABELS = {
  MOVE: 'Move Forward',
  LEFT: 'Turn Left',
  RIGHT: 'Turn Right',
  JUMP: 'Jump',
  IF_OBSTACLE: 'If Obstacle',
  IF_SWITCH: 'If Switch On',
  IF_CLEAR_RIGHT: 'If Right Clear',
};

function renderCommandQueue() {
  const maxSlots = MAX_SLOTS[selectedLevel] || 20;
  instructionCounterEl.textContent = `Slots: ${commandQueue.length}/${maxSlots}`;
  commandQueueEl.innerHTML = '';
  if (commandQueue.length === 0) {
    const placeholder = document.createElement('span');
    placeholder.className = 'queue-placeholder';
    placeholder.textContent = 'Add commands below...';
    commandQueueEl.appendChild(placeholder);
    return;
  }

  commandQueue.forEach((cmd, idx) => {
    const chip = document.createElement('span');
    chip.className = 'queue-chip' + (isExecuting && idx === execIndex ? ' active' : '');
    chip.textContent = `${idx + 1}. ${CMD_LABELS[cmd] || cmd}`;
    commandQueueEl.appendChild(chip);
  });
}

function clearCommands() {
  commandQueue.length = 0;
  isExecuting = false;
  execIndex = -1;
  goalReached = false;
  player?.cancelCommand();
  setStatus('Ready — build your command sequence');
  renderCommandQueue();
}

cmdButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (isExecuting) return;
    const maxSlots = MAX_SLOTS[selectedLevel] || 20;
    if (commandQueue.length >= maxSlots) {
      audio.playError();
      setStatus(`Command limit reached (${maxSlots} slots max).`, 'error');
      return;
    }
    const cmd = btn.dataset.cmd;
    if (cmd === 'REPEAT') {
      if (commandQueue.length === 0) return;
      commandQueue.push(commandQueue[commandQueue.length - 1]);
    } else {
      commandQueue.push(cmd);
    }
    audio.playClick();
    renderCommandQueue();
  });
});

btnExecute.addEventListener('click', () => {
  if (isExecuting || commandQueue.length === 0 || !player) return;
  audio.playStart();
  isExecuting = true;
  execIndex = -1;
  renderCommandQueue();
});

btnClear.addEventListener('click', () => {
  audio.playClick();
  clearCommands();
});

btnRestart.addEventListener('click', () => {
  audio.playStart();
  engine.states.change(GameStates.PLAYING, { level: selectedLevel });
});

btnHome.addEventListener('click', () => {
  audio.playClick();
  engine.states.change(GameStates.MENU);
});

btnSpeed.addEventListener('click', () => {
  audio.playClick();
  execSpeed = execSpeed === 1 ? 2 : execSpeed === 2 ? 4 : 1;
  btnSpeed.textContent = `Speed: ${execSpeed}x`;
});

btnPreview.addEventListener('click', () => {
  audio.playClick();
  showPreview = !showPreview;
  btnPreview.textContent = `Preview: ${showPreview ? 'ON' : 'OFF'}`;
});

btnSaveMacro.addEventListener('click', () => {
  if (commandQueue.length === 0) return;
  audio.playClick();
  savedMacro = [...commandQueue];
  setStatus(`Saved reusable macro (${savedMacro.length} commands).`);
});

btnUseMacro.addEventListener('click', () => {
  if (isExecuting || savedMacro.length === 0) return;
  const maxSlots = MAX_SLOTS[selectedLevel] || 20;
  const available = maxSlots - commandQueue.length;
  if (available <= 0) {
    audio.playError();
    setStatus(`Command limit reached (${maxSlots} slots max).`, 'error');
    return;
  }
  audio.playClick();
  commandQueue.push(...savedMacro.slice(0, available));
  renderCommandQueue();
});

function syncSoundUI() {
  const label = audio.enabled ? 'ON' : 'OFF';
  btnSound.textContent = `Sound: ${label}`;
  btnSound.setAttribute('aria-pressed', String(audio.enabled));
  btnSettingsSound.textContent = label;
  btnSettingsSound.setAttribute('aria-pressed', String(audio.enabled));
}

function handleSoundToggle() {
  audio.toggle();
  syncSoundUI();
}

levelButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    audio.playClick();
    selectedLevel = Number(btn.dataset.level) || 1;
    levelButtons.forEach((b) => b.classList.toggle('active', b === btn));
  });
});

btnPlay.addEventListener('click', () => {
  audio.playStart();
  engine.states.change(GameStates.PLAYING, { level: selectedLevel });
});

btnInstructions.addEventListener('click', () => {
  audio.playClick();
  instructionsModal.classList.remove('hidden');
});

btnCloseInstructions.addEventListener('click', () => {
  audio.playClick();
  instructionsModal.classList.add('hidden');
});

btnSettings.addEventListener('click', () => {
  audio.playClick();
  settingsModal.classList.remove('hidden');
});

btnCloseSettings.addEventListener('click', () => {
  audio.playClick();
  settingsModal.classList.add('hidden');
});

btnSound.addEventListener('click', handleSoundToggle);
btnSettingsSound.addEventListener('click', handleSoundToggle);

function drawCenteredText(ctx, text, y, size = 24, color = '#e2e8f0') {
  ctx.fillStyle = color;
  ctx.font = `600 ${size}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, engine.width / 2, y);
}

engine.states.register(GameStates.MENU, {
  enter() {
    menuOverlay.classList.remove('hidden');
  },
  exit() {
    menuOverlay.classList.add('hidden');
    instructionsModal.classList.add('hidden');
    settingsModal.classList.add('hidden');
  },
  update(dt, eng) {
    background.update(dt, eng.width, eng.height);
  },
  render(ctx, eng) {
    background.render(ctx, eng.width, eng.height);
  },
});

engine.states.register(GameStates.PLAYING, {
  enter({ level = selectedLevel } = {}) {
    selectedLevel = level;
    collectedStars = 0;
    collectedCoins = 0;
    collisionPenalties = 0;
    timeRemaining = LEVEL_TIME_LIMITS[selectedLevel] || 60;
    timerBadgeEl.textContent = `Time: ${Math.ceil(timeRemaining)}s`;
    timerBadgeEl.classList.remove('warning');
    maze = new Maze(selectedLevel);
    maze.updateLayout(engine.width, engine.height);
    player = new Player(maze);
    clearCommands();
    tutorialTipEl.innerHTML =
      selectedLevel === 1
        ? '<strong>Tutorial:</strong> Use <code>Move Forward</code>, <code>Turn Left</code>, and <code>Turn Right</code> to reach the green goal, then press <code>Execute</code>.'
        : `<strong>Challenge (Level ${selectedLevel}):</strong> Navigate the maze to the green goal using as few instructions as possible.`;
    commandHud.classList.remove('hidden');
  },
  exit() {
    commandHud.classList.add('hidden');
  },
  update(dt, eng) {
    if (eng.input.wasKeyPressed('Escape') || eng.input.wasKeyPressed('KeyP')) {
      audio.playClick();
      eng.states.change(GameStates.PAUSED);
      return;
    }

    maze.updateLayout(eng.width, eng.height);
    maze.update(dt);

    if (!goalReached) {
      timeRemaining = Math.max(0, timeRemaining - dt);
      timerBadgeEl.textContent = `Time: ${Math.ceil(timeRemaining)}s`;
      timerBadgeEl.classList.toggle('warning', timeRemaining <= 15);
      if (timeRemaining <= 0) {
        isExecuting = false;
        player.cancelCommand();
        audio.playError();
        eng.states.change(GameStates.GAME_OVER);
        return;
      }
    }

    const swResult = maze.checkSwitch(player.gridX, player.gridY);
    if (swResult.activated) {
      audio.playClick();
      setStatus(
        swResult.step
          ? `Switch S${swResult.step} activated!${maze.switchesActivated ? ' Final gate unlocked!' : ''}`
          : 'Switch activated! Locked pathways are now open.'
      );
    } else if (swResult.wrongOrder) {
      collisionPenalties += 1;
      audio.playError();
      setStatus(`Wrong switch order! Expected S${swResult.expected} (-150 penalty).`, 'error');
    }

    if (maze.collectKey(player.gridX, player.gridY)) {
      audio.playStart();
      setStatus('Key collected! Final locked door can now be opened.');
    }

    if (maze.collectCoin(player.gridX, player.gridY)) {
      collectedCoins += 1;
      audio.playClick();
      setStatus(`Bonus coin collected! (${collectedCoins} coins, +150 bonus)`);
    }

    if (maze.collectStar(player.gridX, player.gridY)) {
      collectedStars += 1;
      audio.playClick();
      setStatus(`Collected optional star! (${collectedStars}★, +250 bonus)`);
    }

    if (maze.hitsObstacle(player.x, player.y, player.radius) || maze.isHazardTile(player.gridX, player.gridY)) {
      collisionPenalties += 1;
      isExecuting = false;
      execIndex = -1;
      player.cancelCommand();
      player.gridX = maze.startCell.col;
      player.gridY = maze.startCell.row;
      player.syncToMaze();
      audio.playError();
      setStatus(`Hit obstacle! Penalty -150 (Total penalties: ${collisionPenalties})`, 'error');
      renderCommandQueue();
    }

    if (!goalReached && maze.isGoal(player.gridX, player.gridY)) {
      goalReached = true;
      isExecuting = false;
      player.cancelCommand();
      audio.playSuccess();

      const stepsUsed = Math.max(1, execIndex + 1);
      const par = PAR_STEPS[selectedLevel] || 15;
      const efficiencyBonus = Math.max(0, (par - stepsUsed + 1) * 100);
      const starBonus = collectedStars * 250;
      const coinBonus = collectedCoins * 150;
      const timeBonus = Math.floor(timeRemaining) * 10;
      const penaltyDeduction = collisionPenalties * 150;
      const totalScore = Math.max(0, 1000 + efficiencyBonus + starBonus + coinBonus + timeBonus - penaltyDeduction);
      const stars = stepsUsed <= par ? 3 : stepsUsed <= par + 4 ? 2 : 1;
      const timeTaken = Math.max(0.1, (LEVEL_TIME_LIMITS[selectedLevel] || 60) - timeRemaining);

      const prev = levelProgress[selectedLevel] || { completed: false, bestScore: 0, bestStars: 0, bestTime: Infinity };
      levelProgress[selectedLevel] = {
        completed: true,
        bestScore: Math.max(prev.bestScore, totalScore),
        bestStars: Math.max(prev.bestStars, stars),
        bestTime: Math.min(prev.bestTime, timeTaken),
      };
      saveProgress();
      updateMenuProgress();

      const allFiveDone = [1, 2, 3, 4, 5].every((l) => levelProgress[l]?.completed);
      if (allFiveDone && selectedLevel >= 5) {
        showVictoryScreen();
      }

      if (selectedLevel >= unlockedLevel && unlockedLevel < 6) {
        unlockedLevel = selectedLevel + 1;
        try {
          localStorage.setItem('algomaze_unlocked', String(unlockedLevel));
        } catch {
          // ignore storage errors
        }
        syncLevelButtons();
      }

      setStatus(`Goal Reached! Score: ${totalScore} (${stars}★)`, 'success');
      completeTitleEl.textContent = `Level ${selectedLevel} Cleared!`;
      completeStarsEl.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      completeStatsEl.innerHTML = `
        <div><strong>Instructions Used:</strong> ${stepsUsed} (Par: ${par})</div>
        <div><strong>Efficiency Bonus:</strong> +${efficiencyBonus}</div>
        <div><strong>Star Bonus (${collectedStars}★):</strong> +${starBonus}</div>
        <div><strong>Coin Bonus (${collectedCoins}):</strong> +${coinBonus}</div>
        <div><strong>Time Bonus:</strong> +${timeBonus}</div>
        <div><strong>Collision Penalties (${collisionPenalties}):</strong> -${penaltyDeduction}</div>
        <div><strong>Total Score:</strong> ${totalScore}</div>
        ${selectedLevel < unlockedLevel ? '<div><strong>Unlocked:</strong> Level ' + (selectedLevel + 1) + '</div>' : ''}
      `;
      btnNextLevel.style.display = selectedLevel < 6 ? '' : 'none';
      levelCompleteModal.classList.remove('hidden');
      renderCommandQueue();
    }

    if (isExecuting && !player.isBusy && !goalReached) {
      execIndex += 1;
      if (execIndex < commandQueue.length) {
        const cmd = commandQueue[execIndex];

        if (cmd === 'IF_OBSTACLE') {
          const cond = player.isObstacleAhead();
          setStatus(`Condition [If Obstacle]: ${cond ? 'TRUE (executing next)' : 'FALSE (skipping next)'}`);
          if (!cond) execIndex += 1;
          renderCommandQueue();
          return;
        }

        if (cmd === 'IF_SWITCH') {
          const cond = maze.switchesActivated;
          setStatus(`Condition [If Switch On]: ${cond ? 'TRUE (executing next)' : 'FALSE (skipping next)'}`);
          if (!cond) execIndex += 1;
          renderCommandQueue();
          return;
        }

        if (cmd === 'IF_CLEAR_RIGHT') {
          const rightOrder = { up: 'right', right: 'down', down: 'left', left: 'up' };
          const rf = rightOrder[player.facing];
          const delta = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[rf];
          const cond = !maze.isWall(player.gridX + delta[0], player.gridY + delta[1]);
          setStatus(`Condition [If Right Clear]: ${cond ? 'TRUE (executing next)' : 'FALSE (skipping next)'}`);
          if (!cond) execIndex += 1;
          renderCommandQueue();
          return;
        }

        const result = player.startCommand(cmd);
        if (!result.valid) {
          isExecuting = false;
          audio.playError();
          setStatus(`Invalid instruction [${execIndex + 1}]: ${result.reason}`, 'error');
        } else {
          setStatus(`Executing [${execIndex + 1}/${commandQueue.length}]: ${CMD_LABELS[cmd] || cmd}`);
        }
        renderCommandQueue();
      } else {
        isExecuting = false;
        execIndex = -1;
        setStatus('Sequence complete — goal not reached yet.');
        renderCommandQueue();
      }
    }

    player.update(isExecuting ? dt * execSpeed : dt, eng.input);
  },
  render(ctx, eng) {
    ctx.fillStyle = '#060913';
    ctx.fillRect(0, 0, eng.width, eng.height);

    maze.render(ctx, performance.now() / 1000);

    // Algorithm path preview
    if (showPreview && !isExecuting && commandQueue.length > 0) {
      let simCol = player.gridX;
      let simRow = player.gridY;
      let simFacing = player.facing;
      const dirs = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
      const leftTurn = { up: 'left', left: 'down', down: 'right', right: 'up' };
      const rightTurn = { up: 'right', right: 'down', down: 'left', left: 'up' };

      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      const startPt = maze.gridToWorld(simCol, simRow);
      ctx.moveTo(startPt.x, startPt.y);

      for (const cmd of commandQueue) {
        if (cmd === 'LEFT') simFacing = leftTurn[simFacing];
        else if (cmd === 'RIGHT') simFacing = rightTurn[simFacing];
        else if (cmd === 'MOVE' || cmd === 'JUMP') {
          const step = cmd === 'JUMP' ? 2 : 1;
          const [dc, dr] = dirs[simFacing];
          if (!maze.isWall(simCol + dc * step, simRow + dr * step)) {
            simCol += dc * step;
            simRow += dr * step;
            const pt = maze.gridToWorld(simCol, simRow);
            ctx.lineTo(pt.x, pt.y);
          }
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    player.render(ctx);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `Level ${selectedLevel} | Grid: (${player.gridX}, ${player.gridY}) | Env: ${maze.envState.disappearingVisible ? 'SOLID' : 'PHASE'} | Rot: ${maze.envState.rotationStep * 90}° | Esc/P: Pause`,
      16,
      16
    );

    ctx.fillStyle = '#38bdf8';
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillText(
      'Controls: Queue commands below & press Execute, or move with WASD / Arrow Keys.',
      16,
      38
    );
  },
});

engine.states.register(GameStates.PAUSED, {
  update(_dt, eng) {
    if (eng.input.wasKeyPressed('Escape') || eng.input.wasKeyPressed('KeyP')) {
      audio.playClick();
      eng.states.change(GameStates.PLAYING);
    } else if (eng.input.wasKeyPressed('KeyQ')) {
      audio.playClick();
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
      audio.playClick();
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

syncSoundUI();
syncLevelButtons();
updateMenuProgress();
engine.states.change(GameStates.MENU);
engine.start();
