/* Marmaroph · I'm Enough living sky.
   One day of light: the sun rises at step 1, crosses the sky with her through the five steps, sets at step 5, and the stars come out.
   On her home screen a second, slower sunrise: the sun climbs a little higher over the water with each of her sixty days.
   ieSky(p): 0 home, 1-5 the steps, 6 night. ieHero(el, () => days done). */
(function () {
  var P = [
    /* top, middle, low, light at the horizon, its strength, stars */
    ['#1b0b45', '#3b1a80', '#5c2ba2', '236,140,200', .30, .8],
    ['#0f0630', '#28115f', '#48228c', '156,120,240', .42, 1],
    ['#1a0b46', '#402086', '#7439ab', '244,150,196', .46, .7],
    ['#26135f', '#5430a4', '#8350c2', '255,206,220', .40, .35],
    ['#28105a', '#652a94', '#9a4496', '255,184,130', .50, .4],
    ['#1f0a4a', '#60217a', '#a3436f', '255,146,112', .60, .6],
    ['#0a0420', '#1a0a46', '#321869', '150,110,235', .34, 1]
  ];
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  P = P.map(function (p) { return { c: [rgb(p[0]), rgb(p[1]), rgb(p[2]), p[3].split(',').map(Number)], a: p[4], s: p[5] }; });
  function mix(a, b, k) { return a.map(function (v, i) { return v + (b[i] - v) * k; }); }
  function css(c, a) { return 'rgba(' + c.map(Math.round).join(',') + ',' + (a == null ? 1 : a) + ')'; }
  /* where the five steps sit on the arc, in the header */
  window.ieArc = function (i, W) { var t = (i - 1) / 4; return { x: W * (.11 + .78 * t), y: 104 - 50 * Math.sin(Math.PI * (.1 + .8 * t)) }; };
  function glow(x, cx, cy, r, c, a) { var g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(' + c + ',' + a + ')'); g.addColorStop(1, 'rgba(' + c + ',0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
  function sun(x, cx, cy, R, t, low) {
    glow(x, cx, cy, R * 4.6, low ? '255,150,120' : '255,190,150', .34); glow(x, cx, cy, R * 2.3, '255,222,160', .55);
    var g = x.createRadialGradient(cx - R * .25, cy - R * .3, R * .1, cx, cy, R); g.addColorStop(0, '#fffbe9'); g.addColorStop(.45, low ? '#ffd08e' : '#ffe0a0'); g.addColorStop(1, low ? '#ff8570' : '#ffa686');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * (1 + .014 * Math.sin(t * 1.2)), 0, 7); x.fill();
  }
  function water(x, W, H, hz, cx, R, t, k, base) {
    var g = x.createLinearGradient(0, hz, 0, H); g.addColorStop(0, base || 'rgba(196,96,180,.62)'); g.addColorStop(.4, 'rgba(92,42,156,.55)'); g.addColorStop(1, 'rgba(40,16,92,.0)'); x.fillStyle = g; x.fillRect(0, hz, W, H - hz);
    x.fillStyle = 'rgba(255,226,206,' + (.25 + .4 * k) + ')'; x.fillRect(0, hz - .5, W, 1);
    for (var i = 0; i < 24; i++) { var p = i / 24, y = hz + 4 + Math.pow(p, 1.35) * (H - hz - 8), w = (R * .8 + p * R * 1.7) * (.6 + .4 * Math.sin(t * 1.5 + i * 1.9)), ox = Math.sin(t * .8 + i * 1.3) * (3 + p * 10); x.fillStyle = 'rgba(255,222,180,' + (.62 * (1 - p) * k) + ')'; x.beginPath(); x.ellipse(cx + ox, y, Math.max(4, w), 1 + p * 1.4, 0, 0, 7); x.fill(); }
  }
  function fit(c, W, H, m) { var d = Math.min(m || 2, window.devicePixelRatio || 1); if (c._w !== W || c._h !== H) { c._w = W; c._h = H; c.width = W * d; c.height = H * d; } var x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return x; }

  /* ── the sky behind every screen ── */
  var cur = { p: 0, from: 0, t: 0, night: 0 }, cv, sp = null, last = 0;
  window.ieSky = function (p, bare) { cur.bare = !!bare; if (p === cur.p) return; cur.from = cur.p; cur.p = p; cur.t = performance.now(); if (p === 6) cur.night = performance.now(); last = 0; var st = document.getElementById('stars'); if (st) st.style.opacity = P[p].s; };
  function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function draw(n) {
    if (document.hidden) { setTimeout(function () { requestAnimationFrame(draw); }, 500); return; }
    if (n - last < 32) { requestAnimationFrame(draw); return; } last = n;
    var W = innerWidth, H = innerHeight, x = fit(cv, W, H, 1.5), t = still ? 4 : n / 1000, k = still ? 1 : ease(Math.min(1, (n - cur.t) / 1500)), a = P[cur.from], b = P[cur.p], c = a.c.map(function (v, i) { return mix(v, b.c[i], k); }), al = a.a + (b.a - a.a) * k;
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, css(c[0])); g.addColorStop(.5, css(c[1])); g.addColorStop(1, css(c[2])); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.translate(W / 2 + Math.sin(t * .12) * W * .12, H * 1.04); x.scale(1.5, 1); glow(x, 0, 0, H * .52, c[3].map(Math.round).join(','), al); x.restore();
    x.save(); x.translate(W * (.2 + .1 * Math.sin(t * .09)), H * .34); x.scale(1.3, .8); glow(x, 0, 0, H * .3, c[2].map(Math.round).join(','), .34); x.restore();
    if (cur.p >= 1 && cur.p <= 5 && !cur.bare) {
      var to = ieArc(cur.p, W), f = cur.from >= 1 && cur.from <= 5 ? ieArc(cur.from, W) : { x: W * .11, y: 150 };
      var X = f.x + (to.x - f.x) * k, u = (X / W - .11) / .78, Y = cur.from >= 1 && cur.from <= 5 ? 104 - 50 * Math.sin(Math.PI * (.1 + .8 * u)) : f.y + (to.y - f.y) * k;
      sun(x, X, Y, 15, t, cur.p === 5);
    } else if (cur.p === 6) {
      /* the sun goes down, and the path of light stays on the water */
      var q = still ? 1 : Math.min(1, (n - cur.night) / 5200), e = ease(q), hz = H * .5, R = Math.min(62, W * .15), y = hz - R * 1.9 + e * R * 3.3;
      x.save(); x.beginPath(); x.rect(0, 0, W, hz); x.clip(); glow(x, W / 2, hz, W * .8, '255,140,130', .5 * (1 - e * .72)); sun(x, W / 2, y, R, t, true); x.restore();
      water(x, W, H, hz, W / 2, R, t, 1 - e * .62, 'rgba(128,56,150,' + (.62 - .3 * e) + ')');
    }
    if (still) setTimeout(function () { requestAnimationFrame(draw); }, 400); else requestAnimationFrame(draw);
  }

  /* ── home: the sunrise of her sixty days ── */
  window.ieHero = function (el, days, total) {
    total = total || 30;
    var c = document.createElement('canvas'); el.appendChild(c); var mo = [], shown = -1, lt = 0;
    for (var i = 0; i < 40; i++) mo.push({ x: Math.random(), y: Math.random(), v: .02 + Math.random() * .05, s: .6 + Math.random() * 1.6, p: Math.random() * 7 });
    (function fr(n) {
      var s = el.closest('.screen'); if ((s && !s.classList.contains('active')) || document.hidden) { shown = Math.max(0, shown - 3); setTimeout(function () { requestAnimationFrame(fr); }, 350); return; }
      if (n - lt < 24) { requestAnimationFrame(fr); return; } lt = n;
      var W = el.clientWidth, H = el.clientHeight, x = fit(c, W, H), t = still ? 5 : (n || 0) / 1000, d = Math.min(total, days()); if (!W) { setTimeout(function () { requestAnimationFrame(fr); }, 300); return; }
      if (shown < 0) shown = Math.max(0, d - 3); shown += (d - shown) * (still ? 1 : .035);
      var hz = H * .8, R = Math.min(52, W * .135), cx = W / 2, up = shown / total, cy = hz + R * .15 - up * (H * .8 - R * 2.9);
      x.clearRect(0, 0, W, H);
      x.save(); x.beginPath(); x.rect(0, 0, W, hz); x.clip();
      x.save(); x.translate(cx, hz); x.scale(1.5, 1); glow(x, 0, 0, W * .42, '255,158,170', .5); x.restore();
      glow(x, cx, cy, W * .55, '255,180,160', .24);
      x.translate(cx, cy);
      for (i = 0; i < total; i++) { x.save(); x.rotate((i - total / 2) * 2 * Math.PI / total + Math.PI / total + Math.sin(t * .1) * .03); var on = i < Math.round(shown), l = R * (on ? (i % 2 ? 1.72 : 2) + .1 * Math.sin(t * 1.6 + i) : 1.45); x.strokeStyle = on ? 'rgba(255,230,176,.95)' : 'rgba(255,240,255,.22)'; x.lineWidth = on ? 1.7 : .9; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -R * 1.24); x.lineTo(0, -l); x.stroke(); x.restore(); }
      x.translate(-cx, -cy); sun(x, cx, cy, R, t, up < .25); x.restore();
      water(x, W, H, hz, cx, R, t, .75 + .25 * up);
      for (i = 0; i < mo.length; i++) { var q = mo[i], yy = ((q.y - t * q.v * .35) % 1 + 1) % 1, al = (.35 + .35 * Math.sin(t * 1.5 + q.p)) * Math.min(1, yy * 4) * Math.min(1, (1 - yy) * 5); x.fillStyle = 'rgba(255,236,214,' + al + ')'; x.beginPath(); x.arc(q.x * W, (.1 + yy * .8) * H, q.s, 0, 7); x.fill(); }
      if (still) setTimeout(function () { requestAnimationFrame(fr); }, 800); else requestAnimationFrame(fr);
    })(0);
  };
  document.addEventListener('DOMContentLoaded', function () { cv = document.createElement('canvas'); cv.id = 'skyBg'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none'; document.body.insertBefore(cv, document.body.firstChild); requestAnimationFrame(draw); });
})();
