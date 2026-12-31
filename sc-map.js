/* Marmaroph · Sacred Connection · Our map (visual diagnosis)
   One visual map of the couple, used on the ritual's daily page and in the Pillow Game results:
   a harmony ring, the 3 quiz results of both partners, a radar of 5 areas (tap one to explore),
   and two buttons, Where we match / To work on, opening an interactive sheet with area filters,
   charts per area (love-language bars, Enneagram wheel, money map) and cards that open on tap.
   Data: localStorage sc_dg (written by the Pillow Game, synced with the account backup) + scg_state. */
(function () {
  function gs() { try { return JSON.parse(localStorage.getItem('scg_state') || 'null') || {}; } catch (e) { return {}; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, s, c) { return window.SCV ? SCV.icon(n, s || 20, c) : ''; }
  function names() { var g = gs(); return { a: g.a || (typeof myName === 'function' && myName()) || 'You', b: g.b || 'Partner' }; }
  function mdone(m) { return !!(m && m.at && m.extra && m.home); }
  function TYPES() { return window.SC_TYPES || window.ENN || {}; }
  var LN = { words: 'Words', time: 'Quality Time', gifts: 'Gifts', service: 'Service', touch: 'Touch' };
  var LICO = { words: 'words', time: 'time', gifts: 'gifts', service: 'service', touch: 'touch' };
  function dg() { try { return JSON.parse(localStorage.getItem('sc_dg') || 'null') || null; } catch (e) { return null; } }
  function mapLists() {
    var D = dg() || { S: [], W: [] }, AI = gs().diagAI, S = (D.S || []).slice(), W = (D.W || []).slice();
    if (AI && AI.strengths) {
      AI.strengths.forEach(function (x) { S.push({ ic: 'sparkle', t: x.t, why: x.why, src: x.source, ai: 1 }); });
      AI.work.forEach(function (x) { W.push({ ic: 'sparkle', t: x.t, why: x.why, tr: x.try, src: x.source, ai: 1 }); });
    }
    return { S: S, W: W, D: D, AI: AI };
  }
  /* areas of a couple: each insight belongs to one */
  var AREAS = [
    { k: 'love', n: 'Love', ic: 'heart', c: '#e89ab8' },
    { k: 'type', n: 'Types', ic: 'compass', c: '#c9a7ff' },
    { k: 'money', n: 'Money', ic: 'chart', c: '#cfe8bd' },
    { k: 'bond', n: 'Closeness', ic: 'flame', c: '#ffb38a' },
    { k: 'talk', n: 'Talk', ic: 'words', c: '#9fd3e8' }
  ];
  function areaOf(x) {
    var t = (x.src || '') + ' ' + (x.t || '') + ' ' + (x.why || '');
    if (/Chapman|love language|Quality Time|Touch|Words of|Gifts|Service/i.test(t)) return 'love';
    if (/Cron|Enneagram|Riso|type|stressed|wing/i.test(t)) return 'type';
    if (x.ic === 'chart' || /money|saver|spend|finance|Dew|Klontz/i.test(t)) return 'money';
    if (/Johnson|Hold Me|touch|intima|close|bond|attach|spicy|desire/i.test(t)) return 'bond';
    return 'talk';
  }
  function areaStats(L) {
    var st = {}; AREAS.forEach(function (a) { st[a.k] = { s: 0, w: 0 }; });
    L.S.forEach(function (x) { st[x.a = areaOf(x)].s++; }); L.W.forEach(function (x) { st[x.a = areaOf(x)].w++; });
    return st;
  }
  function tries() { try { return JSON.parse(localStorage.getItem('sc_omtry') || '{}') || {}; } catch (e) { return {}; } }
  function keyOf(x) { return String(x.t || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 40); }

  function mapCss() {
    if (document.getElementById('omCss')) return;
    var st = document.createElement('style'); st.id = 'omCss';
    st.textContent = '.om{margin:0 0 18px;padding:18px 14px 16px;border-radius:24px;position:relative;overflow:hidden;background:linear-gradient(155deg,rgba(110,28,70,.72),rgba(32,6,24,.92));border:1px solid rgba(230,185,143,.3);box-shadow:0 14px 34px rgba(0,0,0,.3)}' +
      '.om:before{content:"";position:absolute;width:280px;height:280px;left:50%;top:-150px;margin-left:-140px;border-radius:50%;background:radial-gradient(circle,rgba(232,154,184,.28),transparent 70%);animation:omGlow 6s ease-in-out infinite;pointer-events:none}@keyframes omGlow{50%{transform:scale(1.18);opacity:.65}}' +
      '.om-ey{position:relative;font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#e6b98f;font-weight:700;text-align:center}.om-t{position:relative;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:26px;color:#fff;text-align:center;margin:2px 0 10px}' +
      '.om-us{position:relative;display:grid;grid-template-columns:1fr 104px 1fr;align-items:center;gap:4px}.om-p{text-align:center}.om-p .om-n{font-family:"Cormorant Garamond",serif;font-size:18px;color:#fff;margin:5px 0 0}' +
      '.om-av{display:inline-block;border-radius:50%;padding:3px;background:conic-gradient(#e6b98f,#e89ab8,#e6b98f);animation:omSpin 8s linear infinite}.om-av>*{animation:omSpin 8s linear infinite reverse}@keyframes omSpin{to{transform:rotate(360deg)}}' +
      '.om-ring{position:relative;width:104px;height:104px;cursor:pointer}.om-ring svg{position:absolute;inset:0;transform:rotate(-90deg)}.om-ring .arc{transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)}' +
      '.om-ring .lbl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.om-ring b{font-family:"Cormorant Garamond",serif;font-size:30px;line-height:1;color:#fff;font-weight:500}.om-ring small{font-size:7.5px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.6);margin-top:2px}' +
      '.om-qz{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin-top:12px}.om-r{display:flex;align-items:center;gap:7px;padding:6px 8px;border-radius:11px;background:rgba(255,255,255,.05);font-size:11px;color:#fff;text-align:left;animation:omIn .5s both}.om-r span{display:block;font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45)}.om-r.miss{opacity:.45}@keyframes omIn{from{opacity:0;transform:translateY(6px)}}' +
      '.om-rad{position:relative;margin:12px auto 0;width:100%;max-width:300px}.om-rad svg{display:block;width:100%;height:auto;overflow:visible}.om-rad .poly{transform-origin:150px 128px;animation:omGrow 1.4s cubic-bezier(.2,.9,.3,1.2) both}@keyframes omGrow{from{transform:scale(0);opacity:0}}' +
      '.om-rad .ax{cursor:pointer}.om-rad .ax:hover circle,.om-rad .ax:focus circle{stroke-width:2.5}.om-rad .pt{animation:omPulse 2.4s ease-in-out infinite}@keyframes omPulse{50%{r:6}}' +
      '.om-hint{position:relative;text-align:center;font-size:10px;color:rgba(255,255,255,.45);margin-top:2px}' +
      '.om-btns{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px}.om-b{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;border-radius:16px;border:1px solid;cursor:pointer;font-family:inherit;color:#fff;transition:transform .2s}.om-b:active{transform:scale(.96)}' +
      '.om-b b{font-family:"Cormorant Garamond",serif;font-size:28px;line-height:1;font-weight:500}.om-b small{font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:700}' +
      '.om-b.ok{background:linear-gradient(160deg,rgba(159,211,199,.22),rgba(159,211,199,.06));border-color:rgba(159,211,199,.45)}.om-b.ok b{color:#bfe8de}.om-b.wk{background:linear-gradient(160deg,rgba(240,161,127,.22),rgba(240,161,127,.06));border-color:rgba(240,161,127,.45)}.om-b.wk b{color:#ffc2a6}' +
      '.om-foc{position:relative;margin-top:12px;padding:11px 12px;border-radius:14px;background:rgba(243,217,164,.1);font-size:12px;line-height:1.5;color:#fff}.om-foc span{display:block;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#e6b98f;font-weight:700;margin-bottom:3px}' +
      '.om-more{position:relative;display:block;width:100%;margin-top:10px;background:none;border:none;color:#e6b98f;font-family:inherit;font-size:11px;letter-spacing:.08em;cursor:pointer}' +
      '.om-sh{position:fixed;inset:0;z-index:9000;background:rgba(10,2,8,.62);display:flex;align-items:flex-end;justify-content:center;animation:omFade .25s both}@keyframes omFade{from{opacity:0}}' +
      '.om-in{width:100%;max-width:480px;max-height:88vh;overflow:auto;padding:18px 16px 28px;border-radius:26px 26px 0 0;background:linear-gradient(180deg,#3b0c28,#1a0512);border-top:1px solid rgba(230,185,143,.35);animation:omUp .35s cubic-bezier(.2,.9,.3,1) both}@keyframes omUp{from{transform:translateY(40px);opacity:0}}' +
      '.om-seg{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:14px;background:rgba(255,255,255,.06);margin:4px 0 12px;position:relative}.om-seg button{position:relative;z-index:1;padding:10px;border:none;background:none;color:rgba(255,255,255,.6);font-family:inherit;font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;cursor:pointer;transition:color .3s}.om-seg button.on{color:#2a0717}' +
      '.om-seg i{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:11px;transition:transform .35s cubic-bezier(.2,.9,.3,1.1),background .35s}.om-seg.wk i{transform:translateX(100%)}' +
      '.om-chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:10px;scrollbar-width:none}.om-chips button{flex:none;display:flex;align-items:center;gap:5px;padding:7px 11px;border-radius:99px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:rgba(255,255,255,.75);font-family:inherit;font-size:11px;cursor:pointer;transition:all .25s}.om-chips button.on{background:rgba(243,217,164,.16);border-color:#e6b98f;color:#fff}.om-chips em{font-style:normal;font-size:9.5px;opacity:.6}' +
      '.om-viz{margin-bottom:12px;padding:14px 12px;border-radius:16px;background:rgba(255,255,255,.04);animation:omIn .4s both}.om-viz h4{margin:0 0 10px;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#e6b98f;font-weight:700}' +
      '.om-ll{display:grid;grid-template-columns:62px 1fr;gap:6px 8px;align-items:center;font-size:10.5px;color:rgba(255,255,255,.75)}.om-bar{position:relative;height:7px;border-radius:7px;background:rgba(255,255,255,.07);overflow:hidden;margin:2px 0}.om-bar i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:7px;transition:width 1.2s cubic-bezier(.2,.8,.2,1)}' +
      '.om-leg{display:flex;gap:14px;justify-content:center;margin-top:10px;font-size:10px;color:rgba(255,255,255,.6)}.om-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:-1px}' +
      '.om-it{border-radius:16px;margin-top:8px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);overflow:hidden;cursor:pointer;animation:omIn .45s both;transition:background .25s,border-color .25s}.om-it.open{background:rgba(255,255,255,.07);border-color:rgba(230,185,143,.3)}' +
      '.om-it-h{display:flex;align-items:center;gap:11px;padding:12px}.om-it-h .ic{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center}.om-it-h b{flex:1;font-size:13px;color:#fff;font-weight:600;line-height:1.35}.om-it-h em{font-style:normal;color:rgba(255,255,255,.4);transition:transform .3s}.om-it.open .om-it-h em{transform:rotate(90deg)}' +
      '.om-it-b{max-height:0;overflow:hidden;transition:max-height .45s ease;padding:0 12px 0 57px}.om-it.open .om-it-b{max-height:420px;padding-bottom:12px}.om-it-b p{font-size:12px;line-height:1.55;color:rgba(255,255,255,.75);margin:0}' +
      '.om-try{margin-top:8px;padding:9px 10px;border-radius:11px;background:rgba(243,217,164,.1);font-size:11.5px;color:#f6e8de;line-height:1.5}.om-src{font-size:9.5px;color:rgba(255,255,255,.4);margin-top:7px}.om-do{margin-top:9px;padding:8px 13px;border-radius:99px;border:1px solid rgba(243,217,164,.5);background:none;color:#f3d9a4;font-family:inherit;font-size:10.5px;font-weight:700;letter-spacing:.06em;cursor:pointer}.om-do.on{background:#e6b98f;color:#2a0717;border-color:#e6b98f}' +
      '.om-it .tag{flex:none;font-size:8.5px;padding:3px 7px;border-radius:99px;background:rgba(243,217,164,.18);color:#f3d9a4;letter-spacing:.06em}';
    document.head.appendChild(st);
  }
  function ring(pct) {
    var R = 44, C = 2 * Math.PI * R, off = C * (1 - pct / 100);
    return '<svg viewBox="0 0 104 104"><defs><linearGradient id="omRg" x1="0" x2="1"><stop offset="0" stop-color="#9fd3c7"/><stop offset=".55" stop-color="#e6b98f"/><stop offset="1" stop-color="#e89ab8"/></linearGradient></defs>' +
      '<circle cx="52" cy="52" r="' + R + '" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="8"/>' +
      '<circle class="arc" cx="52" cy="52" r="' + R + '" fill="none" stroke="url(#omRg)" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-off="' + off.toFixed(1) + '"/></svg>';
  }
  function radar(st) {
    var cx = 150, cy = 128, R = 86, n = AREAS.length, pts = [], grid = '', axes = '';
    var P = function (i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
    [0.33, 0.66, 1].forEach(function (f) { grid += '<polygon points="' + AREAS.map(function (x, i) { return P(i, R * f).join(','); }).join(' ') + '" fill="none" stroke="rgba(255,255,255,' + (f === 1 ? .16 : .07) + ')"/>'; });
    AREAS.forEach(function (A, i) {
      var v = st[A.k], tot = v.s + v.w, f = tot ? 0.25 + 0.75 * v.s / tot : 0.18;
      pts.push(P(i, R * f));
      var e = P(i, R), l = P(i, R + 26);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="rgba(255,255,255,.07)"/>' +
        '<g class="ax" tabindex="0" onclick="omSheet(\'S\',\'' + A.k + '\')"><circle cx="' + l[0] + '" cy="' + l[1] + '" r="17" fill="rgba(42,7,23,.85)" stroke="' + A.c + '" stroke-width="1.2"/>' +
        '<foreignObject x="' + (l[0] - 9) + '" y="' + (l[1] - 9) + '" width="18" height="18">' + ic(A.ic, 18, A.c) + '</foreignObject>' +
        '<text x="' + l[0] + '" y="' + (l[1] + 29) + '" text-anchor="middle" font-size="9.5" fill="rgba(255,255,255,.75)" font-family="inherit">' + A.n + (tot ? ' · ' + v.s + '/' + tot : '') + '</text></g>';
    });
    var poly = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 300 280"><defs><radialGradient id="omRp"><stop offset="0" stop-color="#e89ab8" stop-opacity=".55"/><stop offset="1" stop-color="#e6b98f" stop-opacity=".25"/></radialGradient></defs>' + grid + axes +
      '<polygon class="poly" points="' + poly + '" fill="url(#omRp)" stroke="#f3d9a4" stroke-width="1.6" stroke-linejoin="round"/>' +
      pts.map(function (p, i) { return '<circle class="pt" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4" fill="' + AREAS[i].c + '" style="animation-delay:' + (i * .3) + 's"/>'; }).join('') + '</svg>';
  }
  function mapCard(id, opt) {
    opt = opt || {}; var host = document.getElementById(id || 'scMapHome'); if (!host) return;
    mapCss();
    var g = gs(), n = names(), T = TYPES(), MS = window.SCM && SCM.STYLE, L = mapLists(), st = areaStats(L);
    var tot = L.S.length + L.W.length, pct = tot ? Math.round(100 * L.S.length / tot) : 0;
    var rows = function (w) {
      var m = (g.mirror || {})[w], l = (g.lang || {})[w], mo = (g.money || {})[w];
      var row = function (ok, icon, k, v, d) { return '<div class="om-r' + (ok ? '' : ' miss') + '" style="animation-delay:' + d + 's">' + ic(icon, 15, ok ? '#f3d9a4' : 'rgba(255,255,255,.4)') + '<div><span>' + k + '</span>' + (ok ? v : 'not yet') + '</div></div>'; };
      return row(m && m.self, 'compass', 'Type', m && m.self ? m.self + (m.wing ? 'w' + m.wing : '') + ' · ' + (T[m.self] && T[m.self].n ? T[m.self].n.replace('The ', '') : '') : '', .1) +
        row(l && l.p, (l && l.p && LICO[l.p]) || 'heart', 'Love language', l && l.p ? LN[l.p] : '', .2) +
        row(mdone(mo), 'chart', 'Money', mdone(mo) && MS && MS[mo.extra] ? MS[mo.extra].n.replace('The ', '') : '', .3);
    };
    var focus = (L.AI && L.AI.focus) || ((L.W.filter(function (x) { return x.tr; })[0] || {}).tr) || '';
    host.innerHTML = '<div class="om"><div class="om-ey">Our map</div><div class="om-t">' + esc(n.a) + ' &amp; ' + esc(n.b) + '</div>' +
      '<div class="om-us"><div class="om-p"><div class="om-av">' + (window.SCP ? SCP.avatar('a', 54, n.a) : '') + '</div><div class="om-n">' + esc(n.a) + '</div></div>' +
      '<div class="om-ring" onclick="omSheet(\'S\')">' + ring(pct) + '<div class="lbl"><b data-count="' + pct + '">0</b><small>' + (tot ? 'in tune' : 'filling in') + '</small></div></div>' +
      '<div class="om-p"><div class="om-av">' + (window.SCP ? SCP.avatar('b', 54, n.b) : '') + '</div><div class="om-n">' + esc(n.b) + '</div></div></div>' +
      '<div class="om-qz"><div>' + rows('a') + '</div><div>' + rows('b') + '</div></div>' +
      (tot ? '<div class="om-rad">' + radar(st) + '</div><div class="om-hint">Tap an area to explore it</div>' : '') +
      '<div class="om-btns"><button class="om-b ok" onclick="omSheet(\'S\')"><b>' + L.S.length + '</b><small>' + ic('heart', 12, '#bfe8de') + ' Where we match</small></button><button class="om-b wk" onclick="omSheet(\'W\')"><b>' + L.W.length + '</b><small>' + ic('sprout', 12, '#ffc2a6') + ' To work on</small></button></div>' +
      (focus ? '<div class="om-foc"><span>This week\'s focus</span>' + esc(focus) + '</div>' : '') +
      (!tot ? '<div class="om-foc"><span>Your map is filling in</span>Finish your 3 quizzes and play a few cards together. Your matches and what to work on appear here.</div>' : '') +
      (opt.noMore ? '' : '<button class="om-more" onclick="openTool(\'game\',\'The Pillow Game\')">Open the full map and our results →</button>') + '</div>';
    setTimeout(function () {
      var a = host.querySelector('.arc'); if (a) a.style.strokeDashoffset = a.getAttribute('data-off');
      var b = host.querySelector('[data-count]'); if (b) { var to = +b.getAttribute('data-count'), t0 = Date.now(); (function step() { var k = Math.min(1, (Date.now() - t0) / 1400); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + (tot ? '%' : ''); if (k < 1) requestAnimationFrame(step); })(); }
    }, 120);
  }
  function areaViz(area) {
    var g = gs(), n = names();
    if (area === 'love') {
      var A = (g.lang || {}).a || {}, B = (g.lang || {}).b || {}, sa = A.score || {}, sb = B.score || {};
      var mx = Math.max.apply(null, ['words', 'time', 'gifts', 'service', 'touch'].map(function (k) { return Math.max(sa[k] || 0, sb[k] || 0); }).concat([1]));
      if (!A.p && !B.p) return '';
      return '<div class="om-viz"><h4>How you each feel loved</h4><div class="om-ll">' + ['words', 'time', 'gifts', 'service', 'touch'].map(function (k) {
        var va = sa[k] != null ? sa[k] / mx : (A.p === k ? 1 : A.s === k ? .7 : .2), vb = sb[k] != null ? sb[k] / mx : (B.p === k ? 1 : B.s === k ? .7 : .2);
        return '<div>' + ic(LICO[k], 12, '#f3d9a4') + ' ' + LN[k].replace('Quality ', '') + '</div><div><div class="om-bar"><i data-w="' + Math.round(va * 100) + '" style="background:linear-gradient(90deg,#e6b98f,#f3d9a4)"></i></div><div class="om-bar"><i data-w="' + Math.round(vb * 100) + '" style="background:linear-gradient(90deg,#e89ab8,#f3c1cf)"></i></div></div>';
      }).join('') + '</div><div class="om-leg"><span><i style="background:#e6b98f"></i>' + esc(n.a) + '</span><span><i style="background:#e89ab8"></i>' + esc(n.b) + '</span></div></div>';
    }
    if (area === 'type') {
      var M = g.mirror || {}, ta = M.a && M.a.self, tb = M.b && M.b.self, T = TYPES();
      if (!ta && !tb) return '';
      var cx = 110, cy = 92, R = 70, P = function (t) { var a = -Math.PI / 2 + (t % 9) * 2 * Math.PI / 9; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; };
      var dots = ''; for (var t = 1; t <= 9; t++) { var p = P(t); dots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (t === ta || t === tb ? 0 : 11) + '" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.15)"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" font-size="11" fill="rgba(255,255,255,' + (t === ta || t === tb ? 0 : .45) + ')">' + t + '</text>'; }
      var me = function (t, c, who, d) { if (!t) return ''; var p = P(t); return '<g style="animation:omIn .6s ' + d + 's both"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="15" fill="' + c + '"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#2a0717">' + t + '</text><text x="' + p[0] + '" y="' + (p[1] + (p[1] > cy ? 30 : -21)) + '" text-anchor="middle" font-size="9.5" fill="#fff">' + esc(who) + '</text></g>'; };
      var link = ta && tb ? (function () { var a = P(ta), b = P(tb); return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#f3d9a4" stroke-width="1.5" stroke-dasharray="4 4"><animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite"/></line>'; })() : '';
      return '<div class="om-viz"><h4>Your types on the wheel</h4><svg viewBox="0 0 220 190" style="width:100%;max-width:260px;display:block;margin:0 auto"><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="rgba(255,255,255,.1)"/>' + dots + link + me(ta, '#e6b98f', n.a, .1) + me(tb, '#e89ab8', n.b, .3) + '</svg>' +
        '<div class="om-leg">' + (ta && T[ta] ? '<span><i style="background:#e6b98f"></i>' + esc(n.a) + ': ' + esc(T[ta].n) + '</span>' : '') + (tb && T[tb] ? '<span><i style="background:#e89ab8"></i>' + esc(n.b) + ': ' + esc(T[tb].n) + '</span>' : '') + '</div></div>';
    }
    if (area === 'money' && window.SCM && SCM.mapHTML) return '<div class="om-viz">' + SCM.mapHTML(g, { id: 'omMoney' }) + '</div>';
    return '';
  }
  var OMS = { k: 'S', a: 'all' };
  window.omSheet = function (k, area) {
    OMS = { k: k || 'S', a: area || 'all' };
    var o = document.querySelector('.om-sh');
    if (!o) { o = document.createElement('div'); o.className = 'om-sh'; o.onclick = function (e) { if (e.target === o) o.remove(); }; document.body.appendChild(o); }
    omPaint(o);
  };
  window.omSet = function (k, a) { if (k) OMS.k = k; if (a) OMS.a = a; omPaint(document.querySelector('.om-sh')); };
  window.omOpen = function (el) { el.classList.toggle('open'); };
  window.omTry = function (ev, key) {
    ev.stopPropagation(); var t = tries(); if (t[key]) delete t[key]; else t[key] = new Date().toISOString().slice(0, 10);
    localStorage.setItem('sc_omtry', JSON.stringify(t));
    var b = ev.currentTarget; b.classList.toggle('on', !!t[key]); b.textContent = t[key] ? '✓ We\'re trying this' : 'We\'ll try this';
  };
  function omPaint(o) {
    if (!o) return;
    var L = mapLists(), st = areaStats(L), ok = OMS.k === 'S', all = ok ? L.S : L.W, T = tries();
    var items = OMS.a === 'all' ? all : all.filter(function (x) { return x.a === OMS.a; });
    var cnt = function (a) { return a === 'all' ? all.length : st[a][ok ? 's' : 'w']; };
    var keep = o.querySelector('.om-in'), scroll = keep ? keep.scrollTop : 0;
    o.innerHTML = '<div class="om-in"><div style="width:40px;height:4px;border-radius:4px;background:rgba(255,255,255,.2);margin:0 auto 12px"></div>' +
      '<div class="om-seg' + (ok ? '' : ' wk') + '"><i style="background:' + (ok ? '#9fd3c7' : '#f0a17f') + '"></i><button class="' + (ok ? 'on' : '') + '" onclick="omSet(\'S\')">♥ Match · ' + L.S.length + '</button><button class="' + (ok ? '' : 'on') + '" onclick="omSet(\'W\')">🌱 Work on · ' + L.W.length + '</button></div>' +
      '<div class="om-chips"><button class="' + (OMS.a === 'all' ? 'on' : '') + '" onclick="omSet(0,\'all\')">All <em>' + cnt('all') + '</em></button>' + AREAS.map(function (A) {
        return '<button class="' + (OMS.a === A.k ? 'on' : '') + '" onclick="omSet(0,\'' + A.k + '\')">' + ic(A.ic, 12, A.c) + A.n + ' <em>' + cnt(A.k) + '</em></button>'; }).join('') + '</div>' +
      (OMS.a !== 'all' ? areaViz(OMS.a) : '') +
      (items.length ? items.map(function (x, i) {
        var A = AREAS.filter(function (a) { return a.k === x.a; })[0] || AREAS[4], key = keyOf(x), on = !!T[key];
        return '<div class="om-it" style="animation-delay:' + (i * .05) + 's" onclick="omOpen(this)"><div class="om-it-h"><div class="ic" style="background:' + A.c + '22">' + ic(x.ic && x.ic.length > 1 ? x.ic : A.ic, 17, A.c) + '</div><b>' + esc(x.t) + '</b>' + (on ? '<span class="tag">trying</span>' : '') + '<em>›</em></div>' +
          '<div class="om-it-b"><p>' + esc(x.why) + '</p>' + (x.tr ? '<div class="om-try">' + ic('sparkle', 11, '#f3d9a4') + ' Try this week: ' + esc(x.tr) + '</div><button class="om-do' + (on ? ' on' : '') + '" onclick="omTry(event,\'' + key + '\')">' + (on ? '✓ We\'re trying this' : 'We\'ll try this') + '</button>' : '') +
          (x.src ? '<div class="om-src">' + (x.ai ? 'From your reading · ' : '') + esc(x.src) + '</div>' : '') + '</div></div>';
      }).join('') : '<p style="font-size:12.5px;color:rgba(255,255,255,.7);padding:14px 0">Nothing here yet. It fills in as you finish your quizzes and answer cards together.</p>') +
      '<button class="btn btn-primary" style="width:100%;margin-top:14px" onclick="this.closest(\'.om-sh\').remove();window.SCMAP&&SCMAP.refresh()">Close</button></div>';
    var inn = o.querySelector('.om-in'); if (keep) { inn.style.animation = 'none'; inn.scrollTop = scroll; }
    setTimeout(function () {
      o.querySelectorAll('.om-bar i[data-w]').forEach(function (b) { b.style.width = b.getAttribute('data-w') + '%'; });
      if (window.SCM && SCM.animate) SCM.animate(o);
    }, 60);
  }

  var LAST = {};
  window.SCMAP = { card: function (id, opt) { LAST[id] = opt || {}; mapCard(id, opt); }, sheet: window.omSheet, refresh: function () { Object.keys(LAST).forEach(function (id) { mapCard(id, LAST[id]); }); } };
  window.addEventListener('storage', function (e) { if (e.key === 'sc_dg' || e.key === 'scg_state') window.SCMAP.refresh(); });
})();
