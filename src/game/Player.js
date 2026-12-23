/**
 * Playable character with grid tracking, wall collision, and idle/walking animations.
 */
export class Player {
  constructor(maze) {
    this.maze = maze;
    this.gridX = maze.startCell.col;
    this.gridY = maze.startCell.row;

    const startPos = maze.gridToWorld(this.gridX, this.gridY);
    this.x = startPos.x;
    this.y = startPos.y;

    this.radius = Math.max(8, maze.cellSize * 0.28);
    this.speed = 210;

    this.state = 'idle'; // 'idle' | 'walking' | 'jumping'
    this.facing = 'down'; // 'up' | 'down' | 'left' | 'right'
    this.animTime = 0;

    // Active command animation state
    this.activeStep = null;
  }

  get isBusy() {
    return this.activeStep !== null;
  }

  turnLeft() {
    const order = ['up', 'left', 'down', 'right'];
    this.facing = order[(order.indexOf(this.facing) + 1) % 4];
  }

  turnRight() {
    const order = ['up', 'right', 'down', 'left'];
    this.facing = order[(order.indexOf(this.facing) + 1) % 4];
  }

  _facingDelta() {
    switch (this.facing) {
      case 'up': return { dc: 0, dr: -1 };
      case 'down': return { dc: 0, dr: 1 };
      case 'left': return { dc: -1, dr: 0 };
      case 'right': return { dc: 1, dr: 0 };
      default: return { dc: 0, dr: 0 };
    }
  }

  /**
   * Returns true if the tile directly ahead is a wall/locked gate or has a nearby moving obstacle.
   */
  isObstacleAhead() {
    const { dc, dr } = this._facingDelta();
    const targetCol = this.gridX + dc;
    const targetRow = this.gridY + dr;
    if (this.maze.isWall(targetCol, targetRow)) {
      return true;
    }
    const worldPos = this.maze.gridToWorld(targetCol, targetRow);
    return this.maze.hitsObstacle(worldPos.x, worldPos.y, this.radius);
  }

  /**
   * Starts a single grid-aligned command ('MOVE', 'LEFT', 'RIGHT', 'JUMP').
   * Returns { valid: boolean, reason?: string }.
   */
  startCommand(cmd) {
    if (cmd === 'LEFT') {
      this.turnLeft();
      this.activeStep = { type: 'TURN', elapsed: 0, duration: 0.18 };
      return { valid: true };
    }
    if (cmd === 'RIGHT') {
      this.turnRight();
      this.activeStep = { type: 'TURN', elapsed: 0, duration: 0.18 };
      return { valid: true };
    }

    const { dc, dr } = this._facingDelta();
    const steps = cmd === 'JUMP' ? 2 : 1;
    const targetCol = this.gridX + dc * steps;
    const targetRow = this.gridY + dr * steps;

    // Prevent moving or landing into a wall
    if (this.maze.isWall(targetCol, targetRow)) {
      this.activeStep = null;
      return {
        valid: false,
        reason: `${cmd === 'JUMP' ? 'Jump' : 'Move Forward'} blocked by wall at (${targetCol}, ${targetRow})`,
      };
    }

    const from = { x: this.x, y: this.y };
    const to = this.maze.gridToWorld(targetCol, targetRow);
    this.activeStep = {
      type: cmd === 'JUMP' ? 'JUMP' : 'MOVE',
      from,
      to,
      elapsed: 0,
      duration: cmd === 'JUMP' ? 0.38 : 0.26,
    };
    return { valid: true };
  }

  cancelCommand() {
    this.activeStep = null;
    this.state = 'idle';
  }

  syncToMaze() {
    this.radius = Math.max(8, this.maze.cellSize * 0.28);
    const pos = this.maze.gridToWorld(this.gridX, this.gridY);
    this.x = pos.x;
    this.y = pos.y;
  }

  update(dt, input) {
    this.animTime += dt;

    if (this.activeStep) {
      this.activeStep.elapsed += dt;
      const t = Math.min(1, this.activeStep.elapsed / this.activeStep.duration);

      if (this.activeStep.type === 'MOVE' || this.activeStep.type === 'JUMP') {
        this.state = this.activeStep.type === 'JUMP' ? 'jumping' : 'walking';
        this.x = this.activeStep.from.x + (this.activeStep.to.x - this.activeStep.from.x) * t;
        this.y = this.activeStep.from.y + (this.activeStep.to.y - this.activeStep.from.y) * t;
      } else {
        this.state = 'idle';
      }

      if (t >= 1) {
        this.activeStep = null;
        this.state = 'idle';
      }

      const cell = this.maze.worldToGrid(this.x, this.y);
      this.gridX = cell.col;
      this.gridY = cell.row;
      return;
    }

    let dx = 0;
    let dy = 0;
    if (input.isKeyDown('KeyW') || input.isKeyDown('ArrowUp')) dy -= 1;
    if (input.isKeyDown('KeyS') || input.isKeyDown('ArrowDown')) dy += 1;
    if (input.isKeyDown('KeyA') || input.isKeyDown('ArrowLeft')) dx -= 1;
    if (input.isKeyDown('KeyD') || input.isKeyDown('ArrowRight')) dx += 1;

    if (dx !== 0 || dy !== 0) {
      this.state = 'walking';
      if (Math.abs(dx) >= Math.abs(dy)) {
        this.facing = dx > 0 ? 'right' : 'left';
      } else {
        this.facing = dy > 0 ? 'down' : 'up';
      }

      const len = Math.hypot(dx, dy);
      const stepX = (dx / len) * this.speed * dt;
      const stepY = (dy / len) * this.speed * dt;

      // Axis-separated collision for smooth wall sliding
      const nextX = this.x + stepX;
      if (!this.maze.collidesWithWall(nextX, this.y, this.radius)) {
        this.x = nextX;
      }

      const nextY = this.y + stepY;
      if (!this.maze.collidesWithWall(this.x, nextY, this.radius)) {
        this.y = nextY;
      }
    } else {
      this.state = 'idle';
    }

    const cell = this.maze.worldToGrid(this.x, this.y);
    this.gridX = cell.col;
    this.gridY = cell.row;
  }

  render(ctx) {
    const isWalking = this.state === 'walking';
    const isJumping = this.state === 'jumping';
    let jumpOffset = 0;
    if (isJumping && this.activeStep) {
      const t = Math.min(1, this.activeStep.elapsed / this.activeStep.duration);
      jumpOffset = Math.sin(t * Math.PI) * 18;
    }

    const bob = isWalking
      ? Math.abs(Math.sin(this.animTime * 14)) * 3.5
      : Math.sin(this.animTime * 3) * 1.5;

    const stride = isWalking ? Math.sin(this.animTime * 14) * 5 : 0;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Shadow
    ctx.beginPath();
    ctx.ellipse(0, this.radius * 0.85, this.radius * 0.75, this.radius * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fill();

    ctx.translate(0, -jumpOffset);

    // Animated feet
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(-this.radius * 0.38, this.radius * 0.55 + stride * 0.5, this.radius * 0.25, 0, Math.PI * 2);
    ctx.arc(this.radius * 0.38, this.radius * 0.55 - stride * 0.5, this.radius * 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Body with idle/walk bob
    ctx.translate(0, -bob);
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 0.85, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Directional visor
    const visorOffsets = {
      up: { x: 0, y: -this.radius * 0.35 },
      down: { x: 0, y: this.radius * 0.35 },
      left: { x: -this.radius * 0.35, y: 0 },
      right: { x: this.radius * 0.35, y: 0 },
    };
    const v = visorOffsets[this.facing];
    ctx.beginPath();
    ctx.arc(v.x, v.y, this.radius * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();

    ctx.restore();
  }
}
