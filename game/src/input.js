/* Twin Lantern Bay — Mouse & Keyboard Input Handler */
(function (TL) {
  'use strict';

  var CURSOR_STEP = 20;
  var CURSOR_FINE_STEP = 8;

  function toCanvasCoords(canvas, clientX, clientY) {
    if (!canvas || typeof canvas.getBoundingClientRect !== 'function') {
      return null;
    }
    var rect = canvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) {
      return null;
    }
    var cw = canvas.width || TL.W || 1280;
    var ch = canvas.height || TL.H || 720;
    var x = (clientX - rect.left) * (cw / rect.width);
    var y = (clientY - rect.top) * (ch / rect.height);
    return { x: x, y: y };
  }

  function collectActiveButtons(state) {
    var list = [];
    var hudBtns = TL.Hud && TL.Hud.buttons;
    if (Array.isArray(hudBtns) && hudBtns.length > 0) {
      for (var i = 0; i < hudBtns.length; i++) {
        if (hudBtns[i]) list.push(hudBtns[i]);
      }
      // Menu and modal overlays cover the screen; do not allow click-through to top HUD behind them
      return list;
    }

    var renderBtns = TL.Render && TL.Render.buttons;
    if (renderBtns) {
      if (Array.isArray(renderBtns)) {
        for (var j = 0; j < renderBtns.length; j++) {
          if (renderBtns[j]) list.push(renderBtns[j]);
        }
      } else {
        var keys = Object.keys(renderBtns);
        for (var k = 0; k < keys.length; k++) {
          var b = renderBtns[keys[k]];
          if (b) list.push(b);
        }
      }
    }
    return list;
  }

  function hitTestButtons(buttons, x, y) {
    for (var i = buttons.length - 1; i >= 0; i--) {
      var b = buttons[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        return b;
      }
    }
    return null;
  }

  function hitTestPanel(x, y) {
    var left = TL.PANELS && TL.PANELS.left;
    if (left && x >= left.x && x <= left.x + left.w && y >= left.y && y <= left.y + left.h) {
      return { panel: 'left', x: x - left.x, y: y - left.y };
    }
    var right = TL.PANELS && TL.PANELS.right;
    if (right && x >= right.x && x <= right.x + right.w && y >= right.y && y <= right.y + right.h) {
      return { panel: 'right', x: x - right.x, y: y - right.y };
    }
    return null;
  }

  function triggerButton(btn, callbacks) {
    if (!btn || !callbacks) return;
    if (btn.disabled) {
      if (typeof callbacks.onDisabled === 'function') {
        callbacks.onDisabled(btn);
      }
      return;
    }

    var act = btn.action || btn.id;
    if (act === 'hint' && typeof callbacks.hint === 'function') {
      callbacks.hint();
    } else if (act === 'pause' && typeof callbacks.pause === 'function') {
      callbacks.pause();
    } else if (act === 'resume') {
      if (typeof callbacks.resume === 'function') callbacks.resume();
      else if (typeof callbacks.pause === 'function') callbacks.pause();
    } else if ((act === 'restart' || act === 'replay' || act === 'retry') && typeof callbacks.restart === 'function') {
      callbacks.restart();
    } else if (act === 'menu' && typeof callbacks.menu === 'function') {
      callbacks.menu();
    } else if (act === 'help' && typeof callbacks.help === 'function') {
      callbacks.help();
    } else if (act === 'closeHelp') {
      if (typeof callbacks.closeHelp === 'function') callbacks.closeHelp();
      else if (typeof callbacks.help === 'function') callbacks.help();
    } else if (act === 'setDifficulty' && typeof callbacks.setDifficulty === 'function') {
      callbacks.setDifficulty(btn.difficulty);
    } else if (act === 'startLevel' && typeof callbacks.startLevel === 'function') {
      callbacks.startLevel(btn.levelIndex);
    } else if (act === 'nextLevel') {
      if (typeof callbacks.nextLevel === 'function') callbacks.nextLevel(btn.levelIndex);
      else if (typeof callbacks.startLevel === 'function') callbacks.startLevel(btn.levelIndex);
    } else if (typeof callbacks.button === 'function') {
      callbacks.button(btn);
    }
  }

  function nextDifficultyKey(current) {
    var order = TL.DIFFICULTY_ORDER || ['cozy', 'normal', 'expert'];
    var idx = order.indexOf(current);
    return order[(idx + 1 + order.length) % order.length];
  }

  function attach(canvas, getState, ui, callbacks) {
    if (!canvas) {
      return function noop() {};
    }
    var cb = callbacks || {};
    var uiState = ui || {};

    function setHover(id) {
      uiState.hover = id || null;
      uiState.hoverId = id || null;
    }

    function notifyGesture() {
      if (typeof cb.onGesture === 'function') {
        cb.onGesture();
      }
    }

    function onClick(e) {
      notifyGesture();
      var pt = toCanvasCoords(canvas, e.clientX, e.clientY);
      if (!pt) return;

      var state = typeof getState === 'function' ? getState() : null;
      if (!state) return;

      var buttons = collectActiveButtons(state);
      var hitBtn = hitTestButtons(buttons, pt.x, pt.y);
      if (hitBtn) {
        triggerButton(hitBtn, cb);
        return;
      }

      if (state.phase === 'playing') {
        var panelHit = hitTestPanel(pt.x, pt.y);
        if (panelHit) {
          uiState.keyboardMode = false;
          if (state.cursor) {
            state.cursor.visible = false;
          }
          if (typeof cb.guess === 'function') {
            cb.guess(panelHit.panel, panelHit.x, panelHit.y);
          }
        }
      }
    }

    function onMouseMove(e) {
      var pt = toCanvasCoords(canvas, e.clientX, e.clientY);
      if (!pt) {
        setHover(null);
        canvas.style.cursor = 'default';
        return;
      }

      var state = typeof getState === 'function' ? getState() : null;
      if (!state) {
        setHover(null);
        canvas.style.cursor = 'default';
        return;
      }

      var buttons = collectActiveButtons(state);
      var hitBtn = hitTestButtons(buttons, pt.x, pt.y);
      if (hitBtn && !hitBtn.disabled) {
        setHover(hitBtn.id);
        canvas.style.cursor = 'pointer';
        return;
      }

      setHover(null);
      if (state.phase === 'playing' && hitTestPanel(pt.x, pt.y)) {
        canvas.style.cursor = 'crosshair';
      } else {
        canvas.style.cursor = 'default';
      }
    }

    function onMouseLeave() {
      setHover(null);
      canvas.style.cursor = 'default';
    }

    function onKeyDown(e) {
      if (!e || e.ctrlKey || e.metaKey || e.altKey) return;

      var state = typeof getState === 'function' ? getState() : null;
      if (!state) return;

      var key = e.key || '';
      var lower = key.length === 1 ? key.toLowerCase() : key;
      var phase = state.phase;

      // M: mute toggle (any phase)
      if (lower === 'm') {
        e.preventDefault();
        notifyGesture();
        if (typeof cb.toggleMute === 'function') {
          cb.toggleMute();
        }
        return;
      }

      // 1-5: start level if unlocked
      if (key >= '1' && key <= '5') {
        var lvlIdx = parseInt(key, 10) - 1;
        if (lvlIdx >= 0 && lvlIdx < TL.LEVELS.length) {
          e.preventDefault();
          notifyGesture();
          var unlocked = TL.Engine && typeof TL.Engine.isLevelUnlocked === 'function'
            ? TL.Engine.isLevelUnlocked(state, lvlIdx)
            : (lvlIdx === 0);
          if (unlocked && typeof cb.startLevel === 'function') {
            cb.startLevel(lvlIdx);
          } else if (!unlocked && typeof cb.onLocked === 'function') {
            cb.onLocked(lvlIdx);
          }
        }
        return;
      }

      // D in menu: cycle difficulty
      if (phase === 'menu' && lower === 'd') {
        e.preventDefault();
        notifyGesture();
        if (typeof cb.cycleDifficulty === 'function') {
          cb.cycleDifficulty();
        } else if (typeof cb.setDifficulty === 'function') {
          cb.setDifficulty(nextDifficultyKey(state.difficulty));
        }
        return;
      }

      // H: hint during gameplay
      if (lower === 'h' && phase === 'playing') {
        e.preventDefault();
        notifyGesture();
        if (typeof cb.hint === 'function') {
          cb.hint();
        }
        return;
      }

      // R: restart level
      if (lower === 'r' && (phase === 'playing' || phase === 'paused' || phase === 'won' || phase === 'lost')) {
        e.preventDefault();
        notifyGesture();
        if (typeof cb.restart === 'function') {
          cb.restart();
        }
        return;
      }

      // P / Escape: pause, resume, close help, or return to menu
      if (lower === 'p' || key === 'Escape') {
        if (phase === 'playing') {
          e.preventDefault();
          notifyGesture();
          if (typeof cb.pause === 'function') cb.pause();
          return;
        }
        if (phase === 'paused') {
          e.preventDefault();
          notifyGesture();
          if (typeof cb.resume === 'function') cb.resume();
          else if (typeof cb.pause === 'function') cb.pause();
          return;
        }
        if (phase === 'help') {
          e.preventDefault();
          notifyGesture();
          if (typeof cb.closeHelp === 'function') cb.closeHelp();
          else if (typeof cb.help === 'function') cb.help();
          return;
        }
        if (phase === 'won' || phase === 'lost') {
          e.preventDefault();
          notifyGesture();
          if (typeof cb.menu === 'function') cb.menu();
          return;
        }
      }

      // Gameplay keyboard crosshair controls: Arrows/WASD, Tab, Enter/Space
      if (phase === 'playing') {
        var step = e.shiftKey ? CURSOR_FINE_STEP : CURSOR_STEP;
        var dx = 0;
        var dy = 0;
        var moved = false;

        if (key === 'ArrowLeft' || lower === 'a') {
          dx = -step;
          moved = true;
        } else if (key === 'ArrowRight' || lower === 'd') {
          dx = step;
          moved = true;
        } else if (key === 'ArrowUp' || lower === 'w') {
          dy = -step;
          moved = true;
        } else if (key === 'ArrowDown' || lower === 's') {
          dy = step;
          moved = true;
        }

        if (moved) {
          e.preventDefault();
          notifyGesture();
          uiState.keyboardMode = true;
          if (typeof cb.moveCursor === 'function') {
            cb.moveCursor(dx, dy);
          } else if (TL.Engine && typeof TL.Engine.moveCursor === 'function') {
            TL.Engine.moveCursor(state, dx, dy);
          }
          return;
        }

        if (key === 'Tab') {
          e.preventDefault();
          notifyGesture();
          uiState.keyboardMode = true;
          if (typeof cb.switchPanel === 'function') {
            cb.switchPanel();
          } else if (TL.Engine && typeof TL.Engine.switchCursorPanel === 'function') {
            TL.Engine.switchCursorPanel(state);
          }
          return;
        }

        if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
          e.preventDefault();
          notifyGesture();
          uiState.keyboardMode = true;
          if (typeof cb.guessAtCursor === 'function') {
            cb.guessAtCursor();
          } else if (state.cursor && typeof cb.guess === 'function') {
            state.cursor.visible = true;
            cb.guess(state.cursor.panel, state.cursor.x, state.cursor.y);
          }
          return;
        }
      }

      // Enter / Space convenience on overlays (paused / help / won / lost)
      if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
        if (phase === 'paused') {
          e.preventDefault();
          notifyGesture();
          if (typeof cb.resume === 'function') cb.resume();
          else if (typeof cb.pause === 'function') cb.pause();
        } else if (phase === 'help') {
          e.preventDefault();
          notifyGesture();
          if (typeof cb.closeHelp === 'function') cb.closeHelp();
          else if (typeof cb.help === 'function') cb.help();
        } else if (phase === 'lost') {
          e.preventDefault();
          notifyGesture();
          if (typeof cb.restart === 'function') cb.restart();
        } else if (phase === 'won') {
          e.preventDefault();
          notifyGesture();
          if (state.levelIndex + 1 < TL.LEVELS.length && typeof cb.nextLevel === 'function') {
            cb.nextLevel(state.levelIndex + 1);
          } else if (typeof cb.restart === 'function') {
            cb.restart();
          }
        }
      }
    }

    canvas.addEventListener('click', onClick);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', onKeyDown);
    }

    return function detach() {
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
      }
    };
  }

  TL.Input = {
    attach: attach,
    toCanvasCoords: toCanvasCoords
  };
})(TL);
