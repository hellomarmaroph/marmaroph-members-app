/* Sacred Connection · gentle sounds for 4·7·8 breathing, made in the browser (no audio files).
   Inhale: a soft rising breath of air and a low chime. Hold: a singing-bowl tone.
   Exhale: a long falling breath of air. Done: three soft chimes. */
(function () {
  var ctx = null, noiseBuf = null, on = true;
  try { on = localStorage.getItem('sc_breath_sound') !== 'off'; } catch (e) {}
  function ac() {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume();
    if (!noiseBuf) {
      var n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), l = 0;
      for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; } /* soft brown-ish noise */
      noiseBuf = b;
    }
    return ctx;
  }
  function air(dur, f0, f1, peak) {
    var c = ac(); if (!c) return;
    var t = c.currentTime, src = c.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    var bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
    var g = c.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + dur * 0.45); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp); bp.connect(g); g.connect(c.destination); src.start(t); src.stop(t + dur + 0.1);
  }
  function tone(freq, dur, vol, delay) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (delay || 0);
    [[1, 1], [2.01, 0.35], [2.98, 0.12]].forEach(function (p) {
      var o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = freq * p[0];
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * p[1], t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
    });
  }
  var SCB = {
    on: function () { return on; },
    toggle: function () { on = !on; try { localStorage.setItem('sc_breath_sound', on ? 'on' : 'off'); } catch (e) {} if (on) tone(528, 1.2, 0.08); return on; },
    unlock: function () { ac(); },
    inhale: function (s) { if (!on) return; air(s || 4, 280, 1300, 0.22); tone(396, 2.2, 0.06); },
    hold: function (s) { if (!on) return; tone(432, Math.min(6, s || 7), 0.09); },
    exhale: function (s) { if (!on) return; air(s || 8, 1100, 220, 0.2); tone(324, 2.4, 0.05); },
    done: function () { if (!on) return; tone(528, 2.2, 0.08, 0); tone(660, 2.2, 0.07, 0.35); tone(792, 2.8, 0.07, 0.7); }
  };
  window.SCB = SCB;
})();
