/* Twin Lantern Bay — Deterministic Frozen Scenes for Screenshots */
(function (TL) {
  'use strict';

  var FROZEN_T = 2.4;

  function parseSeed(seed) {
    if (typeof seed === 'number' && isFinite(seed)) {
      return seed >>> 0;
    }
    if (typeof seed === 'string') {
      var trimmed = seed.trim();
      if (!trimmed) return undefined;
      if (/^-?\d+$/.test(trimmed)) {
        return (parseInt(trimmed, 10) >>> 0);
      }
      // Deterministic FNV-1a hash for arbitrary string seeds
      var h = 2166136261 >>> 0;
      for (var i = 0; i < trimmed.length; i++) {
        h ^= trimmed.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    }
    return undefined;
  }

  function dist(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function pickSpreadDiffs(diffs, count) {
    var n = diffs.length;
    if (count <= 0 || n === 0) return [];
    if (count >= n) return diffs.slice();

    if (count === 1) {
      return [diffs[0]];
    }

    if (count === 2) {
      var bestPair = [0, 1];
      var bestD = -1;
      for (var i = 0; i < n; i++) {
        for (var j = i + 1; j < n; j++) {
          var d = dist(diffs[i], diffs[j]);
          if (d > bestD) {
            bestD = d;
            bestPair = [i, j];
          }
        }
      }
      return [diffs[bestPair[0]], diffs[bestPair[1]]];
    }

    if (count === 3) {
      var bestTriple = [0, 1, 2];
      var bestMinD = -1;
      var bestSumD = -1;
      for (var a = 0; a < n; a++) {
        for (var b = a + 1; b < n; b++) {
          var dab = dist(diffs[a], diffs[b]);
          for (var c = b + 1; c < n; c++) {
            var dac = dist(diffs[a], diffs[c]);
            var dbc = dist(diffs[b], diffs[c]);
            var minD = Math.min(dab, dac, dbc);
            var sumD = dab + dac + dbc;
            if (minD > bestMinD + 1e-6 || (Math.abs(minD - bestMinD) <= 1e-6 && sumD > bestSumD)) {
              bestMinD = minD;
              bestSumD = sumD;
              bestTriple = [a, b, c];
            }
          }
        }
      }
      return [diffs[bestTriple[0]], diffs[bestTriple[1]], diffs[bestTriple[2]]];
    }

    return diffs.slice(0, count);
  }

  function pickHintDiff(diffs, foundMap) {
    var foundList = [];
    var unfoundList = [];
    for (var i = 0; i < diffs.length; i++) {
      if (foundMap[diffs[i].id]) foundList.push(diffs[i]);
      else unfoundList.push(diffs[i]);
    }
    if (unfoundList.length === 0) return null;
    if (foundList.length === 0) return unfoundList[0];

    var best = unfoundList[0];
    var bestScore = -1;
    for (var u = 0; u < unfoundList.length; u++) {
      var cand = unfoundList[u];
      var minFoundDist = Infinity;
      for (var f = 0; f < foundList.length; f++) {
        var d = dist(cand, foundList[f]);
        if (d < minFoundDist) minFoundDist = d;
      }
      var edgeMargin = Math.min(cand.x, TL.PANEL_W - cand.x, cand.y, TL.PANEL_H - cand.y);
      var score = minFoundDist + Math.min(edgeMargin, 80) * 0.5;
      if (score > bestScore) {
        bestScore = score;
        best = cand;
      }
    }
    return best;
  }

  function makeUi() {
    return {
      hover: null,
      hoverId: null,
      keyboardMode: false
    };
  }

  function buildCoverShot(seed) {
    var t = FROZEN_T;
    var state = TL.Engine.createState(0, 'normal', seed);
    var chosen = pickSpreadDiffs(state.activeDiffs, 3);
    var pointSplits = [120, 145, 160]; // sums to 425
    var ages = [5.8, 3.1, 0.36];
    var sides = ['left', 'right', 'right'];

    for (var i = 0; i < chosen.length; i++) {
      var d = chosen[i];
      state.found[d.id] = true;
      state.foundFx.push({
        id: d.id,
        x: d.x,
        y: d.y,
        r: d.r,
        panel: sides[i],
        label: d.label,
        points: pointSplits[i],
        combo: i === 2 ? 2 : 1,
        at: t - ages[i]
      });
    }

    var latest = chosen[chosen.length - 1];
    state.foundCount = chosen.length;
    state.remaining = Math.max(0, state.activeDiffs.length - state.foundCount);
    state.score = 425;
    state.baseScore = 425;
    state.combo = 2;
    state.bestCombo = 2;
    state.mistakes = 0;
    state.timeLeft = 84; // 1:24 remaining
    state.elapsed = Math.max(0, state.maxTime - state.timeLeft);
    state.hintsLeft = state.hintsMax;
    state.hintDiffId = null;
    state.hintUntil = 0;
    state.phase = 'playing';
    state.now = t;
    state.cursor.visible = false;

    var toastText = latest ? ('Found: ' + latest.label + '! +160') : 'Found: difference! +160';
    state.message = toastText;
    state.toast = {
      text: toastText,
      kind: 'hit',
      at: t - 0.45,
      until: t + 2.15
    };

    return { state: state, ui: makeUi(), t: t };
  }

  function buildMarketShot(seed) {
    var t = FROZEN_T;
    var progress = {
      unlockedCount: 2,
      unlocked: { 0: true, 1: true, 2: false, 3: false, 4: false },
      stars: { 0: 3, 1: 0, 2: 0, 3: 0, 4: 0 },
      bestScores: { 0: 2380, 1: 0, 2: 0, 3: 0, 4: 0 }
    };
    var state = TL.Engine.createState(1, 'normal', seed, progress);
    var chosen = pickSpreadDiffs(state.activeDiffs, 2);
    var ages = [5.2, 2.5];
    var sides = ['left', 'right'];

    for (var i = 0; i < chosen.length; i++) {
      var d = chosen[i];
      state.found[d.id] = true;
      state.foundFx.push({
        id: d.id,
        x: d.x,
        y: d.y,
        r: d.r,
        panel: sides[i],
        label: d.label,
        points: i === 0 ? 120 : 145,
        combo: i + 1,
        at: t - ages[i]
      });
    }

    var hintTarget = pickHintDiff(state.activeDiffs, state.found);

    state.foundCount = chosen.length;
    state.remaining = Math.max(0, state.activeDiffs.length - state.foundCount);
    state.score = 265;
    state.baseScore = 265;
    state.combo = 2;
    state.bestCombo = 2;
    state.mistakes = 0;
    state.timeLeft = 94;
    state.elapsed = Math.max(0, state.maxTime - state.timeLeft);
    state.hintsLeft = Math.max(0, state.hintsMax - 1);
    state.hintDiffId = hintTarget ? hintTarget.id : null;
    state.hintUntil = t + 1.9;
    state.phase = 'playing';
    state.now = t;
    state.cursor.visible = false;

    var toastText = 'Hint active! Check the pulsing ring';
    state.message = toastText;
    state.toast = {
      text: toastText,
      kind: 'hint',
      at: t - 0.5,
      until: t + 2.0
    };

    return { state: state, ui: makeUi(), t: t };
  }

  function buildLevelsShot(seed) {
    var t = FROZEN_T;
    var progress = {
      unlockedCount: 2,
      unlocked: { 0: true, 1: true, 2: false, 3: false, 4: false },
      stars: { 0: 3, 1: 0, 2: 0, 3: 0, 4: 0 },
      bestScores: { 0: 2380, 1: 0, 2: 0, 3: 0, 4: 0 }
    };
    var state = TL.Engine.createState(0, 'normal', seed, progress);
    TL.Engine.toMenu(state);
    state.difficulty = 'normal';
    state.now = t;
    state.cursor.visible = false;

    return { state: state, ui: makeUi(), t: t };
  }

  function buildVictoryShot(seed) {
    var t = FROZEN_T;
    var state = TL.Engine.createState(0, 'normal', seed);

    for (var i = 0; i < state.activeDiffs.length; i++) {
      var d = state.activeDiffs[i];
      state.found[d.id] = true;
      state.foundFx.push({
        id: d.id,
        x: d.x,
        y: d.y,
        r: d.r,
        panel: i % 2 === 0 ? 'left' : 'right',
        label: d.label,
        points: 100 + i * 25 + 15,
        combo: i + 1,
        at: t - 6.0
      });
    }

    state.foundCount = state.activeDiffs.length;
    state.remaining = 0;
    state.combo = state.activeDiffs.length;
    state.bestCombo = state.activeDiffs.length;
    state.mistakes = 0;
    state.timeLeft = 64;
    state.elapsed = Math.max(0, state.maxTime - state.timeLeft);
    state.hintsLeft = Math.max(0, state.hintsMax - 1);
    state.baseScore = 1640;
    state.score = 1640;
    state.cursor.visible = false;

    TL.Engine.checkWin(state, t);
    state.now = t;

    return { state: state, ui: makeUi(), t: t };
  }

  function setup(name, seed) {
    var key = (typeof name === 'string' ? name.trim().toLowerCase() : '') || 'cover';
    var parsedSeed = parseSeed(seed);

    if (key === 'market') {
      return buildMarketShot(parsedSeed);
    }
    if (key === 'levels' || key === 'menu') {
      return buildLevelsShot(parsedSeed);
    }
    if (key === 'victory' || key === 'win' || key === 'won') {
      return buildVictoryShot(parsedSeed);
    }
    return buildCoverShot(parsedSeed);
  }

  TL.Shots = {
    FROZEN_T: FROZEN_T,
    setup: setup
  };
})(TL);
