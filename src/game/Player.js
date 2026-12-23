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

    this.state = 'idle'; // 'idle' | 'walking'
    this.facing = 'down'; // 'up' | 'down' | 'left' | 'right'
    this.animTime = 0;
  }

  syncToMaze() {
    this.radius = Math.max(8, this.maze.cellSize * 0.28);
    const pos = this.maze.gridToWorld(this.gridX, this.gridY);
    this.x = pos.x;
    this.y = pos.y;
  }

  update(dt, input) {
    this.animTime += dt;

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
