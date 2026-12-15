/* Twin Lantern Bay — Five Procedural Storybook Scenes & 50 Differences */
(function (TL) {
  'use strict';

  var W = TL.PANEL_W || 596;
  var H = TL.PANEL_H || 452;
  var RADIUS = TL.PANEL_RADIUS || 14;
  var PI = Math.PI;
  var TAU = Math.PI * 2;

  // ---------------------------------------------------------------------------
  // 10 Differences per Level (picture-local coords 0..596 x 0..452)
  // ---------------------------------------------------------------------------
  var DIFFS = [
    // Level 0: Harbor Dawn
    [
      { id: 'sun_color',         x: 298, y: 84,  r: 34, label: 'crimson sun' },
      { id: 'extra_gull',        x: 472, y: 66,  r: 30, label: 'extra seagull' },
      { id: 'lighthouse_stripe', x: 92,  y: 158, r: 36, label: 'blue lighthouse' },
      { id: 'house_window',      x: 222, y: 204, r: 28, label: 'dark window' },
      { id: 'roof_flag',         x: 348, y: 146, r: 30, label: 'flipped flag' },
      { id: 'sail_color',        x: 458, y: 238, r: 38, label: 'teal sail' },
      { id: 'boat_stripe',       x: 132, y: 318, r: 38, label: 'yellow stripe' },
      { id: 'pier_cat',          x: 278, y: 360, r: 32, label: 'missing cat' },
      { id: 'harbor_sign',       x: 412, y: 356, r: 40, label: 'sign text' },
      { id: 'pier_crab',         x: 522, y: 394, r: 28, label: 'blue crab' }
    ],
    // Level 1: Lantern Night Market
    [
      { id: 'moon_phase',      x: 96,  y: 66,  r: 32, label: 'full moon' },
      { id: 'lantern_color',   x: 284, y: 74,  r: 30, label: 'jade lantern' },
      { id: 'roof_owl',        x: 504, y: 88,  r: 30, label: 'roof owl' },
      { id: 'market_sign',     x: 298, y: 174, r: 44, label: 'sign text' },
      { id: 'awning_stripes',  x: 112, y: 214, r: 38, label: 'blue awning' },
      { id: 'steam_cloud',     x: 164, y: 288, r: 30, label: 'missing steam' },
      { id: 'spice_jar',       x: 492, y: 256, r: 30, label: 'tall purple jar' },
      { id: 'fruit_crate',     x: 92,  y: 374, r: 36, label: 'green melons' },
      { id: 'market_cat',      x: 288, y: 384, r: 32, label: 'missing cat' },
      { id: 'red_bicycle',     x: 472, y: 368, r: 40, label: 'red bicycle' }
    ],
    // Level 2: Snowpine Camp
    [
      { id: 'aurora_color',  x: 204, y: 74,  r: 42, label: 'pink aurora' },
      { id: 'shooting_star', x: 478, y: 66,  r: 30, label: 'shooting star' },
      { id: 'chimney_smoke', x: 158, y: 174, r: 32, label: 'missing smoke' },
      { id: 'pine_star',     x: 322, y: 204, r: 30, label: 'decorated pine' },
      { id: 'cabin_window',  x: 120, y: 274, r: 30, label: 'dark window' },
      { id: 'lantern_post',  x: 266, y: 294, r: 32, label: 'blue lantern' },
      { id: 'snowman_scarf', x: 404, y: 294, r: 34, label: 'green scarf' },
      { id: 'wooden_sled',   x: 92,  y: 378, r: 36, label: 'flipped sled' },
      { id: 'camp_sign',     x: 238, y: 392, r: 38, label: 'sign text' },
      { id: 'winter_fox',    x: 498, y: 372, r: 36, label: 'missing fox' }
    ],
    // Level 3: Coral Reef
    [
      { id: 'sea_turtle',       x: 134, y: 112, r: 42, label: 'flipped turtle' },
      { id: 'jellyfish_color',  x: 472, y: 112, r: 36, label: 'gold jellyfish' },
      { id: 'extra_clownfish',  x: 312, y: 158, r: 34, label: 'extra clownfish' },
      { id: 'big_coral',        x: 78,  y: 256, r: 38, label: 'yellow coral' },
      { id: 'octopus_color',    x: 204, y: 252, r: 36, label: 'orange octopus' },
      { id: 'blue_angelfish',   x: 386, y: 222, r: 32, label: 'blue angelfish' },
      { id: 'red_seafan',       x: 526, y: 266, r: 34, label: 'missing sea fan' },
      { id: 'treasure_chest',   x: 152, y: 374, r: 42, label: 'closed chest' },
      { id: 'reef_sign',        x: 332, y: 368, r: 38, label: 'sign text' },
      { id: 'missing_starfish', x: 472, y: 392, r: 32, label: 'missing starfish' }
    ],
    // Level 4: Autumn Orchard
    [
      { id: 'goose_flock',     x: 176, y: 74,  r: 36, label: 'missing birds' },
      { id: 'windmill_blades', x: 474, y: 122, r: 42, label: 'turned windmill' },
      { id: 'farmhouse_color', x: 306, y: 192, r: 40, label: 'blue farmhouse' },
      { id: 'tree_apples',     x: 92,  y: 196, r: 38, label: 'yellow apples' },
      { id: 'fence_crow',      x: 212, y: 266, r: 30, label: 'fence crow' },
      { id: 'scarecrow_hat',   x: 414, y: 262, r: 34, label: 'purple hat' },
      { id: 'orchard_sign',    x: 516, y: 318, r: 38, label: 'sign text' },
      { id: 'extra_pumpkin',   x: 112, y: 374, r: 40, label: 'extra pumpkin' },
      { id: 'apple_basket',    x: 274, y: 382, r: 34, label: 'green apples' },
      { id: 'farm_dog',        x: 416, y: 388, r: 36, label: 'missing dog' }
    ]
  ];

  // ---------------------------------------------------------------------------
  // Deterministic Precomputed Detail Caches (guarantees pixel-exact twin match)
  // ---------------------------------------------------------------------------
  function buildCaches() {
    var caches = [];

    // Cache 0: Harbor Dawn
    (function () {
      var rng = TL.mulberry32(TL.LEVELS[0].seed);
      var ripples = [];
      for (var i = 0; i < 42; i++) {
        ripples.push({
          x: 14 + rng() * (W - 28),
          y: 244 + rng() * 194,
          len: 14 + rng() * 34,
          phase: rng() * TAU,
          warm: rng() > 0.45,
          alpha: 0.16 + rng() * 0.24
        });
      }
      var pebbles = [];
      for (var j = 0; j < 26; j++) {
        pebbles.push({
          x: 12 + rng() * 145,
          y: 220 + rng() * 36,
          rx: 2 + rng() * 4.5,
          ry: 1.5 + rng() * 2.5,
          shade: rng() > 0.5 ? '#5b5d6c' : '#3a3d4b'
        });
      }
      var planks = [];
      for (var k = 0; k < 22; k++) {
        planks.push({
          x: 215 + rng() * 370,
          y: 348 + rng() * 96,
          w: 14 + rng() * 30,
          alpha: 0.08 + rng() * 0.12
        });
      }
      caches.push({ ripples: ripples, pebbles: pebbles, planks: planks });
    })();

    // Cache 1: Lantern Night Market
    (function () {
      var rng = TL.mulberry32(TL.LEVELS[1].seed);
      var stars = [];
      for (var i = 0; i < 68; i++) {
        stars.push({
          x: 10 + rng() * (W - 20),
          y: 10 + rng() * 135,
          r: 0.8 + rng() * 1.8,
          phase: rng() * TAU,
          tint: rng() > 0.72 ? '#ffe5a8' : (rng() > 0.4 ? '#d9ecff' : '#ffffff')
        });
      }
      var stones = [];
      for (var row = 0; row < 8; row++) {
        var sy = 336 + row * 15;
        var sw = 24 + row * 3;
        var count = Math.ceil(W / sw) + 1;
        var offset = (row % 2) * (sw * 0.5);
        for (var col = 0; col < count; col++) {
          stones.push({
            x: col * sw - offset + (rng() - 0.5) * 3,
            y: sy + (rng() - 0.5) * 2,
            w: sw - 4,
            h: 11 + row * 0.4,
            tone: 0.88 + rng() * 0.24
          });
        }
      }
      caches.push({ stars: stars, stones: stones });
    })();

    // Cache 2: Snowpine Camp
    (function () {
      var rng = TL.mulberry32(TL.LEVELS[2].seed);
      var stars = [];
      for (var i = 0; i < 74; i++) {
        stars.push({
          x: 10 + rng() * (W - 20),
          y: 8 + rng() * 142,
          r: 0.7 + rng() * 1.7,
          phase: rng() * TAU,
          tint: rng() > 0.7 ? '#d8fff4' : '#ffffff'
        });
      }
      var backPines = [];
      for (var p = 0; p < 28; p++) {
        var px = p * 23 + (rng() - 0.5) * 10;
        backPines.push({
          x: px,
          y: 236 + (rng() - 0.5) * 14,
          w: 22 + rng() * 16,
          h: 44 + rng() * 34,
          snow: 0.35 + rng() * 0.35
        });
      }
      var flakes = [];
      for (var f = 0; f < 46; f++) {
        flakes.push({
          x: rng() * W,
          y: rng() * H,
          r: 1.0 + rng() * 1.9,
          speed: 7 + rng() * 11,
          sway: 4 + rng() * 8,
          phase: rng() * TAU
        });
      }
      caches.push({ stars: stars, backPines: backPines, flakes: flakes });
    })();

    // Cache 3: Coral Reef
    (function () {
      var rng = TL.mulberry32(TL.LEVELS[3].seed);
      var bubbles = [];
      for (var i = 0; i < 42; i++) {
        bubbles.push({
          x: 24 + rng() * (W - 48),
          y: 36 + rng() * (H - 85),
          r: 2 + rng() * 5.2,
          speed: 6 + rng() * 12,
          phase: rng() * TAU
        });
      }
      var speckles = [];
      for (var s = 0; s < 86; s++) {
        speckles.push({
          x: 12 + rng() * (W - 24),
          y: 344 + rng() * 102,
          r: 1 + rng() * 2.4,
          col: rng() > 0.5 ? '#c79e63' : '#f7dfa8'
        });
      }
      var distantFish = [];
      for (var d = 0; d < 9; d++) {
        distantFish.push({
          x: 220 + rng() * 190,
          y: 72 + rng() * 56,
          s: 0.65 + rng() * 0.45
        });
      }
      caches.push({ bubbles: bubbles, speckles: speckles, distantFish: distantFish });
    })();

    // Cache 4: Autumn Orchard
    (function () {
      var rng = TL.mulberry32(TL.LEVELS[4].seed);
      var leaves = [];
      var leafCols = ['#e65c3a', '#f29f38', '#d94343', '#f5c449', '#c44933'];
      for (var i = 0; i < 34; i++) {
        leaves.push({
          x: 18 + rng() * (W - 36),
          y: 90 + rng() * 310,
          s: 3.5 + rng() * 3.5,
          rot: rng() * TAU,
          phase: rng() * TAU,
          col: leafCols[Math.floor(rng() * leafCols.length)]
        });
      }
      var tufts = [];
      for (var j = 0; j < 44; j++) {
        tufts.push({
          x: 12 + rng() * (W - 24),
          y: 288 + rng() * 150,
          h: 5 + rng() * 7,
          col: rng() > 0.5 ? '#966828' : '#735822'
        });
      }
      caches.push({ leaves: leaves, tufts: tufts });
    })();

    return caches;
  }

  var CACHES = buildCaches();

  // ---------------------------------------------------------------------------
  // Shared Painting Helpers
  // ---------------------------------------------------------------------------
  function makeHas(side, activeDiffIds) {
    if (side !== 'right') {
      return function () { return false; };
    }
    if (!activeDiffIds) {
      return function () { return true; };
    }
    if (typeof activeDiffIds.has === 'function') {
      return function (id) { return activeDiffIds.has(id); };
    }
    if (Array.isArray(activeDiffIds)) {
      var lookup = Object.create(null);
      for (var i = 0; i < activeDiffIds.length; i++) {
        lookup[activeDiffIds[i]] = true;
      }
      return function (id) { return !!lookup[id]; };
    }
    return function (id) { return !!activeDiffIds[id]; };
  }

  function linGrad(ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) {
      g.addColorStop(stops[i][0], stops[i][1]);
    }
    return g;
  }

  function radGrad(ctx, x0, y0, r0, x1, y1, r1, stops) {
    var g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (var i = 0; i < stops.length; i++) {
      g.addColorStop(stops[i][0], stops[i][1]);
    }
    return g;
  }

  function drawCloud(ctx, x, y, s, topCol, botCol, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha == null ? 0.92 : alpha;
    var g = linGrad(ctx, 0, -20, 0, 14, [[0, topCol], [1, botCol]]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-36, 10);
    ctx.bezierCurveTo(-44, 10, -46, -4, -32, -6);
    ctx.bezierCurveTo(-28, -20, -10, -24, 0, -14);
    ctx.bezierCurveTo(10, -26, 30, -20, 32, -5);
    ctx.bezierCurveTo(44, -4, 44, 10, 34, 10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBird(ctx, x, y, size, color, wingLift) {
    var lift = wingLift || 0;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.8, size * 0.14);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-size, -size * 0.25 + lift);
    ctx.quadraticCurveTo(-size * 0.45, -size * 0.65 - lift * 0.4, 0, 0);
    ctx.quadraticCurveTo(size * 0.45, -size * 0.65 - lift * 0.4, size, -size * 0.25 + lift);
    ctx.stroke();
    ctx.restore();
  }

  function drawStarPath(ctx, cx, cy, outerR, innerR, points, rot) {
    var n = points || 5;
    var start = (rot == null ? -PI / 2 : rot);
    ctx.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var r = (i % 2 === 0) ? outerR : innerR;
      var a = start + (i * PI) / n;
      var px = cx + Math.cos(a) * r;
      var py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawWoodSign(ctx, cx, cy, w, h, text, opts) {
    opts = opts || {};
    var postH = opts.postH != null ? opts.postH : 34;
    var boardCol = opts.boardCol || '#8c5a34';
    var boardDark = opts.boardDark || '#643d20';
    var borderCol = opts.borderCol || '#432713';
    var textCol = opts.textCol || '#fff4dc';
    var postCol = opts.postCol || '#5c381f';
    var fontSize = opts.fontSize || 13;

    ctx.save();
    // Ground shadow
    if (!opts.noShadow) {
      ctx.fillStyle = 'rgba(10, 16, 22, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + h * 0.5 + postH - 1, w * 0.42, 5, 0, 0, TAU);
      ctx.fill();
    }
    // Posts
    if (!opts.hanging) {
      var postOffset = opts.singlePost ? 0 : w * 0.32;
      ctx.fillStyle = postCol;
      if (opts.singlePost) {
        ctx.fillRect(cx - 5, cy + h * 0.35, 10, postH);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(cx - 4, cy + h * 0.35, 3, postH);
      } else {
        ctx.fillRect(cx - postOffset - 4, cy + h * 0.35, 8, postH);
        ctx.fillRect(cx + postOffset - 4, cy + h * 0.35, 8, postH);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(cx - postOffset - 3, cy + h * 0.35, 2.5, postH);
        ctx.fillRect(cx + postOffset - 3, cy + h * 0.35, 2.5, postH);
      }
    }
    // Signboard body
    var x = cx - w * 0.5;
    var y = cy - h * 0.5;
    TL.roundRectPath(ctx, x, y, w, h, 6);
    ctx.fillStyle = linGrad(ctx, x, y, x, y + h, [[0, boardCol], [1, boardDark]]);
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = borderCol;
    ctx.stroke();

    // Inner trim & wood grain line
    ctx.strokeStyle = 'rgba(255, 240, 205, 0.22)';
    ctx.lineWidth = 1;
    TL.roundRectPath(ctx, x + 3, y + 3, w - 6, h - 6, 4);
    ctx.stroke();

    // Corner nails
    ctx.fillStyle = opts.nailCol || '#d8c298';
    var nx = w * 0.5 - 7;
    var ny = h * 0.5 - 6;
    ctx.beginPath();
    ctx.arc(cx - nx, cy - ny, 1.8, 0, TAU);
    ctx.arc(cx + nx, cy - ny, 1.8, 0, TAU);
    ctx.arc(cx - nx, cy + ny, 1.8, 0, TAU);
    ctx.arc(cx + nx, cy + ny, 1.8, 0, TAU);
    ctx.fill();

    // Crisp signboard text with dark stroke outline for high readability
    ctx.font = '800 ' + (fontSize + 1) + 'px ' + TL.FONTS.ui;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = 'rgba(20, 10, 4, 0.76)';
    ctx.strokeText(text, cx, cy + 0.5, w - 12);
    ctx.fillStyle = textCol;
    ctx.fillText(text, cx, cy + 0.5, w - 12);
    ctx.restore();
  }

  function drawCozyCat(ctx, x, y, s, bodyCol, patchCol, collarCol) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // Soft shadow
    ctx.fillStyle = 'rgba(10, 14, 22, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 15, 16, 4.5, 0, 0, TAU);
    ctx.fill();
    // Curled tail
    ctx.strokeStyle = bodyCol;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(9, 10);
    ctx.bezierCurveTo(22, 8, 22, -6, 15, -10);
    ctx.stroke();
    // Plump sitting body
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.ellipse(0, 5, 12, 11, 0, 0, TAU);
    ctx.fill();
    // Belly / chest patch
    ctx.fillStyle = patchCol;
    ctx.beginPath();
    ctx.ellipse(-2, 7, 6.5, 7.5, 0, 0, TAU);
    ctx.fill();
    // Paws
    ctx.fillStyle = patchCol;
    ctx.beginPath();
    ctx.ellipse(-5, 14, 4, 2.5, 0, 0, TAU);
    ctx.ellipse(3, 14, 4, 2.5, 0, 0, TAU);
    ctx.fill();
    // Head
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.arc(-2, -9, 9.5, 0, TAU);
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.moveTo(-10, -13);
    ctx.lineTo(-11, -23);
    ctx.lineTo(-3, -17);
    ctx.closePath();
    ctx.moveTo(6, -13);
    ctx.lineTo(8, -23);
    ctx.lineTo(0, -17);
    ctx.closePath();
    ctx.fill();
    // Inner ears
    ctx.fillStyle = '#f2a4a8';
    ctx.beginPath();
    ctx.moveTo(-9, -14.5);
    ctx.lineTo(-9.7, -20);
    ctx.lineTo(-4.8, -16.5);
    ctx.closePath();
    ctx.moveTo(5, -14.5);
    ctx.lineTo(6.3, -20);
    ctx.lineTo(1.5, -16.5);
    ctx.closePath();
    ctx.fill();
    // Collar + bell
    if (collarCol) {
      ctx.strokeStyle = collarCol;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-2, -2, 8, 0.35, PI - 0.35);
      ctx.stroke();
      ctx.fillStyle = '#ffd659';
      ctx.beginPath();
      ctx.arc(-2, 3, 2.2, 0, TAU);
      ctx.fill();
    }
    // Eyes & nose
    ctx.fillStyle = '#1d222b';
    ctx.beginPath();
    ctx.arc(-5.5, -9.5, 1.5, 0, TAU);
    ctx.arc(1.5, -9.5, 1.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#f28482';
    ctx.beginPath();
    ctx.moveTo(-3.5, -6.5);
    ctx.lineTo(-0.5, -6.5);
    ctx.lineTo(-2, -4.8);
    ctx.closePath();
    ctx.fill();
    // Whiskers
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.72)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-8, -6.5); ctx.lineTo(-15, -7.5);
    ctx.moveTo(-8, -5);   ctx.lineTo(-15, -4.5);
    ctx.moveTo(4, -6.5);  ctx.lineTo(11, -7.5);
    ctx.moveTo(4, -5);    ctx.lineTo(11, -4.5);
    ctx.stroke();
    ctx.restore();
  }

  function drawPine(ctx, x, y, w, h, darkCol, midCol, snowAmt) {
    ctx.save();
    // Trunk
    ctx.fillStyle = '#4a3122';
    ctx.fillRect(x - w * 0.09, y - h * 0.18, w * 0.18, h * 0.22);
    // 3 foliage tiers
    var tiers = [
      { top: y - h,        bot: y - h * 0.56, half: w * 0.30 },
      { top: y - h * 0.76, bot: y - h * 0.34, half: w * 0.42 },
      { top: y - h * 0.52, bot: y - h * 0.12, half: w * 0.52 }
    ];
    for (var i = 0; i < tiers.length; i++) {
      var tr = tiers[i];
      ctx.fillStyle = darkCol;
      ctx.beginPath();
      ctx.moveTo(x, tr.top);
      ctx.lineTo(x + tr.half, tr.bot);
      ctx.lineTo(x - tr.half, tr.bot);
      ctx.closePath();
      ctx.fill();

      // Sun/moonlit right half
      ctx.fillStyle = midCol;
      ctx.beginPath();
      ctx.moveTo(x, tr.top);
      ctx.lineTo(x + tr.half, tr.bot);
      ctx.lineTo(x - tr.half * 0.1, tr.bot);
      ctx.closePath();
      ctx.fill();

      // Snow cap on tier
      if (snowAmt > 0) {
        var sh = (tr.bot - tr.top) * snowAmt;
        var sw = tr.half * snowAmt;
        ctx.fillStyle = '#e7f4fb';
        ctx.beginPath();
        ctx.moveTo(x, tr.top);
        ctx.lineTo(x + sw, tr.top + sh);
        ctx.quadraticCurveTo(x + sw * 0.35, tr.top + sh * 0.72, x, tr.top + sh * 1.05);
        ctx.quadraticCurveTo(x - sw * 0.4, tr.top + sh * 0.72, x - sw, tr.top + sh);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawPaperLantern(ctx, x, y, rx, ry, mainCol, hiCol, glowCol, t, phase) {
    var pulse = 0.88 + 0.12 * Math.sin(t * 2.1 + phase);
    ctx.save();
    ctx.translate(x, y);
    // Warm glow halo
    ctx.fillStyle = radGrad(ctx, 0, 0, 2, 0, 0, ry * 2.5, [
      [0, glowCol],
      [0.45, 'rgba(255, 195, 95, ' + (0.16 * pulse).toFixed(3) + ')'],
      [1, 'rgba(255, 180, 70, 0)']
    ]);
    ctx.beginPath();
    ctx.arc(0, 0, ry * 2.5, 0, TAU);
    ctx.fill();

    // Tassel
    ctx.strokeStyle = '#f3be53';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, ry + 2);
    ctx.lineTo(0, ry + 11);
    ctx.stroke();
    ctx.fillStyle = '#e65540';
    ctx.beginPath();
    ctx.moveTo(-2.5, ry + 11);
    ctx.lineTo(2.5, ry + 11);
    ctx.lineTo(3.5, ry + 18);
    ctx.lineTo(-3.5, ry + 18);
    ctx.closePath();
    ctx.fill();

    // Lantern globe
    ctx.fillStyle = radGrad(ctx, -rx * 0.25, -ry * 0.2, 1, 0, 0, ry * 1.15, [
      [0, hiCol],
      [0.65, mainCol],
      [1, 'rgba(25, 12, 16, 0.45)']
    ]);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fill();

    // Ribs
    ctx.strokeStyle = 'rgba(40, 14, 12, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.52, ry, 0, 0, TAU);
    ctx.moveTo(-rx * 0.92, 0);
    ctx.lineTo(rx * 0.92, 0);
    ctx.stroke();

    // Brass top & bottom caps
    ctx.fillStyle = '#33201b';
    ctx.fillRect(-rx * 0.48, -ry - 2.5, rx * 0.96, 4);
    ctx.fillRect(-rx * 0.42, ry - 1.5, rx * 0.84, 3.8);
    ctx.fillStyle = '#f2c15a';
    ctx.fillRect(-rx * 0.36, -ry - 1.5, rx * 0.72, 1.5);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // SCENE 0: HARBOR DAWN
  // ---------------------------------------------------------------------------
  function drawHarborDawn(ctx, has, t, cache) {
    // 1. Dawn sky gradient
    ctx.fillStyle = linGrad(ctx, 0, 0, 0, 232, [
      [0, '#22345a'],
      [0.36, '#5c4b73'],
      [0.68, '#c96f72'],
      [0.90, '#f4a872'],
      [1, '#fce0a2']
    ]);
    ctx.fillRect(0, 0, W, 234);

    // 2. Dawn Sun [DIFF: sun_color at (298, 84)]
    var crimsonSun = has('sun_color');
    var sunX = 298;
    var sunY = 84;
    ctx.fillStyle = radGrad(ctx, sunX, sunY, 10, sunX, sunY, 72, [
      [0, crimsonSun ? 'rgba(255, 110, 118, 0.55)' : 'rgba(255, 235, 148, 0.58)'],
      [0.55, crimsonSun ? 'rgba(232, 72, 96, 0.18)' : 'rgba(255, 186, 102, 0.18)'],
      [1, 'rgba(255, 175, 100, 0)']
    ]);
    ctx.beginPath();
    ctx.arc(sunX, sunY, 72, 0, TAU);
    ctx.fill();

    ctx.fillStyle = radGrad(ctx, sunX - 5, sunY - 5, 3, sunX, sunY, 26, [
      [0, crimsonSun ? '#ff9e9e' : '#fff6c7'],
      [0.6, crimsonSun ? '#f04a5a' : '#ffcf66'],
      [1, crimsonSun ? '#b82542' : '#f28f44']
    ]);
    ctx.beginPath();
    ctx.arc(sunX, sunY, 25, 0, TAU);
    ctx.fill();

    // 3. Soft morning clouds
    drawCloud(ctx, 132, 56, 1.02, '#ffe8d6', '#e09a9c', 0.88);
    drawCloud(ctx, 398, 52, 0.82, '#ffecd9', '#d88f96', 0.84);
    drawCloud(ctx, 536, 98, 0.78, '#ffe2cc', '#c97e8c', 0.8);
    drawCloud(ctx, 212, 102, 0.65, '#ffebd6', '#df9b95', 0.72);

    // 4. Seagulls in sky [DIFF: extra_gull at (472, 66)]
    var flap = Math.sin(t * 2.6) * 2.2;
    drawBird(ctx, 434, 48, 10, '#f7f4f0', flap);
    drawBird(ctx, 514, 54, 8.5, '#f2ece6', -flap * 0.8);
    drawBird(ctx, 198, 44, 7.5, '#f5efe8', flap * 0.7);
    if (has('extra_gull')) {
      // Clear crisp foreground gull right at (472, 66)
      ctx.save();
      ctx.translate(472, 66);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-20, -4 + flap * 0.6);
      ctx.quadraticCurveTo(-8, -14, 0, -2);
      ctx.quadraticCurveTo(9, -14, 21, -4 + flap * 0.6);
      ctx.quadraticCurveTo(8, -5, 0, 5);
      ctx.quadraticCurveTo(-8, -5, -20, -4 + flap * 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#334157';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    }

    // 5. Distant layered mountains
    ctx.fillStyle = linGrad(ctx, 0, 122, 0, 234, [[0, '#5a5a82'], [1, '#7f6c8a']]);
    ctx.beginPath();
    ctx.moveTo(0, 234);
    ctx.lineTo(0, 180);
    ctx.lineTo(68, 146);
    ctx.lineTo(148, 178);
    ctx.lineTo(232, 134);
    ctx.lineTo(318, 176);
    ctx.lineTo(418, 130);
    ctx.lineTo(506, 166);
    ctx.lineTo(596, 142);
    ctx.lineTo(596, 234);
    ctx.closePath();
    ctx.fill();

    // Closer misty hills
    ctx.fillStyle = linGrad(ctx, 0, 162, 0, 236, [[0, '#445373'], [1, '#586982']]);
    ctx.beginPath();
    ctx.moveTo(0, 236);
    ctx.lineTo(0, 192);
    ctx.quadraticCurveTo(95, 166, 186, 196);
    ctx.quadraticCurveTo(286, 168, 396, 198);
    ctx.quadraticCurveTo(500, 168, 596, 192);
    ctx.lineTo(596, 236);
    ctx.closePath();
    ctx.fill();

    // 6. Harbor Dawn Water
    ctx.fillStyle = linGrad(ctx, 0, 230, 0, H, [
      [0, '#e89d76'],
      [0.16, '#877f94'],
      [0.45, '#3b6582'],
      [0.82, '#214763'],
      [1, '#16344b']
    ]);
    ctx.fillRect(0, 230, W, H - 230);

    // Soft dawn water shimmer glow band under center horizon
    ctx.fillStyle = radGrad(ctx, 298, 240, 10, 298, 275, 150, [
      [0, 'rgba(255, 224, 152, 0.36)'],
      [0.5, 'rgba(250, 166, 114, 0.14)'],
      [1, 'rgba(240, 150, 105, 0)']
    ]);
    ctx.fillRect(110, 230, 380, 145);

    // Animated water ripples (identical on both sides)
    for (var ri = 0; ri < cache.ripples.length; ri++) {
      var rp = cache.ripples[ri];
      var drift = Math.sin(t * 1.4 + rp.phase) * 3.5;
      ctx.strokeStyle = rp.warm
        ? 'rgba(255, 222, 166, ' + rp.alpha.toFixed(3) + ')'
        : 'rgba(182, 224, 242, ' + (rp.alpha * 0.7).toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rp.x + drift, rp.y);
      ctx.lineTo(rp.x + drift + rp.len, rp.y);
      ctx.stroke();
    }

    // 7. Stone Quay & Harbor Cottages (midground x=145..392)
    // Water reflections of cottages (subtle vertical streaks)
    var houseSpecs = [
      { x: 152, w: 46, h: 46, wall: '#5e8fa8', roof: '#8c3f3d', winLit: true },
      { x: 196, w: 52, h: 56, wall: '#d98a54', roof: '#46586e', winLit: !has('house_window'), heroWin: true },
      { x: 246, w: 44, h: 44, wall: '#e8c882', roof: '#9e4740', winLit: true },
      { x: 288, w: 42, h: 50, wall: '#6ca38b', roof: '#3d5166', winLit: true },
      { x: 326, w: 46, h: 62, wall: '#4f7696', roof: '#7a3c42', winLit: true, hasFlag: true }
    ];

    // Subtle mirrored reflections in water below seawall
    ctx.save();
    ctx.globalAlpha = 0.2;
    for (var hi = 0; hi < houseSpecs.length; hi++) {
      var hs = houseSpecs[hi];
      ctx.fillStyle = hs.wall;
      ctx.fillRect(hs.x + 2, 242, hs.w - 4, 24);
    }
    ctx.restore();

    // Stone seawall quay
    ctx.fillStyle = linGrad(ctx, 0, 226, 0, 244, [[0, '#7c7e8a'], [1, '#4b4f5c']]);
    ctx.fillRect(136, 226, 260, 18);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(136, 227);
    ctx.lineTo(396, 227);
    ctx.stroke();

    // Draw each harbor house
    for (var h2 = 0; h2 < houseSpecs.length; h2++) {
      var ho = houseSpecs[h2];
      var baseY = 228;
      var topY = baseY - ho.h;
      // Wall
      ctx.fillStyle = ho.wall;
      ctx.fillRect(ho.x, topY, ho.w, ho.h);
      // Right shade edge
      ctx.fillStyle = 'rgba(18, 26, 38, 0.18)';
      ctx.fillRect(ho.x + ho.w - 7, topY, 7, ho.h);
      // Roof
      ctx.fillStyle = ho.roof;
      ctx.beginPath();
      ctx.moveTo(ho.x - 4, topY + 2);
      ctx.lineTo(ho.x + ho.w * 0.5, topY - 19);
      ctx.lineTo(ho.x + ho.w + 4, topY + 2);
      ctx.closePath();
      ctx.fill();
      // Roof trim
      ctx.strokeStyle = 'rgba(255, 242, 220, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (ho.heroWin) {
        // Hero arched upper window [DIFF: house_window at (222, 204)]
        var wx = 222;
        var wy = 204;
        // Shutters
        ctx.fillStyle = '#334d5c';
        ctx.fillRect(wx - 14, wy - 10, 5, 20);
        ctx.fillRect(wx + 9, wy - 10, 5, 20);
        // Window frame
        ctx.fillStyle = '#f2e6cf';
        ctx.beginPath();
        ctx.arc(wx, wy - 4, 9.5, PI, 0);
        ctx.lineTo(wx + 9.5, wy + 11);
        ctx.lineTo(wx - 9.5, wy + 11);
        ctx.closePath();
        ctx.fill();
        // Glass pane (lit amber vs dark navy)
        ctx.fillStyle = ho.winLit ? '#ffe169' : '#1b2b3d';
        ctx.beginPath();
        ctx.arc(wx, wy - 4, 7.5, PI, 0);
        ctx.lineTo(wx + 7.5, wy + 9);
        ctx.lineTo(wx - 7.5, wy + 9);
        ctx.closePath();
        ctx.fill();
        if (ho.winLit) {
          ctx.fillStyle = 'rgba(255, 232, 128, 0.32)';
          ctx.beginPath();
          ctx.arc(wx, wy, 17, 0, TAU);
          ctx.fill();
        }
        // Mullions
        ctx.strokeStyle = '#5e3f28';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(wx, wy - 11); ctx.lineTo(wx, wy + 9);
        ctx.moveTo(wx - 7.5, wy); ctx.lineTo(wx + 7.5, wy);
        ctx.stroke();
      } else {
        // Cozy regular cottage windows
        ctx.fillStyle = '#ffe082';
        ctx.fillRect(ho.x + 10, topY + 14, 9, 11);
        ctx.fillRect(ho.x + ho.w - 19, topY + 14, 9, 11);
        ctx.fillStyle = '#543825';
        ctx.fillRect(ho.x + ho.w * 0.5 - 5, baseY - 16, 10, 16);
      }

      // Boathouse roof flagpole [DIFF: roof_flag at (348, 146)]
      if (ho.hasFlag) {
        var fx = 348;
        var mastBase = topY - 18;
        var mastTop = 136;
        ctx.strokeStyle = '#f2e8d5';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(fx, mastBase);
        ctx.lineTo(fx, mastTop);
        ctx.stroke();
        ctx.fillStyle = '#f7c15b';
        ctx.beginPath();
        ctx.arc(fx, mastTop, 2.5, 0, TAU);
        ctx.fill();

        var dir = has('roof_flag') ? -1 : 1;
        ctx.fillStyle = '#eb5947';
        ctx.beginPath();
        ctx.moveTo(fx, mastTop + 2);
        ctx.lineTo(fx + dir * 27, mastTop + 9);
        ctx.lineTo(fx, mastTop + 17);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fff3d4';
        ctx.beginPath();
        ctx.moveTo(fx + dir * 3, mastTop + 6.5);
        ctx.lineTo(fx + dir * 13, mastTop + 9.2);
        ctx.lineTo(fx + dir * 3, mastTop + 12);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Festive harbor bunting between cottages
    ctx.strokeStyle = '#38303b';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(175, 198);
    ctx.quadraticCurveTo(240, 214, 306, 196);
    ctx.stroke();
    var buntCols = ['#f25c54', '#ffd166', '#4ecdc4', '#f7ede2', '#f28482'];
    for (var bi = 1; bi <= 7; bi++) {
      var u = bi / 8;
      var bx = TL.lerp(175, 306, u);
      var by = 197 + Math.sin(u * PI) * 8;
      ctx.fillStyle = buntCols[bi % buntCols.length];
      ctx.beginPath();
      ctx.moveTo(bx - 4, by);
      ctx.lineTo(bx + 4, by);
      ctx.lineTo(bx, by + 8);
      ctx.closePath();
      ctx.fill();
    }

    // 8. Rocky Headland & Striped Lighthouse [DIFF: lighthouse_stripe at (92, 158)]
    // Rocky outcrop
    ctx.fillStyle = linGrad(ctx, 0, 206, 0, 256, [[0, '#626372'], [1, '#2f3240']]);
    ctx.beginPath();
    ctx.moveTo(0, 254);
    ctx.lineTo(0, 212);
    ctx.lineTo(44, 204);
    ctx.lineTo(96, 208);
    ctx.lineTo(138, 224);
    ctx.lineTo(164, 246);
    ctx.lineTo(0, 254);
    ctx.closePath();
    ctx.fill();
    // Rock pebbles & highlights
    for (var pi = 0; pi < cache.pebbles.length; pi++) {
      var pb = cache.pebbles[pi];
      ctx.fillStyle = pb.shade;
      ctx.beginPath();
      ctx.ellipse(pb.x, pb.y, pb.rx, pb.ry, 0, 0, TAU);
      ctx.fill();
    }

    // Lighthouse tower
    var lx = 92;
    var blueTower = has('lighthouse_stripe');
    var stripeCol = blueTower ? '#2669a8' : '#cf3e3e';
    var stripeShade = blueTower ? '#1a4978' : '#9c2929';

    // Gentle lighthouse glow beam
    var beamAlpha = 0.14 + 0.05 * Math.sin(t * 1.8);
    ctx.fillStyle = linGrad(ctx, lx + 8, 108, lx + 112, 92, [
      [0, 'rgba(255, 238, 160, ' + beamAlpha.toFixed(3) + ')'],
      [1, 'rgba(255, 238, 160, 0)']
    ]);
    ctx.beginPath();
    ctx.moveTo(lx + 6, 106);
    ctx.lineTo(lx + 112, 82);
    ctx.lineTo(lx + 112, 118);
    ctx.lineTo(lx + 6, 113);
    ctx.closePath();
    ctx.fill();

    // Base cream tower trapezoid
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lx - 13, 120);
    ctx.lineTo(lx + 13, 120);
    ctx.lineTo(lx + 21, 212);
    ctx.lineTo(lx - 21, 212);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = '#f7efe0';
    ctx.fillRect(lx - 24, 120, 48, 94);
    // Bold horizontal stripes
    ctx.fillStyle = stripeCol;
    ctx.fillRect(lx - 24, 130, 48, 22);
    ctx.fillRect(lx - 24, 174, 48, 22);
    // Right cylindrical shading
    ctx.fillStyle = 'rgba(18, 24, 38, 0.22)';
    ctx.fillRect(lx + 5, 120, 18, 94);
    ctx.fillStyle = stripeShade;
    ctx.fillRect(lx + 5, 130, 18, 22);
    ctx.fillRect(lx + 5, 174, 18, 22);
    ctx.restore();

    // Tower outline & small windows
    ctx.strokeStyle = '#333442';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(lx - 13, 120);
    ctx.lineTo(lx + 13, 120);
    ctx.lineTo(lx + 21, 212);
    ctx.lineTo(lx - 21, 212);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = '#2c384a';
    ctx.fillRect(lx - 3, 157, 6, 9);
    ctx.fillRect(lx - 4, 198, 8, 14);

    // Gallery balcony & lantern room
    ctx.fillStyle = '#2d3545';
    ctx.fillRect(lx - 17, 117, 34, 5);
    ctx.fillStyle = '#ffe588';
    ctx.fillRect(lx - 10, 102, 20, 15);
    ctx.strokeStyle = '#2d3545';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(lx - 10, 102, 20, 15);
    ctx.beginPath();
    ctx.moveTo(lx - 3, 102); ctx.lineTo(lx - 3, 117);
    ctx.moveTo(lx + 3, 102); ctx.lineTo(lx + 3, 117);
    ctx.stroke();
    // Dome cap
    ctx.fillStyle = stripeCol;
    ctx.beginPath();
    ctx.arc(lx, 102, 11, PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f5c256';
    ctx.beginPath();
    ctx.arc(lx, 90, 2.5, 0, TAU);
    ctx.fill();

    // 9. Two Sailboats on Bay [DIFF: sail_color at (458, 238)]
    // Distant smaller sailboat
    (function drawSmallBoat() {
      var bx = 392, by = 266;
      ctx.fillStyle = 'rgba(255, 250, 236, 0.22)';
      ctx.fillRect(bx - 12, by + 7, 24, 8);
      ctx.fillStyle = '#f5ecd9';
      ctx.beginPath();
      ctx.moveTo(bx, by - 28);
      ctx.lineTo(bx + 15, by - 3);
      ctx.lineTo(bx, by - 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#dce7ee';
      ctx.beginPath();
      ctx.moveTo(bx - 2, by - 22);
      ctx.lineTo(bx - 11, by - 3);
      ctx.lineTo(bx - 2, by - 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#334d63';
      ctx.beginPath();
      ctx.moveTo(bx - 16, by);
      ctx.lineTo(bx + 18, by);
      ctx.lineTo(bx + 12, by + 7);
      ctx.lineTo(bx - 12, by + 7);
      ctx.closePath();
      ctx.fill();
    })();

    // Hero Sailboat at (458, 238)
    (function drawHeroSailboat() {
      var bx = 458, by = 274;
      var tealSail = has('sail_color');
      var mainCol = tealSail ? '#24b8aa' : '#db5342';
      var mainShade = tealSail ? '#198c82' : '#ad382a';

      // Water reflection
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = mainCol;
      ctx.beginPath();
      ctx.moveTo(bx - 2, by + 18);
      ctx.lineTo(bx + 24, by + 18);
      ctx.lineTo(bx, by + 44);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Mast
      ctx.strokeStyle = '#4a3324';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(bx, by - 64);
      ctx.lineTo(bx, by + 2);
      ctx.stroke();

      // Main sail (right side of mast, huge crisp triangle with clear rim)
      ctx.fillStyle = linGrad(ctx, bx, by - 60, bx + 32, by - 8, [[0, mainCol], [1, mainShade]]);
      ctx.beginPath();
      ctx.moveTo(bx + 2, by - 61);
      ctx.quadraticCurveTo(bx + 28, by - 34, bx + 34, by - 7);
      ctx.lineTo(bx + 2, by - 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(24, 34, 48, 0.48)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Matching masthead pennant for extra silhouette pop
      ctx.fillStyle = mainCol;
      ctx.beginPath();
      ctx.moveTo(bx, by - 64);
      ctx.lineTo(bx + 15, by - 60);
      ctx.lineTo(bx, by - 56);
      ctx.closePath();
      ctx.fill();

      // Cream jib sail (left of mast)
      ctx.fillStyle = '#faf0dc';
      ctx.beginPath();
      ctx.moveTo(bx - 2, by - 50);
      ctx.quadraticCurveTo(bx - 18, by - 28, bx - 24, by - 8);
      ctx.lineTo(bx - 2, by - 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(24, 34, 48, 0.36)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Hull
      ctx.fillStyle = '#f5ebda';
      ctx.beginPath();
      ctx.moveTo(bx - 30, by - 2);
      ctx.lineTo(bx + 36, by - 2);
      ctx.lineTo(bx + 26, by + 11);
      ctx.lineTo(bx - 22, by + 11);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2d475e';
      ctx.fillRect(bx - 25, by + 4, 54, 4);
    })();

    // 10. Foreground Moored Fishing Boat [DIFF: boat_stripe at (132, 318)]
    (function drawFishingBoat() {
      var bx = 132, by = 318;
      var bob = Math.sin(t * 1.6) * 1.6;
      var yellowStripe = has('boat_stripe');
      ctx.save();
      ctx.translate(bx, by + bob);

      // Water shadow under hull
      ctx.fillStyle = 'rgba(10, 24, 38, 0.38)';
      ctx.beginPath();
      ctx.ellipse(0, 17, 50, 7, 0, 0, TAU);
      ctx.fill();

      // Wooden cabin & mast
      ctx.strokeStyle = '#5c3c24';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(14, -34);
      ctx.lineTo(14, -4);
      ctx.stroke();
      ctx.fillStyle = '#f2e6cf';
      TL.roundRectPath(ctx, -20, -24, 30, 22, 4);
      ctx.fill();
      ctx.fillStyle = '#c84b3c';
      ctx.fillRect(-23, -27, 36, 5);
      // Cabin window
      ctx.fillStyle = '#ffe17a';
      ctx.fillRect(-14, -18, 10, 9);
      ctx.fillRect(0, -18, 7, 9);

      // Hull
      ctx.fillStyle = '#243c54';
      ctx.beginPath();
      ctx.moveTo(-46, -4);
      ctx.lineTo(48, -4);
      ctx.lineTo(36, 15);
      ctx.lineTo(-34, 15);
      ctx.closePath();
      ctx.fill();

      // Hull stripe (white vs bright golden-yellow + buoy)
      ctx.fillStyle = yellowStripe ? '#ffd43b' : '#f4efe6';
      ctx.beginPath();
      ctx.moveTo(-43, 1);
      ctx.lineTo(44, 1);
      ctx.lineTo(41, 7.5);
      ctx.lineTo(-40, 7.5);
      ctx.closePath();
      ctx.fill();

      // Gunwale trim
      ctx.strokeStyle = '#c84b3c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-46, -4);
      ctx.lineTo(48, -4);
      ctx.stroke();

      // Extra orange life-ring buoy on right diff for unmistakable readability
      if (yellowStripe) {
        ctx.strokeStyle = '#ff6b4a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(24, 4, 7, 0, TAU);
        ctx.stroke();
        ctx.strokeStyle = '#fff8ea';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(24, -4); ctx.lineTo(24, -1);
        ctx.moveTo(24, 9); ctx.lineTo(24, 12);
        ctx.stroke();
      }
      ctx.restore();
    })();

    // 11. Wooden Pier (bottom-center to bottom-right)
    // Pier pilings in water
    var pilingXs = [226, 304, 386, 470, 554];
    for (var pi2 = 0; pi2 < pilingXs.length; pi2++) {
      var px = pilingXs[pi2];
      ctx.fillStyle = '#40291b';
      ctx.fillRect(px - 7, 368, 14, 84);
      ctx.fillStyle = 'rgba(255, 224, 185, 0.14)';
      ctx.fillRect(px - 6, 368, 4, 84);
    }

    // Pier deck perspective polygon
    ctx.fillStyle = linGrad(ctx, 0, 340, 0, H, [[0, '#a67449'], [0.45, '#8c5c37'], [1, '#613c22']]);
    ctx.beginPath();
    ctx.moveTo(212, 344);
    ctx.lineTo(W, 338);
    ctx.lineTo(W, H);
    ctx.lineTo(176, H);
    ctx.closePath();
    ctx.fill();

    // Pier side beam
    ctx.fillStyle = '#57351e';
    ctx.beginPath();
    ctx.moveTo(212, 344);
    ctx.lineTo(212, 358);
    ctx.lineTo(176, H);
    ctx.lineTo(176, H - 14);
    ctx.closePath();
    ctx.fill();

    // Horizontal plank seams
    ctx.strokeStyle = 'rgba(42, 22, 10, 0.34)';
    ctx.lineWidth = 1.4;
    for (var py = 358; py < H; py += 16) {
      var leftEdge = TL.lerp(212, 176, (py - 344) / (H - 344));
      ctx.beginPath();
      ctx.moveTo(leftEdge, py);
      ctx.lineTo(W, py - 2);
      ctx.stroke();
    }
    // Subtle wood grain dashes
    for (var pl = 0; pl < cache.planks.length; pl++) {
      var pk = cache.planks[pl];
      ctx.fillStyle = 'rgba(255, 232, 198, ' + pk.alpha.toFixed(3) + ')';
      ctx.fillRect(pk.x, pk.y, pk.w, 2);
    }

    // Wooden mooring bollard at left of pier
    ctx.fillStyle = '#4e311d';
    TL.roundRectPath(ctx, 218, 332, 16, 26, 4);
    ctx.fill();
    ctx.strokeStyle = '#d9be8c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(217, 344); ctx.lineTo(235, 346);
    ctx.moveTo(217, 349); ctx.lineTo(235, 351);
    ctx.stroke();

    // Crates & wooden barrels on right side of pier
    // Barrel
    ctx.fillStyle = linGrad(ctx, 534, 316, 572, 316, [[0, '#784829'], [0.45, '#a86b3e'], [1, '#5e351c']]);
    TL.roundRectPath(ctx, 536, 314, 34, 46, 8);
    ctx.fill();
    ctx.strokeStyle = '#33292a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(536, 326); ctx.lineTo(570, 326);
    ctx.moveTo(536, 348); ctx.lineTo(570, 348);
    ctx.stroke();

    // Wooden fish crate
    ctx.fillStyle = '#b8834d';
    ctx.fillRect(486, 330, 44, 30);
    ctx.strokeStyle = '#5c391f';
    ctx.lineWidth = 2;
    ctx.strokeRect(486, 330, 44, 30);
    ctx.beginPath();
    ctx.moveTo(486, 340); ctx.lineTo(530, 340);
    ctx.moveTo(486, 350); ctx.lineTo(530, 350);
    ctx.stroke();

    // 12. Pier Sign [DIFF: harbor_sign at (412, 356)]
    drawWoodSign(ctx, 412, 356, 86, 28, has('harbor_sign') ? 'BAYPORT' : 'HARBOR', {
      postH: 26,
      boardCol: '#734627',
      boardDark: '#4f2f19',
      borderCol: '#2e1a0d',
      textCol: '#fff3d4',
      fontSize: 13
    });

    // 13. Cat on Pier [DIFF: pier_cat at (278, 360)]
    if (!has('pier_cat')) {
      drawCozyCat(ctx, 278, 364, 1.15, '#e88a3e', '#fff0d6', '#33658a');
    }

    // 14. Crab on Pier [DIFF: pier_crab at (522, 394)]
    (function drawCrab() {
      var cx = 522, cy = 394;
      var blueCrab = has('pier_crab');
      var shellCol = blueCrab ? '#2e9ae8' : '#e6493a';
      var darkCol = blueCrab ? '#1a68a6' : '#a82c20';

      ctx.save();
      ctx.translate(cx, cy);
      // Shadow
      ctx.fillStyle = 'rgba(18, 12, 8, 0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 10, 15, 4, 0, 0, TAU);
      ctx.fill();
      // Legs
      ctx.strokeStyle = darkCol;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      for (var s = -1; s <= 1; s += 2) {
        ctx.beginPath();
        ctx.moveTo(s * 9, 2); ctx.lineTo(s * 17, 6); ctx.lineTo(s * 20, 11);
        ctx.moveTo(s * 8, 5); ctx.lineTo(s * 15, 10); ctx.lineTo(s * 17, 14);
        ctx.stroke();
        // Raised claw arm
        ctx.beginPath();
        ctx.moveTo(s * 9, -2);
        ctx.lineTo(s * 15, -9);
        ctx.stroke();
        // Pincer claw
        ctx.fillStyle = shellCol;
        ctx.beginPath();
        ctx.arc(s * 16, -12, 5.5, 0, TAU);
        ctx.fill();
      }
      // Body shell
      ctx.fillStyle = shellCol;
      ctx.beginPath();
      ctx.ellipse(0, 1, 13, 9, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.ellipse(-3, -2, 6, 3, -0.2, 0, TAU);
      ctx.fill();
      // Eye stalks
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4.5, -8, 2.5, 0, TAU);
      ctx.arc(4.5, -8, 2.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#18202c';
      ctx.beginPath();
      ctx.arc(-4.5, -8, 1.2, 0, TAU);
      ctx.arc(4.5, -8, 1.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    })();
  }

  // ---------------------------------------------------------------------------
  // SCENE 1: LANTERN NIGHT MARKET
  // ---------------------------------------------------------------------------
  function drawNightMarket(ctx, has, t, cache) {
    // 1. Night sky gradient
    ctx.fillStyle = linGrad(ctx, 0, 0, 0, 260, [
      [0, '#0a1126'],
      [0.52, '#172347'],
      [0.88, '#2d2d59'],
      [1, '#4a3659']
    ]);
    ctx.fillRect(0, 0, W, 270);

    // 2. Twinkling stars
    for (var si = 0; si < cache.stars.length; si++) {
      var st = cache.stars[si];
      var tw = 0.55 + 0.45 * Math.sin(t * 2.0 + st.phase);
      ctx.globalAlpha = tw;
      ctx.fillStyle = st.tint;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. Moon [DIFF: moon_phase at (96, 66)]
    (function drawMoon() {
      var mx = 96, my = 66;
      var fullMoon = has('moon_phase');
      // Soft moonlight halo
      ctx.fillStyle = radGrad(ctx, mx, my, 8, mx, my, 54, [
        [0, 'rgba(255, 236, 175, 0.34)'],
        [1, 'rgba(255, 236, 175, 0)']
      ]);
      ctx.beginPath();
      ctx.arc(mx, my, 54, 0, TAU);
      ctx.fill();

      if (fullMoon) {
        ctx.fillStyle = '#fff0b8';
        ctx.beginPath();
        ctx.arc(mx, my, 21, 0, TAU);
        ctx.fill();
        // Gentle moon craters
        ctx.fillStyle = 'rgba(204, 174, 114, 0.42)';
        ctx.beginPath();
        ctx.arc(mx - 6, my - 4, 4.5, 0, TAU);
        ctx.arc(mx + 7, my + 5, 5.5, 0, TAU);
        ctx.arc(mx + 3, my - 9, 2.8, 0, TAU);
        ctx.fill();
      } else {
        // Crisp crescent moon
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, 21, 0, TAU);
        ctx.clip();
        ctx.fillStyle = '#fff0b8';
        ctx.beginPath();
        ctx.arc(mx, my, 21, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#121c3b';
        ctx.beginPath();
        ctx.arc(mx + 9, my - 4, 18, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    })();

    // 4. Distant curved Asian-inspired market rooftops silhouette
    ctx.fillStyle = '#181c36';
    // Left stepped roofline
    ctx.beginPath();
    ctx.moveTo(0, 260);
    ctx.lineTo(0, 128);
    ctx.quadraticCurveTo(36, 122, 68, 102);
    ctx.lineTo(156, 102);
    ctx.quadraticCurveTo(188, 122, 212, 134);
    ctx.lineTo(212, 260);
    ctx.closePath();
    ctx.fill();

    // Mid distant pagoda roof
    ctx.fillStyle = '#202242';
    ctx.beginPath();
    ctx.moveTo(214, 240);
    ctx.lineTo(214, 148);
    ctx.quadraticCurveTo(298, 132, 382, 148);
    ctx.lineTo(382, 240);
    ctx.closePath();
    ctx.fill();

    // Right tiled rooftop
    ctx.fillStyle = '#161b34';
    ctx.beginPath();
    ctx.moveTo(392, 260);
    ctx.lineTo(392, 126);
    ctx.quadraticCurveTo(432, 120, 464, 104);
    ctx.lineTo(548, 104);
    ctx.quadraticCurveTo(574, 118, W, 112);
    ctx.lineTo(W, 260);
    ctx.closePath();
    ctx.fill();

    // Subtle tile ridge highlight on right roof
    ctx.strokeStyle = 'rgba(138, 166, 222, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(464, 105);
    ctx.lineTo(548, 105);
    ctx.stroke();

    // Roof Owl [DIFF: roof_owl at (504, 88)]
    if (has('roof_owl')) {
      var ox = 504, oy = 88;
      ctx.save();
      ctx.translate(ox, oy);
      // Plump perched owl silhouette with moonlit rim light for clear night-sky contrast
      ctx.fillStyle = '#604e7d';
      ctx.beginPath();
      ctx.ellipse(0, 4, 13, 15, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(224, 234, 255, 0.62)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Lighter warm-cream chest
      ctx.fillStyle = '#cfc0e6';
      ctx.beginPath();
      ctx.ellipse(0, 7, 7.5, 8.5, 0, 0, TAU);
      ctx.fill();
      // Ear tufts
      ctx.fillStyle = '#604e7d';
      ctx.beginPath();
      ctx.moveTo(-10, -5); ctx.lineTo(-13, -15); ctx.lineTo(-3, -9);
      ctx.moveTo(10, -5);  ctx.lineTo(13, -15);  ctx.lineTo(3, -9);
      ctx.fill();
      // Glowing golden eyes
      ctx.fillStyle = '#ffe56b';
      ctx.beginPath();
      ctx.arc(-4.6, -3, 3.6, 0, TAU);
      ctx.arc(4.6, -3, 3.6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#181424';
      ctx.beginPath();
      ctx.arc(-4.6, -3, 1.7, 0, TAU);
      ctx.arc(4.6, -3, 1.7, 0, TAU);
      ctx.fill();
      // Beak
      ctx.fillStyle = '#ffa938';
      ctx.beginPath();
      ctx.moveTo(-2.8, 0); ctx.lineTo(2.8, 0); ctx.lineTo(0, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Warm distant upstairs windows in alley background
    ctx.fillStyle = '#ffcf6e';
    ctx.fillRect(236, 198, 12, 16);
    ctx.fillRect(256, 198, 12, 16);
    ctx.fillRect(326, 198, 12, 16);
    ctx.fillRect(346, 198, 12, 16);

    // 5. Cobblestone Market Street
    ctx.fillStyle = linGrad(ctx, 0, 322, 0, H, [[0, '#2c253b'], [0.45, '#3b2f45'], [1, '#231c2e']]);
    ctx.fillRect(0, 322, W, H - 322);
    // Warm lantern light pool across center lane
    ctx.fillStyle = radGrad(ctx, 298, 368, 24, 298, 378, 220, [
      [0, 'rgba(255, 196, 102, 0.28)'],
      [0.6, 'rgba(255, 152, 74, 0.10)'],
      [1, 'rgba(255, 140, 60, 0)']
    ]);
    ctx.fillRect(0, 322, W, H - 322);

    // Cobblestones
    for (var ci = 0; ci < cache.stones.length; ci++) {
      var cs = cache.stones[ci];
      ctx.fillStyle = 'rgba(22, 16, 30, ' + (0.22 * cs.tone).toFixed(3) + ')';
      TL.roundRectPath(ctx, cs.x, cs.y, cs.w, cs.h, 4);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 212, 152, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 6. Cute Crowd Silhouettes strolling mid-lane
    function drawShopper(sx, sy, h, hatCol, scarfCol, holdingLantern) {
      ctx.save();
      ctx.translate(sx, sy);
      // Shadow
      ctx.fillStyle = 'rgba(10, 8, 18, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 13, 4, 0, 0, TAU);
      ctx.fill();
      // Legs
      ctx.fillStyle = '#1b1a30';
      ctx.fillRect(-5, -14, 4, 15);
      ctx.fillRect(2, -14, 4, 15);
      // Cozy coat body
      ctx.fillStyle = '#252440';
      ctx.beginPath();
      ctx.moveTo(-10, -12);
      ctx.quadraticCurveTo(-11, -h * 0.65, -6, -h * 0.72);
      ctx.lineTo(6, -h * 0.72);
      ctx.quadraticCurveTo(11, -h * 0.65, 10, -12);
      ctx.closePath();
      ctx.fill();
      // Scarf
      ctx.fillStyle = scarfCol;
      TL.roundRectPath(ctx, -7, -h * 0.75, 14, 5, 2.5);
      ctx.fill();
      // Head
      ctx.fillStyle = '#332f50';
      ctx.beginPath();
      ctx.arc(0, -h * 0.87, 8, 0, TAU);
      ctx.fill();
      // Warm rim light on shoulder
      ctx.strokeStyle = 'rgba(255, 206, 128, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, -h * 0.87, 8, -PI * 0.85, -PI * 0.15);
      ctx.stroke();
      // Beanie / cap
      ctx.fillStyle = hatCol;
      ctx.beginPath();
      ctx.arc(0, -h * 0.9, 8.2, PI, 0);
      ctx.fill();
      if (holdingLantern) {
        ctx.fillStyle = '#ffcf66';
        ctx.beginPath();
        ctx.arc(13, -h * 0.48, 4.5, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
    drawShopper(234, 344, 58, '#c94c4c', '#f2be54', true);
    drawShopper(256, 338, 46, '#4d96a8', '#f5e1be', false);
    drawShopper(358, 346, 56, '#4f8c74', '#eb7a53', false);
    drawShopper(380, 340, 48, '#a85a82', '#ffd166', true);

    // 7. LEFT MARKET STALL (Noodle & Dumpling Stall + Fruit Crates)
    (function drawLeftStall() {
      // Warm interior glow
      ctx.fillStyle = linGrad(ctx, 18, 224, 194, 344, [[0, '#593326'], [0.45, '#8c4b2b'], [1, '#47251d']]);
      ctx.fillRect(18, 226, 180, 122);
      // Warm backlight inside stall
      ctx.fillStyle = radGrad(ctx, 112, 272, 10, 112, 272, 86, [
        [0, 'rgba(255, 212, 120, 0.52)'],
        [1, 'rgba(255, 160, 70, 0)']
      ]);
      ctx.fillRect(18, 226, 180, 110);

      // Wooden pillars
      ctx.fillStyle = '#522e1d';
      ctx.fillRect(20, 226, 10, 128);
      ctx.fillRect(186, 226, 10, 128);

      // Menu board inside stall
      ctx.fillStyle = '#f5e6c8';
      ctx.fillRect(46, 244, 38, 26);
      ctx.fillStyle = '#6b3e26';
      ctx.fillRect(52, 250, 26, 3);
      ctx.fillRect(52, 256, 20, 3);
      ctx.fillRect(52, 262, 24, 3);

      // Counter top
      ctx.fillStyle = '#9e6238';
      ctx.fillRect(16, 304, 186, 12);
      ctx.fillStyle = '#693c21';
      ctx.fillRect(20, 316, 178, 38);

      // Steaming bamboo baskets & noodle pot on right of counter
      ctx.fillStyle = '#d9a45b';
      ctx.fillRect(102, 286, 30, 18);
      ctx.strokeStyle = '#7d5224';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(102, 286, 30, 18);
      ctx.beginPath();
      ctx.moveTo(102, 295); ctx.lineTo(132, 295);
      ctx.stroke();

      // Copper broth pot at x=164, y=296
      ctx.fillStyle = '#b85c35';
      TL.roundRectPath(ctx, 146, 288, 36, 18, 5);
      ctx.fill();
      ctx.fillStyle = '#f0c078';
      ctx.fillRect(144, 286, 40, 4);

      // Rising Steam [DIFF: steam_cloud at (164, 288)]
      if (!has('steam_cloud')) {
        var drift = Math.sin(t * 2.2) * 2;
        ctx.save();
        ctx.lineCap = 'round';
        var steamXs = [154, 164, 174];
        for (var si2 = 0; si2 < steamXs.length; si2++) {
          var sx = steamXs[si2];
          var hOff = (si2 === 1) ? 4 : 0;
          ctx.beginPath();
          ctx.moveTo(sx, 284);
          ctx.bezierCurveTo(sx - 6 + drift, 274, sx + 6 - drift, 266, sx - 2 + drift * 0.5, 252 - hOff);
          ctx.strokeStyle = 'rgba(255, 248, 232, 0.30)';
          ctx.lineWidth = 7;
          ctx.stroke();
          ctx.strokeStyle = 'rgba(255, 252, 242, 0.94)';
          ctx.lineWidth = 3.4;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Striped Awning [DIFF: awning_stripes at (112, 214)]
      var blueAwning = has('awning_stripes');
      var stripeA = blueAwning ? '#25709e' : '#c93a38';
      var stripeB = '#faf0d7';
      var awX = 14, awY = 190, awW = 194, awH = 40;
      var stripes = 8;
      var sw = awW / stripes;
      for (var stIdx = 0; stIdx < stripes; stIdx++) {
        var x0 = awX + stIdx * sw;
        ctx.fillStyle = (stIdx % 2 === 0) ? stripeA : stripeB;
        ctx.beginPath();
        ctx.moveTo(x0 + 4, awY);
        ctx.lineTo(x0 + sw + 4, awY);
        ctx.lineTo(x0 + sw, awY + awH);
        ctx.lineTo(x0, awY + awH);
        ctx.closePath();
        ctx.fill();
        // Scalloped bottom flap
        ctx.beginPath();
        ctx.arc(x0 + sw * 0.5, awY + awH, sw * 0.5, 0, PI);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(25, 14, 16, 0.35)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(awX + 4, awY);
      ctx.lineTo(awX + awW + 4, awY);
      ctx.stroke();

      // Fruit Crates in front of left stall [DIFF: fruit_crate at (92, 374)]
      // Back wooden crate (pears/apples)
      ctx.fillStyle = '#8c5932';
      ctx.fillRect(142, 348, 48, 36);
      ctx.strokeStyle = '#4f2f18';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(142, 348, 48, 36);
      var backFruits = [[154, 347], [166, 345], [178, 348], [160, 353], [172, 353]];
      for (var bf = 0; bf < backFruits.length; bf++) {
        ctx.fillStyle = '#e04f47';
        ctx.beginPath();
        ctx.arc(backFruits[bf][0], backFruits[bf][1], 6.5, 0, TAU);
        ctx.fill();
      }

      // Hero front crate centered at (92, 374)
      var greenMelons = has('fruit_crate');
      ctx.fillStyle = '#9e683d';
      ctx.fillRect(54, 366, 76, 42);
      ctx.strokeStyle = '#523118';
      ctx.lineWidth = 2;
      ctx.strokeRect(54, 366, 76, 42);
      ctx.beginPath();
      ctx.moveTo(54, 380); ctx.lineTo(130, 380);
      ctx.moveTo(54, 394); ctx.lineTo(130, 394);
      ctx.stroke();

      var fruitPos = [
        [68, 364], [84, 361], [100, 362], [116, 365],
        [75, 354], [92, 352], [108, 355]
      ];
      for (var fi = 0; fi < fruitPos.length; fi++) {
        var fp = fruitPos[fi];
        ctx.fillStyle = greenMelons ? '#62cf55' : '#f78828';
        ctx.beginPath();
        ctx.arc(fp[0], fp[1], greenMelons ? 9 : 8.5, 0, TAU);
        ctx.fill();
        if (greenMelons) {
          ctx.strokeStyle = '#2d7a36';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(fp[0], fp[1], 7, -0.6, 0.9);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#ffbe55';
          ctx.beginPath();
          ctx.arc(fp[0] - 2.5, fp[1] - 2.5, 2.5, 0, TAU);
          ctx.fill();
          ctx.fillStyle = '#3f8c46';
          ctx.beginPath();
          ctx.ellipse(fp[0] + 2, fp[1] - 7, 3.5, 1.8, -0.4, 0, TAU);
          ctx.fill();
        }
      }
    })();

    // 8. RIGHT MARKET STALL (Tea, Jars & Lantern Goods)
    (function drawRightStall() {
      ctx.fillStyle = linGrad(ctx, 404, 226, 580, 344, [[0, '#4f2f38'], [0.45, '#7a4534'], [1, '#3d2224']]);
      ctx.fillRect(404, 226, 178, 122);
      ctx.fillStyle = radGrad(ctx, 492, 266, 10, 492, 266, 86, [
        [0, 'rgba(255, 214, 132, 0.45)'],
        [1, 'rgba(255, 165, 80, 0)']
      ]);
      ctx.fillRect(404, 226, 178, 110);

      // Pillars & shelves
      ctx.fillStyle = '#4c2c20';
      ctx.fillRect(404, 226, 10, 128);
      ctx.fillRect(570, 226, 10, 128);
      ctx.fillStyle = '#734428';
      ctx.fillRect(414, 272, 156, 6);
      ctx.fillStyle = '#995e36';
      ctx.fillRect(400, 304, 184, 12);
      ctx.fillStyle = '#5e351e';
      ctx.fillRect(404, 316, 176, 38);

      // Glowing Glass Jars on upper shelf (y=272) [DIFF: spice_jar at (492, 256)]
      function drawJar(jx, jy, jw, jh, col, capCol) {
        ctx.fillStyle = col;
        TL.roundRectPath(ctx, jx - jw * 0.5, jy - jh, jw, jh, 5);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // Glass shine
        ctx.fillStyle = 'rgba(255,255,255,0.36)';
        ctx.fillRect(jx - jw * 0.34, jy - jh + 4, 3, jh - 8);
        // Cork / lid
        ctx.fillStyle = capCol || '#c9975b';
        ctx.fillRect(jx - jw * 0.34, jy - jh - 5, jw * 0.68, 6);
      }
      drawJar(434, 272, 18, 22, '#e86a4a', '#b8834d');
      drawJar(460, 272, 16, 20, '#5ec489', '#b8834d');
      if (has('spice_jar')) {
        // Tall bright glowing violet jar
        drawJar(492, 272, 20, 36, '#b55ef2', '#f2cf7e');
      } else {
        // Squat warm golden honey jar
        drawJar(492, 272, 22, 18, '#f5b83d', '#c9975b');
      }
      drawJar(524, 272, 18, 24, '#4eb4cf', '#b8834d');
      drawJar(550, 272, 16, 20, '#e89643', '#b8834d');

      // Right stall green-and-cream striped awning
      var awX = 394, awY = 190, awW = 190, awH = 38;
      var stripes = 8;
      var sw = awW / stripes;
      for (var s = 0; s < stripes; s++) {
        var x0 = awX + s * sw;
        ctx.fillStyle = (s % 2 === 0) ? '#2f7a68' : '#f7ebd2';
        ctx.beginPath();
        ctx.moveTo(x0 - 4, awY);
        ctx.lineTo(x0 + sw - 4, awY);
        ctx.lineTo(x0 + sw, awY + awH);
        ctx.lineTo(x0, awY + awH);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x0 + sw * 0.5, awY + awH, sw * 0.5, 0, PI);
        ctx.fill();
      }
    })();

    // 9. Overhead String Lights & Hanging Lanterns [DIFF: lantern_color at (284, 74)]
    // Back warm fairy string light arc
    ctx.strokeStyle = 'rgba(30, 24, 44, 0.78)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(14, 126);
    ctx.quadraticCurveTo(298, 178, W - 14, 126);
    ctx.stroke();
    for (var bi = 1; bi <= 15; bi++) {
      var u = bi / 16;
      var lx = TL.lerp(14, W - 14, u);
      var ly = 126 + Math.sin(u * PI) * 26;
      ctx.fillStyle = 'rgba(255, 228, 140, 0.28)';
      ctx.beginPath();
      ctx.arc(lx, ly + 2, 7, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fff1b5';
      ctx.beginPath();
      ctx.arc(lx, ly + 2, 2.6, 0, TAU);
      ctx.fill();
    }

    // Front main lantern cable
    ctx.strokeStyle = '#141526';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 48);
    ctx.quadraticCurveTo(298, 102, W, 48);
    ctx.stroke();

    var lanternSpecs = [
      { x: 162, y: 69, rx: 12, ry: 15, col: '#f28b30', hi: '#ffe49e', glow: 'rgba(255,180,82,0.42)', ph: 0.4 },
      { x: 222, y: 74, rx: 12, ry: 15, col: '#e6493c', hi: '#ffb38a', glow: 'rgba(255,120,82,0.42)', ph: 1.3 },
      { x: 284, y: 74, rx: 16, ry: 19, hero: true, ph: 2.1 },
      { x: 356, y: 74, rx: 12, ry: 15, col: '#f2aa38', hi: '#fff0b3', glow: 'rgba(255,205,96,0.42)', ph: 3.0 },
      { x: 422, y: 68, rx: 12, ry: 15, col: '#e6493c', hi: '#ffb38a', glow: 'rgba(255,120,82,0.42)', ph: 4.1 }
    ];
    var jadeLantern = has('lantern_color');
    for (var li = 0; li < lanternSpecs.length; li++) {
      var ln = lanternSpecs[li];
      if (ln.hero) {
        drawPaperLantern(
          ctx, ln.x, ln.y, ln.rx, ln.ry,
          jadeLantern ? '#2ad49c' : '#e33b3b',
          jadeLantern ? '#b8ffe6' : '#ffbf8a',
          jadeLantern ? 'rgba(72, 240, 178, 0.50)' : 'rgba(255, 112, 76, 0.50)',
          t, ln.ph
        );
      } else {
        drawPaperLantern(ctx, ln.x, ln.y, ln.rx, ln.ry, ln.col, ln.hi, ln.glow, t, ln.ph);
      }
    }

    // 10. Hanging Market Sign [DIFF: market_sign at (298, 174)]
    ctx.strokeStyle = '#33242b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(240, 146); ctx.lineTo(240, 158);
    ctx.moveTo(356, 146); ctx.lineTo(356, 158);
    ctx.stroke();
    drawWoodSign(ctx, 298, 174, 152, 34, has('market_sign') ? 'LANTERN LANE' : 'NIGHT MARKET', {
      hanging: true,
      noShadow: true,
      boardCol: '#692a2e',
      boardDark: '#42191e',
      borderCol: '#f2bf57',
      textCol: '#fff3cf',
      nailCol: '#ffe28a',
      fontSize: 15
    });

    // 11. Center Cobblestone Cat [DIFF: market_cat at (288, 384)]
    if (!has('market_cat')) {
      drawCozyCat(ctx, 288, 388, 1.15, '#fff6e8', '#f09443', '#db463b');
    }

    // 12. Parked Vintage Bicycle [DIFF: red_bicycle at (472, 368)]
    (function drawBicycle() {
      var bx = 472, by = 374;
      var redBike = has('red_bicycle');
      var frameCol = redBike ? '#e63e4d' : '#3ec7b8';
      var fenderCol = redBike ? '#b52836' : '#248f85';

      ctx.save();
      ctx.translate(bx, by);
      // Ground shadow
      ctx.fillStyle = 'rgba(10, 8, 18, 0.42)';
      ctx.beginPath();
      ctx.ellipse(0, 22, 46, 7, 0, 0, TAU);
      ctx.fill();

      // Wheels (left = front, right = rear)
      var wheelXs = [-27, 27];
      for (var wi = 0; wi < 2; wi++) {
        var wx = wheelXs[wi];
        ctx.strokeStyle = '#1b1d26';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(wx, 4, 18, 0, TAU);
        ctx.stroke();
        ctx.strokeStyle = '#d9e3eb';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(wx, 4, 15, 0, TAU);
        ctx.stroke();
        // Spokes
        ctx.strokeStyle = 'rgba(220, 230, 240, 0.48)';
        ctx.lineWidth = 1;
        for (var sp = 0; sp < 4; sp++) {
          var a = sp * (PI / 4);
          ctx.beginPath();
          ctx.moveTo(wx - Math.cos(a) * 14, 4 - Math.sin(a) * 14);
          ctx.lineTo(wx + Math.cos(a) * 14, 4 + Math.sin(a) * 14);
          ctx.stroke();
        }
        // Fender arc
        ctx.strokeStyle = fenderCol;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(wx, 4, 20.5, -PI * 0.85, -PI * 0.15);
        ctx.stroke();
      }

      // Frame tubes
      ctx.strokeStyle = frameCol;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-27, 4);   ctx.lineTo(-16, -24); // front fork
      ctx.moveTo(-19, -17); ctx.lineTo(14, -17);  // top bar
      ctx.moveTo(-18, -14); ctx.lineTo(0, 5);     // down tube
      ctx.moveTo(0, 5);     ctx.lineTo(27, 4);    // chainstay
      ctx.moveTo(14, -17);  ctx.lineTo(27, 4);    // seatstay
      ctx.moveTo(0, 5);     ctx.lineTo(15, -22);  // seat tube
      ctx.stroke();

      // Handlebars & brown leather seat
      ctx.strokeStyle = '#d8dfe8';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(-16, -24);
      ctx.quadraticCurveTo(-15, -31, -8, -30);
      ctx.stroke();
      ctx.fillStyle = '#6e3d21';
      TL.roundRectPath(ctx, 8, -26, 15, 5, 2.5);
      ctx.fill();

      // Front wicker basket with warm flowers
      ctx.fillStyle = '#c48d4e';
      ctx.beginPath();
      ctx.moveTo(-36, -26);
      ctx.lineTo(-18, -26);
      ctx.lineTo(-21, -13);
      ctx.lineTo(-33, -13);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffd159';
      ctx.beginPath();
      ctx.arc(-31, -28, 4, 0, TAU);
      ctx.arc(-24, -29, 4.5, 0, TAU);
      ctx.fill();
      ctx.restore();
    })();
  }

  // ---------------------------------------------------------------------------
  // SCENE 2: SNOWPINE CAMP
  // ---------------------------------------------------------------------------
  function drawSnowpineCamp(ctx, has, t, cache) {
    // 1. Subarctic Twilight Sky
    ctx.fillStyle = linGrad(ctx, 0, 0, 0, 240, [
      [0, '#071226'],
      [0.45, '#102642'],
      [0.85, '#1f4463'],
      [1, '#315e7a']
    ]);
    ctx.fillRect(0, 0, W, 246);

    // 2. Stars
    for (var si = 0; si < cache.stars.length; si++) {
      var st = cache.stars[si];
      var tw = 0.5 + 0.5 * Math.sin(t * 1.9 + st.phase);
      ctx.globalAlpha = tw;
      ctx.fillStyle = st.tint;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. Northern Lights Aurora Ribbons [DIFF: aurora_color at (204, 74)]
    (function drawAurora() {
      var pinkAurora = has('aurora_color');
      var wave = Math.sin(t * 0.9) * 5;
      ctx.save();
      // Main left-center hero aurora ribbon centered near (204, 74)
      var gMain = linGrad(ctx, 90, 32, 260, 128, [
        [0, pinkAurora ? 'rgba(255, 118, 214, 0)' : 'rgba(72, 245, 186, 0)'],
        [0.35, pinkAurora ? 'rgba(255, 96, 198, 0.72)' : 'rgba(62, 242, 180, 0.72)'],
        [0.72, pinkAurora ? 'rgba(182, 102, 255, 0.42)' : 'rgba(46, 194, 224, 0.42)'],
        [1, pinkAurora ? 'rgba(160, 88, 240, 0)' : 'rgba(46, 180, 214, 0)']
      ]);
      ctx.fillStyle = gMain;
      ctx.beginPath();
      ctx.moveTo(78, 96);
      ctx.bezierCurveTo(144, 44 + wave, 224, 104 - wave, 314, 52);
      ctx.lineTo(314, 100);
      ctx.bezierCurveTo(226, 146 - wave, 146, 86 + wave, 78, 134);
      ctx.closePath();
      ctx.fill();

      // Secondary luminous fold inside main ribbon
      ctx.strokeStyle = pinkAurora ? 'rgba(255, 186, 238, 0.65)' : 'rgba(166, 255, 226, 0.65)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(92, 104);
      ctx.bezierCurveTo(154, 62 + wave, 218, 108 - wave, 298, 66);
      ctx.stroke();

      // Subtle constant distant aqua wisp far-right
      ctx.fillStyle = linGrad(ctx, 340, 42, 430, 110, [
        [0, 'rgba(92, 232, 212, 0)'],
        [0.5, 'rgba(92, 232, 212, 0.25)'],
        [1, 'rgba(92, 232, 212, 0)']
      ]);
      ctx.beginPath();
      ctx.moveTo(336, 76);
      ctx.quadraticCurveTo(394, 48 - wave * 0.5, 446, 78);
      ctx.lineTo(446, 106);
      ctx.quadraticCurveTo(394, 78 - wave * 0.5, 336, 104);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    })();

    // 4. Shooting Star [DIFF: shooting_star at (478, 66)]
    if (has('shooting_star')) {
      var sx = 478, sy = 66;
      ctx.save();
      ctx.strokeStyle = linGrad(ctx, sx + 28, sy - 16, sx - 16, sy + 10, [
        [0, 'rgba(255, 235, 145, 0)'],
        [0.65, 'rgba(255, 232, 135, 0.85)'],
        [1, '#ffffff']
      ]);
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx + 28, sy - 16);
      ctx.lineTo(sx - 12, sy + 7);
      ctx.stroke();
      ctx.fillStyle = '#fff5bd';
      drawStarPath(ctx, sx - 12, sy + 7, 11, 3.8, 4, 0.2);
      ctx.fill();
      ctx.restore();
    }

    // 5. Snowy Mountain Peaks
    var peaks = [
      { x0: -20, px: 96,  py: 124, x1: 230, dark: '#27435e', light: '#486c8c' },
      { x0: 145, px: 286, py: 108, x1: 432, dark: '#213a54', light: '#3f6282' },
      { x0: 332, px: 478, py: 118, x1: 620, dark: '#284561', light: '#4a7091' }
    ];
    for (var mi = 0; mi < peaks.length; mi++) {
      var pk = peaks[mi];
      ctx.fillStyle = pk.dark;
      ctx.beginPath();
      ctx.moveTo(pk.x0, 246);
      ctx.lineTo(pk.px, pk.py);
      ctx.lineTo(pk.x1, 246);
      ctx.closePath();
      ctx.fill();

      // Moonlit right slope
      ctx.fillStyle = pk.light;
      ctx.beginPath();
      ctx.moveTo(pk.px, pk.py);
      ctx.lineTo(pk.x1, 246);
      ctx.lineTo(pk.px + 12, 246);
      ctx.closePath();
      ctx.fill();

      // Snow cap
      ctx.fillStyle = '#e5f2fa';
      ctx.beginPath();
      ctx.moveTo(pk.px, pk.py);
      ctx.lineTo(pk.px + 34, pk.py + 36);
      ctx.lineTo(pk.px + 14, pk.py + 28);
      ctx.lineTo(pk.px, pk.py + 42);
      ctx.lineTo(pk.px - 18, pk.py + 30);
      ctx.lineTo(pk.px - 32, pk.py + 36);
      ctx.closePath();
      ctx.fill();
    }

    // 6. Distant Snowy Pine Forest Line
    for (var bp = 0; bp < cache.backPines.length; bp++) {
      var tr = cache.backPines[bp];
      drawPine(ctx, tr.x, tr.y, tr.w, tr.h, '#163547', '#224c61', tr.snow);
    }

    // 7. Rolling Snow Valley Ground
    ctx.fillStyle = linGrad(ctx, 0, 238, 0, H, [
      [0, '#c8dfee'],
      [0.42, '#e2f0f8'],
      [0.82, '#b9d4e6'],
      [1, '#9abbd1']
    ]);
    ctx.beginPath();
    ctx.moveTo(0, 246);
    ctx.quadraticCurveTo(170, 224, 330, 244);
    ctx.quadraticCurveTo(470, 258, W, 236);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Winding beaten snow path
    ctx.fillStyle = 'rgba(138, 174, 200, 0.42)';
    ctx.beginPath();
    ctx.moveTo(156, 318);
    ctx.quadraticCurveTo(222, 342, 214, H);
    ctx.lineTo(286, H);
    ctx.quadraticCurveTo(280, 344, 204, 318);
    ctx.closePath();
    ctx.fill();

    // 8. Frozen Lake on lower-right reflecting aurora & sky
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(478, 396, 134, 46, -0.06, 0, TAU);
    ctx.fillStyle = linGrad(ctx, 355, 354, 585, 438, [
      [0, '#4f8eb0'],
      [0.45, '#72b8d1'],
      [0.75, '#4684a6'],
      [1, '#316282']
    ]);
    ctx.fill();
    ctx.clip();
    // Ice sheen diagonals
    ctx.fillStyle = 'rgba(220, 248, 255, 0.25)';
    ctx.beginPath();
    ctx.moveTo(395, 350); ctx.lineTo(432, 350); ctx.lineTo(390, 444); ctx.lineTo(354, 444);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(476, 350); ctx.lineTo(496, 350); ctx.lineTo(454, 444); ctx.lineTo(434, 444);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Snowy lake shore rim
    ctx.strokeStyle = '#edf7fc';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(478, 396, 134, 46, -0.06, PI * 0.95, PI * 1.98);
    ctx.stroke();

    // 9. Prominent Mid-ground Pines + Hero Decorated Pine [DIFF: pine_star at (322, 204)]
    drawPine(ctx, 44, 286, 46, 94, '#183d4a', '#265c6b', 0.45);
    drawPine(ctx, 548, 294, 52, 102, '#183d4a', '#265c6b', 0.45);
    drawPine(ctx, 486, 276, 40, 82, '#1a4252', '#2b6373', 0.4);
    // Hero central pine tree (top around y=184, body centered y=224)
    drawPine(ctx, 322, 274, 56, 96, '#17424d', '#286470', 0.38);
    if (has('pine_star')) {
      // Bright golden star topper + festive ornaments right around (322, 204)
      ctx.fillStyle = '#ffe052';
      drawStarPath(ctx, 322, 178, 10, 4.5, 5);
      ctx.fill();
      ctx.strokeStyle = '#d98a1c';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      var orns = [
        [314, 198, '#ef476f'], [329, 202, '#ffd166'],
        [310, 218, '#ffd166'], [324, 215, '#ef476f'], [336, 222, '#4cc9f0'],
        [305, 238, '#ef476f'], [320, 236, '#ffd166'], [338, 240, '#ef476f']
      ];
      for (var oi = 0; oi < orns.length; oi++) {
        ctx.fillStyle = orns[oi][2];
        ctx.beginPath();
        ctx.arc(orns[oi][0], orns[oi][1], 3.5, 0, TAU);
        ctx.fill();
      }
    }

    // 10. Cozy Log Cabin [DIFF: chimney_smoke at (158, 174), cabin_window at (120, 274)]
    (function drawCabin() {
      // Shadow under cabin
      ctx.fillStyle = 'rgba(26, 52, 74, 0.25)';
      ctx.beginPath();
      ctx.ellipse(132, 316, 78, 12, 0, 0, TAU);
      ctx.fill();

      // Stone chimney on right roof slope (x=154..172)
      ctx.fillStyle = '#6c7382';
      ctx.fillRect(150, 194, 20, 38);
      ctx.fillStyle = '#4e5563';
      ctx.fillRect(148, 190, 24, 6);

      // Chimney smoke [DIFF: chimney_smoke at (158, 174)]
      if (!has('chimney_smoke')) {
        var drift = Math.sin(t * 1.4) * 2.5;
        ctx.fillStyle = 'rgba(240, 248, 255, 0.82)';
        ctx.beginPath();
        ctx.arc(158 + drift * 0.3, 182, 7.5, 0, TAU);
        ctx.arc(163 + drift * 0.6, 171, 9.5, 0, TAU);
        ctx.arc(172 + drift, 159, 11, 0, TAU);
        ctx.fill();
      }

      // Cabin log walls
      ctx.fillStyle = '#784829';
      ctx.fillRect(72, 242, 122, 72);
      // Horizontal log grooves
      ctx.strokeStyle = '#522e18';
      ctx.lineWidth = 1.8;
      for (var ly = 252; ly <= 312; ly += 10) {
        ctx.beginPath();
        ctx.moveTo(68, ly);
        ctx.lineTo(198, ly);
        ctx.stroke();
      }
      // Corner log ends
      ctx.fillStyle = '#99623b';
      for (var le = 247; le <= 307; le += 10) {
        ctx.beginPath();
        ctx.arc(71, le, 4, 0, TAU);
        ctx.arc(195, le, 4, 0, TAU);
        ctx.fill();
      }

      // Steep snow-laden gable roof
      ctx.fillStyle = '#472c22';
      ctx.beginPath();
      ctx.moveTo(58, 248);
      ctx.lineTo(133, 196);
      ctx.lineTo(208, 248);
      ctx.closePath();
      ctx.fill();
      // Thick pillowy snow blanket on roof
      ctx.fillStyle = '#eff7fc';
      ctx.beginPath();
      ctx.moveTo(54, 245);
      ctx.lineTo(133, 190);
      ctx.lineTo(212, 245);
      ctx.quadraticCurveTo(196, 256, 178, 246);
      ctx.quadraticCurveTo(156, 254, 133, 212);
      ctx.quadraticCurveTo(110, 254, 88, 246);
      ctx.quadraticCurveTo(70, 256, 54, 245);
      ctx.closePath();
      ctx.fill();

      // Wooden door (right side of cabin)
      ctx.fillStyle = '#57331d';
      TL.roundRectPath(ctx, 154, 268, 26, 46, 3);
      ctx.fill();
      ctx.fillStyle = '#f2c15a';
      ctx.beginPath();
      ctx.arc(174, 292, 2.2, 0, TAU);
      ctx.fill();

      // Cabin Window [DIFF: cabin_window at (120, 274)]
      var darkWin = has('cabin_window');
      var wx = 120, wy = 274;
      if (!darkWin) {
        ctx.fillStyle = 'rgba(255, 208, 96, 0.30)';
        ctx.beginPath();
        ctx.arc(wx, wy, 26, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = '#e8d7bc';
      ctx.fillRect(wx - 16, wy - 14, 32, 28);
      ctx.fillStyle = darkWin ? '#1b304a' : '#ffdb6b';
      ctx.fillRect(wx - 13, wy - 11, 26, 22);
      ctx.strokeStyle = '#5c3820';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wx, wy - 11); ctx.lineTo(wx, wy + 11);
      ctx.moveTo(wx - 13, wy); ctx.lineTo(wx + 13, wy);
      ctx.stroke();
      // Little snow sill
      ctx.fillStyle = '#f2f9fd';
      TL.roundRectPath(ctx, wx - 18, wy + 12, 36, 5, 2.5);
      ctx.fill();
    })();

    // 11. Iron Lantern Post [DIFF: lantern_post at (266, 294)]
    (function drawLanternPost() {
      var lx = 266, ly = 294;
      var blueFlame = has('lantern_post');
      var pulse = 0.88 + 0.12 * Math.sin(t * 2.4);
      // Warm or icy ground pool
      ctx.fillStyle = radGrad(ctx, lx, 342, 4, lx, 342, 44, [
        [0, blueFlame ? 'rgba(84, 224, 255, 0.34)' : 'rgba(255, 204, 96, 0.34)'],
        [1, 'rgba(255, 200, 90, 0)']
      ]);
      ctx.beginPath();
      ctx.ellipse(lx, 342, 42, 13, 0, 0, TAU);
      ctx.fill();

      // Iron pole
      ctx.fillStyle = '#253140';
      ctx.fillRect(lx - 3, ly + 8, 6, 48);
      ctx.fillRect(lx - 8, ly + 52, 16, 5);
      // Lantern glow halo
      ctx.fillStyle = radGrad(ctx, lx, ly - 4, 2, lx, ly - 4, 34, [
        [0, blueFlame ? 'rgba(130, 245, 255, ' + (0.68 * pulse).toFixed(3) + ')' : 'rgba(255, 226, 128, ' + (0.68 * pulse).toFixed(3) + ')'],
        [1, 'rgba(100, 220, 255, 0)']
      ]);
      ctx.beginPath();
      ctx.arc(lx, ly - 4, 34, 0, TAU);
      ctx.fill();
      // Glass housing
      ctx.fillStyle = blueFlame ? '#7cf2ff' : '#ffe278';
      ctx.beginPath();
      ctx.moveTo(lx - 9, ly - 14);
      ctx.lineTo(lx + 9, ly - 14);
      ctx.lineTo(lx + 6.5, ly + 7);
      ctx.lineTo(lx - 6.5, ly + 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1e2836';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Peaked iron cap
      ctx.fillStyle = '#253140';
      ctx.beginPath();
      ctx.moveTo(lx - 12, ly - 14);
      ctx.lineTo(lx, ly - 24);
      ctx.lineTo(lx + 12, ly - 14);
      ctx.closePath();
      ctx.fill();
    })();

    // 12. Snowman [DIFF: snowman_scarf at (404, 294)]
    (function drawSnowman() {
      var sx = 404, sy = 304;
      var greenScarf = has('snowman_scarf');
      var scarfCol = greenScarf ? '#29b86c' : '#db3b3b';
      var scarfShade = greenScarf ? '#1b824b' : '#a12323';

      // Snow shadow
      ctx.fillStyle = 'rgba(42, 74, 102, 0.24)';
      ctx.beginPath();
      ctx.ellipse(sx, sy + 28, 24, 6, 0, 0, TAU);
      ctx.fill();
      // Twig arms
      ctx.strokeStyle = '#5c3d28';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx - 13, sy - 6); ctx.lineTo(sx - 30, sy - 16);
      ctx.moveTo(sx - 23, sy - 12); ctx.lineTo(sx - 26, sy - 20);
      ctx.moveTo(sx + 13, sy - 6); ctx.lineTo(sx + 30, sy - 14);
      ctx.moveTo(sx + 23, sy - 11); ctx.lineTo(sx + 28, sy - 20);
      ctx.stroke();

      // 3 stacked snowballs
      ctx.fillStyle = '#f5fbff';
      ctx.strokeStyle = '#bdd6e6';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(sx, sy + 13, 18, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(sx, sy - 7, 13.5, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(sx, sy - 25, 10.5, 0, TAU); ctx.fill(); ctx.stroke();

      // Coal buttons
      ctx.fillStyle = '#242c38';
      ctx.beginPath();
      ctx.arc(sx, sy - 8, 2, 0, TAU);
      ctx.arc(sx, sy, 2, 0, TAU);
      ctx.arc(sx, sy + 9, 2, 0, TAU);
      ctx.fill();

      // Knit Scarf (prominently centered right near y=294!)
      ctx.fillStyle = scarfCol;
      TL.roundRectPath(ctx, sx - 13, sy - 17, 26, 7, 3.5);
      ctx.fill();
      // Fluttering scarf tail
      ctx.beginPath();
      ctx.moveTo(sx + 4, sy - 12);
      ctx.lineTo(sx + 18, sy - 5);
      ctx.lineTo(sx + 14, sy + 6);
      ctx.lineTo(sx + 3, sy - 3);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = scarfShade;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx - 6, sy - 17); ctx.lineTo(sx - 6, sy - 10);
      ctx.moveTo(sx + 2, sy - 17); ctx.lineTo(sx + 2, sy - 10);
      ctx.stroke();

      // Face: eyes & carrot nose
      ctx.fillStyle = '#1f2833';
      ctx.beginPath();
      ctx.arc(sx - 3.5, sy - 27, 1.6, 0, TAU);
      ctx.arc(sx + 3.5, sy - 27, 1.6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#f27c2c';
      ctx.beginPath();
      ctx.moveTo(sx, sy - 24.5);
      ctx.lineTo(sx + 11, sy - 22.5);
      ctx.lineTo(sx, sy - 21.5);
      ctx.closePath();
      ctx.fill();

      // Top hat with matching scarf band
      ctx.fillStyle = '#242c38';
      ctx.fillRect(sx - 13, sy - 35, 26, 3.5);
      ctx.fillRect(sx - 9, sy - 49, 18, 15);
      ctx.fillStyle = scarfCol;
      ctx.fillRect(sx - 9, sy - 38.5, 18, 3.5);
    })();

    // 13. Wooden Sled [DIFF: wooden_sled at (92, 378)]
    (function drawSled() {
      var sx = 92, sy = 382;
      var flipped = has('wooden_sled');
      ctx.save();
      ctx.translate(sx, sy);
      if (flipped) ctx.scale(-1, 1);
      // Snow shadow
      ctx.fillStyle = 'rgba(42, 74, 102, 0.24)';
      ctx.beginPath();
      ctx.ellipse(0, 12, 34, 6, 0, 0, TAU);
      ctx.fill();
      // Metal curved runner (curls UP on the front-right side)
      ctx.strokeStyle = '#3b4a5e';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-28, 10);
      ctx.lineTo(22, 10);
      ctx.bezierCurveTo(32, 10, 34, -4, 24, -8);
      ctx.stroke();
      // Vertical struts
      ctx.strokeStyle = '#5e351e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-18, 10); ctx.lineTo(-18, -1);
      ctx.moveTo(10, 10);  ctx.lineTo(10, -1);
      ctx.stroke();
      // Crimson wooden deck + slanted backrest on rear-left (clearly asymmetrical!)
      ctx.fillStyle = '#d1433b';
      TL.roundRectPath(ctx, -26, -6, 48, 7, 3);
      ctx.fill();
      // Upright curved backrest on rear-left
      ctx.fillStyle = '#a82c25';
      ctx.beginPath();
      ctx.moveTo(-24, -5);
      ctx.lineTo(-28, -22);
      ctx.lineTo(-16, -22);
      ctx.lineTo(-14, -5);
      ctx.closePath();
      ctx.fill();
      // Pull rope tied to front curl
      ctx.strokeStyle = '#e5be78';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(26, -6);
      ctx.quadraticCurveTo(36, 0, 34, 8);
      ctx.stroke();
      ctx.restore();
    })();

    // 14. Trailhead Sign [DIFF: camp_sign at (238, 392)]
    drawWoodSign(ctx, 238, 392, 96, 28, has('camp_sign') ? 'FROSTBAY' : 'SNOWPINE', {
      postH: 26,
      boardCol: '#694329',
      boardDark: '#472c1a',
      borderCol: '#29180d',
      textCol: '#f2f9ff',
      fontSize: 13
    });
    // Snow tuft resting on top edge of sign
    ctx.fillStyle = '#f2faff';
    ctx.beginPath();
    ctx.ellipse(222, 378, 18, 4, 0, 0, TAU);
    ctx.ellipse(258, 378, 14, 3.5, 0, 0, TAU);
    ctx.fill();

    // 15. Winter Fox beside Frozen Lake [DIFF: winter_fox at (498, 372)]
    if (!has('winter_fox')) {
      (function drawFox() {
        var fx = 498, fy = 374;
        ctx.save();
        ctx.translate(fx, fy);
        // Snow shadow
        ctx.fillStyle = 'rgba(34, 62, 86, 0.25)';
        ctx.beginPath();
        ctx.ellipse(2, 16, 20, 5, 0, 0, TAU);
        ctx.fill();
        // Bushy curled tail with white tip
        ctx.fillStyle = '#e66e2c';
        ctx.beginPath();
        ctx.moveTo(8, 10);
        ctx.bezierCurveTo(28, 12, 30, -6, 18, -8);
        ctx.bezierCurveTo(10, -8, 6, 2, 8, 10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fff9f0';
        ctx.beginPath();
        ctx.ellipse(22, -4, 6, 4.5, -0.5, 0, TAU);
        ctx.fill();
        // Sitting body
        ctx.fillStyle = '#e66e2c';
        ctx.beginPath();
        ctx.ellipse(0, 4, 12, 13, 0.1, 0, TAU);
        ctx.fill();
        // White fluffy chest
        ctx.fillStyle = '#fff9f0';
        ctx.beginPath();
        ctx.ellipse(-4, 6, 6, 9, 0.1, 0, TAU);
        ctx.fill();
        // Dark paws
        ctx.fillStyle = '#2d252b';
        ctx.fillRect(-9, 12, 4, 5);
        ctx.fillRect(-1, 12, 4, 5);
        // Pointy fox head
        ctx.fillStyle = '#eb7530';
        ctx.beginPath();
        ctx.moveTo(-16, -9);
        ctx.lineTo(-3, -18);
        ctx.lineTo(8, -11);
        ctx.lineTo(2, -3);
        ctx.lineTo(-12, -4);
        ctx.closePath();
        ctx.fill();
        // White cheek fur
        ctx.fillStyle = '#fff9f0';
        ctx.beginPath();
        ctx.moveTo(-15, -8);
        ctx.lineTo(-4, -8);
        ctx.lineTo(-3, -3);
        ctx.lineTo(-12, -4);
        ctx.closePath();
        ctx.fill();
        // Big triangular ears
        ctx.fillStyle = '#eb7530';
        ctx.beginPath();
        ctx.moveTo(-5, -15); ctx.lineTo(-7, -27); ctx.lineTo(1, -18);
        ctx.moveTo(2, -14);  ctx.lineTo(8, -26);  ctx.lineTo(9, -13);
        ctx.fill();
        ctx.fillStyle = '#2d252b';
        ctx.beginPath();
        ctx.arc(-15, -9, 2.2, 0, TAU);
        ctx.arc(-6, -11.5, 1.5, 0, TAU);
        ctx.fill();
        ctx.restore();
      })();
    }

    // 16. Gentle falling snow (identical on both sides)
    ctx.fillStyle = 'rgba(242, 250, 255, 0.72)';
    for (var fi = 0; fi < cache.flakes.length; fi++) {
      var fl = cache.flakes[fi];
      var fy2 = (fl.y + t * fl.speed) % H;
      var fx2 = fl.x + Math.sin(t * 1.1 + fl.phase) * fl.sway;
      ctx.beginPath();
      ctx.arc(fx2, fy2, fl.r, 0, TAU);
      ctx.fill();
    }
  }

  // ---------------------------------------------------------------------------
  // SCENE 3: CORAL REEF
  // ---------------------------------------------------------------------------
  function drawCoralReef(ctx, has, t, cache) {
    // 1. Underwater deep turquoise gradient
    ctx.fillStyle = linGrad(ctx, 0, 0, 0, H, [
      [0, '#1fa6b8'],
      [0.18, '#137994'],
      [0.58, '#0c4869'],
      [1, '#07243b']
    ]);
    ctx.fillRect(0, 0, W, H);

    // Shimmering water surface ribbon at very top
    ctx.fillStyle = 'rgba(182, 248, 255, 0.34)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, 20);
    for (var sx = W; sx >= 0; sx -= 32) {
      ctx.lineTo(sx, 18 + Math.sin(sx * 0.04 + t * 1.8) * 3.5);
    }
    ctx.closePath();
    ctx.fill();

    // 2. Angled Underwater Light Rays
    ctx.save();
    var rayDefs = [
      { x: 96,  wTop: 34, wBot: 96,  alpha: 0.14 },
      { x: 248, wTop: 46, wBot: 132, alpha: 0.18 },
      { x: 410, wTop: 38, wBot: 110, alpha: 0.14 }
    ];
    for (var ri = 0; ri < rayDefs.length; ri++) {
      var rd = rayDefs[ri];
      var shift = Math.sin(t * 0.7 + ri) * 6;
      ctx.fillStyle = linGrad(ctx, rd.x, 0, rd.x + 56, 360, [
        [0, 'rgba(195, 252, 255, ' + rd.alpha + ')'],
        [0.65, 'rgba(130, 236, 248, ' + (rd.alpha * 0.4).toFixed(3) + ')'],
        [1, 'rgba(110, 224, 240, 0)']
      ]);
      ctx.beginPath();
      ctx.moveTo(rd.x + shift, 0);
      ctx.lineTo(rd.x + rd.wTop + shift, 0);
      ctx.lineTo(rd.x + rd.wBot + 65 + shift, 380);
      ctx.lineTo(rd.x + 25 + shift, 380);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Distant tiny fish shoal silhouettes
    ctx.fillStyle = 'rgba(11, 56, 82, 0.42)';
    for (var df = 0; df < cache.distantFish.length; df++) {
      var f = cache.distantFish[df];
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.scale(f.s, f.s);
      ctx.beginPath();
      ctx.ellipse(0, 0, 7, 3.2, 0, 0, TAU);
      ctx.moveTo(-6, 0); ctx.lineTo(-11, -3.5); ctx.lineTo(-11, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 3. Distant Coral Reef Silhouette Ridges
    ctx.fillStyle = '#0b3854';
    ctx.beginPath();
    ctx.moveTo(0, 360);
    ctx.lineTo(0, 260);
    ctx.quadraticCurveTo(80, 226, 165, 268);
    ctx.quadraticCurveTo(240, 244, 324, 294);
    ctx.quadraticCurveTo(430, 254, 520, 272);
    ctx.lineTo(W, 248);
    ctx.lineTo(W, 360);
    ctx.closePath();
    ctx.fill();

    // 4. Swaying Kelp & Seaweed Fronds (left and right clusters)
    function drawKelp(kx, ky, h, blades, colA, colB) {
      for (var b = 0; b < blades; b++) {
        var bx = kx + (b - (blades - 1) * 0.5) * 12;
        var bh = h * (0.78 + (b % 2) * 0.24);
        var sway = Math.sin(t * 1.4 + b * 0.9 + kx * 0.02) * 6;
        ctx.strokeStyle = (b % 2 === 0) ? colA : colB;
        ctx.lineWidth = 6.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx, ky);
        ctx.bezierCurveTo(bx - 10 + sway * 0.5, ky - bh * 0.35, bx + 12 + sway, ky - bh * 0.7, bx + sway, ky - bh);
        ctx.stroke();
      }
    }
    drawKelp(26, 360, 126, 3, '#1e8a70', '#2eab88');
    drawKelp(446, 354, 114, 3, '#1b7a68', '#2a9c80');
    drawKelp(564, 364, 152, 4, '#1b8269', '#2fa886');

    // 5. Sandy Ocean Floor
    ctx.fillStyle = linGrad(ctx, 0, 336, 0, H, [
      [0, '#e8ca89'],
      [0.45, '#d6b06b'],
      [1, '#b58a48']
    ]);
    ctx.beginPath();
    ctx.moveTo(0, 354);
    ctx.quadraticCurveTo(155, 326, 310, 348);
    ctx.quadraticCurveTo(465, 366, W, 340);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Sand ripples & speckles
    for (var sp = 0; sp < cache.speckles.length; sp++) {
      var sk = cache.speckles[sp];
      ctx.fillStyle = sk.col;
      ctx.beginPath();
      ctx.arc(sk.x, sk.y, sk.r, 0, TAU);
      ctx.fill();
    }

    // 6. Left Rocky Coral Shelf & Hero Branching Coral [DIFF: big_coral at (78, 256)]
    ctx.fillStyle = '#2c4c63';
    ctx.beginPath();
    ctx.moveTo(0, 366);
    ctx.lineTo(0, 294);
    ctx.quadraticCurveTo(96, 276, 174, 316);
    ctx.quadraticCurveTo(234, 312, 254, 354);
    ctx.lineTo(0, 366);
    ctx.closePath();
    ctx.fill();

    // Small teal brain coral on shelf
    ctx.fillStyle = '#3dc2b4';
    ctx.beginPath();
    ctx.arc(138, 304, 19, PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1e7872';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(138, 302, 12, PI + 0.3, -0.3);
    ctx.stroke();

    // Hero Branching Staghorn Coral [DIFF: big_coral at (78, 256)]
    (function drawStaghorn() {
      var yellowCoral = has('big_coral');
      var mainCol = yellowCoral ? '#f7d244' : '#eb5484';
      var hiCol = yellowCoral ? '#fff1a3' : '#ff99b8';
      ctx.save();
      ctx.strokeStyle = mainCol;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      var branches = [
        { x0: 78, y0: 294, cx: 74, cy: 256, x1: 78, y1: 220, w: 12 },
        { x0: 76, y0: 274, cx: 54, cy: 258, x1: 46, y1: 234, w: 10 },
        { x0: 80, y0: 270, cx: 102, cy: 256, x1: 108, y1: 232, w: 10 },
        { x0: 60, y0: 256, cx: 48, cy: 244, x1: 58, y1: 224, w: 8 },
        { x0: 96, y0: 254, cx: 102, cy: 238, x1: 92, y1: 222, w: 8 }
      ];
      for (var bi = 0; bi < branches.length; bi++) {
        var br = branches[bi];
        ctx.lineWidth = br.w;
        ctx.beginPath();
        ctx.moveTo(br.x0, br.y0);
        ctx.quadraticCurveTo(br.cx, br.cy, br.x1, br.y1);
        ctx.stroke();
      }
      // Bright coral tips
      ctx.fillStyle = hiCol;
      var tips = [[78, 220], [46, 234], [108, 232], [58, 224], [92, 222]];
      for (var ti = 0; ti < tips.length; ti++) {
        ctx.beginPath();
        ctx.arc(tips[ti][0], tips[ti][1], 4, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    })();

    // 7. Right Reef Shelf & Crimson Sea-Fan [DIFF: red_seafan at (526, 266)]
    ctx.fillStyle = '#294861';
    ctx.beginPath();
    ctx.moveTo(462, 356);
    ctx.quadraticCurveTo(518, 302, W, 306);
    ctx.lineTo(W, 362);
    ctx.closePath();
    ctx.fill();

    if (!has('red_seafan')) {
      (function drawSeaFan() {
        var fx = 526, fy = 308;
        ctx.save();
        ctx.strokeStyle = '#e84a5f';
        ctx.lineCap = 'round';
        var rays = [-0.85, -0.52, -0.18, 0.16, 0.5, 0.84];
        for (var r = 0; r < rays.length; r++) {
          var a = -PI * 0.5 + rays[r];
          var len = 46 + (r % 2) * 10;
          var ex = fx + Math.cos(a) * len;
          var ey = fy + Math.sin(a) * len;
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          // Little forks
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(fx + Math.cos(a) * len * 0.62, fy + Math.sin(a) * len * 0.62);
          ctx.lineTo(fx + Math.cos(a - 0.25) * len * 0.92, fy + Math.sin(a - 0.25) * len * 0.92);
          ctx.moveTo(fx + Math.cos(a) * len * 0.62, fy + Math.sin(a) * len * 0.62);
          ctx.lineTo(fx + Math.cos(a + 0.25) * len * 0.92, fy + Math.sin(a + 0.25) * len * 0.92);
          ctx.stroke();
        }
        // Web cross-veins
        ctx.strokeStyle = 'rgba(255, 168, 178, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(fx, fy, 26, -PI * 0.82, -PI * 0.18);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(fx, fy, 40, -PI * 0.8, -PI * 0.2);
        ctx.stroke();
        ctx.restore();
      })();
    }

    // 8. Sea Turtle [DIFF: sea_turtle at (134, 112)]
    (function drawSeaTurtle() {
      var tx = 134, ty = 112 + Math.sin(t * 1.5) * 2.2;
      var flipped = has('sea_turtle');
      ctx.save();
      ctx.translate(tx, ty);
      if (flipped) ctx.scale(-1, 1);

      // Back flipper
      ctx.fillStyle = '#3f9970';
      ctx.beginPath();
      ctx.ellipse(-26, 8, 12, 5.5, -0.45, 0, TAU);
      ctx.fill();
      // Front swimming flipper
      ctx.fillStyle = '#4fb887';
      ctx.beginPath();
      ctx.ellipse(8, 14, 15, 7, 0.55, 0, TAU);
      ctx.fill();
      // Head extending forward-right
      ctx.fillStyle = '#57c290';
      ctx.beginPath();
      ctx.ellipse(30, -2, 11, 7.5, -0.1, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#182b29';
      ctx.beginPath();
      ctx.arc(33, -4, 2, 0, TAU);
      ctx.fill();
      // Domed shell
      ctx.fillStyle = '#2d7558';
      ctx.beginPath();
      ctx.ellipse(0, -1, 25, 15, -0.05, 0, TAU);
      ctx.fill();
      // Patterned shell scutes
      ctx.fillStyle = '#52b886';
      ctx.beginPath();
      ctx.ellipse(-9, -4, 7, 5, 0, 0, TAU);
      ctx.ellipse(6, -5, 8, 5.5, 0, 0, TAU);
      ctx.ellipse(0, 5, 10, 4.5, 0, 0, TAU);
      ctx.fill();
      // Shell golden rim
      ctx.strokeStyle = '#d9d48b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 1, 24, 13, -0.05, 0.15, PI - 0.15);
      ctx.stroke();
      ctx.restore();
    })();

    // 9. Translucent Glowing Jellyfish [DIFF: jellyfish_color at (472, 112)]
    (function drawJellyfish() {
      var jx = 472, jy = 104 + Math.sin(t * 1.7 + 1) * 3;
      var goldJelly = has('jellyfish_color');
      var bellCol = goldJelly ? '#ffd84d' : '#ff7ab8';
      var bellHi = goldJelly ? '#fff4b3' : '#ffcce5';
      var glowCol = goldJelly ? 'rgba(255, 218, 88, 0.34)' : 'rgba(255, 128, 192, 0.34)';

      ctx.save();
      ctx.translate(jx, jy);
      // Bioluminescent halo
      ctx.fillStyle = radGrad(ctx, 0, 0, 4, 0, 0, 44, [
        [0, glowCol],
        [1, 'rgba(255, 180, 220, 0)']
      ]);
      ctx.beginPath();
      ctx.arc(0, 4, 44, 0, TAU);
      ctx.fill();

      // Trailing tentacles
      ctx.strokeStyle = bellHi;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      for (var ti = -2; ti <= 2; ti++) {
        var tx0 = ti * 6;
        var wave = Math.sin(t * 2.2 + ti) * 4;
        ctx.beginPath();
        ctx.moveTo(tx0, 4);
        ctx.bezierCurveTo(tx0 - 4 + wave, 18, tx0 + 5 - wave, 28, tx0 + wave * 0.5, 38 - Math.abs(ti) * 3);
        ctx.stroke();
      }

      // Bell dome
      ctx.fillStyle = linGrad(ctx, 0, -22, 0, 8, [[0, bellHi], [0.65, bellCol], [1, bellCol]]);
      ctx.beginPath();
      ctx.arc(0, 4, 21, PI, 0);
      ctx.quadraticCurveTo(10, 9, 0, 5);
      ctx.quadraticCurveTo(-10, 9, -21, 4);
      ctx.closePath();
      ctx.fill();

      // Decorative translucent dots on bell
      ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
      ctx.beginPath();
      ctx.arc(-7, -7, 3, 0, TAU);
      ctx.arc(5, -10, 2.5, 0, TAU);
      ctx.arc(8, -2, 2, 0, TAU);
      ctx.fill();
      ctx.restore();
    })();

    // 10. Clownfish School [DIFF: extra_clownfish at (312, 158)]
    function drawClownfish(fx, fy, sc, dir) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(sc * (dir || 1), sc);
      // Tail fin
      ctx.fillStyle = '#f56e28';
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(-22, -8);
      ctx.lineTo(-20, 0);
      ctx.lineTo(-22, 8);
      ctx.closePath();
      ctx.fill();
      // Top & bottom fins
      ctx.beginPath();
      ctx.ellipse(-2, -9, 7, 4, -0.2, 0, TAU);
      ctx.ellipse(-2, 9, 5, 3, 0.2, 0, TAU);
      ctx.fill();
      // Body
      ctx.fillStyle = '#ff7b29';
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 9.5, 0, 0, TAU);
      ctx.fill();
      // Crisp white stripes with dark outline
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 9.5, 0, 0, TAU);
      ctx.clip();
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#241a18';
      ctx.lineWidth = 1.4;
      ctx.fillRect(-9, -11, 5, 22); ctx.strokeRect(-9, -11, 5, 22);
      ctx.fillRect(2, -11, 5, 22);  ctx.strokeRect(2, -11, 5, 22);
      ctx.restore();
      // Eye
      ctx.fillStyle = '#18181f';
      ctx.beginPath();
      ctx.arc(9.5, -2, 2, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(10, -2.5, 0.7, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    drawClownfish(264, 134, 0.92, 1);
    drawClownfish(344, 126, 0.85, 1);
    drawClownfish(284, 196, 0.86, 1);
    if (has('extra_clownfish')) {
      drawClownfish(312, 158, 1.05, 1);
    }

    // 11. Cute Octopus on Coral Shelf [DIFF: octopus_color at (204, 252)]
    (function drawOctopus() {
      var ox = 204, oy = 252;
      var orangeOcto = has('octopus_color');
      var bodyCol = orangeOcto ? '#f77339' : '#9b62d9';
      var shadeCol = orangeOcto ? '#c74c1c' : '#6c3ca6';
      var spotCol = orangeOcto ? '#ffd18c' : '#d6b8ff';

      ctx.save();
      ctx.translate(ox, oy);
      // Curled tentacles
      ctx.strokeStyle = bodyCol;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      var tents = [
        [-12, 8, -24, 18, -28, 10],
        [-6, 10, -16, 26, -8, 28],
        [4, 10, 12, 26, 4, 29],
        [12, 8, 26, 20, 28, 10]
      ];
      for (var ti = 0; ti < tents.length; ti++) {
        var tn = tents[ti];
        ctx.beginPath();
        ctx.moveTo(tn[0], tn[1]);
        ctx.quadraticCurveTo(tn[2], tn[3], tn[4], tn[5]);
        ctx.stroke();
      }
      // Bulbous head
      ctx.fillStyle = linGrad(ctx, -12, -20, 14, 14, [[0, bodyCol], [1, shadeCol]]);
      ctx.beginPath();
      ctx.ellipse(0, -4, 17, 16, 0, 0, TAU);
      ctx.fill();
      // Cute head spots
      ctx.fillStyle = spotCol;
      ctx.beginPath();
      ctx.arc(-7, -11, 3, 0, TAU);
      ctx.arc(6, -12, 2.4, 0, TAU);
      ctx.fill();
      // Big expressive eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-6, -1, 4.2, 0, TAU);
      ctx.arc(6, -1, 4.2, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#181826';
      ctx.beginPath();
      ctx.arc(-5.5, -1, 2.2, 0, TAU);
      ctx.arc(6.5, -1, 2.2, 0, TAU);
      ctx.fill();
      // Happy smile
      ctx.strokeStyle = '#381e4a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 4, 4, 0.2, PI - 0.2);
      ctx.stroke();
      ctx.restore();
    })();

    // 12. Blue Angelfish [DIFF: blue_angelfish at (386, 222)]
    if (has('blue_angelfish')) {
      (function drawAngelfish() {
        var ax = 386, ay = 222;
        ctx.save();
        ctx.translate(ax, ay);
        // Swept royal-blue diamond body
        ctx.fillStyle = '#2da8ff';
        ctx.beginPath();
        ctx.moveTo(-20, 0);
        ctx.lineTo(-4, -18);
        ctx.lineTo(14, -6);
        ctx.lineTo(18, 0);
        ctx.lineTo(14, 6);
        ctx.lineTo(-4, 18);
        ctx.closePath();
        ctx.fill();
        // Bright yellow tail & vertical stripes
        ctx.fillStyle = '#ffe047';
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(24, -8);
        ctx.lineTo(24, 8);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#ffe047';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-4, -13); ctx.lineTo(-4, 13);
        ctx.moveTo(5, -9);   ctx.lineTo(5, 9);
        ctx.stroke();
        // Eye
        ctx.fillStyle = '#141a2b';
        ctx.beginPath();
        ctx.arc(-11, -2, 2.2, 0, TAU);
        ctx.fill();
        ctx.restore();
      })();
    }

    // 13. Sunken Treasure Chest [DIFF: treasure_chest at (152, 374)]
    (function drawChest() {
      var cx = 152, cy = 382;
      var closed = has('treasure_chest');
      ctx.save();
      ctx.translate(cx, cy);
      // Sand shadow
      ctx.fillStyle = 'rgba(72, 48, 22, 0.34)';
      ctx.beginPath();
      ctx.ellipse(0, 18, 40, 7, 0, 0, TAU);
      ctx.fill();

      if (!closed) {
        // Golden treasure glow behind open lid
        ctx.fillStyle = radGrad(ctx, 0, -14, 4, 0, -14, 42, [
          [0, 'rgba(255, 228, 92, 0.65)'],
          [1, 'rgba(255, 210, 64, 0)']
        ]);
        ctx.beginPath();
        ctx.arc(0, -14, 42, 0, TAU);
        ctx.fill();
        // Open curved lid tilted back
        ctx.fillStyle = '#693c1e';
        TL.roundRectPath(ctx, -31, -34, 62, 20, 6);
        ctx.fill();
        ctx.strokeStyle = '#d9a43b';
        ctx.lineWidth = 2.6;
        ctx.stroke();
        // Heap of shiny gold coins + ruby gem
        var coins = [
          [-20, -12], [-10, -16], [0, -18], [10, -16], [20, -12],
          [-14, -9], [-4, -12], [6, -12], [16, -9]
        ];
        for (var ci = 0; ci < coins.length; ci++) {
          ctx.fillStyle = (ci % 2 === 0) ? '#ffe052' : '#f2b82e';
          ctx.beginPath();
          ctx.arc(coins[ci][0], coins[ci][1], 6, 0, TAU);
          ctx.fill();
        }
        // Gleaming red ruby gem
        ctx.fillStyle = '#ff385c';
        ctx.beginPath();
        ctx.moveTo(0, -24); ctx.lineTo(6, -18); ctx.lineTo(0, -12); ctx.lineTo(-6, -18);
        ctx.closePath();
        ctx.fill();
      } else {
        // Closed curved wooden lid resting tightly on chest
        ctx.fillStyle = '#7c4824';
        ctx.beginPath();
        ctx.moveTo(-32, -10);
        ctx.quadraticCurveTo(0, -28, 32, -10);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#d9a43b';
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }

      // Chest lower wooden box
      ctx.fillStyle = linGrad(ctx, 0, -10, 0, 18, [[0, '#8f552c'], [1, '#5e3418']]);
      TL.roundRectPath(ctx, -32, -10, 64, 28, 4);
      ctx.fill();
      // Brass bands & border
      ctx.strokeStyle = '#d9a43b';
      ctx.lineWidth = 3;
      ctx.strokeRect(-32, -10, 64, 28);
      ctx.fillStyle = '#d9a43b';
      ctx.fillRect(-16, -10, 5, 28);
      ctx.fillRect(11, -10, 5, 28);
      // Lock plate / padlock
      ctx.fillStyle = closed ? '#ffd859' : '#b88628';
      TL.roundRectPath(ctx, -6, -11, 12, 13, 3);
      ctx.fill();
      ctx.fillStyle = '#332010';
      ctx.beginPath();
      ctx.arc(0, -5, 2.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    })();

    // 14. Driftwood Sign [DIFF: reef_sign at (332, 368)]
    drawWoodSign(ctx, 332, 368, 82, 28, has('reef_sign') ? 'COVE' : 'REEF', {
      singlePost: true,
      postH: 26,
      boardCol: '#8a7a68',
      boardDark: '#635648',
      borderCol: '#3d342b',
      postCol: '#594d40',
      textCol: '#f5f2e6',
      fontSize: 14
    });

    // Small seashells on sand
    ctx.fillStyle = '#f7e5cf';
    ctx.beginPath();
    ctx.arc(412, 404, 6, PI, 0);
    ctx.arc(246, 408, 5, PI, 0);
    ctx.fill();

    // 15. Starfish on Lower-Right Sand [DIFF: missing_starfish at (472, 392)]
    if (!has('missing_starfish')) {
      ctx.save();
      ctx.fillStyle = 'rgba(84, 56, 22, 0.28)';
      drawStarPath(ctx, 474, 395, 20, 8.5, 5, -0.3);
      ctx.fill();
      ctx.fillStyle = '#f25c4b';
      drawStarPath(ctx, 472, 392, 20, 8.5, 5, -0.3);
      ctx.fill();
      ctx.strokeStyle = '#b53428';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Textured dots along starfish arms
      ctx.fillStyle = '#ffd1a3';
      ctx.beginPath();
      ctx.arc(472, 392, 2.5, 0, TAU);
      for (var sa = 0; sa < 5; sa++) {
        var ang = -0.3 + sa * (TAU / 5);
        ctx.arc(472 + Math.cos(ang) * 9, 392 + Math.sin(ang) * 9, 1.8, 0, TAU);
      }
      ctx.fill();
      ctx.restore();
    }

    // 16. Rising Ambient Pearl Bubbles (identical on both sides)
    for (var bi2 = 0; bi2 < cache.bubbles.length; bi2++) {
      var bb = cache.bubbles[bi2];
      var by2 = H - 30 - ((H - bb.y + t * bb.speed) % (H - 52));
      var bx2 = bb.x + Math.sin(t * 1.6 + bb.phase) * 3.5;
      ctx.strokeStyle = 'rgba(210, 250, 255, 0.52)';
      ctx.fillStyle = 'rgba(200, 248, 255, 0.14)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(bx2, by2, bb.r, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(bx2 - bb.r * 0.3, by2 - bb.r * 0.3, bb.r * 0.28, 0, TAU);
      ctx.fill();
    }
  }

  // ---------------------------------------------------------------------------
  // SCENE 4: AUTUMN ORCHARD
  // ---------------------------------------------------------------------------
  function drawAutumnOrchard(ctx, has, t, cache) {
    // 1. Warm Sunset Sky
    ctx.fillStyle = linGrad(ctx, 0, 0, 0, 232, [
      [0, '#3a2d59'],
      [0.34, '#85455e'],
      [0.68, '#d96e52'],
      [0.92, '#f7b665'],
      [1, '#ffe49e']
    ]);
    ctx.fillRect(0, 0, W, 236);

    // Low setting sun behind far hills
    ctx.fillStyle = radGrad(ctx, 298, 204, 12, 298, 204, 92, [
      [0, 'rgba(255, 244, 178, 0.72)'],
      [0.45, 'rgba(255, 192, 108, 0.28)'],
      [1, 'rgba(255, 160, 88, 0)']
    ]);
    ctx.beginPath();
    ctx.arc(298, 204, 92, 0, TAU);
    ctx.fill();

    // Warm sunset clouds
    drawCloud(ctx, 94, 58, 0.92, '#ffe4bd', '#d97c66', 0.86);
    drawCloud(ctx, 356, 54, 0.86, '#ffebd1', '#d47964', 0.82);
    drawCloud(ctx, 544, 66, 0.72, '#ffe0b8', '#c96f5f', 0.8);

    // 2. Migrating Autumn Bird V-Flock [DIFF: goose_flock at (176, 74)]
    if (!has('goose_flock')) {
      var wFlap = Math.sin(t * 2.4) * 1.8;
      drawBird(ctx, 154, 72, 9.5, '#33223b', wFlap);
      drawBird(ctx, 174, 62, 10.5, '#33223b', -wFlap * 0.7);
      drawBird(ctx, 194, 73, 9.5, '#33223b', wFlap * 0.8);
      drawBird(ctx, 176, 86, 8.5, '#33223b', -wFlap * 0.6);
    }

    // 3. Rolling Autumn Hills
    // Far dusky purple-ochre ridge
    ctx.fillStyle = linGrad(ctx, 0, 166, 0, 250, [[0, '#8f4d4b'], [1, '#b86848']]);
    ctx.beginPath();
    ctx.moveTo(0, 254);
    ctx.lineTo(0, 208);
    ctx.quadraticCurveTo(130, 166, 268, 204);
    ctx.quadraticCurveTo(426, 152, W, 198);
    ctx.lineTo(W, 254);
    ctx.closePath();
    ctx.fill();

    // Mid golden-amber hill (supports farmhouse & windmill)
    ctx.fillStyle = linGrad(ctx, 0, 198, 0, 310, [[0, '#d48c3f'], [1, '#a8692c']]);
    ctx.beginPath();
    ctx.moveTo(0, 312);
    ctx.lineTo(0, 240);
    ctx.quadraticCurveTo(174, 212, 322, 224);
    ctx.quadraticCurveTo(466, 198, W, 232);
    ctx.lineTo(W, 312);
    ctx.closePath();
    ctx.fill();

    // 4. Hilltop Wooden Windmill [DIFF: windmill_blades at (474, 122)]
    (function drawWindmill() {
      var hx = 474, hy = 122;
      // Tapered wooden tower base
      ctx.fillStyle = linGrad(ctx, hx - 22, hy, hx + 22, hy, [[0, '#8c5a37'], [0.55, '#b37949'], [1, '#694024']]);
      ctx.beginPath();
      ctx.moveTo(hx - 14, hy + 4);
      ctx.lineTo(hx + 14, hy + 4);
      ctx.lineTo(hx + 24, 214);
      ctx.lineTo(hx - 24, 214);
      ctx.closePath();
      ctx.fill();
      // Tower roof cap & tiny windows
      ctx.fillStyle = '#4f3328';
      ctx.beginPath();
      ctx.arc(hx, hy + 4, 15, PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffe182';
      ctx.fillRect(hx - 4, hy + 34, 8, 12);
      ctx.fillStyle = '#472a19';
      TL.roundRectPath(ctx, hx - 7, 194, 14, 20, 4);
      ctx.fill();

      // 4 Lattice Sails (upright + vs 45-degree rotated x)
      var baseAng = has('windmill_blades') ? (PI * 0.25) : 0;
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(baseAng);
      for (var bi = 0; bi < 4; bi++) {
        ctx.save();
        ctx.rotate(bi * (PI * 0.5));
        // Main wooden spar
        ctx.strokeStyle = '#3b2416';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -40);
        ctx.stroke();
        // Cream lattice sail rectangle
        ctx.fillStyle = 'rgba(250, 236, 204, 0.88)';
        ctx.fillRect(2, -38, 11, 29);
        ctx.strokeStyle = '#5c3b24';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(2, -38, 11, 29);
        ctx.beginPath();
        ctx.moveTo(2, -28); ctx.lineTo(13, -28);
        ctx.moveTo(2, -19); ctx.lineTo(13, -19);
        ctx.stroke();
        ctx.restore();
      }
      // Hub bolt
      ctx.fillStyle = '#402617';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#f2c15a';
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    })();

    // 5. Hilltop Farmhouse / Barn [DIFF: farmhouse_color at (306, 192)]
    (function drawFarmhouse() {
      var bx = 306, by = 224;
      var blueBarn = has('farmhouse_color');
      var wallCol = blueBarn ? '#347494' : '#bd3e35';
      var wallShade = blueBarn ? '#22536b' : '#8c2822';

      // Silo beside barn
      ctx.fillStyle = '#d9cbb4';
      ctx.fillRect(bx + 36, by - 58, 22, 58);
      ctx.fillStyle = '#6e7b8a';
      ctx.beginPath();
      ctx.arc(bx + 47, by - 58, 11, PI, 0);
      ctx.fill();

      // Main barn body
      ctx.fillStyle = wallCol;
      ctx.beginPath();
      ctx.moveTo(bx - 38, by);
      ctx.lineTo(bx - 38, by - 36);
      ctx.lineTo(bx - 26, by - 58);
      ctx.lineTo(bx, by - 68);
      ctx.lineTo(bx + 26, by - 58);
      ctx.lineTo(bx + 38, by - 36);
      ctx.lineTo(bx + 38, by);
      ctx.closePath();
      ctx.fill();
      // Right shade
      ctx.fillStyle = wallShade;
      ctx.fillRect(bx + 24, by - 36, 14, 36);

      // Gambrel roof eaves
      ctx.strokeStyle = '#333d4d';
      ctx.lineWidth = 4.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(bx - 42, by - 34);
      ctx.lineTo(bx - 27, by - 59);
      ctx.lineTo(bx, by - 70);
      ctx.lineTo(bx + 27, by - 59);
      ctx.lineTo(bx + 42, by - 34);
      ctx.stroke();

      // White cross-braced barn doors & loft window
      ctx.fillStyle = '#5e2b20';
      ctx.fillRect(bx - 14, by - 26, 28, 26);
      ctx.strokeStyle = '#f7efe0';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(bx - 14, by - 26, 28, 26);
      ctx.beginPath();
      ctx.moveTo(bx - 14, by - 26); ctx.lineTo(bx + 14, by);
      ctx.moveTo(bx + 14, by - 26); ctx.lineTo(bx - 14, by);
      ctx.stroke();
      // Glowing upper loft window
      ctx.fillStyle = '#ffe078';
      ctx.fillRect(bx - 8, by - 52, 16, 14);
      ctx.strokeStyle = '#f7efe0';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(bx - 8, by - 52, 16, 14);
    })();

    // 6. Foreground Orchard Meadow & Winding Dirt Lane
    ctx.fillStyle = linGrad(ctx, 0, 276, 0, H, [
      [0, '#c48d39'],
      [0.45, '#b57b2f'],
      [1, '#855720']
    ]);
    ctx.beginPath();
    ctx.moveTo(0, 286);
    ctx.quadraticCurveTo(186, 264, 344, 284);
    ctx.quadraticCurveTo(486, 298, W, 276);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Dirt harvest lane curving toward bottom-right
    ctx.fillStyle = linGrad(ctx, 290, 280, 380, H, [[0, '#c99e69'], [1, '#a67a48']]);
    ctx.beginPath();
    ctx.moveTo(292, 280);
    ctx.quadraticCurveTo(324, 344, 296, H);
    ctx.lineTo(432, H);
    ctx.quadraticCurveTo(378, 344, 326, 280);
    ctx.closePath();
    ctx.fill();

    // Meadow grass tufts
    for (var gi = 0; gi < cache.tufts.length; gi++) {
      var gt = cache.tufts[gi];
      ctx.strokeStyle = gt.col;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gt.x, gt.y);
      ctx.lineTo(gt.x - 2.5, gt.y - gt.h);
      ctx.moveTo(gt.x, gt.y);
      ctx.lineTo(gt.x + 2.5, gt.y - gt.h * 0.85);
      ctx.stroke();
    }

    // 7. Split-Rail White Wooden Fence + Fence Crow [DIFF: fence_crow at (212, 266)]
    (function drawFence() {
      var postXs = [154, 184, 212, 242, 272, 344, 376];
      // Horizontal rails (left span & right span)
      ctx.fillStyle = '#efe5d1';
      ctx.strokeStyle = '#9e8e75';
      ctx.lineWidth = 1;
      ctx.fillRect(150, 278, 126, 5); ctx.strokeRect(150, 278, 126, 5);
      ctx.fillRect(150, 290, 126, 5); ctx.strokeRect(150, 290, 126, 5);
      ctx.fillRect(340, 278, 42, 5);  ctx.strokeRect(340, 278, 42, 5);
      ctx.fillRect(340, 290, 42, 5);  ctx.strokeRect(340, 290, 42, 5);

      for (var p = 0; p < postXs.length; p++) {
        var px = postXs[p];
        ctx.fillStyle = '#f7efe0';
        TL.roundRectPath(ctx, px - 4, 270, 8, 32, 2);
        ctx.fill();
        ctx.strokeStyle = '#9e8e75';
        ctx.stroke();
      }

      // Perched Glossy Black Crow on fence post at (212, 266)
      if (has('fence_crow')) {
        var cx = 212, cy = 266;
        ctx.save();
        ctx.translate(cx, cy);
        // Tail feathers
        ctx.fillStyle = '#1b1d29';
        ctx.beginPath();
        ctx.moveTo(6, -1); ctx.lineTo(18, 4); ctx.lineTo(15, 8); ctx.lineTo(4, 3);
        ctx.closePath();
        ctx.fill();
        // Plump crow body
        ctx.beginPath();
        ctx.ellipse(0, -3, 10, 7.5, -0.2, 0, TAU);
        ctx.fill();
        // Wing sheen
        ctx.fillStyle = '#363d54';
        ctx.beginPath();
        ctx.ellipse(2, -3, 6.5, 4, -0.25, 0, TAU);
        ctx.fill();
        // Head
        ctx.fillStyle = '#1b1d29';
        ctx.beginPath();
        ctx.arc(-8, -9, 5.5, 0, TAU);
        ctx.fill();
        // Bright orange beak & crisp eye
        ctx.fillStyle = '#f59c2f';
        ctx.beginPath();
        ctx.moveTo(-13, -10); ctx.lineTo(-20, -8); ctx.lineTo(-13, -6.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-9.5, -10, 1.4, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    })();

    // 8. Autumn Apple Trees (background right + hero left [DIFF: tree_apples at (92, 196)])
    function drawAppleTree(tx, ty, sc, canopyA, canopyB, appleCol) {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(sc, sc);
      // Ground shadow
      ctx.fillStyle = 'rgba(72, 42, 14, 0.25)';
      ctx.beginPath();
      ctx.ellipse(0, 62, 48, 11, 0, 0, TAU);
      ctx.fill();
      // Trunk & branches
      ctx.fillStyle = '#5c3921';
      ctx.beginPath();
      ctx.moveTo(-12, 62);
      ctx.lineTo(-7, 4);
      ctx.lineTo(7, 4);
      ctx.lineTo(13, 62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#5c3921';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-2, 14); ctx.lineTo(-24, -8);
      ctx.moveTo(2, 12);  ctx.lineTo(24, -6);
      ctx.stroke();

      // Layered lush autumn foliage puffs
      var puffs = [
        [-30, -14, 28, canopyB], [30, -12, 26, canopyB],
        [-16, -34, 30, canopyA], [18, -32, 28, canopyA],
        [0, -44, 28, canopyA],   [0, -16, 30, canopyB]
      ];
      for (var p = 0; p < puffs.length; p++) {
        ctx.fillStyle = puffs[p][3];
        ctx.beginPath();
        ctx.arc(puffs[p][0], puffs[p][1], puffs[p][2], 0, TAU);
        ctx.fill();
      }

      // Crisp apples hanging in canopy
      var apples = [
        [-28, -14], [-14, -36], [4, -44], [22, -32],
        [28, -12], [2, -16], [-12, -8]
      ];
      for (var ai = 0; ai < apples.length; ai++) {
        var ax = apples[ai][0], ay = apples[ai][1];
        ctx.fillStyle = appleCol;
        ctx.beginPath();
        ctx.arc(ax, ay, 5.8, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(ax - 1.8, ay - 1.8, 1.8, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
    // Right orchard tree
    drawAppleTree(554, 248, 0.78, '#e67e35', '#c94c2c', '#e63939');
    // Hero Left Apple Tree centered around (92, 196)
    drawAppleTree(92, 224, 1.05, '#e87833', '#c94c2c', has('tree_apples') ? '#ffe03d' : '#e62e36');

    // 9. Cheerful Scarecrow [DIFF: scarecrow_hat at (414, 262)]
    (function drawScarecrow() {
      var sx = 414, sy = 310;
      var purpleHat = has('scarecrow_hat');
      ctx.save();
      ctx.translate(sx, sy);
      // Ground shadow
      ctx.fillStyle = 'rgba(72, 42, 14, 0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 26, 22, 5, 0, 0, TAU);
      ctx.fill();
      // Wooden cross stake
      ctx.fillStyle = '#6b4226';
      ctx.fillRect(-3.5, -42, 7, 68);
      ctx.fillRect(-32, -26, 64, 6);
      // Straw cuffs at hands & hem
      ctx.strokeStyle = '#f2cc68';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-28, -23); ctx.lineTo(-36, -26);
      ctx.moveTo(-28, -22); ctx.lineTo(-35, -19);
      ctx.moveTo(28, -23);  ctx.lineTo(36, -26);
      ctx.moveTo(28, -22);  ctx.lineTo(35, -19);
      ctx.stroke();
      // Plaid shirt & denim overalls
      ctx.fillStyle = '#d95341';
      ctx.fillRect(-26, -28, 52, 14);
      ctx.fillStyle = '#3b648c';
      TL.roundRectPath(ctx, -13, -24, 26, 30, 3);
      ctx.fill();
      // Burlap sack head
      ctx.fillStyle = '#e8c487';
      ctx.beginPath();
      ctx.arc(0, -37, 11, 0, TAU);
      ctx.fill();
      // Button eyes & stitched smile
      ctx.fillStyle = '#292226';
      ctx.beginPath();
      ctx.arc(-3.5, -38, 1.7, 0, TAU);
      ctx.arc(3.5, -38, 1.7, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#5c3c24';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, -35, 4.5, 0.2, PI - 0.2);
      ctx.stroke();

      // Hat centered right around y = sy - 48 = 262!
      if (purpleHat) {
        // Vivid plum-purple pointed hat with golden buckle
        ctx.fillStyle = '#733ea8';
        ctx.beginPath();
        ctx.ellipse(0, -45, 22, 5.5, -0.08, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-13, -45);
        ctx.lineTo(2, -68);
        ctx.lineTo(14, -45);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffd24d';
        ctx.fillRect(-11, -50, 22, 4);
      } else {
        // Sunny golden straw hat with red ribbon
        ctx.fillStyle = '#ebd07c';
        ctx.beginPath();
        ctx.ellipse(0, -45, 22, 5.5, -0.06, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, -46, 12, PI, 0);
        ctx.fill();
        ctx.fillStyle = '#d9453b';
        ctx.fillRect(-12, -49, 24, 3.8);
      }
      ctx.restore();
    })();

    // 10. Orchard Sign [DIFF: orchard_sign at (516, 318)]
    drawWoodSign(ctx, 516, 318, 92, 28, has('orchard_sign') ? 'HARVEST' : 'ORCHARD', {
      singlePost: true,
      postH: 34,
      boardCol: '#7a4927',
      boardDark: '#523018',
      borderCol: '#2e1a0c',
      textCol: '#fff3d4',
      fontSize: 13
    });

    // 11. Foreground Pumpkin Patch [DIFF: extra_pumpkin at (112, 374)]
    (function drawPumpkinPatch() {
      // Curling green vines & leafy bed
      ctx.strokeStyle = '#3d7033';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(42, 386);
      ctx.bezierCurveTo(78, 366, 134, 398, 174, 380);
      ctx.stroke();
      ctx.fillStyle = '#4f8c3f';
      var leafCoords = [[54, 386], [96, 368], [164, 386], [128, 396]];
      for (var li = 0; li < leafCoords.length; li++) {
        ctx.beginPath();
        ctx.ellipse(leafCoords[li][0], leafCoords[li][1], 10, 6, 0.3, 0, TAU);
        ctx.fill();
      }

      function drawPumpkin(px, py, rx, ry, colA, colB) {
        ctx.save();
        ctx.translate(px, py);
        ctx.fillStyle = 'rgba(64, 36, 12, 0.30)';
        ctx.beginPath();
        ctx.ellipse(0, ry - 1, rx * 0.95, 5, 0, 0, TAU);
        ctx.fill();
        // Stem
        ctx.fillStyle = '#4e6e2e';
        ctx.beginPath();
        ctx.moveTo(-3, -ry + 2);
        ctx.lineTo(1, -ry - 8);
        ctx.lineTo(6, -ry - 6);
        ctx.lineTo(3, -ry + 2);
        ctx.closePath();
        ctx.fill();
        // Side ribs
        ctx.fillStyle = colB;
        ctx.beginPath();
        ctx.ellipse(-rx * 0.45, 0, rx * 0.56, ry * 0.94, 0, 0, TAU);
        ctx.ellipse(rx * 0.45, 0, rx * 0.56, ry * 0.94, 0, 0, TAU);
        ctx.fill();
        // Center bright rib
        ctx.fillStyle = colA;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx * 0.54, ry, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

      drawPumpkin(74, 376, 24, 19, '#f58225', '#d45f17');
      drawPumpkin(144, 370, 20, 16, '#f27822', '#c95614');
      // 3rd plump pumpkin centered right at (112, 384) on right panel!
      if (has('extra_pumpkin')) {
        drawPumpkin(112, 384, 21, 17, '#ffad33', '#e07b1b');
      }
    })();

    // 12. Woven Wicker Basket of Apples [DIFF: apple_basket at (274, 382)]
    (function drawAppleBasket() {
      var bx = 274, by = 386;
      var greenApples = has('apple_basket');
      var apCol = greenApples ? '#6cd94e' : '#e33434';
      var apHi = greenApples ? '#c8ff9e' : '#ff998a';

      ctx.save();
      ctx.translate(bx, by);
      // Shadow
      ctx.fillStyle = 'rgba(64, 36, 12, 0.30)';
      ctx.beginPath();
      ctx.ellipse(0, 18, 28, 6, 0, 0, TAU);
      ctx.fill();
      // Basket handle arc
      ctx.strokeStyle = '#8c5a2b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -10, 21, PI, 0);
      ctx.stroke();

      // Heaped apples inside basket
      var heap = [
        [-14, -8], [-5, -12], [6, -12], [14, -8],
        [-9, -18], [1, -20], [10, -17]
      ];
      for (var hi = 0; hi < heap.length; hi++) {
        ctx.fillStyle = apCol;
        ctx.beginPath();
        ctx.arc(heap[hi][0], heap[hi][1], 6.8, 0, TAU);
        ctx.fill();
        ctx.fillStyle = apHi;
        ctx.beginPath();
        ctx.arc(heap[hi][0] - 2, heap[hi][1] - 2, 2, 0, TAU);
        ctx.fill();
      }

      // Wicker basket body
      ctx.fillStyle = linGrad(ctx, -24, -8, 24, 18, [[0, '#c78c46'], [0.55, '#a66d2e'], [1, '#7a4b1d']]);
      ctx.beginPath();
      ctx.moveTo(-24, -8);
      ctx.lineTo(24, -8);
      ctx.lineTo(18, 16);
      ctx.lineTo(-18, 16);
      ctx.closePath();
      ctx.fill();
      // Woven wicker crosshatch lines
      ctx.strokeStyle = 'rgba(72, 40, 14, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-22, 0); ctx.lineTo(22, 0);
      ctx.moveTo(-20, 8); ctx.lineTo(20, 8);
      ctx.moveTo(-10, -8); ctx.lineTo(-8, 16);
      ctx.moveTo(0, -8);   ctx.lineTo(0, 16);
      ctx.moveTo(10, -8);  ctx.lineTo(8, 16);
      ctx.stroke();
      // Thick braided rim
      ctx.fillStyle = '#d9a157';
      TL.roundRectPath(ctx, -26, -11, 52, 6, 3);
      ctx.fill();
      ctx.restore();
    })();

    // 13. Loyal Farm Dog along Lower-Right Path [DIFF: farm_dog at (416, 388)]
    if (!has('farm_dog')) {
      (function drawFarmDog() {
        var dx = 416, dy = 392;
        var wag = Math.sin(t * 4.2) * 3;
        ctx.save();
        ctx.translate(dx, dy);
        // Shadow
        ctx.fillStyle = 'rgba(64, 36, 12, 0.30)';
        ctx.beginPath();
        ctx.ellipse(0, 16, 22, 5.5, 0, 0, TAU);
        ctx.fill();
        // Wagging tail
        ctx.strokeStyle = '#c47435';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(12, 6);
        ctx.quadraticCurveTo(22, -2, 20 + wag, -12);
        ctx.stroke();
        // Sitting chestnut body
        ctx.fillStyle = '#c47435';
        ctx.beginPath();
        ctx.ellipse(2, 3, 14, 13, -0.15, 0, TAU);
        ctx.fill();
        // Cream chest & front legs
        ctx.fillStyle = '#f7e6c8';
        ctx.beginPath();
        ctx.ellipse(-6, 5, 7, 9, 0.1, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#c47435';
        ctx.fillRect(-11, 6, 5, 11);
        ctx.fillRect(-3, 7, 5, 10);
        // Red bandana neckerchief
        ctx.fillStyle = '#db3b3b';
        ctx.beginPath();
        ctx.moveTo(-12, -5);
        ctx.lineTo(4, -5);
        ctx.lineTo(-5, 5);
        ctx.closePath();
        ctx.fill();
        // Friendly head & floppy ear
        ctx.fillStyle = '#d4823f';
        ctx.beginPath();
        ctx.arc(-7, -12, 10, 0, TAU);
        ctx.fill();
        // Snout
        ctx.fillStyle = '#f7e6c8';
        ctx.beginPath();
        ctx.ellipse(-15, -10, 6, 4.5, 0, 0, TAU);
        ctx.fill();
        // Dark nose & happy eye
        ctx.fillStyle = '#241b18';
        ctx.beginPath();
        ctx.arc(-19, -11.5, 2.3, 0, TAU);
        ctx.arc(-10, -14, 1.7, 0, TAU);
        ctx.fill();
        // Floppy ear
        ctx.fillStyle = '#8f4d20';
        ctx.beginPath();
        ctx.ellipse(0, -10, 4.8, 8.5, -0.2, 0, TAU);
        ctx.fill();
        ctx.restore();
      })();
    }

    // 14. Drifting Falling Autumn Leaves (identical on both sides)
    for (var li2 = 0; li2 < cache.leaves.length; li2++) {
      var lf = cache.leaves[li2];
      var lx2 = lf.x + Math.sin(t * 1.1 + lf.phase) * 5;
      var ly2 = lf.y + Math.cos(t * 0.9 + lf.phase) * 2.5;
      ctx.save();
      ctx.translate(lx2, ly2);
      ctx.rotate(lf.rot + Math.sin(t + lf.phase) * 0.25);
      ctx.fillStyle = lf.col;
      ctx.beginPath();
      ctx.ellipse(0, 0, lf.s, lf.s * 0.55, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  // ---------------------------------------------------------------------------
  // Scene Dispatcher & Export
  // ---------------------------------------------------------------------------
  var DRAWERS = [
    drawHarborDawn,
    drawNightMarket,
    drawSnowpineCamp,
    drawCoralReef,
    drawAutumnOrchard
  ];

  function normIndex(levelIndex) {
    var n = DRAWERS.length;
    var i = (levelIndex | 0) % n;
    return i < 0 ? i + n : i;
  }

  TL.Scenes = {
    DIFFS: DIFFS,

    diffs: function diffs(levelIndex) {
      var list = DIFFS[normIndex(levelIndex)];
      var out = new Array(list.length);
      for (var i = 0; i < list.length; i++) {
        var d = list[i];
        out[i] = { id: d.id, x: d.x, y: d.y, r: d.r, label: d.label };
      }
      return out;
    },

    draw: function draw(ctx, levelIndex, ox, oy, side, activeDiffIds, foundIds, t) {
      // foundIds is intentionally not rendered here (render.js draws found markers)
      void foundIds;
      var idx = normIndex(levelIndex);
      var time = (typeof t === 'number' && isFinite(t)) ? t : 0;
      var has = makeHas(side, activeDiffIds);

      ctx.save();
      TL.roundRectPath(ctx, ox, oy, W, H, RADIUS);
      ctx.clip();
      ctx.translate(ox, oy);

      DRAWERS[idx](ctx, has, time, CACHES[idx]);

      // Subtle cozy storybook edge vignette inside panel (identical on both sides)
      var vig = radGrad(ctx, W * 0.5, H * 0.5, W * 0.34, W * 0.5, H * 0.5, W * 0.66, [
        [0, 'rgba(0, 0, 0, 0)'],
        [1, 'rgba(5, 14, 22, 0.22)']
      ]);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      ctx.restore();
    }
  };
})(TL);
