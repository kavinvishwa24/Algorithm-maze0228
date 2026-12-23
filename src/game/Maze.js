const LEVEL_MAPS = {
  1: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  2: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
};

/**
 * Grid-based maze with responsive cell sizing and circle-vs-tile wall collision.
 */
export class Maze {
  constructor(level = 1) {
    const template = LEVEL_MAPS[level] || LEVEL_MAPS[1];
    this.grid = template.map((row) => [...row]);
    this.rows = this.grid.length;
    this.cols = this.grid[0].length;
    this.cellSize = 48;
    this.offsetX = 0;
    this.offsetY = 0;
    this.startCell = { col: 1, row: 1 };
  }

  /**
   * Computes cellSize and centering offsets for the current viewport.
   */
  updateLayout(width, height) {
    const padding = 64;
    const availW = Math.max(200, width - padding * 2);
    const availH = Math.max(200, height - padding * 2);
    this.cellSize = Math.floor(Math.min(availW / this.cols, availH / this.rows));
    this.offsetX = Math.floor((width - this.cols * this.cellSize) / 2);
    this.offsetY = Math.floor((height - this.rows * this.cellSize) / 2);
  }

  isWall(col, row) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) {
      return true;
    }
    return this.grid[row][col] === 1;
  }

  isGoal(col, row) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) {
      return false;
    }
    return this.grid[row][col] === 2;
  }

  worldToGrid(x, y) {
    return {
      col: Math.floor((x - this.offsetX) / this.cellSize),
      row: Math.floor((y - this.offsetY) / this.cellSize),
    };
  }

  gridToWorld(col, row) {
    return {
      x: this.offsetX + (col + 0.5) * this.cellSize,
      y: this.offsetY + (row + 0.5) * this.cellSize,
    };
  }

  /**
   * Checks whether a circle at (x, y) with given radius overlaps any wall tile.
   */
  collidesWithWall(x, y, radius) {
    const minCol = Math.floor((x - radius - this.offsetX) / this.cellSize);
    const maxCol = Math.floor((x + radius - this.offsetX) / this.cellSize);
    const minRow = Math.floor((y - radius - this.offsetY) / this.cellSize);
    const maxRow = Math.floor((y + radius - this.offsetY) / this.cellSize);

    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        if (!this.isWall(c, r)) continue;

        const tileLeft = this.offsetX + c * this.cellSize;
        const tileTop = this.offsetY + r * this.cellSize;
        const closestX = Math.max(tileLeft, Math.min(x, tileLeft + this.cellSize));
        const closestY = Math.max(tileTop, Math.min(y, tileTop + this.cellSize));

        const dx = x - closestX;
        const dy = y - closestY;
        if (dx * dx + dy * dy < radius * radius) {
          return true;
        }
      }
    }
    return false;
  }

  render(ctx) {
    const s = this.cellSize;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const x = this.offsetX + c * s;
        const y = this.offsetY + r * s;
        const cell = this.grid[r][c];

        if (cell === 1) {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(x, y, s, s);
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
        } else {
          ctx.fillStyle = '#0b1120';
          ctx.fillRect(x, y, s, s);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);

          if (cell === 2) {
            ctx.beginPath();
            ctx.arc(x + s / 2, y + s / 2, s * 0.28, 0, Math.PI * 2);
            ctx.fillStyle = '#22c55e';
            ctx.fill();
          }
        }
      }
    }
  }
}
