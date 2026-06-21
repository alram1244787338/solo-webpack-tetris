export class InputManager {
  constructor() {
    this.keys = {};
    this._keyDownHandlers = {};
    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys[e.code] = true;

      if (this._keyDownHandlers[e.code]) {
        this._keyDownHandlers[e.code].forEach(cb => cb(e));
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });
  }

  onKeyDown(code, callback) {
    if (!this._keyDownHandlers[code]) {
      this._keyDownHandlers[code] = [];
    }
    this._keyDownHandlers[code].push(callback);
  }

  isPressed(code) {
    return !!this.keys[code];
  }
}
