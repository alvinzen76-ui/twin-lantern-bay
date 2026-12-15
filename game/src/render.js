/* Twin Lantern Bay — Gameplay & Frame Renderer (1280x720) */
(function (TL) {
  'use strict';

  var W = TL.W || 1280;
  var H = TL.H || 720;
  var TAU = Math.PI * 2;

  // Deterministic decorative lantern bokeh dots for backdrop
  var LANTERN_DOTS = (function () {
    var rng = TL.mulberry32(77731);
    var list = [];
    for (var i = 0; i < 34; i++) {
      list.push({
        x: 18 + rng() * (W - 36),
        y: 16 + rng() * (H - 32),
        r: 2.2 + rng() * 5.2,
        speed: 0.7 + rng() * 1.4,
        phase: rng() * TAU,
        warm: rng() > 0.34,
        alpha: 0.10 + rng() * 0.18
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

  function drawBackdrop(ctx, t) {
    var bg = ctx.createRadialGradient(W * 0.5, H * 0.34, 40, W * 0.5, H * 0.48, W * 0.72);
    bg.addColorStop(0, '#103444');
    bg.addColorStop(0.52, TL.COLORS.bgMid);
    bg.addColorStop(1, TL.COLORS.bgDeep);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative lantern bokeh dots
    for (var i = 0; i < LANTERN_DOTS.length; i++) {
      var d = LANTERN_DOTS[i];
      var pulse = 0.65 + 0.35 * Math.sin(t * d.speed + d.phase);
      var a = d.alpha * pulse;
      var dy = Math.sin(t * 0.45 + d.phase) * 4;
      var cx = d.x;
      var cy = d.y + dy;
      var halo = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, d.r * 3.8);
      if (d.warm) {
        halo.addColorStop(0, 'rgba(255, 224, 140, ' + (a * 1.45).toFixed(3) + ')');
        halo.addColorStop(0.45, 'rgba(247, 193, 91, ' + (a * 0.55).toFixed(3) + ')');
        halo.addColorStop(1, 'rgba(247, 193, 91, 0)');
      } else {
        halo.addColorStop(0, 'rgba(130, 232, 238, ' + (a * 1.35).toFixed(3) + ')');
        halo.addColorStop(0.45, 'rgba(82, 199, 207, ' + (a * 0.45).toFixed(3) + ')');
        halo.addColorStop(1, 'rgba(82, 199, 207, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, d.r * 3.8, 0, TAU);
      ctx.fill();

      ctx.fillStyle = d.warm
        ? 'rgba(255, 238, 184, ' + Math.min(0.85, a * 2.4).toFixed(3) + ')'
        : 'rgba(176, 244, 246, ' + Math.min(0.75, a * 2.0).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(cx, cy, d.r * 0.42, 0, TAU);
      ctx.fill();
    }

    // Soft outer vignette
    var vig = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.30, W * 0.5, H * 0.5, W * 0.68);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(2, 9, 14, 0.52)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  function drawFlameIcon(ctx, x, y, s, t) {
    var flicker = Math.sin(t * 14) * 0.08;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * (1 + flicker), s * (1 - flicker * 0.5));
    // Outer orange-red flame
    ctx.fillStyle = '#ff6b35';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(6, -5, 8, 3, 0, 8);
    ctx.bezierCurveTo(-8, 3, -6, -5, 0, -10);
    ctx.closePath();
    ctx.fill();
    // Inner bright gold core
    ctx.fillStyle = '#ffe174';
    ctx.beginPath();
    ctx.moveTo(0, -4.5);
    ctx.bezierCurveTo(3.5, -1, 4, 3.5, 0, 6.2);
    ctx.bezierCurveTo(-4, 3.5, -3.5, -1, 0, -4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCheckmark(ctx, cx, cy, size, color, lineWidth) {
    ctx.save();
    ctx.strokeStyle = color || '#ffffff';
    ctx.lineWidth = lineWidth || 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.52, cy + size * 0.02);
    ctx.lineTo(cx - size * 0.12, cy + size * 0.44);
    ctx.lineTo(cx + size * 0.56, cy - size * 0.40);
    ctx.stroke();
    ctx.restore();
  }

  function drawMiniLantern(ctx, cx, cy, r, glowCol) {
    ctx.save();
    ctx.translate(cx, cy);
    var g = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 2.4);
    g.addColorStop(0, glowCol || 'rgba(255, 225, 140, 0.85)');
    g.addColorStop(1, 'rgba(255, 195, 90, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.4, 0, TAU);
    ctx.fill();

    ctx.fillStyle = '#f7c15b';
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.85, r, 0, 0, TAU);
    ctx.fill();

    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(-r * 0.18, -r * 0.18, r * 0.32, r * 0.42, 0, 0, TAU);
    ctx.fill();

    ctx.fillStyle = '#53351e';
    ctx.fillRect(-r * 0.45, -r - 1.5, r * 0.9, 2);
    ctx.fillRect(-r * 0.4, r - 0.5, r * 0.8, 2);
    ctx.restore();
  }

  function drawHudButton(ctx, rect, opts, hovered) {
    var disabled = !!opts.disabled;
    var active = !disabled && hovered;
    var accent = opts.accent || TL.COLORS.gold;

    ctx.save();
    TL.roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 11);
    if (disabled) {
      ctx.fillStyle = 'rgba(13, 36, 48, 0.55)';
    } else if (opts.primary) {
      var pg = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
      pg.addColorStop(0, active ? '#4a295e' : '#351f49');
      pg.addColorStop(1, active ? '#2f1a42' : '#211433');
      ctx.fillStyle = pg;
    } else {
      ctx.fillStyle = active ? 'rgba(32, 82, 102, 0.92)' : 'rgba(16, 46, 61, 0.86)';
    }
    ctx.fill();

    ctx.lineWidth = active ? 2 : 1.4;
    ctx.strokeStyle = disabled
      ? 'rgba(140, 175, 188, 0.18)'
      : (active ? TL.COLORS.goldBright : (opts.primary ? accent : 'rgba(138, 208, 220, 0.34)'));
    ctx.stroke();

    if (active) {
      ctx.fillStyle = 'rgba(255, 240, 200, 0.06)';
      ctx.fill();
    }
    ctx.restore();
  }

  function drawTopHud(ctx, state, ui, t, buttons) {
    var bar = TL.LAYOUT.topBar;
    var level = TL.LEVELS[state.levelIndex] || TL.LEVELS[0];
    var hoverId = (ui && ui.hoverId) || null;

    ctx.save();
    // Bar shadow & card background
    ctx.shadowColor = TL.COLORS.shadow;
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;
    TL.roundRectPath(ctx, bar.x, bar.y, bar.w, bar.h, 16);
    ctx.fillStyle = TL.COLORS.cardBg;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = TL.COLORS.cardBorder;
    ctx.stroke();

    // Subtle top sheen
    ctx.strokeStyle = 'rgba(255, 238, 198, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bar.x + 18, bar.y + 1.5);
    ctx.lineTo(bar.x + bar.w - 18, bar.y + 1.5);
    ctx.stroke();

    // --- ZONE 1: Game title (small) + Level name (big) ---
    drawMiniLantern(ctx, bar.x + 24, bar.y + 24, 5.5);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 11px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.gold;
    ctx.fillText('TWIN LANTERN BAY', bar.x + 38, bar.y + 24);

    var lvlLabel = level.num + '. ' + level.name;
    setFittedFont(ctx, lvlLabel, 260, 23, 16, 'bold', TL.FONTS.display);
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillText(lvlLabel, bar.x + 18, bar.y + 56);

    // Subtle vertical divider
    ctx.strokeStyle = 'rgba(138, 208, 220, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bar.x + 292, bar.y + 16);
    ctx.lineTo(bar.x + 292, bar.y + bar.h - 16);
    ctx.stroke();

    // --- ZONE 2: Timer bar + seconds (red pulse under 20s) ---
    var timerX = bar.x + 304;
    var timerW = 168;
    var secLeft = Math.max(0, Math.ceil(state.timeLeft));
    var frac = state.maxTime > 0 ? TL.clamp(state.timeLeft / state.maxTime, 0, 1) : 0;
    var isLow = state.timeLeft < 20 && state.phase === 'playing';
    var lowPulse = isLow ? (0.5 + 0.5 * Math.sin(t * 9.5)) : 0;

    if (isLow) {
      TL.roundRectPath(ctx, timerX - 8, bar.y + 11, timerW + 16, bar.h - 22, 11);
      ctx.fillStyle = 'rgba(239, 76, 76, ' + (0.10 + lowPulse * 0.16).toFixed(3) + ')';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 102, 102, ' + (0.45 + lowPulse * 0.45).toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    ctx.textAlign = 'left';
    ctx.font = '700 11px ' + TL.FONTS.ui;
    ctx.fillStyle = isLow ? '#ff9896' : TL.COLORS.creamMuted;
    ctx.fillText('TIME LEFT', timerX, bar.y + 26);

    ctx.textAlign = 'right';
    var timerFontSize = isLow ? Math.round(25 + lowPulse * 2.5) : 24;
    ctx.font = '800 ' + timerFontSize + 'px ' + TL.FONTS.ui;
    ctx.fillStyle = isLow
      ? (lowPulse > 0.5 ? '#ff595e' : '#ffb4a2')
      : (state.timeLeft < 40 ? TL.COLORS.gold : TL.COLORS.cream);
    ctx.fillText(secLeft + 's', timerX + timerW, bar.y + 30);

    // Timer progress bar track
    var tbY = bar.y + 54;
    var tbH = 14;
    TL.roundRectPath(ctx, timerX, tbY, timerW, tbH, 7);
    ctx.fillStyle = 'rgba(5, 18, 26, 0.78)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(138, 208, 220, 0.24)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Timer progress bar fill
    var fillW = Math.max(0, (timerW - 4) * frac);
    if (fillW > 2) {
      TL.roundRectPath(ctx, timerX + 2, tbY + 2, fillW, tbH - 4, 5);
      var tg = ctx.createLinearGradient(timerX, tbY, timerX + timerW, tbY);
      if (isLow) {
        tg.addColorStop(0, '#e63946');
        tg.addColorStop(1, '#ff758f');
      } else if (state.timeLeft < 40) {
        tg.addColorStop(0, '#e08e36');
        tg.addColorStop(1, '#ffd166');
      } else {
        tg.addColorStop(0, '#2bb3a8');
        tg.addColorStop(1, '#6ce6be');
      }
      ctx.fillStyle = tg;
      ctx.fill();
    }

    // --- ZONE 3: Prominent Center Remaining Counter + progress dots ---
    var ctrW = 264;
    var ctrH = 78;
    var ctrX = W * 0.5 - ctrW * 0.5;
    var ctrY = bar.y + 5;

    TL.roundRectPath(ctx, ctrX, ctrY, ctrW, ctrH, 15);
    var cg = ctx.createLinearGradient(ctrX, ctrY, ctrX, ctrY + ctrH);
    cg.addColorStop(0, state.remaining === 0 ? 'rgba(24, 104, 78, 0.96)' : 'rgba(22, 62, 82, 0.98)');
    cg.addColorStop(1, state.remaining === 0 ? 'rgba(12, 64, 50, 0.98)' : 'rgba(9, 28, 40, 0.98)');
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = state.remaining === 0 ? TL.COLORS.mint : TL.COLORS.goldBright;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var remText = state.remaining === 0 ? 'ALL FOUND!' : (state.remaining + ' LEFT');
    setFittedFont(ctx, remText, ctrW - 24, 38, 26, '900', TL.FONTS.ui);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = 'rgba(4, 14, 20, 0.78)';
    ctx.strokeText(remText, W * 0.5, ctrY + 29);
    ctx.fillStyle = state.remaining === 0 ? '#9affd8' : '#ffea94';
    ctx.fillText(remText, W * 0.5, ctrY + 28);

    // Found/total progress dots inside center plaque
    var total = state.totalDiffs || state.activeDiffs.length || 0;
    if (total > 0) {
      var dotGap = total > 8 ? 17 : 20;
      var dotsSpan = (total - 1) * dotGap;
      var dotStartX = W * 0.5 - dotsSpan * 0.5 - 24;
      var dotY = ctrY + 61;
      for (var di = 0; di < total; di++) {
        var diffObj = state.activeDiffs[di];
        var isFound = !!(diffObj && state.found[diffObj.id]);
        var dx = dotStartX + di * dotGap;
        ctx.beginPath();
        ctx.arc(dx, dotY, isFound ? 5.8 : 4.6, 0, TAU);
        if (isFound) {
          ctx.fillStyle = TL.COLORS.mint;
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(11, 32, 44, 0.92)';
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = 'rgba(196, 220, 226, 0.55)';
          ctx.stroke();
        }
      }
      ctx.textAlign = 'left';
      ctx.font = '800 13px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.cream;
      ctx.fillText(state.foundCount + '/' + total, dotStartX + dotsSpan + 12, dotY + 0.5);
    }

    // --- ZONE 4: Score & Combo Flame ---
    var scoreX = ctrX + ctrW + 14;
    var scoreW = 148;
    ctx.textAlign = 'left';
    ctx.font = '700 11px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText('SCORE', scoreX, bar.y + 22);

    ctx.font = '800 25px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillText(formatNumber(state.score), scoreX, bar.y + 46);

    if (state.combo >= 2) {
      var bounce = Math.sin(t * 8) * 1.4;
      drawFlameIcon(ctx, scoreX + 9, bar.y + 70 + bounce, 0.85, t);
      ctx.font = '900 15px ' + TL.FONTS.ui;
      var fg = ctx.createLinearGradient(scoreX + 18, bar.y + 62, scoreX + 140, bar.y + 78);
      fg.addColorStop(0, '#ffe174');
      fg.addColorStop(0.5, '#ff9f43');
      fg.addColorStop(1, '#ff595e');
      ctx.fillStyle = fg;
      ctx.fillText('x' + state.combo + ' COMBO!', scoreX + 21, bar.y + 71 + bounce * 0.5);
    } else {
      ctx.font = '600 12px ' + TL.FONTS.ui;
      ctx.fillStyle = state.mistakes > 0 ? '#f4a29e' : 'rgba(183, 206, 212, 0.72)';
      ctx.fillText(
        state.mistakes > 0 ? ('Mistakes: ' + state.mistakes) : 'No mistakes yet',
        scoreX,
        bar.y + 71
      );
    }

    // --- ZONE 5: Action Buttons (Hint, Pause, Restart, Menu) ---
    var btnY = bar.y + 14;
    var btnH = 60;
    var hintRect = {
      id: 'hint',
      x: scoreX + scoreW + 8,
      y: btnY,
      w: 112,
      h: btnH,
      label: 'Hint',
      action: 'hint',
      disabled: state.hintsLeft <= 0 || state.phase !== 'playing'
    };
    var pauseRect = {
      id: 'pause',
      x: hintRect.x + hintRect.w + 8,
      y: btnY,
      w: 54,
      h: btnH,
      label: state.phase === 'paused' ? 'Resume' : 'Pause',
      action: 'pause',
      disabled: false
    };
    var restartRect = {
      id: 'restart',
      x: pauseRect.x + pauseRect.w + 8,
      y: btnY,
      w: 54,
      h: btnH,
      label: 'Restart',
      action: 'restart',
      disabled: false
    };
    var menuRect = {
      id: 'menu',
      x: restartRect.x + restartRect.w + 8,
      y: btnY,
      w: 54,
      h: btnH,
      label: 'Menu',
      action: 'menu',
      disabled: false
    };

    buttons.hint = hintRect;
    buttons.pause = pauseRect;
    buttons.restart = restartRect;
    buttons.menu = menuRect;

    // Draw Hint button
    drawHudButton(ctx, hintRect, {
      primary: true,
      accent: '#f062d4',
      disabled: hintRect.disabled
    }, hoverId === 'hint');

    // Hint lantern/spark icon
    var hx = hintRect.x + 24;
    var hy = hintRect.y + 24;
    ctx.save();
    ctx.strokeStyle = hintRect.disabled ? 'rgba(180,200,210,0.35)' : '#ff7ae5';
    ctx.fillStyle = hintRect.disabled ? 'rgba(180,200,210,0.2)' : '#ffe18c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(hx, hy, 7.5, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5a3a1e';
    ctx.fillRect(hx - 3.5, hy + 7.5, 7, 3.5);
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.font = '800 15px ' + TL.FONTS.ui;
    ctx.fillStyle = hintRect.disabled ? 'rgba(183, 206, 212, 0.45)' : TL.COLORS.cream;
    ctx.fillText('HINT', hintRect.x + 40, hintRect.y + 23);

    // Hints left badge
    ctx.font = '700 12px ' + TL.FONTS.ui;
    ctx.fillStyle = hintRect.disabled ? 'rgba(183, 206, 212, 0.35)' : '#ff99ec';
    ctx.fillText(state.hintsLeft + ' left · H', hintRect.x + 14, hintRect.y + 45);

    // Draw Pause button
    drawHudButton(ctx, pauseRect, {}, hoverId === 'pause');
    var pcx = pauseRect.x + pauseRect.w * 0.5;
    var pcy = pauseRect.y + 23;
    ctx.fillStyle = TL.COLORS.cream;
    if (state.phase === 'paused') {
      ctx.beginPath();
      ctx.moveTo(pcx - 5, pcy - 7);
      ctx.lineTo(pcx + 7, pcy);
      ctx.lineTo(pcx - 5, pcy + 7);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillRect(pcx - 6, pcy - 7, 4.2, 14);
      ctx.fillRect(pcx + 1.8, pcy - 7, 4.2, 14);
    }
    ctx.textAlign = 'center';
    ctx.font = '700 10px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText('PAUSE', pcx, pauseRect.y + 46);

    // Draw Restart button
    drawHudButton(ctx, restartRect, {}, hoverId === 'restart');
    var rcx = restartRect.x + restartRect.w * 0.5;
    var rcy = restartRect.y + 23;
    ctx.save();
    ctx.strokeStyle = TL.COLORS.cream;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(rcx, rcy, 7, -Math.PI * 0.8, Math.PI * 0.85);
    ctx.stroke();
    ctx.fillStyle = TL.COLORS.cream;
    ctx.beginPath();
    ctx.moveTo(rcx - 8.5, rcy - 5.5);
    ctx.lineTo(rcx - 2.5, rcy - 8.5);
    ctx.lineTo(rcx - 3.5, rcy - 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.font = '700 10px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText('RETRY', rcx, restartRect.y + 46);

    // Draw Menu button
    drawHudButton(ctx, menuRect, {}, hoverId === 'menu');
    var mcx = menuRect.x + menuRect.w * 0.5;
    var mcy = menuRect.y + 23;
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillRect(mcx - 8, mcy - 7, 16, 2.5);
    ctx.fillRect(mcx - 8, mcy - 1.2, 16, 2.5);
    ctx.fillRect(mcx - 8, mcy + 4.5, 16, 2.5);
    ctx.textAlign = 'center';
    ctx.font = '700 10px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText('MENU', mcx, menuRect.y + 46);

    ctx.restore();
  }

  function drawPanelHeader(ctx, panel, title, subtitle, accentCol) {
    var hy = TL.LAYOUT.panelHeadersY;
    var hh = TL.LAYOUT.panelHeadersH;
    var cx = panel.x + panel.w * 0.5;
    var pillH = 30;
    var pillY = hy - 3;
    var midY = pillY + pillH * 0.5;
    var pw = 224;

    ctx.save();
    // Flanking decorative rules
    ctx.strokeStyle = 'rgba(217, 181, 116, 0.34)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(panel.x + 12, midY);
    ctx.lineTo(cx - pw * 0.5 - 12, midY);
    ctx.moveTo(cx + pw * 0.5 + 12, midY);
    ctx.lineTo(panel.x + panel.w - 12, midY);
    ctx.stroke();

    // High-contrast header badge pill
    TL.roundRectPath(ctx, cx - pw * 0.5, pillY, pw, pillH, 15);
    ctx.fillStyle = 'rgba(9, 32, 44, 0.95)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = accentCol;
    ctx.stroke();

    // Accent pips flanking label text
    ctx.fillStyle = accentCol;
    ctx.beginPath();
    ctx.arc(cx - pw * 0.5 + 18, midY, 3.6, 0, TAU);
    ctx.arc(cx + pw * 0.5 - 18, midY, 3.6, 0, TAU);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 16px ' + TL.FONTS.ui;
    ctx.fillStyle = '#fff9ea';
    ctx.fillText(title, cx, midY + 0.5);

    if (subtitle) {
      ctx.font = '600 11px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.creamMuted;
      ctx.textAlign = 'right';
      ctx.fillText(subtitle, panel.x + panel.w - 14, midY + 0.5);
    }
    ctx.restore();
  }

  function drawPicturePanel(ctx, panel, side, state, t) {
    var rad = TL.PANEL_RADIUS || 14;
    ctx.save();
    // Drop shadow behind outer frame
    ctx.shadowColor = 'rgba(2, 8, 14, 0.68)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    TL.roundRectPath(ctx, panel.x - 4, panel.y - 4, panel.w + 8, panel.h + 8, rad + 3);
    ctx.fillStyle = TL.COLORS.frameInner;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Outer storybook brass/gold frame border
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = TL.COLORS.frameBorder;
    ctx.stroke();

    // Draw procedural storybook scene
    TL.Scenes.draw(ctx, state.levelIndex, panel.x, panel.y, side, state.activeDiffIds, state.found, t);

    // Subtle crisp inset bevel
    TL.roundRectPath(ctx, panel.x + 0.5, panel.y + 0.5, panel.w - 1, panel.h - 1, rad);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(255, 244, 214, 0.26)';
    ctx.stroke();
    ctx.restore();
  }

  function findFxById(foundFx, id) {
    if (!foundFx) return null;
    for (var i = foundFx.length - 1; i >= 0; i--) {
      if (foundFx[i].id === id) return foundFx[i];
    }
    return null;
  }

  function drawPanelMarkers(ctx, panel, side, state, ui, t) {
    var rad = TL.PANEL_RADIUS || 14;
    ctx.save();
    TL.roundRectPath(ctx, panel.x, panel.y, panel.w, panel.h, rad);
    ctx.clip();
    ctx.translate(panel.x, panel.y);

    // 1. Found difference markers (on BOTH panels)
    var diffs = state.activeDiffs || [];
    for (var i = 0; i < diffs.length; i++) {
      var d = diffs[i];
      if (!state.found[d.id]) continue;

      var fx = findFxById(state.foundFx, d.id);
      var age = fx ? Math.max(0, t - fx.at) : 99;
      var pop = age < 0.35
        ? (0.55 + 0.57 * Math.sin((age / 0.35) * Math.PI * 0.65))
        : 1;
      var pulse = 1 + 0.04 * Math.sin(t * 3.2 + i * 0.9);
      var r = Math.max(20, d.r * 0.90) * pop * pulse;

      // Celebratory expanding ring right after finding
      if (age < 0.7) {
        var rippleF = age / 0.7;
        ctx.save();
        ctx.strokeStyle = 'rgba(110, 255, 195, ' + ((1 - rippleF) * 0.85).toFixed(3) + ')';
        ctx.lineWidth = 3.5 * (1 - rippleF * 0.6);
        ctx.beginPath();
        ctx.arc(d.x, d.y, r + rippleF * 26, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }

      // Deep dark outer contrast collar so marker pops on snow, clouds, and warm stalls
      ctx.save();
      ctx.strokeStyle = 'rgba(3, 12, 18, 0.88)';
      ctx.lineWidth = 11.2;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, TAU);
      ctx.stroke();

      // Bright pure-white outer ring
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6.2;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, TAU);
      ctx.stroke();

      // Crisp inner dark hairline to separate green/gold core from bright scenes
      ctx.strokeStyle = 'rgba(3, 12, 18, 0.52)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r - 5.6, 0, TAU);
      ctx.stroke();

      // Vivid green/gold inner ring
      var ringGrad = ctx.createLinearGradient(d.x - r, d.y - r, d.x + r, d.y + r);
      ringGrad.addColorStop(0, '#3bf59f');
      ringGrad.addColorStop(0.55, '#a8f970');
      ringGrad.addColorStop(1, '#ffdd59');
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r - 3.2, 0, TAU);
      ctx.stroke();

      // High-contrast check badge at top-right of ring
      var bx = TL.clamp(d.x + r * 0.72, 14, TL.PANEL_W - 14);
      var by = TL.clamp(d.y - r * 0.72, 14, TL.PANEL_H - 14);
      ctx.fillStyle = 'rgba(3, 12, 18, 0.85)';
      ctx.beginPath();
      ctx.arc(bx, by, 12.6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#14bf70';
      ctx.beginPath();
      ctx.arc(bx, by, 10.6, 0, TAU);
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      drawCheckmark(ctx, bx, by, 10.2, '#ffffff', 2.6);

      // Floating +points pop on clicked panel
      if (fx && fx.panel === side && age < 1.05) {
        var pFrac = age / 1.05;
        var py = d.y - r - 10 - pFrac * 24;
        var pa = pFrac < 0.7 ? 1 : (1 - (pFrac - 0.7) / 0.3);
        ctx.globalAlpha = TL.clamp(pa, 0, 1);
        ctx.font = '900 17px ' + TL.FONTS.ui;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(6, 20, 28, 0.85)';
        ctx.strokeText('+' + fx.points, d.x, py);
        ctx.fillStyle = '#ffe885';
        ctx.fillText('+' + fx.points, d.x, py);
      }
      ctx.restore();
    }

    // 2. Active Hint pulsing magenta dashed ring (on BOTH panels)
    if (state.hintDiffId && state.phase === 'playing') {
      var hintDiff = null;
      for (var h = 0; h < diffs.length; h++) {
        if (diffs[h].id === state.hintDiffId) {
          hintDiff = diffs[h];
          break;
        }
      }
      if (hintDiff && !state.found[hintDiff.id]) {
        var hp = 0.5 + 0.5 * Math.sin(t * 8.5);
        var hr = Math.max(26, hintDiff.r * 1.08) + hp * 7;

        ctx.save();
        // Translucent magenta aura
        var hg = ctx.createRadialGradient(hintDiff.x, hintDiff.y, 4, hintDiff.x, hintDiff.y, hr + 16);
        hg.addColorStop(0, 'rgba(255, 72, 219, 0.24)');
        hg.addColorStop(0.65, 'rgba(255, 72, 219, 0.10)');
        hg.addColorStop(1, 'rgba(255, 72, 219, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(hintDiff.x, hintDiff.y, hr + 16, 0, TAU);
        ctx.fill();

        // Deep dark backing dashed ring for crisp contrast
        ctx.setLineDash([12, 7]);
        ctx.lineDashOffset = -t * 42;
        ctx.strokeStyle = 'rgba(14, 4, 22, 0.90)';
        ctx.lineWidth = 8.8;
        ctx.beginPath();
        ctx.arc(hintDiff.x, hintDiff.y, hr, 0, TAU);
        ctx.stroke();

        // Bright magenta dashed ring
        ctx.strokeStyle = '#ff4be0';
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.arc(hintDiff.x, hintDiff.y, hr, 0, TAU);
        ctx.stroke();

        // Crisp thin white core dash highlight for screenshot readability
        ctx.strokeStyle = 'rgba(255, 240, 255, 0.90)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(hintDiff.x, hintDiff.y, hr, 0, TAU);
        ctx.stroke();

        // Expanding echo ring
        var echoF = (t * 1.35) % 1;
        ctx.setLineDash([]);
        ctx.strokeStyle = 'rgba(255, 165, 240, ' + ((1 - echoF) * 0.75).toFixed(3) + ')';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(hintDiff.x, hintDiff.y, hr + echoF * 22, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. Wrong click red X ripple fading (on clicked panel)
    if (state.lastWrong && state.lastWrong.panel === side) {
      var wAge = t - state.lastWrong.at;
      if (wAge >= 0 && wAge < 0.92) {
        var wf = wAge / 0.92;
        var wAlpha = 1 - wf;
        var wx = state.lastWrong.x;
        var wy = state.lastWrong.y;
        var shake = Math.sin(wAge * 52) * (1 - wf) * 3.5;

        ctx.save();
        ctx.globalAlpha = wAlpha;
        // Expanding red ripple ring
        ctx.strokeStyle = '#ff595e';
        ctx.lineWidth = 3.5 * (1 - wf * 0.5);
        ctx.beginPath();
        ctx.arc(wx, wy, 10 + wf * 42, 0, TAU);
        ctx.stroke();

        // Crisp red X with dark outline
        var xs = 12 + (1 - wf) * 3;
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(26, 6, 10, 0.82)';
        ctx.lineWidth = 7.5;
        ctx.beginPath();
        ctx.moveTo(wx - xs + shake, wy - xs);
        ctx.lineTo(wx + xs + shake, wy + xs);
        ctx.moveTo(wx + xs + shake, wy - xs);
        ctx.lineTo(wx - xs + shake, wy + xs);
        ctx.stroke();

        ctx.strokeStyle = '#ff4d57';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(wx - xs + shake, wy - xs);
        ctx.lineTo(wx + xs + shake, wy + xs);
        ctx.moveTo(wx + xs + shake, wy - xs);
        ctx.lineTo(wx - xs + shake, wy + xs);
        ctx.stroke();

        // Penalty label floating up
        if (state.lastWrong.penalty) {
          ctx.font = '800 15px ' + TL.FONTS.ui;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = 'rgba(20, 6, 10, 0.85)';
          ctx.strokeText('-' + state.lastWrong.penalty + 's', wx, wy - 20 - wf * 18);
          ctx.fillStyle = '#ff9b9e';
          ctx.fillText('-' + state.lastWrong.penalty + 's', wx, wy - 20 - wf * 18);
        }
        ctx.restore();
      }
    }

    // 4. Keyboard cursor crosshair ring (on active panel)
    var showCursor = state.cursor &&
      state.cursor.panel === side &&
      state.phase === 'playing' &&
      (state.cursor.visible || (ui && ui.keyboardMode));
    if (showCursor) {
      var cx = state.cursor.x;
      var cy = state.cursor.y;
      var cr = 18 + Math.sin(t * 5.2) * 1.4;

      ctx.save();
      // High-contrast outer dark halo
      ctx.strokeStyle = 'rgba(6, 18, 26, 0.82)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, TAU);
      ctx.stroke();

      // Bright gold/cream crosshair ring
      ctx.strokeStyle = TL.COLORS.goldBright;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, TAU);
      ctx.stroke();

      // 4 cardinal ticks
      ctx.strokeStyle = 'rgba(6, 18, 26, 0.82)';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(cx - cr - 8, cy); ctx.lineTo(cx - cr + 4, cy);
      ctx.moveTo(cx + cr - 4, cy); ctx.lineTo(cx + cr + 8, cy);
      ctx.moveTo(cx, cy - cr - 8); ctx.lineTo(cx, cy - cr + 4);
      ctx.moveTo(cx, cy + cr - 4); ctx.lineTo(cx, cy + cr + 8);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - cr - 8, cy); ctx.lineTo(cx - cr + 4, cy);
      ctx.moveTo(cx + cr - 4, cy); ctx.lineTo(cx + cr + 8, cy);
      ctx.moveTo(cx, cy - cr - 8); ctx.lineTo(cx, cy - cr + 4);
      ctx.moveTo(cx, cy + cr - 4); ctx.lineTo(cx, cy + cr + 8);
      ctx.stroke();

      // Center dot
      ctx.fillStyle = TL.COLORS.goldBright;
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawToast(ctx, state, t) {
    var toast = state.toast;
    var text = (toast && toast.text) ? toast.text : state.message;
    if (!text) return;

    var alpha = 1;
    var slideY = 0;
    if (toast) {
      if (t >= toast.until) return;
      var age = Math.max(0, t - toast.at);
      var rem = Math.max(0, toast.until - t);
      if (age < 0.18) {
        alpha = age / 0.18;
        slideY = (1 - alpha) * 8;
      } else if (rem < 0.35) {
        alpha = rem / 0.35;
      }
    }

    var kind = (toast && toast.kind) || 'info';
    var borderCol = kind === 'hit'
      ? TL.COLORS.mint
      : (kind === 'miss' ? TL.COLORS.coral : (kind === 'hint' ? '#ff6ee0' : TL.COLORS.gold));

    ctx.save();
    ctx.globalAlpha = TL.clamp(alpha, 0, 1);
    ctx.font = '800 17px ' + TL.FONTS.ui;
    var tw = ctx.measureText(text).width;
    var pw = Math.max(220, Math.min(540, tw + 44));
    var ph = 38;
    var px = W * 0.5 - pw * 0.5;
    var py = 582 + slideY;

    ctx.shadowColor = 'rgba(2, 10, 16, 0.72)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;
    TL.roundRectPath(ctx, px, py, pw, ph, 19);
    ctx.fillStyle = 'rgba(7, 24, 34, 0.95)';
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = borderCol;
    ctx.stroke();

    // Accent dot
    ctx.fillStyle = borderCol;
    ctx.beginPath();
    ctx.arc(px + 18, py + ph * 0.5, 4.5, 0, TAU);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillText(text, W * 0.5 + 4, py + ph * 0.5 + 0.5);
    ctx.restore();
  }

  function drawBottomStrip(ctx, state, ui, t, buttons) {
    var bar = TL.LAYOUT.bottomBar;
    var diffCfg = TL.DIFFICULTIES[state.difficulty] || TL.DIFFICULTIES.normal;
    var level = TL.LEVELS[state.levelIndex] || TL.LEVELS[0];
    var hoverId = (ui && ui.hoverId) || null;

    ctx.save();
    ctx.shadowColor = TL.COLORS.shadow;
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    TL.roundRectPath(ctx, bar.x, bar.y, bar.w, bar.h, 16);
    ctx.fillStyle = TL.COLORS.cardBg;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = TL.COLORS.cardBorder;
    ctx.stroke();

    var midY = bar.y + bar.h * 0.5;

    // --- LEFT: Difficulty pill & level badge ---
    var pillX = bar.x + 18;
    var pillY = bar.y + 18;
    var pillW = 146;
    var pillH = 30;
    TL.roundRectPath(ctx, pillX, pillY, pillW, pillH, 15);
    ctx.fillStyle = 'rgba(13, 38, 52, 0.92)';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = diffCfg.accent || TL.COLORS.gold;
    ctx.stroke();

    ctx.fillStyle = diffCfg.accent || TL.COLORS.gold;
    ctx.beginPath();
    ctx.arc(pillX + 16, pillY + pillH * 0.5, 5, 0, TAU);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '800 13px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillText(diffCfg.label.toUpperCase() + ' MODE', pillX + 28, pillY + pillH * 0.5 + 0.5);

    ctx.font = '600 12px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText('Level ' + level.num + ' of ' + TL.LEVELS.length + ' · -' + diffCfg.wrongPenalty + 's miss', pillX + 4, bar.y + 64);

    // --- CENTER: Large progress dots for each active difference ---
    var diffs = state.activeDiffs || [];
    var count = diffs.length;
    var centerX = W * 0.5 - 24;
    if (count > 0) {
      var spacing = count > 8 ? 34 : 38;
      var totalW = (count - 1) * spacing;
      var startX = centerX - totalW * 0.5;

      ctx.textAlign = 'center';
      ctx.font = '700 11px ' + TL.FONTS.ui;
      ctx.fillStyle = TL.COLORS.creamMuted;
      ctx.fillText('DIFFERENCES FOUND (' + state.foundCount + ' / ' + count + ')', centerX, bar.y + 21);

      var dotsY = bar.y + 52;
      for (var i = 0; i < count; i++) {
        var d = diffs[i];
        var found = !!state.found[d.id];
        var isHinted = !found && state.hintDiffId === d.id && state.phase === 'playing';
        var dx = startX + i * spacing;

        if (isHinted) {
          var hp = 0.5 + 0.5 * Math.sin(t * 8);
          ctx.strokeStyle = 'rgba(255, 72, 219, ' + (0.55 + hp * 0.45).toFixed(3) + ')';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(dx, dotsY, 13.5 + hp * 2, 0, TAU);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(dx, dotsY, 11, 0, TAU);
        if (found) {
          var dg = ctx.createLinearGradient(dx - 9, dotsY - 9, dx + 9, dotsY + 9);
          dg.addColorStop(0, '#4ef2a1');
          dg.addColorStop(1, '#f7c15b');
          ctx.fillStyle = dg;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
          drawCheckmark(ctx, dx, dotsY, 10, '#07222b', 2.4);
        } else {
          ctx.fillStyle = 'rgba(7, 23, 33, 0.90)';
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = isHinted ? '#ff6ee0' : 'rgba(138, 208, 220, 0.36)';
          ctx.stroke();
          ctx.font = '700 11px ' + TL.FONTS.ui;
          ctx.fillStyle = 'rgba(183, 206, 212, 0.55)';
          ctx.fillText(String(i + 1), dx, dotsY + 0.5);
        }
      }
    }

    // --- RIGHT: Controls hint text + Help ? button ---
    var helpRect = {
      id: 'help',
      x: bar.x + bar.w - 60,
      y: bar.y + 20,
      w: 44,
      h: 44,
      label: 'Help',
      action: 'help',
      disabled: false
    };
    buttons.help = helpRect;

    ctx.textAlign = 'right';
    ctx.font = '700 13px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.cream;
    ctx.fillText('Click either picture to spot a difference', helpRect.x - 16, bar.y + 31);

    ctx.font = '600 12px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.creamMuted;
    ctx.fillText('H Hint  ·  Arrows + Tab + Enter  ·  P Pause', helpRect.x - 16, bar.y + 55);

    drawHudButton(ctx, helpRect, {}, hoverId === 'help');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 20px ' + TL.FONTS.ui;
    ctx.fillStyle = TL.COLORS.goldBright;
    ctx.fillText('?', helpRect.x + helpRect.w * 0.5, midY + 1);

    ctx.restore();
  }

  function draw(ctx, state, ui, t) {
    var time = (typeof t === 'number' && isFinite(t)) ? t : ((state && state.now) || 0);
    var buttons = {};
    TL.Render.buttons = buttons;

    // 1. Deep teal backdrop with lantern bokeh & vignette
    drawBackdrop(ctx, time);

    if (!state) return;

    // 2. Menu screen delegates entirely to TL.Hud
    if (state.phase === 'menu') {
      if (TL.Hud && typeof TL.Hud.draw === 'function') {
        TL.Hud.draw(ctx, state, ui, time);
      }
      return;
    }

    // 3. Top HUD bar
    drawTopHud(ctx, state, ui, time, buttons);

    // 4. Panel headers
    drawPanelHeader(ctx, TL.PANELS.left, 'ORIGINAL', '', 'rgba(247, 193, 91, 0.85)');
    drawPanelHeader(ctx, TL.PANELS.right, 'TWIN', '', 'rgba(82, 218, 226, 0.90)');

    // Center divider twin-lantern pip between headers
    drawMiniLantern(ctx, W * 0.5, TL.LAYOUT.panelHeadersY + TL.LAYOUT.panelHeadersH * 0.5 - 2, 5.4);

    // 5. Left & Right picture panels
    drawPicturePanel(ctx, TL.PANELS.left, 'left', state, time);
    drawPicturePanel(ctx, TL.PANELS.right, 'right', state, time);

    // 6. Markers on BOTH panels (found rings, hint ring, wrong X, keyboard cursor)
    drawPanelMarkers(ctx, TL.PANELS.left, 'left', state, ui, time);
    drawPanelMarkers(ctx, TL.PANELS.right, 'right', state, ui, time);

    // 7. Bottom strip
    drawBottomStrip(ctx, state, ui, time, buttons);

    // 8. Toast pill bottom center (only during active play)
    if (state.phase === 'playing') {
      drawToast(ctx, state, time);
      if (TL.Hud) {
        TL.Hud.buttons = [];
      }
    } else if (TL.Hud && typeof TL.Hud.draw === 'function') {
      // 9. Delegate won / lost / paused / help overlays to TL.Hud
      TL.Hud.draw(ctx, state, ui, time);
    }
  }

  TL.Render = {
    buttons: {},
    draw: draw,
    drawBackdrop: drawBackdrop
  };
})(TL);
