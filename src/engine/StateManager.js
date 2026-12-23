export const GameStates = Object.freeze({
  MENU: 'MENU',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAME_OVER: 'GAME_OVER',
});

/**
 * Manages registered game states and transitions between them.
 */
export class StateManager {
  constructor() {
    this.states = new Map();
    this.currentKey = null;
    this.currentState = null;
  }

  /**
   * Register a state handler.
   * @param {string} key
   * @param {{ enter?: Function, exit?: Function, update: Function, render: Function }} state
   */
  register(key, state) {
    this.states.set(key, state);
  }

  /**
   * Transition to a registered state.
   * @param {string} key
   * @param {object} [payload]
   */
  change(key, payload = {}) {
    const nextState = this.states.get(key);
    if (!nextState) {
      throw new Error(`Unknown game state: "${key}"`);
    }

    if (this.currentState?.exit) {
      this.currentState.exit();
    }

    this.currentKey = key;
    this.currentState = nextState;

    if (this.currentState.enter) {
      this.currentState.enter(payload);
    }
  }

  update(dt, engine) {
    this.currentState?.update(dt, engine);
  }

  render(ctx, engine) {
    this.currentState?.render(ctx, engine);
  }
}
