import { InputManager } from './InputManager.js';
import { StateManager } from './StateManager.js';

/**
 * Core HTML5 Canvas game engine with responsive sizing and requestAnimationFrame loop.
 */
export class GameEngine {
  /**
   * @param {HTMLCanvasElement} canvas
   */
  constructor(canvas) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to acquire 2D rendering context.');
    }
    this.ctx = ctx;

    this.width = 0;
    this.height = 0;
    this.dpr = 1;

    this.input = new InputManager(canvas);
    this.states = new StateManager();

    this._running = false;
    this._rafId = null;
    this._lastTime = 0;

    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.resize();
  }

  /**
   * Synchronizes canvas backing store with CSS size and devicePixelRatio.
   */
  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(1, Math.floor(rect.width));
    this.height = Math.max(1, Math.floor(rect.height));

    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);

    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  /**
   * Starts the main game loop.
   */
  start() {
    if (this._running) return;
    this._running = true;
    this._lastTime = performance.now();

    const tick = (now) => {
      if (!this._running) return;

      // Clamp dt to 50ms to prevent huge simulation jumps when tab is backgrounded.
      const dt = Math.min((now - this._lastTime) / 1000, 0.05);
      this._lastTime = now;

      this.update(dt);
      this.render();
      this.input.endFrame();

      this._rafId = requestAnimationFrame(tick);
    };

    this._rafId = requestAnimationFrame(tick);
  }

  stop() {
    this._running = false;
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  update(dt) {
    this.states.update(dt, this);
  }

  render() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.states.render(this.ctx, this);
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', this._onResize);
    this.input.destroy();
  }
}
