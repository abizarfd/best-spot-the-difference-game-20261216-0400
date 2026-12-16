// audio-synth.js — every sound is synthesised with WebAudio: station chimes,
// a conductor's whistle, soft wind and cable hum for ambience. No audio files.
'use strict';
(function () {
  let ctx = null;
  let master = null;
  let ambienceNodes = null;
  let muted = false;

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
    } catch (e) { ctx = null; }
    return ctx;
  }

  function tone(freq, at, dur, type, gain, slideTo) {
    if (!ensure()) return;
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain || 0.18, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(master);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }

  function noiseBurst(at, dur, gain, filterFreq) {
    if (!ensure()) return;
    const t0 = ctx.currentTime + at;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = filterFreq || 900; filter.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = gain || 0.12;
    src.connect(filter); filter.connect(g); g.connect(master);
    src.start(t0);
  }

  const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

  VF.audio = {
    ensure,
    isMuted: () => muted,
    setMuted(value) {
      muted = !!value;
      if (master) master.gain.value = muted ? 0 : 0.5;
      return muted;
    },
    toggleMuted() { return VF.audio.setMuted(!muted); },
    click() { tone(740, 0, 0.07, 'triangle', 0.1); },
    found(combo) { // a station chime that climbs with the combo
      const step = SCALE[Math.min(SCALE.length - 1, Math.max(0, (combo || 1) - 1))];
      tone(step, 0, 0.34, 'sine', 0.22);
      tone(step * 2, 0.02, 0.22, 'sine', 0.07);
      tone(step * 1.5, 0.09, 0.3, 'triangle', 0.12);
      noiseBurst(0, 0.08, 0.04, 3200);
    },
    already() { tone(440, 0, 0.1, 'triangle', 0.08); },
    wrong() {
      tone(196, 0, 0.22, 'sawtooth', 0.07, 147);
      noiseBurst(0, 0.14, 0.06, 420);
    },
    hint() { tone(987.77, 0, 0.4, 'sine', 0.13, 1318.51); tone(1567.98, 0.16, 0.34, 'sine', 0.08); },
    whistle() { // Mirela's two-tone departure whistle
      tone(1174.66, 0, 0.16, 'sine', 0.11);
      tone(1567.98, 0.18, 0.3, 'sine', 0.11);
      noiseBurst(0, 0.14, 0.025, 2600);
      noiseBurst(0.18, 0.26, 0.025, 3200);
    },
    tick() { tone(1250, 0, 0.045, 'square', 0.045); },
    clear() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.5, 'triangle', 0.17));
      tone(1318.51, 0.55, 0.8, 'sine', 0.16);
      noiseBurst(0.1, 0.5, 0.03, 4200);
    },
    timeout() {
      tone(392, 0, 0.4, 'triangle', 0.14, 330);
      tone(262, 0.32, 0.7, 'triangle', 0.14, 196);
    },
    startAmbience() {
      if (!ensure() || ambienceNodes) return;
      // Wind: looped filtered noise breathing slowly; cable hum underneath.
      const len = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
      const wind = ctx.createBufferSource();
      wind.buffer = buffer; wind.loop = true;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'lowpass'; windFilter.frequency.value = 420;
      const windGain = ctx.createGain(); windGain.gain.value = 0.05;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
      const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.028;
      lfo.connect(lfoGain); lfoGain.connect(windGain.gain);
      wind.connect(windFilter); windFilter.connect(windGain); windGain.connect(master);
      const hum = ctx.createOscillator(); hum.type = 'sine'; hum.frequency.value = 98;
      const humGain = ctx.createGain(); humGain.gain.value = 0.012;
      hum.connect(humGain); humGain.connect(master);
      wind.start(); lfo.start(); hum.start();
      ambienceNodes = { wind, lfo, hum };
    },
    stopAmbience() {
      if (!ambienceNodes) return;
      try { ambienceNodes.wind.stop(); ambienceNodes.lfo.stop(); ambienceNodes.hum.stop(); }
      catch (e) { /* already stopped */ }
      ambienceNodes = null;
    },
  };
})();
