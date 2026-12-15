/* Twin Lantern Bay — WebAudio Procedural Synthesizer (Zero External Assets) */
(function (TL) {
  'use strict';

  var ctx = null;
  var masterGain = null;
  var muted = false;
  var ambient = null;

  // Pentatonic sparkle frequencies (C5..G6) for combo-ascending chimes
  var CHIME_SCALE = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.00, // A5
    1046.50, // C6
    1174.66, // D6
    1318.51, // E6
    1567.98 // G6
  ];

  function getAudioContextCtor() {
    if (typeof window === 'undefined') return null;
    return window.AudioContext || window.webkitAudioContext || null;
  }

  function applyMasterGain() {
    try {
      if (!ctx || !masterGain) return;
      var target = muted ? 0.00001 : 0.7;
      var now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(target, now, 0.025);
    } catch (e) {}
  }

  function startAmbient() {
    try {
      if (!ctx || !masterGain || ambient) return;
      var now = ctx.currentTime;

      // Gentle ambient pad: two softly detuned triangles -> warm lowpass -> slow LFO
      var padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.032, now + 2.2);

      var filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, now);
      filter.Q.setValueAtTime(1.1, now);

      var oscA = ctx.createOscillator();
      oscA.type = 'triangle';
      oscA.frequency.setValueAtTime(130.81, now); // C3

      var oscB = ctx.createOscillator();
      oscB.type = 'triangle';
      oscB.frequency.setValueAtTime(131.56, now); // gently detuned C3 (~+10 cents)

      var lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11, now);

      var lfoDepth = ctx.createGain();
      lfoDepth.gain.setValueAtTime(125, now);

      lfo.connect(lfoDepth);
      lfoDepth.connect(filter.frequency);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(padGain);
      padGain.connect(masterGain);

      oscA.start(now);
      oscB.start(now);
      lfo.start(now);

      ambient = {
        oscA: oscA,
        oscB: oscB,
        lfo: lfo,
        lfoDepth: lfoDepth,
        filter: filter,
        padGain: padGain
      };
    } catch (e) {}
  }

  function stopAmbient() {
    try {
      if (!ambient) return;
      var a = ambient;
      ambient = null;
      if (a.oscA) a.oscA.stop();
      if (a.oscB) a.oscB.stop();
      if (a.lfo) a.lfo.stop();
      if (a.padGain) a.padGain.disconnect();
    } catch (e) {}
  }

  function ensureContext() {
    try {
      if (!ctx) {
        var Ctor = getAudioContextCtor();
        if (!Ctor) return null;
        ctx = new Ctor();
        masterGain = ctx.createGain();
        masterGain.gain.value = muted ? 0.00001 : 0.7;
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        var p = ctx.resume();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {});
        }
      }
      if (!ambient) {
        startAmbient();
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function scheduleTone(opts) {
    try {
      if (muted) return;
      var ac = ensureContext();
      if (!ac || !masterGain) return;

      var t0 = ac.currentTime + (opts.delay || 0);
      var attack = opts.attack != null ? opts.attack : 0.01;
      var dur = opts.duration != null ? opts.duration : 0.22;
      var peak = opts.gain != null ? opts.gain : 0.16;

      var osc = ac.createOscillator();
      osc.type = opts.type || 'sine';
      osc.frequency.setValueAtTime(opts.freq || 440, t0);
      if (opts.endFreq && opts.endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(opts.endFreq, t0 + dur);
      }

      var env = ac.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(peak, t0 + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      if (opts.filterFreq) {
        var lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(opts.filterFreq, t0);
        osc.connect(lp);
        lp.connect(env);
      } else {
        osc.connect(env);
      }

      env.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (e) {}
  }

  function unlock() {
    try {
      return !!ensureContext();
    } catch (e) {
      return false;
    }
  }

  function isMuted() {
    return !!muted;
  }

  function setMuted(flag) {
    try {
      muted = !!flag;
      applyMasterGain();
    } catch (e) {}
    return muted;
  }

  function toggleMute() {
    return setMuted(!muted);
  }

  // Two-note sparkle chime, pitch rises smoothly with combo
  function playFound(combo) {
    try {
      if (muted) return;
      var idx = Math.max(0, Math.min(CHIME_SCALE.length - 1, Math.floor((combo || 1) - 1)));
      var base = CHIME_SCALE[idx];
      var high = base * 1.498; // musical fifth above

      // Note 1: warm bell fundamental + soft octave shimmer
      scheduleTone({ type: 'triangle', freq: base, delay: 0, attack: 0.008, duration: 0.24, gain: 0.19 });
      scheduleTone({ type: 'sine', freq: base * 2, delay: 0.005, attack: 0.008, duration: 0.18, gain: 0.07 });

      // Note 2: bright sparkle lift
      scheduleTone({ type: 'triangle', freq: high, delay: 0.075, attack: 0.008, duration: 0.34, gain: 0.18 });
      scheduleTone({ type: 'sine', freq: high * 2, delay: 0.085, attack: 0.01, duration: 0.26, gain: 0.08 });
    } catch (e) {}
  }

  // Low muted buzz for wrong guess
  function playWrong() {
    try {
      if (muted) return;
      scheduleTone({
        type: 'sawtooth',
        freq: 150,
        endFreq: 108,
        delay: 0,
        attack: 0.012,
        duration: 0.22,
        gain: 0.15,
        filterFreq: 420
      });
      scheduleTone({
        type: 'triangle',
        freq: 118,
        endFreq: 86,
        delay: 0.01,
        attack: 0.012,
        duration: 0.24,
        gain: 0.14,
        filterFreq: 360
      });
    } catch (e) {}
  }

  // Soft wooden lantern UI click
  function playClick() {
    try {
      if (muted) return;
      scheduleTone({
        type: 'triangle',
        freq: 660,
        endFreq: 340,
        delay: 0,
        attack: 0.004,
        duration: 0.055,
        gain: 0.11
      });
    } catch (e) {}
  }

  // Ascending shimmering bell cascade for hint activation
  function playHint() {
    try {
      if (muted) return;
      var notes = [659.25, 880.00, 1174.66, 1567.98];
      for (var i = 0; i < notes.length; i++) {
        scheduleTone({
          type: 'sine',
          freq: notes[i],
          delay: i * 0.055,
          attack: 0.01,
          duration: 0.38,
          gain: 0.11 - i * 0.012
        });
        scheduleTone({
          type: 'triangle',
          freq: notes[i] * 1.5,
          delay: i * 0.055 + 0.015,
          attack: 0.01,
          duration: 0.22,
          gain: 0.045
        });
      }
    } catch (e) {}
  }

  // Celebratory arpeggio fanfare on win
  function playWin() {
    try {
      if (muted) return;
      var arp = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      for (var i = 0; i < arp.length; i++) {
        var last = i === arp.length - 1;
        scheduleTone({
          type: 'triangle',
          freq: arp[i],
          delay: i * 0.095,
          attack: 0.01,
          duration: last ? 0.72 : 0.32,
          gain: last ? 0.20 : 0.16
        });
        scheduleTone({
          type: 'sine',
          freq: arp[i] * 2,
          delay: i * 0.095 + 0.01,
          attack: 0.012,
          duration: last ? 0.62 : 0.22,
          gain: 0.06
        });
      }
      // Warm final triad shimmer
      scheduleTone({ type: 'sine', freq: 523.25, delay: 0.38, attack: 0.02, duration: 0.78, gain: 0.09 });
      scheduleTone({ type: 'sine', freq: 783.99, delay: 0.38, attack: 0.02, duration: 0.78, gain: 0.08 });
    } catch (e) {}
  }

  // Gentle descending cadence on time-up loss
  function playLose() {
    try {
      if (muted) return;
      var notes = [392.00, 349.23, 293.66, 246.94];
      for (var i = 0; i < notes.length; i++) {
        var last = i === notes.length - 1;
        scheduleTone({
          type: 'triangle',
          freq: notes[i],
          delay: i * 0.145,
          attack: 0.015,
          duration: last ? 0.56 : 0.26,
          gain: 0.14,
          filterFreq: 720
        });
      }
    } catch (e) {}
  }

  TL.Audio = {
    unlock: unlock,
    isMuted: isMuted,
    setMuted: setMuted,
    toggleMute: toggleMute,
    startAmbient: startAmbient,
    stopAmbient: stopAmbient,
    playFound: playFound,
    playWrong: playWrong,
    playClick: playClick,
    playHint: playHint,
    playWin: playWin,
    playLose: playLose,
    // Short aliases
    found: playFound,
    wrong: playWrong,
    click: playClick,
    hint: playHint,
    win: playWin,
    lose: playLose
  };
})(TL);
