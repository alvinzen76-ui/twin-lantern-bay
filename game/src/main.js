/* Twin Lantern Bay — Bootstrap, Query Shot Mode, Persistence & Game Loop */
(function (TL) {
  'use strict';

  var STORAGE_KEY = 'twin_lantern_bay_progress_v1';
  var MAX_DT = 0.05;

  function parseQuery() {
    var out = { shot: '', seed: '' };
    try {
      var search = (typeof window !== 'undefined' && window.location && window.location.search) || '';
      if (!search || search.length <= 1) return out;
      if (typeof URLSearchParams === 'function') {
        var sp = new URLSearchParams(search);
        out.shot = (sp.get('shot') || '').trim();
        out.seed = (sp.get('seed') || '').trim();
        return out;
      }
      var pairs = search.slice(1).split('&');
      for (var i = 0; i < pairs.length; i++) {
        var eq = pairs[i].indexOf('=');
        var k = eq >= 0 ? pairs[i].slice(0, eq) : pairs[i];
        var v = eq >= 0 ? pairs[i].slice(eq + 1) : '';
        k = decodeURIComponent(k.replace(/\+/g, ' '));
        v = decodeURIComponent(v.replace(/\+/g, ' ')).trim();
        if (k === 'shot') out.shot = v;
        else if (k === 'seed') out.seed = v;
      }
    } catch (e) {}
    return out;
  }

  function loadProgress() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return null;
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function saveProgress(progress) {
    try {
      if (!progress || typeof window === 'undefined' || !window.localStorage) return;
      var payload = {
        unlockedCount: progress.unlockedCount || 1,
        unlocked: progress.unlocked || {},
        stars: progress.stars || {},
        bestScores: progress.bestScores || {}
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function fitCanvas(canvas) {
    try {
      if (!canvas || typeof window === 'undefined') return;
      var vw = window.innerWidth || TL.W;
      var vh = window.innerHeight || TL.H;
      var scale = Math.min(vw / TL.W, vh / TL.H);
      var cssW = Math.max(1, Math.floor(TL.W * scale));
      var cssH = Math.max(1, Math.floor(TL.H * scale));
      canvas.style.width = cssW + 'px';
      canvas.style.height = cssH + 'px';
    } catch (e) {}
  }

  function nextDifficulty(current) {
    var order = TL.DIFFICULTY_ORDER || ['cozy', 'normal', 'expert'];
    var idx = order.indexOf(current);
    return order[(idx + 1 + order.length) % order.length];
  }

  function boot() {
    if (typeof document === 'undefined') return;
    var canvas = document.getElementById('game') || document.querySelector('canvas');
    if (!canvas) return;

    // Fixed internal 1280x720 coordinate space; CSS scales with letterboxing
    if (canvas.width !== TL.W) canvas.width = TL.W;
    if (canvas.height !== TL.H) canvas.height = TL.H;
    fitCanvas(canvas);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', function () {
        fitCanvas(canvas);
      });
    }

    // 1. Screenshot / Shot Mode: deterministic setup once, draw once, no loop, no audio
    var params = parseQuery();
    if (params.shot && TL.Shots && typeof TL.Shots.setup === 'function') {
      var shot = TL.Shots.setup(params.shot, params.seed);
      // TL.Render.draw renders both scene/HUD bar and delegates menu/overlays to TL.Hud.draw
      TL.Render.draw(ctx, shot.state, shot.ui, shot.t);
      TL.App = {
        mode: 'shot',
        shot: params.shot,
        state: shot.state,
        ui: shot.ui,
        t: shot.t
      };
      return;
    }

    // 2. Normal Interactive Mode
    var saved = loadProgress();
    var state = TL.Engine.createState(0, 'normal', undefined, saved);
    TL.Engine.toMenu(state);

    var ui = {
      hover: null,
      hoverId: null,
      keyboardMode: false
    };
    var animTime = 0;
    var lastTs = null;

    function clearHover() {
      ui.hover = null;
      ui.hoverId = null;
    }

    function unlockAudio() {
      if (TL.Audio && typeof TL.Audio.unlock === 'function') {
        TL.Audio.unlock();
      }
    }

    function playAudio(method, arg) {
      if (TL.Audio && typeof TL.Audio[method] === 'function') {
        TL.Audio[method](arg);
      }
    }

    function handleGuessResult(res) {
      if (!res || res.ignored) return;
      if (res.hit) {
        if (res.won) {
          saveProgress(state.progress);
          playAudio('playWin');
        } else {
          playAudio('playFound', res.combo);
        }
      } else {
        if (res.lost) {
          playAudio('playLose');
        } else {
          playAudio('playWrong');
        }
      }
    }

    var callbacks = {
      onGesture: function () {
        unlockAudio();
      },
      guess: function (panel, localX, localY) {
        unlockAudio();
        var res = TL.Engine.guess(state, panel, localX, localY, animTime);
        handleGuessResult(res);
      },
      guessAtCursor: function () {
        unlockAudio();
        var res = TL.Engine.guessAtCursor(state, animTime);
        handleGuessResult(res);
      },
      hint: function () {
        unlockAudio();
        var res = TL.Engine.useHint(state, animTime);
        if (res && res.used) {
          playAudio('playHint');
        } else if (res && res.reason === 'no_hints') {
          playAudio('playWrong');
        }
      },
      pause: function () {
        unlockAudio();
        playAudio('playClick');
        clearHover();
        TL.Engine.togglePause(state);
      },
      resume: function () {
        unlockAudio();
        playAudio('playClick');
        clearHover();
        if (state.phase === 'paused') {
          TL.Engine.togglePause(state);
        }
      },
      restart: function () {
        unlockAudio();
        playAudio('playClick');
        clearHover();
        TL.Engine.startLevel(state, state.levelIndex, state.difficulty, undefined, animTime);
      },
      menu: function () {
        unlockAudio();
        playAudio('playClick');
        clearHover();
        TL.Engine.toMenu(state);
      },
      help: function () {
        unlockAudio();
        playAudio('playClick');
        clearHover();
        TL.Engine.toggleHelp(state);
      },
      closeHelp: function () {
        unlockAudio();
        playAudio('playClick');
        clearHover();
        if (state.phase === 'help') {
          TL.Engine.toggleHelp(state);
        }
      },
      setDifficulty: function (diffKey) {
        unlockAudio();
        playAudio('playClick');
        TL.Engine.setDifficulty(state, diffKey);
      },
      cycleDifficulty: function () {
        unlockAudio();
        playAudio('playClick');
        TL.Engine.setDifficulty(state, nextDifficulty(state.difficulty));
      },
      startLevel: function (levelIndex) {
        unlockAudio();
        if (!TL.Engine.isLevelUnlocked(state, levelIndex)) {
          playAudio('playWrong');
          return;
        }
        playAudio('playClick');
        clearHover();
        TL.Engine.startLevel(state, levelIndex, state.difficulty, undefined, animTime);
      },
      nextLevel: function (levelIndex) {
        unlockAudio();
        var nextIdx = (typeof levelIndex === 'number' && isFinite(levelIndex))
          ? levelIndex
          : (state.levelIndex + 1);
        clearHover();
        if (nextIdx < TL.LEVELS.length && TL.Engine.isLevelUnlocked(state, nextIdx)) {
          playAudio('playClick');
          TL.Engine.startLevel(state, nextIdx, state.difficulty, undefined, animTime);
        } else {
          playAudio('playClick');
          TL.Engine.toMenu(state);
        }
      },
      moveCursor: function (dx, dy) {
        unlockAudio();
        ui.keyboardMode = true;
        TL.Engine.moveCursor(state, dx, dy);
      },
      switchPanel: function () {
        unlockAudio();
        ui.keyboardMode = true;
        playAudio('playClick');
        TL.Engine.switchCursorPanel(state);
      },
      toggleMute: function () {
        unlockAudio();
        var nowMuted = TL.Audio && typeof TL.Audio.toggleMute === 'function'
          ? TL.Audio.toggleMute()
          : false;
        if (!nowMuted) {
          playAudio('playClick');
        }
        if (state.phase === 'playing') {
          var label = nowMuted ? 'Sound Muted' : 'Sound On';
          state.message = label;
          state.toast = {
            text: label,
            kind: 'info',
            at: animTime,
            until: animTime + 1.4
          };
        }
      },
      onDisabled: function () {
        unlockAudio();
        playAudio('playWrong');
      },
      onLocked: function () {
        unlockAudio();
        playAudio('playWrong');
      }
    };

    var detachInput = TL.Input.attach(canvas, function getState() {
      return state;
    }, ui, callbacks);

    TL.App = {
      mode: 'play',
      getState: function () { return state; },
      ui: ui,
      detach: detachInput
    };

    function drawFrame() {
      // TL.Render.draw paints the scene/HUD and delegates menu & modal overlays to TL.Hud.draw
      TL.Render.draw(ctx, state, ui, animTime);
    }

    function frame(ts) {
      var dt = 0;
      if (lastTs !== null && typeof ts === 'number' && isFinite(ts)) {
        dt = TL.clamp((ts - lastTs) / 1000, 0, MAX_DT);
      }
      lastTs = ts;
      animTime += dt;

      var prevPhase = state.phase;
      TL.Engine.tick(state, dt, animTime);
      if (prevPhase === 'playing' && state.phase === 'lost') {
        playAudio('playLose');
      }

      drawFrame();

      if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(frame);
      }
    }

    drawFrame();
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(frame);
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})(TL);
