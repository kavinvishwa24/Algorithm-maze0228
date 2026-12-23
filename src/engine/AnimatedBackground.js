/**
 * Procedural animated algorithmic grid & node-network background.
 */
export class AnimatedBackground {
  constructor() {
    this.time = 0;
    this.nodes = [];
    this.nodeCount = 36;
    this._initialized = false;
  }

  _initNodes(width, height) {
    this.nodes = Array.from({ length: this.nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 28,
      vy: (Math.random() - 0.5) * 28,
      radius: 2 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
    }));
    this._initialized = true;
  }

  update(dt, width, height) {
    this.time += dt;
    if (!this._initialized && width > 0 && height > 0) {
      this._initNodes(width, height);
    }

    for (const node of this.nodes) {
      node.x += node.vx * dt;
      node.y += node.vy * dt;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
      node.x = Math.max(0, Math.min(width, node.x));
      node.y = Math.max(0, Math.min(height, node.y));
    }
  }

  render(ctx, width, height) {
    // Deep gradient backdrop
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#060913');
    grad.addColorStop(0.5, '#0b1120');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle scrolling maze grid
    const cellSize = 48;
    const offsetX = (this.time * 12) % cellSize;
    const offsetY = (this.time * 8) % cellSize;

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -cellSize + offsetX; x < width + cellSize; x += cellSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = -cellSize + offsetY; y < height + cellSize; y += cellSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Connecting edges between nearby nodes
    const maxDist = 150;
    for (let i = 0; i < this.nodes.length; i++) {
      const a = this.nodes[i];
      for (let j = i + 1; j < this.nodes.length; j++) {
        const b = this.nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.28;
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Glowing nodes
    for (const node of this.nodes) {
      const pulse = 0.65 + 0.35 * Math.sin(this.time * 2.5 + node.phase);
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${(0.45 * pulse).toFixed(3)})`;
      ctx.fill();
    }
  }
}
