/* Twin Lantern Bay — Core Configuration, RNG, Difficulties, Levels & Layout */
var TL = (typeof globalThis !== 'undefined' && globalThis.TL) ? globalThis.TL : {};
if (typeof globalThis !== 'undefined') {
  globalThis.TL = TL;
}

(function (TL) {
  'use strict';

  TL.W = 1280;
  TL.H = 720;
  TL.TITLE = 'Twin Lantern Bay';
  TL.SUBTITLE = 'Spot the Difference';

  // Deterministic 32-bit PRNG (Mulberry32)
  TL.mulberry32 = function mulberry32(seed) {
    var a = seed >>> 0;
    return function next() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  TL.DIFFICULTY_ORDER = ['cozy', 'normal', 'expert'];

  TL.DIFFICULTIES = {
    cozy: {
      id: 'cozy',
      label: 'Cozy',
      desc: 'Relaxed breeze · 6 diffs · 5 hints',
      timeMul: 1.5,
      hints: 5,
      diffCount: 6,
      wrongPenalty: 3,
      scoreMul: 1.0,
      accent: '#63d9b5'
    },
    normal: {
      id: 'normal',
      label: 'Normal',
      desc: 'Classic hunt · 8 diffs · 3 hints',
      timeMul: 1.0,
      hints: 3,
      diffCount: 8,
      wrongPenalty: 6,
      scoreMul: 1.25,
      accent: '#f7c15b'
    },
    expert: {
      id: 'expert',
      label: 'Expert',
      desc: 'Sharp eyes · all 10 diffs · 2 hints',
      timeMul: 0.75,
      hints: 2,
      diffCount: 10,
      wrongPenalty: 10,
      scoreMul: 1.6,
      accent: '#f2786d'
    }
  };

  TL.LEVELS = [
    {
      id: 'harbor-dawn',
      index: 0,
      num: 1,
      name: 'Harbor Dawn',
      sub: 'Mist lifts off the lighthouse pier',
      time: 120,
      accent: '#f4a261',
      seed: 104729,
      sky: {
        top: '#24355a',
        mid: '#94546d',
        bottom: '#f6b87e',
        glow: '#ffe29a'
      }
    },
    {
      id: 'night-market',
      index: 1,
      num: 2,
      name: 'Lantern Night Market',
      sub: 'Warm glow along the cobblestone stalls',
      time: 125,
      accent: '#ffbe55',
      seed: 224737,
      sky: {
        top: '#0c1328',
        mid: '#1b264a',
        bottom: '#383463',
        glow: '#ffcf70'
      }
    },
    {
      id: 'snowpine-camp',
      index: 2,
      num: 3,
      name: 'Snowpine Camp',
      sub: 'Aurora ribbons over quiet winter pines',
      time: 130,
      accent: '#6ee7d2',
      seed: 350377,
      sky: {
        top: '#081427',
        mid: '#122b45',
        bottom: '#264b68',
        glow: '#62f0c8'
      }
    },
    {
      id: 'coral-reef',
      index: 3,
      num: 4,
      name: 'Coral Reef',
      sub: 'Sunbeams drift through the sunken bay',
      time: 135,
      accent: '#54d4ec',
      seed: 479909,
      sky: {
        top: '#127d96',
        mid: '#0e4f6e',
        bottom: '#07273f',
        glow: '#88effc'
      }
    },
    {
      id: 'autumn-orchard',
      index: 4,
      num: 5,
      name: 'Autumn Orchard',
      sub: 'Crisp cider breeze across golden hills',
      time: 140,
      accent: '#ea7d4a',
      seed: 611953,
      sky: {
        top: '#3b2e5a',
        mid: '#b6584f',
        bottom: '#f6be73',
        glow: '#ffe099'
      }
    }
  ];

  // Picture-local dimensions (0..596 x 0..452) and canvas placement
  TL.PANEL_W = 596;
  TL.PANEL_H = 452;
  TL.PANEL_RADIUS = 14;

  TL.PANELS = {
    left: { x: 24, y: 150, w: TL.PANEL_W, h: TL.PANEL_H },
    right: { x: 660, y: 150, w: TL.PANEL_W, h: TL.PANEL_H }
  };

  TL.LAYOUT = {
    marginX: 24,
    panelGap: 40,
    panelRadius: TL.PANEL_RADIUS,
    topBar: { x: 24, y: 14, w: 1232, h: 88 },
    panelHeadersY: 114,
    panelHeadersH: 28,
    bottomBar: { x: 24, y: 618, w: 1232, h: 84 }
  };

  TL.COLORS = {
    bgDeep: '#06161e',
    bgMid: '#0c2430',
    bgPanel: '#0e2b38',
    cardBg: 'rgba(11, 34, 46, 0.90)',
    cardBorder: 'rgba(138, 208, 220, 0.24)',
    frameBorder: '#d9b574',
    frameInner: '#153848',
    cream: '#f7eedc',
    creamMuted: '#b7ced4',
    gold: '#f7c15b',
    goldBright: '#ffe18c',
    teal: '#52c7cf',
    mint: '#5ee2b3',
    coral: '#ef6f6c',
    shadow: 'rgba(2, 10, 16, 0.55)'
  };

  TL.FONTS = {
    display: 'Georgia, "Palatino Linotype", "Book Antiqua", serif',
    ui: 'ui-rounded, "Segoe UI", system-ui, -apple-system, sans-serif',
    mono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace'
  };

  TL.clamp = function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  };

  TL.lerp = function lerp(a, b, f) {
    return a + (b - a) * f;
  };

  TL.roundRectPath = function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r || 0, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };
})(TL);
