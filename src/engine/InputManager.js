/**
 * Manages keyboard and mouse input state per frame.
 */
export class InputManager {
  /**
   * @param {HTMLCanvasElement} canvas
   */
  constructor(canvas) {
    this.canvas = canvas;
    this.keysDown = new Set();
    this.keysPressed = new Set();

    this.mouse = {
      x: 0,
      y: 0,
      buttonsDown: new Set(),
      buttonsPressed: new Set(),
    };

    this._onKeyDown = (e) => {
      if (!this.keysDown.has(e.code)) {
        this.keysPressed.add(e.code);
      }
      this.keysDown.add(e.code);
    };

    this._onKeyUp = (e) => {
      this.keysDown.delete(e.code);
    };

    this._onMouseMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    };

    this._onMouseDown = (e) => {
      this._onMouseMove(e);
      if (!this.mouse.buttonsDown.has(e.button)) {
        this.mouse.buttonsPressed.add(e.button);
      }
      this.mouse.buttonsDown.add(e.button);
    };

    this._onMouseUp = (e) => {
      this.mouse.buttonsDown.delete(e.button);
    };

    this._onBlur = () => {
      this.keysDown.clear();
      this.keysPressed.clear();
      this.mouse.buttonsDown.clear();
      this.mouse.buttonsPressed.clear();
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    this.canvas.addEventListener('mousemove', this._onMouseMove);
    this.canvas.addEventListener('mousedown', this._onMouseDown);
    window.addEventListener('mouseup', this._onMouseUp);
  }

  /**
   * Returns true while the key is held down.
   * @param {string} code - KeyboardEvent.code (e.g. 'KeyW', 'ArrowUp', 'Space')
   */
  isKeyDown(code) {
    return this.keysDown.has(code);
  }

  /**
   * Returns true only on the frame the key was pressed.
   * @param {string} code
   */
  wasKeyPressed(code) {
    return this.keysPressed.has(code);
  }

  /**
   * Returns true while the mouse button is held down (0 = left, 1 = middle, 2 = right).
   * @param {number} button
   */
  isMouseDown(button = 0) {
    return this.mouse.buttonsDown.has(button);
  }

  /**
   * Returns true only on the frame the mouse button was pressed.
   * @param {number} button
   */
  wasMousePressed(button = 0) {
    return this.mouse.buttonsPressed.has(button);
  }

  /**
   * Clears single-frame pressed states. Call at the end of each update tick.
   */
  endFrame() {
    this.keysPressed.clear();
    this.mouse.buttonsPressed.clear();
  }

  destroy() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    this.canvas.removeEventListener('mousemove', this._onMouseMove);
    this.canvas.removeEventListener('mousedown', this._onMouseDown);
    window.removeEventListener('mouseup', this._onMouseUp);
  }
}
