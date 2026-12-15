/* Twin Lantern Bay — Deterministic Game Engine (Pure Logic, No DOM) */
(function (TL) {
  'use strict';

  var DEFAULT_DIFF_COUNTS = { cozy: 7, normal: 8, expert: 10 };
  var HINT_DURATION = 2.5;
  var WRONG_SCORE_PENALTY = 30;
  var BASE_FIND_SCORE = 100;
  var COMBO_STEP_SCORE = 25;
  var MAX_SPEED_BONUS = 25;

  function normLevelIndex(levelIndex) {
    var count = TL.LEVELS.length;
    var idx = typeof levelIndex === 'number' && isFinite(levelIndex) ? Math.floor(levelIndex) : 0;
    if (idx < 0) return 0;
    if (idx >= count) return count - 1;
    return idx;
  }

  function normDifficultyKey(difficultyKey) {
    if (difficultyKey && TL.DIFFICULTIES[difficultyKey]) {
      return difficultyKey;
    }
    return 'normal';
  }

  function getDiffConfig(difficultyKey) {
    var key = normDifficultyKey(difficultyKey);
    return TL.DIFFICULTIES[key];
  }

  function computeSeed(level, difficultyKey, explicitSeed) {
    if (typeof explicitSeed === 'number' && isFinite(explicitSeed)) {
      return explicitSeed >>> 0;
    }
    var salt = difficultyKey === 'cozy' ? 101 : (difficultyKey === 'expert' ? 307 : 211);
    var base = (level && typeof level.seed === 'number') ? level.seed : 104729;
    return (base ^ Math.imul(salt, 2654435761)) >>> 0;
  }

  function createDefaultProgress() {
    var count = TL.LEVELS.length;
    var unlocked = {};
    var stars = {};
    var bestScores = {};
    for (var i = 0; i < count; i++) {
      unlocked[i] = i === 0;
      stars[i] = 0;
      bestScores[i] = 0;
    }
    return {
      unlockedCount: 1,
      unlocked: unlocked,
      stars: stars,
      bestScores: bestScores
    };
  }

  function normalizeProgress(src) {
    var out = createDefaultProgress();
    if (!src || typeof src !== 'object') {
      return out;
    }
    var count = TL.LEVELS.length;
    if (typeof src.unlockedCount === 'number' && isFinite(src.unlockedCount)) {
      out.unlockedCount = TL.clamp(Math.floor(src.unlockedCount), 1, count);
    }
    for (var i = 0; i < count; i++) {
      if (i < out.unlockedCount) {
        out.unlocked[i] = true;
      }
      if (src.unlocked && src.unlocked[i]) {
        out.unlocked[i] = true;
      }
      if (src.stars && typeof src.stars[i] === 'number' && isFinite(src.stars[i])) {
        out.stars[i] = TL.clamp(Math.floor(src.stars[i]), 0, 3);
      }
      if (src.bestScores && typeof src.bestScores[i] === 'number' && isFinite(src.bestScores[i])) {
        out.bestScores[i] = Math.max(0, Math.floor(src.bestScores[i]));
      }
    }
    out.unlocked[0] = true;
    return out;
  }

  function selectActiveDiffs(levelIndex, diffCount, seed) {
    var all = TL.Scenes.diffs(levelIndex);
    var indices = new Array(all.length);
    for (var i = 0; i < all.length; i++) {
      indices[i] = i;
    }
    var rng = TL.mulberry32(seed >>> 0);
    for (var j = indices.length - 1; j > 0; j--) {
      var k = Math.floor(rng() * (j + 1));
      var tmp = indices[j];
      indices[j] = indices[k];
      indices[k] = tmp;
    }
    var take = Math.min(diffCount, all.length);
    var selected = new Array(take);
    for (var m = 0; m < take; m++) {
      var d = all[indices[m]];
      selected[m] = {
        id: d.id,
        x: d.x,
        y: d.y,
        r: d.r,
        label: d.label
      };
    }
    return selected;
  }

  function setToast(state, text, kind, now, duration) {
    var dur = (typeof duration === 'number' && isFinite(duration)) ? duration : 2.4;
    state.message = text || '';
    state.toast = text ? {
      text: text,
      kind: kind || 'info',
      at: now,
      until: now + dur
    } : null;
  }

  function resolveNow(state, now) {
    if (typeof now === 'number' && isFinite(now)) {
      state.now = now;
      return now;
    }
    return state.now || 0;
  }

  function buildLevelFields(target, levelIndex, difficultyKey, seed, progress, now) {
    var idx = normLevelIndex(levelIndex);
    var diffKey = normDifficultyKey(difficultyKey);
    var level = TL.LEVELS[idx];
    var diffCfg = getDiffConfig(diffKey);
    var diffCount = typeof diffCfg.diffCount === 'number'
      ? diffCfg.diffCount
      : (DEFAULT_DIFF_COUNTS[diffKey] || 8);
    var actualSeed = computeSeed(level, diffKey, seed);
    var activeDiffs = selectActiveDiffs(idx, diffCount, actualSeed);
    var activeDiffIds = new Array(activeDiffs.length);
    var activeDiffMap = {};
    for (var i = 0; i < activeDiffs.length; i++) {
      activeDiffIds[i] = activeDiffs[i].id;
      activeDiffMap[activeDiffs[i].id] = true;
    }
    var maxTime = level.time * diffCfg.timeMul;
    var startNow = (typeof now === 'number' && isFinite(now)) ? now : 0;

    target.levelIndex = idx;
    target.difficulty = diffKey;
    target.seed = actualSeed;
    target.activeDiffs = activeDiffs;
    target.activeDiffIds = activeDiffIds;
    target.activeDiffMap = activeDiffMap;
    target.totalDiffs = activeDiffs.length;
    target.found = {};
    target.foundCount = 0;
    target.remaining = activeDiffs.length;
    target.maxTime = maxTime;
    target.timeLeft = maxTime;
    target.score = 0;
    target.baseScore = 0;
    target.timeBonus = 0;
    target.hintBonus = 0;
    target.penaltyTotal = 0;
    target.combo = 0;
    target.bestCombo = 0;
    target.mistakes = 0;
    target.hintsMax = diffCfg.hints;
    target.hintsLeft = diffCfg.hints;
    target.hintDiffId = null;
    target.hintUntil = 0;
    target.phase = 'playing';
    target.prevPhase = 'playing';
    target.starsEarned = 0;
    target.message = '';
    target.toast = null;
    target.elapsed = 0;
    target.now = startNow;
    target.progress = normalizeProgress(progress);
    target.cursor = {
      panel: 'left',
      x: Math.round(TL.PANEL_W * 0.5),
      y: Math.round(TL.PANEL_H * 0.5),
      visible: false
    };
    target.lastWrong = null;
    target.foundFx = [];
    return target;
  }

  function createState(levelIndex, difficultyKey, seed, progress) {
    return buildLevelFields({}, levelIndex, difficultyKey, seed, progress, 0);
  }

  function startLevel(state, levelIndex, difficultyKey, seed, now) {
    if (!state) {
      return createState(levelIndex, difficultyKey, seed);
    }
    var keepProgress = state.progress;
    var keepNow = (typeof now === 'number' && isFinite(now)) ? now : (state.now || 0);
    var diffKey = difficultyKey != null ? difficultyKey : state.difficulty;
    return buildLevelFields(state, levelIndex, diffKey, seed, keepProgress, keepNow);
  }

  function toMenu(state) {
    if (!state) return state;
    state.phase = 'menu';
    state.prevPhase = 'menu';
    state.hintDiffId = null;
    state.hintUntil = 0;
    state.message = '';
    state.toast = null;
    return state;
  }

  function togglePause(state) {
    if (!state) return state;
    if (state.phase === 'playing') {
      state.phase = 'paused';
    } else if (state.phase === 'paused') {
      state.phase = 'playing';
    }
    return state;
  }

  function toggleHelp(state) {
    if (!state) return state;
    if (state.phase === 'help') {
      state.phase = state.prevPhase || 'playing';
    } else if (state.phase === 'menu' || state.phase === 'playing' || state.phase === 'paused') {
      state.prevPhase = state.phase;
      state.phase = 'help';
    }
    return state;
  }

  function setDifficulty(state, difficultyKey) {
    if (!state) return state;
    state.difficulty = normDifficultyKey(difficultyKey);
    return state;
  }

  function isLevelUnlocked(state, levelIndex) {
    var idx = normLevelIndex(levelIndex);
    if (idx === 0) return true;
    var p = state && state.progress;
    if (!p) return false;
    return !!(p.unlocked && p.unlocked[idx]) || idx < (p.unlockedCount || 1);
  }

  function getLevelStars(state, levelIndex) {
    var idx = normLevelIndex(levelIndex);
    var p = state && state.progress;
    if (!p || !p.stars) return 0;
    return p.stars[idx] || 0;
  }

  function getTotalStars(state) {
    var total = 0;
    for (var i = 0; i < TL.LEVELS.length; i++) {
      total += getLevelStars(state, i);
    }
    return total;
  }

  function computeStars(state) {
    var timeRatio = state.maxTime > 0 ? (state.timeLeft / state.maxTime) : 0;
    if (state.mistakes <= 1 && timeRatio >= 0.35) {
      return 3;
    }
    if (state.mistakes <= 4 && timeRatio >= 0.15) {
      return 2;
    }
    return 1;
  }

  function checkWin(state, now) {
    if (!state || state.phase !== 'playing') {
      return false;
    }
    if (state.remaining > 0) {
      return false;
    }
    var tNow = resolveNow(state, now);
    var timeBonus = Math.round(state.timeLeft * 10);
    var hintBonus = state.hintsLeft * 50;
    var stars = computeStars(state);

    state.phase = 'won';
    state.hintDiffId = null;
    state.hintUntil = 0;
    state.timeBonus = timeBonus;
    state.hintBonus = hintBonus;
    state.score += timeBonus + hintBonus;
    state.starsEarned = stars;

    if (!state.progress) {
      state.progress = createDefaultProgress();
    }
    var idx = state.levelIndex;
    state.progress.unlocked[idx] = true;
    if (stars > (state.progress.stars[idx] || 0)) {
      state.progress.stars[idx] = stars;
    }
    if (state.score > (state.progress.bestScores[idx] || 0)) {
      state.progress.bestScores[idx] = state.score;
    }
    var nextIdx = idx + 1;
    if (nextIdx < TL.LEVELS.length) {
      state.progress.unlocked[nextIdx] = true;
      if ((state.progress.unlockedCount || 1) < nextIdx + 1) {
        state.progress.unlockedCount = nextIdx + 1;
      }
    }

    setToast(state, 'Level Complete! ' + stars + (stars === 1 ? ' Star!' : ' Stars!'), 'win', tNow, 3.5);
    return true;
  }

  function guess(state, panel, x, y, now) {
    if (!state || state.phase !== 'playing') {
      return { hit: false, ignored: true };
    }
    var tNow = resolveNow(state, now);
    var side = panel === 'right' ? 'right' : 'left';
    var px = typeof x === 'number' && isFinite(x) ? x : 0;
    var py = typeof y === 'number' && isFinite(y) ? y : 0;

    var bestDiff = null;
    var bestDistSq = Infinity;
    for (var i = 0; i < state.activeDiffs.length; i++) {
      var d = state.activeDiffs[i];
      if (state.found[d.id]) {
        continue;
      }
      var dx = px - d.x;
      var dy = py - d.y;
      var distSq = dx * dx + dy * dy;
      if (distSq <= d.r * d.r && distSq < bestDistSq) {
        bestDistSq = distSq;
        bestDiff = d;
      }
    }

    if (bestDiff) {
      var timeFrac = state.maxTime > 0 ? TL.clamp(state.timeLeft / state.maxTime, 0, 1) : 0;
      var speedBonus = Math.round(timeFrac * MAX_SPEED_BONUS);
      var points = BASE_FIND_SCORE + state.combo * COMBO_STEP_SCORE + speedBonus;

      state.found[bestDiff.id] = true;
      state.foundCount += 1;
      state.remaining = Math.max(0, state.activeDiffs.length - state.foundCount);
      state.combo += 1;
      if (state.combo > state.bestCombo) {
        state.bestCombo = state.combo;
      }
      state.score += points;
      state.baseScore += points;

      if (state.hintDiffId === bestDiff.id) {
        state.hintDiffId = null;
        state.hintUntil = 0;
      }

      state.foundFx.push({
        id: bestDiff.id,
        x: bestDiff.x,
        y: bestDiff.y,
        r: bestDiff.r,
        panel: side,
        label: bestDiff.label,
        points: points,
        combo: state.combo,
        at: tNow
      });

      setToast(state, 'Found: ' + bestDiff.label + '! +' + points, 'hit', tNow, 2.6);
      var won = checkWin(state, tNow);

      return {
        hit: true,
        diff: bestDiff,
        points: points,
        combo: state.combo,
        remaining: state.remaining,
        won: won
      };
    }

    // Wrong guess penalty
    var diffCfg = getDiffConfig(state.difficulty);
    var penalty = typeof diffCfg.wrongPenalty === 'number' ? diffCfg.wrongPenalty : 6;
    state.mistakes += 1;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - penalty);
    var prevScore = state.score;
    state.score = Math.max(0, state.score - WRONG_SCORE_PENALTY);
    state.penaltyTotal += (prevScore - state.score);
    state.lastWrong = {
      panel: side,
      x: px,
      y: py,
      at: tNow,
      penalty: penalty
    };

    var lost = false;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.phase = 'lost';
      state.hintDiffId = null;
      state.hintUntil = 0;
      lost = true;
      setToast(state, 'Time is up!', 'lost', tNow, 3.0);
    } else {
      setToast(state, 'No difference there! -' + penalty + 's', 'miss', tNow, 1.8);
    }

    return {
      hit: false,
      penalty: penalty,
      timeLeft: state.timeLeft,
      lost: lost
    };
  }

  function useHint(state, now) {
    if (!state || state.phase !== 'playing') {
      return { used: false, reason: 'not_playing' };
    }
    var tNow = resolveNow(state, now);
    if (state.hintsLeft <= 0) {
      setToast(state, 'No hints remaining!', 'miss', tNow, 1.8);
      return { used: false, reason: 'no_hints' };
    }
    var target = null;
    for (var i = 0; i < state.activeDiffs.length; i++) {
      var d = state.activeDiffs[i];
      if (!state.found[d.id]) {
        target = d;
        break;
      }
    }
    if (!target) {
      return { used: false, reason: 'all_found' };
    }

    state.hintsLeft -= 1;
    state.hintDiffId = target.id;
    state.hintUntil = tNow + HINT_DURATION;
    setToast(state, 'Hint active! Check the pulsing ring', 'hint', tNow, HINT_DURATION);

    return {
      used: true,
      diff: target,
      hintsLeft: state.hintsLeft,
      hintUntil: state.hintUntil
    };
  }

  function tick(state, dt, now) {
    if (!state) return state;
    var delta = (typeof dt === 'number' && isFinite(dt) && dt > 0) ? dt : 0;
    var tNow = (typeof now === 'number' && isFinite(now)) ? now : ((state.now || 0) + delta);
    state.now = tNow;

    if (state.toast && tNow >= state.toast.until) {
      state.toast = null;
      state.message = '';
    }

    if (state.phase === 'playing') {
      state.elapsed += delta;
      state.timeLeft = Math.max(0, state.timeLeft - delta);

      if (state.hintDiffId && tNow >= state.hintUntil) {
        state.hintDiffId = null;
        state.hintUntil = 0;
      }

      if (state.timeLeft <= 0 && state.remaining > 0) {
        state.timeLeft = 0;
        state.phase = 'lost';
        state.hintDiffId = null;
        state.hintUntil = 0;
        setToast(state, 'Time is up!', 'lost', tNow, 3.0);
      }
    }

    return state;
  }

  function moveCursor(state, dx, dy) {
    if (!state || !state.cursor) return state;
    var pad = 10;
    state.cursor.x = TL.clamp(state.cursor.x + dx, pad, TL.PANEL_W - pad);
    state.cursor.y = TL.clamp(state.cursor.y + dy, pad, TL.PANEL_H - pad);
    state.cursor.visible = true;
    return state;
  }

  function switchCursorPanel(state) {
    if (!state || !state.cursor) return state;
    state.cursor.panel = state.cursor.panel === 'left' ? 'right' : 'left';
    state.cursor.visible = true;
    return state;
  }

  function guessAtCursor(state, now) {
    if (!state || !state.cursor) {
      return { hit: false, ignored: true };
    }
    state.cursor.visible = true;
    return guess(state, state.cursor.panel, state.cursor.x, state.cursor.y, now);
  }

  TL.Engine = {
    HINT_DURATION: HINT_DURATION,
    createState: createState,
    startLevel: startLevel,
    toMenu: toMenu,
    togglePause: togglePause,
    toggleHelp: toggleHelp,
    setDifficulty: setDifficulty,
    isLevelUnlocked: isLevelUnlocked,
    getLevelStars: getLevelStars,
    getTotalStars: getTotalStars,
    guess: guess,
    useHint: useHint,
    tick: tick,
    checkWin: checkWin,
    moveCursor: moveCursor,
    switchCursorPanel: switchCursorPanel,
    guessAtCursor: guessAtCursor
  };
})(TL);
