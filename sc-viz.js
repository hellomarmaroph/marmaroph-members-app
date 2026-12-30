/* Sacred Connection · icons, charts and dashboard (shared by the ritual and the Pillow Game). */
(function (W) {
  var GOLD = '#e6b98f', ROSE = '#e89ab8', CHAMP = '#f3d9a4';
  var P = {
    heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
    pillows: 'M3 9c0-2 1-3 3-3h4c2 0 3 1 3 3v4c0 2-1 3-3 3H6c-2 0-3-1-3-3zM11 11c0-2 1-3 3-3h4c2 0 3 1 3 3v4c0 2-1 3-3 3h-4c-2 0-3-1-3-3z',
    breath: 'M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7',
    book: 'M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 1 2-2h13v3H6a2 2 0 0 1-2-1z',
    music: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0z',
    home: 'M3 11l9-7l9 7M5 9.5V20h14V9.5M12 17c-2-1.4-3-2.4-3-3.6a1.6 1.6 0 0 1 3-.8a1.6 1.6 0 0 1 3 .8c0 1.2-1 2.2-3 3.6z',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h2M14 14h2M8 17h2',
    flame: 'M12 21c-4 0-6-2.7-6-6c0-4 4-6 4-10c3 2 4 4 4 6c1-1 1.5-2 1.5-3C18 10 18 12 18 15c0 3.3-2 6-6 6z',
    moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
    sun: 'M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
    note: 'M4 6h16v12H4zM4 7l8 6l8-6',
    words: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
    time: 'M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9',
    gifts: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5-1c.6 1.2 3 1 5 1zM12 7c2-4 6-3 5-1c-.6 1.2-3 1-5 1z',
    service: 'M3 14l4-1l5 3l7-4c1-.5 2 .8 1 1.6L13 19l-7-1H3zM8 11V6a1.5 1.5 0 0 1 3 0v4M11 9V5a1.5 1.5 0 0 1 3 0v5',
    touch: 'M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7c-3 0-4.5-2-6-4l-2-3c-.7-1.1.7-2.4 1.8-1.5L8 14',
    compass: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM15.5 8.5l-2 5l-5 2l2-5z',
    key: 'M8 15a4 4 0 1 1 3.4-6.1L21 9v3h-2v2h-2v-2h-5.6A4 4 0 0 1 8 15z',
    sparkle: 'M12 3l1.8 5.7L19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.3zM19 16l.7 2l2 .7l-2 .6l-.7 2l-.6-2l-2-.6l2-.7z',
    sprout: 'M12 21v-9M12 13C12 8 8 6 4 6c0 4 3 7 8 7zM12 11c0-4 3-6 8-6c0 4-3 6-8 6z',
    tree: 'M12 21v-7M12 16l-3-2M12 15l3-3M7 21h10M12 3a6 6 0 0 0-6 6c0 3 2.6 5 6 5s6-2 6-5a6 6 0 0 0-6-6z',
    star: 'M12 3l2.7 5.6l6.1.9l-4.4 4.3l1 6.1L12 17l-5.4 2.9l1-6.1L3.2 9.5l6.1-.9z',
    candle: 'M10 10h4v11h-4zM12 10V8M12 3c1.6 1.8 2 3 0 5c-2-2-1.6-3.2 0-5z',
    chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
    chat: 'M4 5h16v11H9l-5 4z',
    closer: 'M7 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM2 20c0-3 2.5-5.5 5-5.5c1.6 0 3 .8 4 2M22 20c0-3-2.5-5.5-5-5.5c-1.6 0-3 .8-4 2'
  };
  function icon(n, size, col, sw) {
    size = size || 20; col = col || GOLD;
    return '<svg class="scv-ico" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + col + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (P[n] || P.sparkle) + '"/></svg>';
  }
  var LANG = { words: ['Words', 'words', '#e89ab8'], time: ['Time', 'time', '#e6b98f'], gifts: ['Gifts', 'gifts', '#f3d9a4'], service: ['Service', 'service', '#f0a17f'], touch: ['Touch', 'touch', '#ff9fb0'] };
  var LK = ['words', 'time', 'gifts', 'service', 'touch'];

  /* scores: a full quiz gives {words:n,...}; only p/s known gives a rough shape */
  function langShape(l) {
    if (!l) return null;
    if (l.score) { var m = 0; LK.forEach(function (k) { m = Math.max(m, l.score[k] || 0); }); return LK.map(function (k) { return m ? (l.score[k] || 0) / 4 : 0; }); }
    return LK.map(function (k) { return k === l.p ? 1 : k === l.s ? .72 : .3; });
  }

  function css() {
    if (document.getElementById('scvCss')) return;
    var s = document.createElement('style'); s.id = 'scvCss';
    s.textContent =
      '.scv-card{position:relative;margin:14px 18px 0;padding:18px;border-radius:20px;border:1px solid rgba(230,185,143,.18);background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(60,12,40,.35));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 40px rgba(0,0,0,.25);overflow:hidden}' +
      '.scv-card:before{content:"";position:absolute;inset:-40% -20% auto auto;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(232,154,184,.18),transparent 70%);pointer-events:none}' +
      '.scv-h{display:flex;align-items:center;gap:8px;font-size:9.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:' + GOLD + '}' +
      '.scv-t{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:22px;color:#fff;margin:4px 0 0}' +
      '.scv-sub{font-size:11px;color:rgba(255,255,255,.5);margin-top:2px;line-height:1.5}' +
      '.scv-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}' +
      '.scv-tile{border-radius:14px;padding:10px 4px 8px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);cursor:pointer;transition:transform .25s,border-color .25s}' +
      '.scv-tile:active,.scv-tile.on{transform:translateY(-2px);border-color:rgba(230,185,143,.5)}' +
      '.scv-tile b{display:block;font-family:"Cormorant Garamond",serif;font-size:24px;font-weight:500;color:#fff;line-height:1.1;margin-top:4px}' +
      '.scv-tile span{display:block;font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-top:2px}' +
      '.scv-row{display:flex;align-items:center;gap:14px;margin-top:6px}' +
      '.scv-legend{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:8px;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.6)}' +
      '.scv-legend button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;opacity:1;transition:opacity .25s}.scv-legend button.off{opacity:.35}' +
      '.scv-legend i{width:10px;height:10px;border-radius:50%;display:inline-block}' +
      '.scv-tip{min-height:34px;margin-top:8px;font-size:11.5px;line-height:1.5;color:rgba(255,255,255,.75);text-align:center}' +
      '.scv-tabs{display:flex;gap:6px;margin-top:12px;background:rgba(255,255,255,.04);border-radius:12px;padding:4px}' +
      '.scv-tabs button{all:unset;flex:1;text-align:center;cursor:pointer;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:rgba(255,255,255,.5);padding:8px 0;border-radius:9px;transition:all .25s}' +
      '.scv-tabs button.on{background:rgba(230,185,143,.16);color:' + CHAMP + '}' +
      '.scv-ring-arc{transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)}' +
      '.scv-bar{transition:height 1s cubic-bezier(.2,.8,.2,1),y 1s cubic-bezier(.2,.8,.2,1);cursor:pointer}' +
      '.scv-poly{transition:opacity .35s;transform-origin:center;animation:scvGrow 1.2s cubic-bezier(.2,.8,.2,1) both}' +
      '@keyframes scvGrow{from{transform:scale(.2);opacity:0}}' +
      '.scv-pulse{animation:scvPulse 2.4s ease-in-out infinite}@keyframes scvPulse{0%,100%{opacity:.5}50%{opacity:1}}' +
      '.scv-ico{vertical-align:middle;flex:none}' +
      '.scv-panel{display:none}.scv-panel.on{display:block;animation:scvIn .45s ease both}@keyframes scvIn{from{opacity:0;transform:translateY(6px)}}' +
      '@media (prefers-reduced-motion:reduce){.scv-card *{animation:none!important;transition:none!important}}';
    document.head.appendChild(s);
  }

  /* Count-up numbers */
  function countUp(root) {
    (root || document).querySelectorAll('[data-count]').forEach(function (el) {
      var to = +el.getAttribute('data-count'), t0 = performance.now(), d = 900;
      (function f(t) { var k = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
    });
  }

  /* Double progress ring: outer = me, inner = partner */
  function ring(a, b, total, labelA, labelB) {
    var R1 = 52, R2 = 40, C1 = 2 * Math.PI * R1, C2 = 2 * Math.PI * R2;
    var h = '<svg width="132" height="132" viewBox="0 0 132 132" style="flex:none"><defs><linearGradient id="scvG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0c9a6"/><stop offset="1" stop-color="#a8596a"/></linearGradient><linearGradient id="scvG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc9dc"/><stop offset="1" stop-color="#b0567e"/></linearGradient></defs>' +
      '<circle cx="66" cy="66" r="' + R1 + '" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="9"/>' +
      '<circle class="scv-ring-arc" data-off="' + (C1 * (1 - a / total)).toFixed(1) + '" cx="66" cy="66" r="' + R1 + '" fill="none" stroke="url(#scvG1)" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + C1.toFixed(1) + '" stroke-dashoffset="' + C1.toFixed(1) + '" transform="rotate(-90 66 66)"/>';
    if (b != null) h += '<circle cx="66" cy="66" r="' + R2 + '" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="7"/>' +
      '<circle class="scv-ring-arc" data-off="' + (C2 * (1 - b / total)).toFixed(1) + '" cx="66" cy="66" r="' + R2 + '" fill="none" stroke="url(#scvG2)" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + C2.toFixed(1) + '" stroke-dashoffset="' + C2.toFixed(1) + '" transform="rotate(-90 66 66)"/>';
    h += '<text x="66" y="66" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="30" fill="#fff"><tspan data-count="' + a + '">0</tspan></text>' +
      '<text x="66" y="82" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="7" letter-spacing="1.6" fill="rgba(255,255,255,.5)">OF ' + total + ' DAYS</text></svg>';
    return h;
  }
  function animateRings(root) {
    setTimeout(function () { (root || document).querySelectorAll('.scv-ring-arc').forEach(function (c) { c.setAttribute('stroke-dashoffset', c.getAttribute('data-off')); }); }, 60);
  }

  /* Weekly bars: two series of 30 booleans → 5 weeks */
  function weekBars(a, b, nameA, nameB) {
    var w = 300, h = 120, gw = w / 5, wk = function (arr, i) { var n = 0; for (var d = i * 7; d < Math.min(30, i * 7 + 7); d++) if (arr && arr[d]) n++; return n; };
    var s = '<svg viewBox="0 0 ' + w + ' ' + (h + 22) + '" width="100%" style="display:block;margin-top:8px">';
    for (var g = 0; g <= 7; g += 7 / 2) s += '<line x1="0" x2="' + w + '" y1="' + (h - g / 7 * (h - 10)).toFixed(1) + '" y2="' + (h - g / 7 * (h - 10)).toFixed(1) + '" stroke="rgba(255,255,255,.06)"/>';
    for (var i = 0; i < 5; i++) {
      var max = i === 4 ? 2 : 7, va = wk(a, i), vb = b ? wk(b, i) : null, x = i * gw + gw / 2;
      var ha = va / 7 * (h - 10), hb = vb == null ? 0 : vb / 7 * (h - 10);
      s += '<rect class="scv-bar" data-tip="Week ' + (i + 1) + ': ' + nameA + ' ' + va + '/' + max + (vb == null ? '' : ', ' + nameB + ' ' + vb + '/' + max) + '" x="' + (x - (vb == null ? 8 : 15)) + '" y="' + h + '" data-y="' + (h - ha).toFixed(1) + '" width="14" height="0" data-h="' + ha.toFixed(1) + '" rx="5" fill="url(#scvBarA)"/>';
      if (vb != null) s += '<rect class="scv-bar" data-tip="Week ' + (i + 1) + ': ' + nameA + ' ' + va + '/' + max + ', ' + nameB + ' ' + vb + '/' + max + '" x="' + (x + 1) + '" y="' + h + '" data-y="' + (h - hb).toFixed(1) + '" width="14" height="0" data-h="' + hb.toFixed(1) + '" rx="5" fill="url(#scvBarB)"/>';
      s += '<text x="' + x + '" y="' + (h + 16) + '" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="8" letter-spacing="1.2" fill="rgba(255,255,255,.45)">WK ' + (i + 1) + '</text>';
    }
    s += '<defs><linearGradient id="scvBarA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d9a4"/><stop offset="1" stop-color="#a8596a"/></linearGradient><linearGradient id="scvBarB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9dc"/><stop offset="1" stop-color="#7a2e55"/></linearGradient></defs></svg>';
    return s;
  }
  function animateBars(root, tipEl) {
    setTimeout(function () { (root || document).querySelectorAll('.scv-bar').forEach(function (r) { r.setAttribute('height', r.getAttribute('data-h')); r.setAttribute('y', r.getAttribute('data-y')); }); }, 80);
    (root || document).querySelectorAll('.scv-bar').forEach(function (r) { r.addEventListener('click', function () { if (tipEl) tipEl.textContent = r.getAttribute('data-tip'); }); });
  }

  /* Love-language radar for two people */
  function radar(sa, sb, nameA, nameB, id) {
    var cx = 130, cy = 118, R = 84, ang = function (i) { return -Math.PI / 2 + i * 2 * Math.PI / 5; };
    var pt = function (i, v) { return [cx + Math.cos(ang(i)) * R * v, cy + Math.sin(ang(i)) * R * v]; };
    var s = '<svg viewBox="0 0 260 240" width="100%" style="display:block;max-width:300px;margin:6px auto 0">';
    [.25, .5, .75, 1].forEach(function (r) { s += '<polygon points="' + LK.map(function (k, i) { return pt(i, r).join(','); }).join(' ') + '" fill="none" stroke="rgba(255,255,255,' + (r === 1 ? .16 : .07) + ')"/>'; });
    LK.forEach(function (k, i) {
      var e = pt(i, 1), l = pt(i, 1.24);
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="rgba(255,255,255,.07)"/>';
      s += '<g transform="translate(' + (l[0] - 9) + ' ' + (l[1] - 17) + ')">' + icon(k, 18, LANG[k][2], 1.4) + '</g><text x="' + l[0] + '" y="' + (l[1] + 9) + '" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="7.5" letter-spacing="1.2" fill="rgba(255,255,255,.6)">' + LANG[k][0].toUpperCase() + '</text>';
    });
    var poly = function (sh, col, cls) { if (!sh) return ''; return '<polygon class="scv-poly ' + cls + '" style="transform-origin:' + cx + 'px ' + cy + 'px" points="' + sh.map(function (v, i) { return pt(i, Math.max(.06, v)).join(','); }).join(' ') + '" fill="' + col + '" fill-opacity=".22" stroke="' + col + '" stroke-width="1.6" stroke-linejoin="round"/>' + sh.map(function (v, i) { var p = pt(i, Math.max(.06, v)); return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="' + col + '"/>'; }).join(''); };
    s += '<g data-who="a">' + poly(sa, GOLD, id + 'A') + '</g><g data-who="b">' + poly(sb, ROSE, id + 'B') + '</g></svg>';
    s += '<div class="scv-legend"><button onclick="SCV.toggle(this,\'' + id + 'A\')"><i style="background:' + GOLD + '"></i>' + nameA + '</button>' + (sb ? '<button onclick="SCV.toggle(this,\'' + id + 'B\')"><i style="background:' + ROSE + '"></i>' + nameB + '</button>' : '') + '</div>';
    return s;
  }
  function toggle(btn, cls) { btn.classList.toggle('off'); var off = btn.classList.contains('off'); document.querySelectorAll('.' + cls).forEach(function (e) { e.style.opacity = off ? 0 : 1; }); }

  /* Enneagram wheel with both types */
  var ENN = ['', 'Perfectionist', 'Helper', 'Performer', 'Romantic', 'Investigator', 'Loyalist', 'Enthusiast', 'Challenger', 'Peacemaker'];
  function ennea(ta, tb, nameA, nameB, tipId) {
    var cx = 130, cy = 120, R = 86, p = function (n) { var a = -Math.PI / 2 + (n % 9) / 9 * 2 * Math.PI; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; };
    var s = '<svg viewBox="0 0 260 245" width="100%" style="display:block;max-width:300px;margin:6px auto 0">';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="rgba(230,185,143,.3)"/>';
    s += '<polygon points="' + [9, 3, 6].map(function (n) { return p(n).join(','); }).join(' ') + '" fill="none" stroke="rgba(230,185,143,.18)"/>';
    s += '<polyline points="' + [1, 4, 2, 8, 5, 7, 1].map(function (n) { return p(n).join(','); }).join(' ') + '" fill="none" stroke="rgba(230,185,143,.18)"/>';
    for (var n = 1; n <= 9; n++) {
      var q = p(n), isA = n === ta, isB = n === tb, r = isA || isB ? 13 : 9;
      if (isA && isB) s += '<circle class="scv-pulse" cx="' + q[0] + '" cy="' + q[1] + '" r="19" fill="none" stroke="#fff" stroke-opacity=".5"/>';
      else if (isA || isB) s += '<circle class="scv-pulse" cx="' + q[0] + '" cy="' + q[1] + '" r="18" fill="none" stroke="' + (isA ? GOLD : ROSE) + '" stroke-opacity=".6"/>';
      s += '<g style="cursor:pointer" onclick="SCV.enTip(' + n + ',\'' + tipId + '\')"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + r + '" fill="' + (isA && isB ? 'url(#scvBoth)' : isA ? GOLD : isB ? ROSE : 'rgba(40,10,28,.9)') + '" stroke="' + (isA || isB ? '#fff' : 'rgba(230,185,143,.4)') + '" stroke-width="1"/>' +
        '<text x="' + q[0] + '" y="' + (q[1] + 4) + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="' + (isA || isB ? 14 : 11) + '" fill="' + (isA || isB ? '#2a0717' : 'rgba(255,255,255,.7)') + '">' + n + '</text></g>';
    }
    s += '<defs><linearGradient id="scvBoth"><stop offset=".5" stop-color="' + GOLD + '"/><stop offset=".5" stop-color="' + ROSE + '"/></linearGradient></defs>';
    s += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="14" fill="rgba(255,255,255,.55)">tap a number</text></svg>';
    s += '<div class="scv-legend">' + (ta ? '<span style="display:flex;gap:6px;align-items:center"><i style="background:' + GOLD + '"></i>' + nameA + ' · ' + ta + '</span>' : '') + (tb ? '<span style="display:flex;gap:6px;align-items:center"><i style="background:' + ROSE + '"></i>' + nameB + ' · ' + tb + '</span>' : '') + '</div>';
    return s;
  }
  var EN_TIP = ['', 'Principled and careful. Feels loved when their effort is noticed.', 'Warm and giving. Feels loved when someone asks what they need.', 'Driven and bright. Feels loved for who they are, not what they do.', 'Deep and feeling. Feels loved when they are truly understood.', 'Private and thoughtful. Feels loved with space and calm.', 'Loyal and careful. Feels loved through consistency.', 'Playful and curious. Feels loved through shared adventures.', 'Strong and protective. Feels loved through honesty.', 'Easygoing and kind. Feels loved when their opinion is asked for.'];
  function enTip(n, id) { var el = document.getElementById(id); if (el) el.innerHTML = '<b style="color:' + CHAMP + '">Type ' + n + ' · The ' + ENN[n] + '</b><br>' + EN_TIP[n]; }

  /* Donut: counts by key */
  function donut(counts, labels, colors, center) {
    var tot = 0, keys = Object.keys(counts).filter(function (k) { return counts[k] > 0; }); keys.forEach(function (k) { tot += counts[k]; });
    var R = 46, C = 2 * Math.PI * R, off = 0, s = '<svg width="120" height="120" viewBox="0 0 120 120" style="flex:none"><circle cx="60" cy="60" r="' + R + '" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="14"/>';
    keys.forEach(function (k) { var len = counts[k] / tot * C; s += '<circle cx="60" cy="60" r="' + R + '" fill="none" stroke="' + (colors[k] || GOLD) + '" stroke-width="14" stroke-dasharray="' + Math.max(0, len - 2).toFixed(1) + ' ' + C.toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '" transform="rotate(-90 60 60)"><animate attributeName="stroke-dasharray" from="0 ' + C.toFixed(1) + '" to="' + Math.max(0, len - 2).toFixed(1) + ' ' + C.toFixed(1) + '" dur="1.1s" fill="freeze"/></circle>'; off += len; });
    s += '<text x="60" y="62" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="26" fill="#fff">' + tot + '</text><text x="60" y="76" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="6.5" letter-spacing="1.4" fill="rgba(255,255,255,.5)">' + (center || 'TOTAL') + '</text></svg>';
    var leg = '<div style="flex:1;display:grid;gap:6px">' + keys.map(function (k) { return '<div style="display:flex;align-items:center;gap:8px;font-size:11px;color:rgba(255,255,255,.75)"><i style="width:9px;height:9px;border-radius:50%;background:' + (colors[k] || GOLD) + '"></i>' + (labels[k] || k) + '<span style="margin-left:auto;color:rgba(255,255,255,.45)">' + Math.round(counts[k] / tot * 100) + '%</span></div>'; }).join('') + '</div>';
    return tot ? '<div class="scv-row">' + s + leg + '</div>' : '';
  }

  /* Sparkline of cumulative nights over the last 30 days */
  function nightsLine(nights) {
    var days = [], set = {}; (nights || []).forEach(function (d) { set[d] = 1; });
    for (var i = 29; i >= 0; i--) { var d = new Date(Date.now() - i * 864e5); days.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)); }
    var cum = 0, pts = days.map(function (d, i) { if (set[d]) cum++; return [i, cum]; }), max = Math.max(5, cum);
    var w = 300, h = 90, X = function (i) { return 6 + i / 29 * (w - 12); }, Y = function (v) { return h - 8 - v / max * (h - 22); };
    var line = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join('');
    var s = '<svg viewBox="0 0 ' + w + ' ' + (h + 14) + '" width="100%" style="display:block;margin-top:6px"><defs><linearGradient id="scvArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ROSE + '" stop-opacity=".45"/><stop offset="1" stop-color="' + ROSE + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + line + 'L' + X(29) + ' ' + (h - 8) + 'L' + X(0) + ' ' + (h - 8) + 'Z" fill="url(#scvArea)"/>' +
      '<path d="' + line + '" fill="none" stroke="' + ROSE + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="800" stroke-dashoffset="800"><animate attributeName="stroke-dashoffset" to="0" dur="1.6s" fill="freeze"/></path>';
    pts.forEach(function (p, i) { if (set[days[i]]) s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="2.6" fill="#fff" stroke="' + ROSE + '"/>'; });
    s += '<text x="6" y="' + (h + 10) + '" font-family="Montserrat,sans-serif" font-size="7.5" letter-spacing="1.2" fill="rgba(255,255,255,.4)">30 DAYS AGO</text><text x="' + (w - 6) + '" y="' + (h + 10) + '" text-anchor="end" font-family="Montserrat,sans-serif" font-size="7.5" letter-spacing="1.2" fill="rgba(255,255,255,.4)">TONIGHT</text></svg>';
    return s;
  }
  function tabs(id, items) {
    return '<div class="scv-tabs" id="' + id + '">' + items.map(function (t, i) { return '<button class="' + (i ? '' : 'on') + '" onclick="SCV.tab(\'' + id + '\',' + i + ')">' + t + '</button>'; }).join('') + '</div>';
  }
  function tab(id, i) {
    var bar = document.getElementById(id); if (!bar) return;
    bar.querySelectorAll('button').forEach(function (b, k) { b.classList.toggle('on', k === i); });
    var host = bar.parentNode; host.querySelectorAll('.scv-panel[data-tabs="' + id + '"]').forEach(function (p, k) { p.classList.toggle('on', k === i); if (k === i) { animateBars(p, host.querySelector('.scv-tip')); countUp(p); } });
  }
  W.SCV = { icon: icon, css: css, countUp: countUp, ring: ring, animateRings: animateRings, weekBars: weekBars, animateBars: animateBars, radar: radar, toggle: toggle, ennea: ennea, enTip: enTip, donut: donut, nightsLine: nightsLine, tabs: tabs, tab: tab, langShape: langShape, LANG: LANG, LK: LK, ENN: ENN };
})(window);
