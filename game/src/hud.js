/* Twin Lantern Bay — Menu Screen & Modal Overlays (HUD) */
(function (TL) {
  'use strict';

  var W = TL.W || 1280;
  var H = TL.H || 720;
  var PI = Math.PI;
  var TAU = Math.PI * 2;

  // Deterministic celebration confetti dots for won overlay
  var CONFETTI = (function () {
    var rng = TL.mulberry32(99173);
    var cols = ['#f7c15b', '#ffe18c', '#5ee2b3', '#54d4ec', '#ff7aa2', '#f7eedc'];
    var list = [];
    for (var i = 0; i < 68; i++) {
      list.push({
        x0: 36 + rng() * (W - 72),
        y0: rng() * H,
        r: 3 + rng() * 5.2,
        vy: 34 + rng() * 58,
        swayAmp: 12 + rng() * 26,
        swayFreq: 1.1 + rng() * 2.2,
        phase: rng() * TAU,
        col: cols[Math.floor(rng() * cols.length)],
        rect: rng() > 0.55,
        rotSpeed: (rng() - 0.5) * 4.5
      });
    }
    return list;
  })();

  function formatNumber(n) {
    var s = String(Math.max(0, Math.round(n || 0)));
    var out = '';
    var len = s.length;
    for (var i = 0; i < len; i++) {
      if (i > 0 && (len - i) % 3 === 0) out += ',';
      out += s.charAt(i);
    }
    return out;
  }

  function setFittedFont(ctx, text, maxW, maxSize, minSize, weight, family) {
    var size = maxSize;
    while (size > minSize) {
      ctx.font = weight + ' ' + size + 'px ' + family;
      if (ctx.measureText(text).width <= maxW) break;
      size -= 1;
    }
    ctx.font = weight + ' ' + size + 'px ' + family;
    return size;
  }

  function drawStar(ctx, cx, cy, outerR, filled, glow) {
    var innerR = outerR * 0.46;
    ctx.save();
    if (filled && glow) {
      var g = ctx.createRadialGradient(cx, cy, outerR * 0.15, cx, cy, outerR * 1.9);
      g.addColorStop(0, 'rgba(255, 224, 128, 0.55)');
      g.addColorStop(1, 'rgba(255, 195, 80, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 1.9, 0, TAU);
      ctx.fill();
    }
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var r = (i % 2 === 0) ? outerR : innerR;
      var a = -PI * 0.5 + (i * PI) / 5;
      var px = cx + Math.cos(a) * r;
      var py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    if (filled) {
      var sg = ctx.createLinearGradient(cx, cy - outerR, cx, cy + outerR);
      sg.addColorStop(0, '#fff5b8');
      sg.addColorStop(0.55, '#f7c15b');
      sg.addColorStop(1, '#d9892b');
      ctx.fillStyle = sg;
      ctx.fill();
      ctx.lineWidth = Math.max(1.4, outerR * 0.09);
      ctx.strokeStyle = '#fff3cf';
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(8, 26, 36, 0.72)';
      ctx.fill();
      ctx.lineWidth = Math.max(1.3, outerR * 0.08);
      ctx.strokeStyle = 'rgba(183, 206, 212, 0.34)';
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTitleLantern(ctx, cx, cy, scale, t, phase) {
    var sway = Math.sin(t * 1.7 + phase) * 0.07;
    var pulse = 0.85 + 0.15 * Math.sin(t * 2.4 + phase);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(sway);
    ctx.scale(scale, scale);

    // Warm outer halo
    var halo = ctx.createRadialGradient(0, 8, 3, 0, 8, 42);
    halo.addColorStop(0, 'rgba(255, 226, 136, ' + (0.48 * pulse).toFixed(3) + ')');
    halo.addColorStop(0.5, 'rgba(247, 172, 74, ' + (0.16 * pulse).toFixed(3) + ')');
    halo.addColorStop(1, 'rgba(247, 172, 74, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 8, 42, 0, TAU);
    ctx.fill();

    // Cord & tassel
    ctx.strokeStyle = '#d9b574';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(0, -8);
    ctx.moveTo(0, 22);
    ctx.lineTo(0, 31);
    ctx.stroke();

    ctx.fillStyle = '#e5634d';
    ctx.beginPath();
    ctx.moveTo(-3, 30);
    ctx.lineTo(3, 30);
    ctx.lineTo(4.5, 39);
    ctx.lineTo(-4.5, 39);
    ctx.closePath();
    ctx.fill();

    // Globe
    var lg = ctx.createRadialGradient(-3, 4, 2, 0, 8, 17);
    lg.addColorStop(0, '#fff7cc');
    lg.addColorStop(0.55, '#f7b94c');
    lg.addColorStop(1, '#c45b2c');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.ellipse(0, 8, 12.5, 15, 0, 0, TAU);
    ctx.fill();

    // Ribs & brass caps
    ctx.strokeStyle = 'rgba(72, 26, 14, 0.30)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 8, 6.2, 15, 0, 0, TAU);
    ctx.stroke();

    ctx.fillStyle = '#382218';
    ctx.fillRect(-7, -9, 14, 4);
    ctx.fillRect(-6, 20, 12, 3.8);
    ctx.fillStyle = '#f7c15b';
    ctx.fillRect(-5.5, -8, 11, 1.5);
    ctx.restore();
  }

  function drawPadlock(ctx, cx, cy, s) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    // Shackle
    ctx.strokeStyle = '#d8e3e6';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -8, 9, PI, 0);
    ctx.lineTo(9, 1);
    ctx.moveTo(-9, -8);
    ctx.lineTo(-9, 1);
    ctx.stroke();
    // Body
    TL.roundRectPath(ctx, -14, -1, 28, 22, 5);
    var bg = ctx.createLinearGradient(0, -1, 0, 21);
    bg.addColorStop(0, '#e2be78');
    bg.addColorStop(1, '#9c7336');
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#3b2814';
    ctx.stroke();
    // Keyhole
    ctx.fillStyle = '#241a12';
    ctx.beginPath();
    ctx.arc(0, 8, 3, 0, TAU);
    ctx.fill();
    ctx.fillRect(-1.5, 9.5, 3, 6);
    ctx.restore();
  }

  function drawModalButton(ctx, btn, style, hovered) {
    var primary = style === 'primary';
    var subtle = style === 'subtle';
    ctx.save();
    TL.roundRectPath(ctx, btn.x, btn.y, btn.w, btn.h, 13);
    if (primary) {
      var pg = ctx.createLinearGradient(btn.x, btn.y, btn.x, btn.y + btn.h);
      pg.addColorStop(0, hovered ? '#ffe694' : '#f7c969');
      pg.addColorStop(1, hovered ? '#e6a53d' : '#d68d2e');
      ctx.fillStyle = pg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff4cf';
      ctx.stroke();
    } else {
      ctx.fillStyle = hovered
        ? (subtle ? 'rgba(30, 74, 92, 0.94)' : 'rgba(34, 92, 108, 0.96)')
        : (subtle ? 'rgba(14, 40, 54, 0.88)' : 'rgba(18, 56, 72, 0.92)');
      ctx.fill();
      ctx.lineWidth = hovered ? 2 : 1.5;
      ctx.strokeStyle = hovered ? TL.COLORS.goldBright : (subtle ? 'rgba(138, 208, 220, 0.30)' : 'rgba(94, 214, 200, 0.55)');
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 18px ' + TL.FONTS.ui;
    ctx.fillStyle = primary ? '#1b1409' : TL.COLORS.cream;
    ctx.fillText(btn.label, btn.x + btn.w * 0.5, btn.y + btn.h * 0.5 + 0.5);
    ctx.restore();
  }

  function registerButton(buttons, btn) {
    buttons.push(btn);
    return btn;
  }

  function isUnlocked(state, idx) {
    if (TL.Engine && typeof TL.Engine.isLevelUnlocked === 'function') {
      return TL.Engine.isLevelUnlocked(state, idx);
    }
    return idx === 0;
  }

  function levelStars(state, idx) {
    if (TL.Engine && typeof TL.Engine.getLevelStars === 'function') {
      return TL.Engine.getLevelStars(state, idx);
    }
    return 0;
  }

  function totalStars(state) {
    if (TL.Engine && typeof TL.Engine.getTotalStars === 'function') {
      return TL.Engine.getTotalStars(state);
    }
    return 0;
  }

  // ---------------------------------------------------------------------------
  // MENU SCREEN (Level Select + Difficulty Selector + How-to-Play)
  // ---------------------------------------------------------------------------
  function drawMenuScreen(ctx, state, ui, t, buttons) {
    var hoverId = (ui && ui.hoverId) || null;
    var diffKey = (state && state.difficulty && TL.DIFFICULTIES[state.difficulty])
      ? state.difficulty
      : 'normal';
    var activeDiffCfg = TL.DIFFICULTIES[diffKey];

    ctx.save();

    // 1. Header: Twin Lanterns + Big Title + Subtitle + Total Stars pill
    drawTitleLantern(ctx, 376, 54, 0.96, t, 0);
    drawTitleLantern(ctx, 904, 54, 0.96, t, 1.8);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 48px ' + TL.FONTS.display;
    ctx.fillStyle = 'rgba(2, 10, 16, 0.65)';
    ctx.fillText(TL.TITLE, W * 0.5, 58);

    var titleGrad = ctx.createLinearGradient(0, 26, 0, 82);
    titleGrad.addColorStop(0, '#fff7dc');
    titleGrad.addColorStop(0.55, '#f7c868');
    titleGrad.addColorStop(1, '#e09a42');
    ctx.fillStyle = titleGrad;
    ctx.fillText(TL.TITLE, W * 0.5, 55);

    ctx.font = '700 18px ' + TL.FONTS.ui;
    ctx.fillStyle = '#9be3e8';
    ctx.fillText('SPOT THE DIFFERENCE  ·  FIVE STORYBOOK SCENES', W * 0.5, 98);

    // Total Stars badge top-right
    var earnedAll = totalStars(state);
    var maxAll = TL.LEVELS.length * 3;
    var starPillX = W - 186;
    var starPillY = 24;
    TL.roundRectPath(ctx, starPillX, starPillY, 156, 38, 19);
    ctx.fillStyle = 'rgba(11, 35, 48, 0.88)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(247, 193, 91, 0.45)';
    ctx.stroke();
    drawStar(ctx, starPillX + 24, starPillY + 19, 10, true, false);
    ctx.textAlign = 'left';
    ctx.font = '800 15px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.goldBright;
    ctx.fillText(earnedAll + ' / ' + maxAll + ' Stars', starPillX + 42, starPillY + 20);

    // 2. Difficulty Selector — 3 Pills (Cozy / Normal / Expert)
    var order = TL.DIFFICULTY_ORDER || ['cozy', 'normal', 'expert'];
    var pillW = 314;
    var pillH = 62;
    var pillGap = 24;
    var totalPillW = order.length * pillW + (order.length - 1) * pillGap;
    var pillStartX = (W - totalPillW) * 0.5;
    var pillY = 124;
    var minLvlTime = TL.LEVELS[0].time;
    var maxLvlTime = TL.LEVELS[TL.LEVELS.length - 1].time;

    for (var di = 0; di < order.length; di++) {
      var key = order[di];
      var cfg = TL.DIFFICULTIES[key];
      var px = pillStartX + di * (pillW + pillGap);
      var btnId = 'diff_' + key;
      var selected = key === diffKey;
      var hovered = hoverId === btnId;

      registerButton(buttons, {
        id: btnId,
        x: px,
        y: pillY,
        w: pillW,
        h: pillH,
        label: cfg.label,
        action: 'setDifficulty',
        difficulty: key,
        selected: selected
      });

      ctx.save();
      if (selected) {
        ctx.shadowColor = 'rgba(247, 193, 91, 0.25)';
        ctx.shadowBlur = 14;
      }
      TL.roundRectPath(ctx, px, pillY, pillW, pillH, 16);
      ctx.fillStyle = selected
        ? 'rgba(21, 61, 78, 0.96)'
        : (hovered ? 'rgba(18, 52, 68, 0.92)' : 'rgba(10, 32, 44, 0.86)');
      ctx.fill();
      ctx.shadowColor = 'transparent';

      ctx.lineWidth = selected ? 2.6 : (hovered ? 1.8 : 1.3);
      ctx.strokeStyle = selected
        ? cfg.accent
        : (hovered ? 'rgba(247, 224, 156, 0.55)' : 'rgba(138, 208, 220, 0.24)');
      ctx.stroke();

      // Accent dot
      ctx.fillStyle = cfg.accent;
      ctx.beginPath();
      ctx.arc(px + 24, pillY + 23, selected ? 6 : 5, 0, TAU);
      ctx.fill();

      // Label
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '800 19px ' + TL.FONTS.ui;
      ctx.fillStyle = selected ? TL.COLORS.cream : '#d2e2e6';
      ctx.fillText(cfg.label, px + 38, pillY + 23);

      if (selected) {
        ctx.textAlign = 'right';
        ctx.font = '800 11px ' + TL.FONTS.ui;
        ctx.fillStyle = cfg.accent;
        ctx.fillText('SELECTED', px + pillW - 16, pillY + 23);
      }

      // Details: diffs / time / hints
      var tLo = Math.round(minLvlTime * cfg.timeMul);
      var tHi = Math.round(maxLvlTime * cfg.timeMul);
      var specText = cfg.diffCount + ' diffs  ·  ' + tLo + '–' + tHi + 's  ·  ' + cfg.hints + ' hints';
      ctx.textAlign = 'left';
      ctx.font = '600 13px ' + TL.FONTS.ui;
      ctx.fillStyle = selected ? '#d8edf0' : TL.COLORS.creamMuted;
      ctx.fillText(specText, px + 20, pillY + 45);
      ctx.restore();
    }

    // 3. Five Level Cards in a Gentle Arc
    var cardW = 228;
    var cardH = 304;
    var cardGap = 20;
    var count = TL.LEVELS.length;
    var rowW = count * cardW + (count - 1) * cardGap;
    var startX = (W - rowW) * 0.5;
    var baseY = 206;
    var arcY = [18, 6, 0, 6, 18];

    for (var i = 0; i < count; i++) {
      var lvl = TL.LEVELS[i];
      var unlocked = isUnlocked(state, i);
      var stars = levelStars(state, i);
      var cx = startX + i * (cardW + cardGap);
      var cy = baseY + (arcY[i] || 0);
      var cardId = 'level_' + i;
      var cardHover = unlocked && hoverId === cardId;
      var lift = cardHover ? -5 : 0;

      registerButton(buttons, {
        id: cardId,
        x: cx,
        y: cy + lift,
        w: cardW,
        h: cardH,
        label: lvl.name,
        action: 'startLevel',
        levelIndex: i,
        disabled: !unlocked
      });

      ctx.save();
      ctx.translate(0, lift);
      // Card shadow & body
      ctx.shadowColor = cardHover ? 'rgba(247, 193, 91, 0.30)' : 'rgba(2, 9, 15, 0.62)';
      ctx.shadowBlur = cardHover ? 22 : 16;
      ctx.shadowOffsetY = cardHover ? 10 : 6;
      TL.roundRectPath(ctx, cx, cy, cardW, cardH, 16);
      ctx.fillStyle = unlocked
        ? (cardHover ? 'rgba(20, 56, 72, 0.96)' : 'rgba(12, 37, 50, 0.92)')
        : 'rgba(9, 27, 37, 0.84)';
      ctx.fill();
      ctx.shadowColor = 'transparent';

      ctx.lineWidth = cardHover ? 2.4 : 1.5;
      ctx.strokeStyle = !unlocked
        ? 'rgba(138, 208, 220, 0.16)'
        : (cardHover ? TL.COLORS.goldBright : 'rgba(217, 181, 116, 0.42)');
      ctx.stroke();

      // Mini Scene Preview (TL.Scenes.draw scaled via ctx transform, left side only, no diffs)
      var prevX = cx + 12;
      var prevY = cy + 12;
      var prevW = cardW - 24; // 204
      var prevH = 154;        // aspect ~ 596 / 452

      ctx.save();
      TL.roundRectPath(ctx, prevX, prevY, prevW, prevH, 10);
      ctx.clip();
      ctx.translate(prevX, prevY);
      ctx.scale(prevW / TL.PANEL_W, prevH / TL.PANEL_H);
      TL.Scenes.draw(ctx, i, 0, 0, 'left', [], null, t);
      ctx.restore();

      // Preview frame border
      TL.roundRectPath(ctx, prevX, prevY, prevW, prevH, 10);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = unlocked ? 'rgba(247, 218, 154, 0.55)' : 'rgba(138, 208, 220, 0.20)';
      ctx.stroke();

      // Level number chip top-left of preview
      TL.roundRectPath(ctx, prevX + 8, prevY + 8, 30, 22, 8);
      ctx.fillStyle = 'rgba(7, 22, 31, 0.82)';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = lvl.accent || TL.COLORS.gold;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 12px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.cream;
      ctx.fillText(String(lvl.num), prevX + 23, prevY + 19.5);

      // Locked overlay on preview
      if (!unlocked) {
        TL.roundRectPath(ctx, prevX, prevY, prevW, prevH, 10);
        ctx.fillStyle = 'rgba(5, 16, 24, 0.68)';
        ctx.fill();
        drawPadlock(ctx, prevX + prevW * 0.5, prevY + prevH * 0.5 - 6, 1.05);
        ctx.textAlign = 'center';
        ctx.font = '800 12px ' + TL.FONTS.ui;
        ctx.fillStyle = '#d4e2e6';
        ctx.fillText('CLEAR LEVEL ' + i, prevX + prevW * 0.5, prevY + prevH - 22);
      }

      // Level Name
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      setFittedFont(ctx, lvl.name, cardW - 22, 18, 14, 'bold', TL.FONTS.display);
      ctx.fillStyle = unlocked ? TL.COLORS.cream : 'rgba(183, 206, 212, 0.55)';
      ctx.fillText(lvl.name, cx + cardW * 0.5, prevY + prevH + 22);

      // Diff count + scaled time for active difficulty
      var lvlSec = Math.round(lvl.time * activeDiffCfg.timeMul);
      ctx.font = '700 13px ' + TL.FONTS.ui;
      ctx.fillStyle = unlocked ? TL.COLORS.creamMuted : 'rgba(183, 206, 212, 0.42)';
      ctx.fillText(activeDiffCfg.diffCount + ' diffs  ·  ' + lvlSec + 's', cx + cardW * 0.5, prevY + prevH + 45);

      // 3 Stars earned row
      var starY = prevY + prevH + 74;
      for (var si = 0; si < 3; si++) {
        drawStar(ctx, cx + cardW * 0.5 + (si - 1) * 32, starY, 12, si < stars, si < stars);
      }

      // Bottom play / locked pill
      var ctaW = cardW - 32;
      var ctaH = 34;
      var ctaX = cx + 16;
      var ctaY = cy + cardH - 44;
      TL.roundRectPath(ctx, ctaX, ctaY, ctaW, ctaH, 10);
      if (unlocked) {
        var cg = ctx.createLinearGradient(ctaX, ctaY, ctaX, ctaY + ctaH);
        cg.addColorStop(0, cardHover ? '#ffe48f' : '#f4c05c');
        cg.addColorStop(1, cardHover ? '#e29e36' : '#cf882c');
        ctx.fillStyle = cg;
        ctx.fill();
        ctx.font = '800 14px ' + TL.FONTS.ui;
        ctx.fillStyle = '#1d1408';
        ctx.fillText(stars > 0 ? 'PLAY AGAIN' : 'PLAY LEVEL', cx + cardW * 0.5, ctaY + ctaH * 0.5 + 0.5);
      } else {
        ctx.fillStyle = 'rgba(16, 40, 52, 0.72)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(138, 208, 220, 0.22)';
        ctx.stroke();
        ctx.font = '700 13px ' + TL.FONTS.ui;
        ctx.fillStyle = 'rgba(183, 206, 212, 0.55)';
        ctx.fillText('LOCKED', cx + cardW * 0.5, ctaY + ctaH * 0.5 + 0.5);
      }
      ctx.restore();
    }

    // 4. How-to-Play Panel at bottom
    var hpX = 30;
    var hpY = 556;
    var hpW = W - 60;
    var hpH = 142;

    TL.roundRectPath(ctx, hpX, hpY, hpW, hpH, 16);
    ctx.fillStyle = 'rgba(9, 29, 40, 0.90)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(217, 181, 116, 0.34)';
    ctx.stroke();

    // Header badge inside How-to-Play
    TL.roundRectPath(ctx, hpX + 18, hpY - 12, 146, 24, 12);
    ctx.fillStyle = '#143c4e';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = TL.COLORS.gold;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 12px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.goldBright;
    ctx.fillText('HOW TO PLAY', hpX + 91, hpY);

    var tips = [
      {
        badge: 'CLICK',
        col: TL.COLORS.mint,
        title: 'Click Either Picture',
        line1: 'Spot a difference and click on',
        line2: 'either Original or Twin to mark it.'
      },
      {
        badge: 'H KEY',
        col: '#ff6ee0',
        title: 'Use Lantern Hints',
        line1: 'Press H or click Hint to pulse a',
        line2: 'magenta ring on an unfound spot.'
      },
      {
        badge: 'ARROWS',
        col: TL.COLORS.gold,
        title: 'Keyboard Crosshair',
        line1: 'Move with Arrow keys, Tab to',
        line2: 'switch panels, Enter to guess.'
      },
      {
        badge: 'CAREFUL',
        col: TL.COLORS.coral,
        title: 'Wrong Clicks Cost Time',
        line1: 'Misses deduct time & reset combo.',
        line2: 'Chain finds fast for 3-star scores!'
      }
    ];

    var colW = (hpW - 48) / 4;
    for (var ti = 0; ti < tips.length; ti++) {
      var tip = tips[ti];
      var tx = hpX + 24 + ti * colW;
      var ty = hpY + 26;

      if (ti > 0) {
        ctx.strokeStyle = 'rgba(138, 208, 220, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(tx - 10, hpY + 24);
        ctx.lineTo(tx - 10, hpY + hpH - 18);
        ctx.stroke();
      }

      // Key/action badge
      TL.roundRectPath(ctx, tx, ty, 74, 24, 8);
      ctx.fillStyle = 'rgba(16, 48, 64, 0.94)';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = tip.col;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '800 11px ' + TL.FONTS.ui;
      ctx.fillStyle = tip.col;
      ctx.fillText(tip.badge, tx + 37, ty + 12.5);

      ctx.textAlign = 'left';
      ctx.font = '800 16px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.cream;
      ctx.fillText(tip.title, tx, ty + 44);

      ctx.font = '500 13.5px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.creamMuted;
      ctx.fillText(tip.line1, tx, ty + 68);
      ctx.fillText(tip.line2, tx, ty + 88);
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // WON OVERLAY (Celebration Panel + Big Stars + Score Breakdown + Confetti)
  // ---------------------------------------------------------------------------
  function drawWonOverlay(ctx, state, ui, t, buttons) {
    var hoverId = (ui && ui.hoverId) || null;
    var level = TL.LEVELS[state.levelIndex] || TL.LEVELS[0];
    var diffCfg = TL.DIFFICULTIES[state.difficulty] || TL.DIFFICULTIES.normal;

    ctx.save();
    // Dimmed scene backdrop
    ctx.fillStyle = 'rgba(4, 14, 21, 0.74)';
    ctx.fillRect(0, 0, W, H);

    // Deterministic animated confetti dots
    for (var i = 0; i < CONFETTI.length; i++) {
      var c = CONFETTI[i];
      var cy = ((c.y0 + t * c.vy) % (H + 36)) - 18;
      var cx = c.x0 + Math.sin(t * c.swayFreq + c.phase) * c.swayAmp;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = c.col;
      ctx.globalAlpha = 0.85;
      if (c.rect) {
        ctx.rotate(t * c.rotSpeed + c.phase);
        ctx.fillRect(-c.r, -c.r * 0.5, c.r * 2, c.r);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, c.r, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // Center celebration panel
    var pw = 590;
    var ph = 524;
    var px = (W - pw) * 0.5;
    var py = (H - ph) * 0.5;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 12;
    TL.roundRectPath(ctx, px, py, pw, ph, 22);
    var bg = ctx.createLinearGradient(px, py, px, py + ph);
    bg.addColorStop(0, '#12384a');
    bg.addColorStop(1, '#09202d');
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.lineWidth = 2.6;
    ctx.strokeStyle = TL.COLORS.gold;
    ctx.stroke();

    TL.roundRectPath(ctx, px + 7, py + 7, pw - 14, ph - 14, 17);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 232, 168, 0.24)';
    ctx.stroke();

    // Title
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 36px ' + TL.FONTS.display;
    ctx.fillStyle = TL.COLORS.goldBright;
    ctx.fillText('Level Complete!', W * 0.5, py + 48);

    ctx.font = '700 16px ' + TL.FONTS.ui;
    ctx.fillStyle = '#9be3e8';
    ctx.fillText(level.num + '. ' + level.name + '  ·  ' + diffCfg.label + ' Mode', W * 0.5, py + 82);

    // Big 3 Stars
    var stars = state.starsEarned || 1;
    var starY = py + 138;
    for (var si = 0; si < 3; si++) {
      var earned = si < stars;
      var bob = earned ? Math.sin(t * 3.4 + si * 0.8) * 3 : 0;
      var sr = si === 1 ? 33 : 27;
      drawStar(ctx, W * 0.5 + (si - 1) * 76, starY + (si === 1 ? -5 : 2) + bob, sr, earned, earned);
    }

    // Score Breakdown Card
    var bx = px + 40;
    var by = py + 190;
    var bw = pw - 80;
    var bh = 212;

    TL.roundRectPath(ctx, bx, by, bw, bh, 14);
    ctx.fillStyle = 'rgba(6, 20, 29, 0.78)';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(138, 208, 220, 0.22)';
    ctx.stroke();

    var basePts = Math.max(0, state.score - (state.timeBonus || 0) - (state.hintBonus || 0));
    var rows = [
      { label: 'Base & Combo Score', val: '+' + formatNumber(basePts), col: TL.COLORS.cream },
      { label: 'Time Bonus (' + Math.ceil(state.timeLeft) + 's × 10)', val: '+' + formatNumber(state.timeBonus || 0), col: TL.COLORS.mint },
      { label: 'Unused Hints (' + state.hintsLeft + ' × 50)', val: '+' + formatNumber(state.hintBonus || 0), col: '#9be3e8' },
      { label: 'Mistakes  (Best Combo ×' + (state.bestCombo || 0) + ')', val: String(state.mistakes || 0), col: state.mistakes > 0 ? TL.COLORS.coral : TL.COLORS.mint }
    ];

    for (var ri = 0; ri < rows.length; ri++) {
      var ry = by + 28 + ri * 32;
      ctx.textAlign = 'left';
      ctx.font = '600 16px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.creamMuted;
      ctx.fillText(rows[ri].label, bx + 20, ry);

      ctx.textAlign = 'right';
      ctx.font = '800 17px ' + TL.FONTS.ui;
      ctx.fillStyle = rows[ri].col;
      ctx.fillText(rows[ri].val, bx + bw - 20, ry);
    }

    // Divider & Total Score
    ctx.strokeStyle = 'rgba(247, 193, 91, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx + 18, by + 152);
    ctx.lineTo(bx + bw - 18, by + 152);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '800 20px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillText('TOTAL SCORE', bx + 20, by + 183);

    ctx.textAlign = 'right';
    ctx.font = '900 28px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.goldBright;
    ctx.fillText(formatNumber(state.score), bx + bw - 20, by + 183);

    // Action Buttons: Next Level + Replay + Menu
    var hasNext = state.levelIndex + 1 < TL.LEVELS.length;
    var btnY = py + ph - 82;
    var btnH = 52;

    if (hasNext) {
      var nextBtn = registerButton(buttons, {
        id: 'next_level',
        x: px + 40,
        y: btnY,
        w: 204,
        h: btnH,
        label: 'Next Level',
        action: 'nextLevel',
        levelIndex: state.levelIndex + 1
      });
      var replayBtn = registerButton(buttons, {
        id: 'replay',
        x: px + 260,
        y: btnY,
        w: 142,
        h: btnH,
        label: 'Replay',
        action: 'restart'
      });
      var menuBtn = registerButton(buttons, {
        id: 'menu',
        x: px + 418,
        y: btnY,
        w: 132,
        h: btnH,
        label: 'Menu',
        action: 'menu'
      });

      drawModalButton(ctx, nextBtn, 'primary', hoverId === nextBtn.id);
      drawModalButton(ctx, replayBtn, 'secondary', hoverId === replayBtn.id);
      drawModalButton(ctx, menuBtn, 'subtle', hoverId === menuBtn.id);
    } else {
      ctx.textAlign = 'center';
      ctx.font = '700 15px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.mint;
      ctx.fillText('All Five Bay Scenes Completed!', W * 0.5, btnY - 16);

      var replayFinal = registerButton(buttons, {
        id: 'replay',
        x: px + 96,
        y: btnY,
        w: 190,
        h: btnH,
        label: 'Play Again',
        action: 'restart'
      });
      var menuFinal = registerButton(buttons, {
        id: 'menu',
        x: px + 304,
        y: btnY,
        w: 190,
        h: btnH,
        label: 'Level Select',
        action: 'menu'
      });
      drawModalButton(ctx, replayFinal, 'primary', hoverId === replayFinal.id);
      drawModalButton(ctx, menuFinal, 'secondary', hoverId === menuFinal.id);
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // LOST OVERLAY (Time Up + Found x/y + Retry + Menu)
  // ---------------------------------------------------------------------------
  function drawLostOverlay(ctx, state, ui, t, buttons) {
    var hoverId = (ui && ui.hoverId) || null;
    var level = TL.LEVELS[state.levelIndex] || TL.LEVELS[0];
    var diffCfg = TL.DIFFICULTIES[state.difficulty] || TL.DIFFICULTIES.normal;

    ctx.save();
    ctx.fillStyle = 'rgba(5, 13, 20, 0.78)';
    ctx.fillRect(0, 0, W, H);

    var pw = 510;
    var ph = 376;
    var px = (W - pw) * 0.5;
    var py = (H - ph) * 0.5;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 10;
    TL.roundRectPath(ctx, px, py, pw, ph, 22);
    var bg = ctx.createLinearGradient(px, py, px, py + ph);
    bg.addColorStop(0, '#183242');
    bg.addColorStop(1, '#0a1c28');
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.lineWidth = 2.4;
    ctx.strokeStyle = TL.COLORS.coral;
    ctx.stroke();

    // Clock badge
    var icx = W * 0.5;
    var icy = py + 54;
    ctx.fillStyle = 'rgba(239, 111, 108, 0.18)';
    ctx.beginPath();
    ctx.arc(icx, icy, 26, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = TL.COLORS.coral;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(icx, icy, 17, 0, TAU);
    ctx.stroke();
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(icx, icy - 9);
    ctx.lineTo(icx, icy);
    ctx.lineTo(icx + 7, icy + 4);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 38px ' + TL.FONTS.display;
    ctx.fillStyle = '#ff8b85';
    ctx.fillText("Time's Up!", W * 0.5, py + 112);

    ctx.font = '700 15px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText(level.num + '. ' + level.name + '  ·  ' + diffCfg.label + ' Mode', W * 0.5, py + 144);

    // Found x / y box
    var sx = px + 44;
    var sy = py + 170;
    var sw = pw - 88;
    var sh = 96;
    TL.roundRectPath(ctx, sx, sy, sw, sh, 14);
    ctx.fillStyle = 'rgba(6, 19, 28, 0.80)';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(138, 208, 220, 0.22)';
    ctx.stroke();

    ctx.font = '800 24px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillText('Found  ' + state.foundCount + ' / ' + state.totalDiffs + '  Differences', W * 0.5, sy + 32);

    // Progress dots inside box
    var total = state.totalDiffs || 0;
    if (total > 0) {
      var gap = 22;
      var span = (total - 1) * gap;
      var dStart = W * 0.5 - span * 0.5;
      for (var di = 0; di < total; di++) {
        var dObj = state.activeDiffs[di];
        var ok = !!(dObj && state.found[dObj.id]);
        ctx.beginPath();
        ctx.arc(dStart + di * gap, sy + 68, ok ? 6.5 : 5.5, 0, TAU);
        ctx.fillStyle = ok ? TL.COLORS.mint : 'rgba(18, 44, 58, 0.9)';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = ok ? '#ffffff' : 'rgba(183, 206, 212, 0.36)';
        ctx.stroke();
      }
    }

    // Retry + Menu buttons
    var btnY = py + ph - 78;
    var btnH = 52;
    var retryBtn = registerButton(buttons, {
      id: 'retry',
      x: px + 44,
      y: btnY,
      w: 204,
      h: btnH,
      label: 'Try Again',
      action: 'restart'
    });
    var menuBtn = registerButton(buttons, {
      id: 'menu',
      x: px + 264,
      y: btnY,
      w: 202,
      h: btnH,
      label: 'Level Select',
      action: 'menu'
    });

    drawModalButton(ctx, retryBtn, 'primary', hoverId === retryBtn.id);
    drawModalButton(ctx, menuBtn, 'secondary', hoverId === menuBtn.id);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // PAUSED OVERLAY (Opaque-frosted backdrop prevents peeking while paused)
  // ---------------------------------------------------------------------------
  function drawPausedOverlay(ctx, state, ui, t, buttons) {
    var hoverId = (ui && ui.hoverId) || null;
    var level = TL.LEVELS[state.levelIndex] || TL.LEVELS[0];

    ctx.save();
    ctx.fillStyle = 'rgba(5, 16, 24, 0.90)';
    ctx.fillRect(0, 0, W, H);

    var pw = 430;
    var ph = 398;
    var px = (W - pw) * 0.5;
    var py = (H - ph) * 0.5;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    TL.roundRectPath(ctx, px, py, pw, ph, 22);
    var bg = ctx.createLinearGradient(px, py, px, py + ph);
    bg.addColorStop(0, '#123647');
    bg.addColorStop(1, '#091f2b');
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = TL.COLORS.gold;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 36px ' + TL.FONTS.display;
    ctx.fillStyle = TL.COLORS.goldBright;
    ctx.fillText('Paused', W * 0.5, py + 50);

    ctx.font = '700 15px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText(
      level.name + '  ·  ' + state.remaining + ' left  ·  ' + Math.ceil(state.timeLeft) + 's',
      W * 0.5,
      py + 86
    );

    var bx = px + 54;
    var bw = pw - 108;
    var bh = 50;
    var gap = 14;
    var startY = py + 122;

    var items = [
      { id: 'resume', label: 'Resume Game', action: 'resume', style: 'primary' },
      { id: 'restart', label: 'Restart Level', action: 'restart', style: 'secondary' },
      { id: 'help', label: 'How to Play', action: 'help', style: 'subtle' },
      { id: 'menu', label: 'Level Select', action: 'menu', style: 'subtle' }
    ];

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var btn = registerButton(buttons, {
        id: it.id,
        x: bx,
        y: startY + i * (bh + gap),
        w: bw,
        h: bh,
        label: it.label,
        action: it.action
      });
      drawModalButton(ctx, btn, it.style, hoverId === btn.id);
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // HELP OVERLAY
  // ---------------------------------------------------------------------------
  function drawHelpOverlay(ctx, state, ui, t, buttons) {
    var hoverId = (ui && ui.hoverId) || null;

    ctx.save();
    ctx.fillStyle = 'rgba(5, 15, 22, 0.84)';
    ctx.fillRect(0, 0, W, H);

    var pw = 760;
    var ph = 496;
    var px = (W - pw) * 0.5;
    var py = (H - ph) * 0.5;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 10;
    TL.roundRectPath(ctx, px, py, pw, ph, 22);
    var bg = ctx.createLinearGradient(px, py, px, py + ph);
    bg.addColorStop(0, '#12384a');
    bg.addColorStop(1, '#09202d');
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.lineWidth = 2.4;
    ctx.strokeStyle = TL.COLORS.gold;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 34px ' + TL.FONTS.display;
    ctx.fillStyle = TL.COLORS.goldBright;
    ctx.fillText('How to Play', W * 0.5, py + 46);

    ctx.font = '600 15px ' + TL.FONTS.ui;
    ctx.fillStyle = '#9be3e8';
    ctx.fillText('Compare ORIGINAL and TWIN side by side to uncover every hidden change.', W * 0.5, py + 80);

    // Two clean content cards inside
    var leftX = px + 34;
    var cardY = py + 108;
    var cardW = 336;
    var cardH = 280;
    var rightX = leftX + cardW + 20;

    // Left Card: Rules & Scoring
    TL.roundRectPath(ctx, leftX, cardY, cardW, cardH, 14);
    ctx.fillStyle = 'rgba(6, 20, 29, 0.76)';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(138, 208, 220, 0.22)';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '800 15px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.gold;
    ctx.fillText('RULES & SCORING', leftX + 18, cardY + 28);

    var rules = [
      { head: 'Click Either Panel', body: 'Click Original or Twin to mark each pair.' },
      { head: 'Combos & Speed', body: 'Streak finds add +25 pts plus speed bonus.' },
      { head: 'Wrong Click Penalty', body: 'Misses cost time, -30 pts & reset combo.' },
      { head: 'Earn Up to 3 Stars', body: 'Finish fast with few misses to unlock bays.' }
    ];
    for (var ri = 0; ri < rules.length; ri++) {
      var ry = cardY + 60 + ri * 54;
      ctx.font = '800 14.5px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.cream;
      ctx.fillText('• ' + rules[ri].head, leftX + 18, ry);
      setFittedFont(ctx, rules[ri].body, cardW - 42, 13.5, 11.5, '500', TL.FONTS.ui);
      ctx.fillStyle = TL.COLORS.creamMuted;
      ctx.fillText(rules[ri].body, leftX + 28, ry + 21);
    }

    // Right Card: Controls
    TL.roundRectPath(ctx, rightX, cardY, cardW, cardH, 14);
    ctx.fillStyle = 'rgba(6, 20, 29, 0.76)';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(138, 208, 220, 0.22)';
    ctx.stroke();

    ctx.font = '800 15px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.gold;
    ctx.fillText('CONTROLS', rightX + 18, cardY + 28);

    var controls = [
      { key: 'Click / Tap', desc: 'Guess spot on either panel' },
      { key: 'H', desc: 'Use a Hint (pulsing ring)' },
      { key: 'Arrows', desc: 'Move keyboard crosshair' },
      { key: 'Tab', desc: 'Switch Original / Twin' },
      { key: 'Enter / Space', desc: 'Guess at crosshair' },
      { key: 'P / Esc', desc: 'Pause or Resume' }
    ];
    for (var ci = 0; ci < controls.length; ci++) {
      var cy = cardY + 62 + ci * 36;
      TL.roundRectPath(ctx, rightX + 18, cy - 12, 110, 24, 7);
      ctx.fillStyle = 'rgba(20, 56, 72, 0.94)';
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(247, 193, 91, 0.50)';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '800 12px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.goldBright;
      ctx.fillText(controls[ci].key, rightX + 73, cy + 0.5);

      ctx.textAlign = 'left';
      setFittedFont(ctx, controls[ci].desc, cardW - 154, 14, 12, '600', TL.FONTS.ui);
      ctx.fillStyle = TL.COLORS.cream;
      ctx.fillText(controls[ci].desc, rightX + 140, cy + 0.5);
    }

    // Close / Got It button
    var closeBtn = registerButton(buttons, {
      id: 'close_help',
      x: W * 0.5 - 115,
      y: py + ph - 76,
      w: 230,
      h: 50,
      label: 'Got It',
      action: 'closeHelp'
    });
    drawModalButton(ctx, closeBtn, 'primary', hoverId === closeBtn.id);

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // Main HUD Dispatcher
  // ---------------------------------------------------------------------------
  function draw(ctx, state, ui, t) {
    var time = (typeof t === 'number' && isFinite(t)) ? t : ((state && state.now) || 0);
    var buttons = [];
    TL.Hud.buttons = buttons;

    if (!state) return;

    if (state.phase === 'menu') {
      drawMenuScreen(ctx, state, ui, time, buttons);
    } else if (state.phase === 'won') {
      drawWonOverlay(ctx, state, ui, time, buttons);
    } else if (state.phase === 'lost') {
      drawLostOverlay(ctx, state, ui, time, buttons);
    } else if (state.phase === 'paused') {
      drawPausedOverlay(ctx, state, ui, time, buttons);
    } else if (state.phase === 'help') {
      drawHelpOverlay(ctx, state, ui, time, buttons);
    }
  }

  TL.Hud = {
    buttons: [],
    draw: draw
  };
})(TL);
