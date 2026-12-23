const LEVEL_MAPS = {
  1: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 5, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 5, 0, 0, 0, 1, 0, 0, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  2: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 1, 3, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 4, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  3: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 3, 0, 0, 0, 1, 5, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 6, 0, 1, 0, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 0, 1],
    [1, 0, 1, 1, 1, 6, 1, 1, 1, 4, 1, 1, 1, 0, 1],
    [1, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 4, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  4: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 6, 0, 0, 1, 3, 0, 0, 1, 5, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 3, 1, 0, 6, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 1, 4, 1, 1, 1, 0, 1],
    [1, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 4, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  5: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 11, 0, 6, 0, 1, 10, 0, 0, 12, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 15, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 6, 1, 0, 1, 1, 1, 6, 1, 0, 1, 0, 1],
    [1, 0, 0, 5, 1, 0, 0, 0, 0, 13, 0, 0, 1, 8, 1, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 15, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 10, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 14, 4, 9, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 5, 0, 0, 4, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  6: [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 1, 3, 0, 0, 0, 1, 10, 0, 0, 3, 0, 1],
    [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 5, 0, 6, 0, 0, 0, 0, 6, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 3, 0, 0, 1, 10, 0, 0, 0, 0, 1, 0, 0, 8, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 5, 0, 0, 6, 0, 0, 0, 0, 0, 4, 9, 4, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
};

const LEVEL_OBSTACLES = {
  2: [
    { type: 'orb', col: 5, row: 5, minCol: 3, maxCol: 8, speed: 2.2, dir: 1 },
    { type: 'barrier', col: 13, row: 3, minRow: 1, maxRow: 6, speed: 1.8, dir: 1 },
  ],
  3: [
    { type: 'orb', col: 4, row: 3, minCol: 3, maxCol: 10, speed: 2.4, dir: 1 },
    { type: 'barrier', col: 7, row: 5, minCol: 4, maxCol: 11, speed: 2.0, dir: -1 },
  ],
  4: [
    { type: 'orb', col: 6, row: 3, minCol: 5, maxCol: 11, speed: 2.6, dir: 1 },
    { type: 'barrier', col: 13, row: 2, minRow: 1, maxRow: 4, speed: 2.2, dir: 1 },
  ],
  5: [
    { type: 'orb', col: 4, row: 3, minCol: 3, maxCol: 7, speed: 2.5, dir: 1 },
    { type: 'barrier', col: 11, row: 7, minCol: 7, maxCol: 12, speed: 2.3, dir: -1 },
    { type: 'rotator', col: 5, row: 9, angle: 0, speed: 2.2 },
    { type: 'orb', col: 15, row: 2, minRow: 1, maxRow: 6, speed: 2.4, dir: 1 },
  ],
  6: [
    { type: 'barrier', col: 7, row: 3, minCol: 6, maxCol: 10, speed: 2.4, dir: 1 },
    { type: 'rotator', col: 8, row: 7, angle: 0, speed: 2.6 },
    { type: 'barrier', col: 15, row: 5, minRow: 2, maxRow: 8, speed: 2.2, dir: 1 },
    { type: 'orb', col: 3, row: 5, minCol: 1, maxCol: 6, speed: 2.5, dir: 1 },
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
    this.switchesActivated = false;
    this.switchesRemaining = this.grid.flat().filter((c) => c === 3).length;
    this.orderedSwitchNext = 11; // For Level 5 ordered switches (11..14)
    this.hasKey = false;
    this.obstacles = (LEVEL_OBSTACLES[level] || []).map((o) => ({ ...o }));

    // Dynamic environment state tracking
    this.envState = {
      phaseTime: 0,
      disappearingVisible: true,
      platformsActive: true,
      bridgeOffset: 0,
      rotationStep: 0,
    };
  }

  update(dt) {
    this.envState.phaseTime += dt;
    this.envState.disappearingVisible = Math.floor(this.envState.phaseTime / 2.5) % 2 === 0;
    this.envState.platformsActive = Math.floor(this.envState.phaseTime / 3.0) % 2 === 0;
    this.envState.bridgeOffset = Math.sin(this.envState.phaseTime * 1.4);
    this.envState.rotationStep = Math.floor(this.envState.phaseTime / 4.0) % 4;
    for (const obs of this.obstacles) {
      if (obs.minCol !== undefined) {
        obs.col += obs.speed * obs.dir * dt;
        if (obs.col >= obs.maxCol) {
          obs.col = obs.maxCol;
          obs.dir = -1;
        } else if (obs.col <= obs.minCol) {
          obs.col = obs.minCol;
          obs.dir = 1;
        }
      } else if (obs.minRow !== undefined) {
        obs.row += obs.speed * obs.dir * dt;
        if (obs.row >= obs.maxRow) {
          obs.row = obs.maxRow;
          obs.dir = -1;
        } else if (obs.row <= obs.minRow) {
          obs.row = obs.minRow;
          obs.dir = 1;
        }
      } else if (obs.type === 'rotator') {
        obs.angle = (obs.angle || 0) + obs.speed * dt;
      }
    }
  }

  checkSwitch(col, row) {
    const cell = this.grid[row]?.[col];
    if (cell === 3) {
      this.grid[row][col] = 0;
      this.switchesRemaining = Math.max(0, this.switchesRemaining - 1);
      if (this.switchesRemaining === 0) {
        this.switchesActivated = true;
      }
      return { activated: true, wrongOrder: false };
    }

    // Ordered switches (11..14) for Level 5
    if (cell >= 11 && cell <= 14) {
      if (cell === this.orderedSwitchNext) {
        this.grid[row][col] = 0;
        this.orderedSwitchNext += 1;
        if (this.orderedSwitchNext > 14) {
          this.switchesActivated = true;
        }
        return { activated: true, wrongOrder: false, step: cell - 10 };
      }
      return { activated: false, wrongOrder: true, expected: this.orderedSwitchNext - 10 };
    }
    return { activated: false, wrongOrder: false };
  }

  collectKey(col, row) {
    if (this.grid[row]?.[col] === 8) {
      this.grid[row][col] = 0;
      this.hasKey = true;
      return true;
    }
    return false;
  }

  collectCoin(col, row) {
    if (this.grid[row]?.[col] === 10) {
      this.grid[row][col] = 0;
      return true;
    }
    return false;
  }

  isHazardTile(col, row) {
    return this.grid[row]?.[col] === 15;
  }

  collectStar(col, row) {
    if (this.grid[row]?.[col] === 5) {
      this.grid[row][col] = 0;
      return true;
    }
    return false;
  }

  hitsObstacle(x, y, radius) {
    const obsRadius = this.cellSize * 0.28;
    for (const obs of this.obstacles) {
      const pos = this.gridToWorld(obs.col, obs.row);
      const dist = Math.hypot(x - pos.x, y - pos.y);
      if (dist < radius + obsRadius) {
        return true;
      }
    }
    return false;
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
    const cell = this.grid[row][col];
    if (cell === 6 && !this.envState.disappearingVisible) return true;
    if (cell === 9 && !this.hasKey) return true;
    return cell === 1 || (cell === 4 && !this.switchesActivated);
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

  render(ctx, time = 0) {
    const s = this.cellSize;

    // Outer decorative maze frame glow
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(
      this.offsetX - 3,
      this.offsetY - 3,
      this.cols * s + 6,
      this.rows * s + 6
    );
    ctx.restore();

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const x = this.offsetX + c * s;
        const y = this.offsetY + r * s;
        const cell = this.grid[r][c];

        if (cell === 1) {
          // Basic wall with subtle top bevel
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(x, y, s, s);
          ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
          ctx.fillRect(x + 2, y + 2, s - 4, Math.max(3, s * 0.14));
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
        } else {
          // Floor tile with decorative circuit dot
          ctx.fillStyle = '#0b1120';
          ctx.fillRect(x, y, s, s);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);

          ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
          ctx.fillRect(x + s / 2 - 1, y + s / 2 - 1, 2, 2);

          // Starting position tile
          if (c === this.startCell.col && r === this.startCell.row) {
            ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
            ctx.fillRect(x + 3, y + 3, s - 6, s - 6);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
            ctx.strokeRect(x + 3.5, y + 3.5, s - 7, s - 7);
          }

          // Switch tile (3)
          if (cell === 3) {
            ctx.beginPath();
            ctx.arc(x + s / 2, y + s / 2, s * 0.26, 0, Math.PI * 2);
            ctx.fillStyle = this.switchesActivated ? '#38bdf8' : '#f59e0b';
            ctx.fill();
            ctx.strokeStyle = '#fef3c7';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          // Locked pathway tile (4)
          if (cell === 4 && !this.switchesActivated) {
            ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
            ctx.fillRect(x + 2, y + 2, s - 4, s - 4);
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 3, y + 3, s - 6, s - 6);
          }

          // Disappearing pathway (6)
          if (cell === 6) {
            if (this.envState.disappearingVisible) {
              ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
              ctx.fillRect(x + 2, y + 2, s - 4, s - 4);
              ctx.strokeStyle = '#a855f7';
              ctx.strokeRect(x + 2.5, y + 2.5, s - 5, s - 5);
            } else {
              ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
              ctx.fillRect(x + 4, y + 4, s - 8, s - 8);
            }
          }

          // Ordered switches (11..14)
          if (cell >= 11 && cell <= 14) {
            ctx.beginPath();
            ctx.arc(x + s / 2, y + s / 2, s * 0.28, 0, Math.PI * 2);
            ctx.fillStyle = '#f59e0b';
            ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.font = `bold ${Math.floor(s * 0.35)}px system-ui, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`S${cell - 10}`, x + s / 2, y + s / 2);
          }

          // Collectible Key (8)
          if (cell === 8) {
            ctx.fillStyle = '#38bdf8';
            ctx.font = `bold ${Math.floor(s * 0.5)}px system-ui, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🔑', x + s / 2, y + s / 2);
          }

          // Final Locked Door (9)
          if (cell === 9 && !this.hasKey) {
            ctx.fillStyle = 'rgba(168, 85, 247, 0.35)';
            ctx.fillRect(x + 2, y + 2, s - 4, s - 4);
            ctx.strokeStyle = '#c084fc';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 3, y + 3, s - 6, s - 6);
          }

          // Bonus Coin (10)
          if (cell === 10) {
            ctx.beginPath();
            ctx.arc(x + s / 2, y + s / 2, s * 0.2, 0, Math.PI * 2);
            ctx.fillStyle = '#fbbf24';
            ctx.fill();
            ctx.strokeStyle = '#fef3c7';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          // Dangerous Floor Tile (15)
          if (cell === 15) {
            ctx.fillStyle = 'rgba(239, 68, 68, 0.32)';
            ctx.fillRect(x + 2, y + 2, s - 4, s - 4);
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 2.5, y + 2.5, s - 5, s - 5);
          }

          // Optional collectible star (5)
          if (cell === 5) {
            ctx.fillStyle = '#facc15';
            ctx.font = `bold ${Math.floor(s * 0.55)}px system-ui, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('★', x + s / 2, y + s / 2);
          }

          // Destination tile
          if (cell === 2) {
            const pulse = 0.8 + 0.2 * Math.sin(time * 4);
            ctx.beginPath();
            ctx.arc(x + s / 2, y + s / 2, s * 0.3 * pulse, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(34, 197, 94, 0.25)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(x + s / 2, y + s / 2, s * 0.18, 0, Math.PI * 2);
            ctx.fillStyle = '#22c55e';
            ctx.fill();
          }
        }
      }
    }

    // Moving obstacles, barriers & rotators
    for (const obs of this.obstacles) {
      const pos = this.gridToWorld(obs.col, obs.row);
      if (obs.type === 'rotator') {
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(obs.angle || 0);
        ctx.fillStyle = '#f43f5e';
        ctx.fillRect(-s * 0.42, -s * 0.1, s * 0.84, s * 0.2);
        ctx.fillRect(-s * 0.1, -s * 0.42, s * 0.2, s * 0.84);
        ctx.restore();
      } else if (obs.type === 'barrier') {
        const bw = s * 0.78;
        const bh = s * 0.28;
        ctx.fillStyle = '#f97316';
        ctx.fillRect(pos.x - bw / 2, pos.y - bh / 2, bw, bh);
        ctx.strokeStyle = '#ffedd5';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(pos.x - bw / 2, pos.y - bh / 2, bw, bh);
      } else {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, s * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  }
}
