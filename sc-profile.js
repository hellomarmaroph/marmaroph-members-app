/* Sacred Connection · "Our couple profile" on the ritual's main screen.
   The relationship-stage quiz lives here, answered together once. Every game in the ritual
   reads it (scg_state.stage). When it's filled, the card shows the answers, not the questions. */
(function () {
  if (typeof show !== 'function' || !window.STAGE_QUIZ) return;
  var ICO = { 1: 'sparkle', 2: 'sprout', 3: 'home', 4: 'tree' };
  function gs() { try { return JSON.parse(localStorage.getItem('scg_state') || 'null') || {}; } catch (e) { return {}; } }
  function save(g) { try { localStorage.setItem('scg_state', JSON.stringify(g)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, s, c) { return window.SCV ? SCV.icon(n, s || 20, c) : ''; }
  function ansText(st) {
    var a = st.ans || {}, out = [];
    STAGE_QUIZ.forEach(function (q) { var o = q.o[a[q.k]]; if (o) out.push(o[0]); });
    return out;
  }

  var css = document.createElement('style');
  css.textContent =
    '.cpf{margin:14px 18px 0;padding:18px;border-radius:20px;border:1px solid rgba(230,185,143,.3);background:radial-gradient(circle at 15% 0%,rgba(243,217,164,.14),rgba(60,12,40,.4));position:relative;overflow:hidden}' +
    '.cpf-h{display:flex;align-items:center;gap:8px;font-size:9.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}' +
    '.cpf-t{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:24px;color:#fff;margin-top:6px;line-height:1.15}' +
    '.cpf-s{font-size:12px;color:rgba(255,255,255,.62);line-height:1.6;margin-top:6px}' +
    '.cpf-stage{display:flex;align-items:center;gap:14px;margin-top:12px}' +
    '.cpf-badge{width:58px;height:58px;border-radius:18px;flex:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 25%,rgba(243,217,164,.3),rgba(232,154,184,.08));border:1px solid rgba(230,185,143,.4);box-shadow:0 0 24px rgba(243,217,164,.18)}' +
    '.cpf-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.cpf-chips span{font-size:10.5px;color:#fff;padding:6px 10px;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}' +
    '.cpf-path{display:flex;gap:4px;margin-top:14px}.cpf-path div{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,.1)}.cpf-path div.on{background:linear-gradient(90deg,#f3d9a4,#c9867a)}' +
    '.cpf-pl{display:flex;justify-content:space-between;margin-top:6px;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.4)}.cpf-pl b{color:var(--gold);font-weight:600}' +
    '.cpf-edit{all:unset;cursor:pointer;position:absolute;top:16px;right:16px;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.55);display:flex;align-items:center;gap:5px}' +
    '#s-profile .pf-wrap{padding:0 18px 30px}.pf-q{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:26px;color:#fff;text-align:center;margin-top:18px;line-height:1.2}' +
    '.pf-bar{height:3px;border-radius:3px;background:rgba(255,255,255,.1);margin:18px 0 0;overflow:hidden}.pf-bar i{display:block;height:100%;background:linear-gradient(90deg,#f3d9a4,#e89ab8);transition:width .4s}' +
    '.pf-o{display:block;width:100%;text-align:left;margin-top:10px;padding:16px 18px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#fff;font:inherit;font-size:14px;cursor:pointer;transition:all .25s}' +
    '.pf-o.on{border-color:var(--gold);background:rgba(230,185,143,.14)}' +
    '.s4-prof{margin:12px 18px 0;padding:10px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);display:flex;align-items:center;gap:10px;cursor:pointer}' +
    '.s4-prof b{font-family:"Cormorant Garamond",serif;font-size:17px;font-weight:500;color:#fff}.s4-prof span{font-size:10.5px;color:rgba(255,255,255,.55)}';
  document.head.appendChild(css);

  var sec = document.createElement('section');
  sec.className = 'screen'; sec.id = 's-profile';
  sec.innerHTML = '<div class="stage-head"><span class="back-link" onclick="pfBack()">← My ritual</span><span class="stage-count"></span></div><div class="pf-wrap" id="pfBody"></div>';
  document.body.appendChild(sec);

  var P = { i: 0, ans: {}, back: 's-home' };
  function body(h) { document.getElementById('pfBody').innerHTML = h; window.scrollTo(0, 0); }
  window.pfBack = function () { if (P.back === 's4') goStep(4); else { show('s-home'); try { renderHome(); } catch (e) {} } };
  window.pfOpen = function (from) {
    P = { i: 0, ans: (gs().stage && gs().stage.ans) ? JSON.parse(JSON.stringify(gs().stage.ans)) : {}, back: from || 's-home' };
    show('s-profile'); pfIntro();
  };
  function pfIntro() {
    var g = gs();
    body('<div class="eyebrow" style="text-align:center;display:block;margin-top:12px">Our couple profile</div>' +
      '<div class="sec-title" style="margin-top:6px">Where are you two now?</div>' +
      '<p class="cpf-s" style="text-align:center;margin:10px 8px 0">Answer together, once. Every game in this ritual is built on these answers: the cards you get, the questions you\'re asked and the reflections you read. You can update it whenever your relationship moves.</p>' +
      '<div style="display:flex;justify-content:center;gap:18px;margin:22px 0 4px">' + [1, 2, 3, 4].map(function (l) { return '<div style="text-align:center;width:64px">' + ic(ICO[l], 26, STAGES[l].c) + '<div style="font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-top:6px">' + STAGES[l].n + '</div></div>'; }).join('') + '</div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="pfQ()">' + (g.stage ? 'Update our answers' : 'Start together') + '</button>');
  }
  window.pfQ = function () {
    var q = STAGE_QUIZ[P.i];
    body('<div class="pf-bar"><i style="width:' + (P.i / STAGE_QUIZ.length * 100) + '%"></i></div>' +
      '<div class="eyebrow" style="text-align:center;display:block;margin-top:16px">' + (P.i + 1) + ' of ' + STAGE_QUIZ.length + '</div>' +
      '<div class="pf-q">' + esc(q.q) + '</div>' +
      q.o.map(function (o, i) { return '<button class="pf-o' + (P.ans[q.k] === i ? ' on' : '') + '" onclick="pfPick(' + i + ',this)">' + esc(o[0]) + '</button>'; }).join('') +
      (P.i ? '<button class="btn btn-ghost" style="width:100%;margin-top:12px;font-size:11px" onclick="P_back()">Back</button>' : ''));
  };
  window.P_back = function () { P.i = Math.max(0, P.i - 1); pfQ(); };
  window.pfPick = function (i, el) {
    el.classList.add('on'); P.ans[STAGE_QUIZ[P.i].k] = i;
    setTimeout(function () { P.i++; if (P.i < STAGE_QUIZ.length) pfQ(); else pfDone(); }, 220);
  };
  function pfDone() {
    var g = gs(), old = g.stage ? g.stage.l : 0, r = stageOf(P.ans);
    g.stage = { l: r.l, home: r.home, ans: r.ans, at: Date.now(), checkedAt: (g.nights || []).length };
    g.stageLog = g.stageLog || []; if (old !== r.l) { var d = new Date(); g.stageLog.push({ l: r.l, d: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) }); }
    save(g);
    try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
    var S = STAGES[r.l], moved = old && old !== r.l;
    body('<div style="text-align:center;margin-top:26px">' + '<div class="cpf-badge" style="margin:0 auto;width:84px;height:84px;border-radius:26px">' + ic(ICO[r.l], 40, S.c) + '</div></div>' +
      '<div class="eyebrow" style="text-align:center;display:block;margin-top:16px">' + (moved ? 'You\'ve moved to a new stage' : 'Your stage') + '</div>' +
      '<div class="sec-title" style="margin-top:4px">' + S.n + (r.home === 'ld' ? '<br><span style="font-size:18px">long distance</span>' : '') + '</div>' +
      '<p class="cpf-s" style="text-align:center;margin:10px 8px 0">' + esc(S.about) + '</p>' +
      '<div class="cpf-chips" style="justify-content:center">' + ansText(g.stage).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:20px" onclick="pfBack()">Save</button>');
  }

  /* Main screen card */
  function homeCard() {
    var host = document.getElementById('coupleCardHome'); if (!host) return;
    var old = document.getElementById('cpfHome'); if (old) old.remove();
    var g = gs(), st = g.stage, h;
    if (!st || !STAGES[st.l]) {
      h = '<div class="cpf" id="cpfHome"><div class="cpf-h">' + ic('closer', 16) + 'Our couple profile</div>' +
        '<div class="cpf-t">Start here, together</div>' +
        '<p class="cpf-s">Three quick questions about where you are as a couple. The games in this ritual are built on your answers.</p>' +
        '<button class="btn btn-primary" style="width:100%;margin-top:14px" onclick="pfOpen()">Fill our profile</button></div>';
    } else {
      var S = STAGES[st.l];
      h = '<div class="cpf" id="cpfHome"><button class="cpf-edit" onclick="pfOpen()">' + ic('compass', 12, 'rgba(255,255,255,.55)') + 'Update</button>' +
        '<div class="cpf-h">' + ic('closer', 16) + 'Our couple profile</div>' +
        '<div class="cpf-stage"><div class="cpf-badge">' + ic(ICO[st.l], 30, S.c) + '</div><div><div style="font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5)">Your stage</div>' +
        '<div class="cpf-t" style="margin-top:2px">' + S.n + (st.home === 'ld' ? ' · long distance' : '') + '</div></div></div>' +
        '<div class="cpf-chips">' + ansText(st).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="cpf-path">' + [1, 2, 3, 4].map(function (l) { return '<div class="' + (l <= st.l ? 'on' : '') + '"></div>'; }).join('') + '</div>' +
        '<div class="cpf-pl">' + [1, 2, 3, 4].map(function (l) { return l === st.l ? '<b>' + STAGES[l].n + '</b>' : '<span>' + STAGES[l].n + '</span>'; }).join('') + '</div>' +
        '<p class="cpf-s" style="margin-top:10px">Your cards, questions and reflections are chosen for this stage.</p></div>';
    }
    host.insertAdjacentHTML('beforebegin', h);
  }
  /* Stage 4: small summary strip above Part 1 */
  function s4Strip() {
    var s4 = document.getElementById('s-r4'); if (!s4) return;
    var old = document.getElementById('s4Prof'); if (old) old.remove();
    var st = gs().stage, anchor = document.getElementById('miP1') || s4.querySelector('.game-card'); if (!anchor) return;
    var h = st && STAGES[st.l]
      ? '<div class="s4-prof" id="s4Prof" onclick="pfOpen(\'s4\')">' + ic(ICO[st.l], 22, STAGES[st.l].c) + '<div style="flex:1"><b>' + STAGES[st.l].n + '</b><br><span>' + esc(ansText(st).join(' · ')) + '</span></div>' + ic('compass', 14, 'rgba(255,255,255,.4)') + '</div>'
      : '<div class="s4-prof" id="s4Prof" onclick="pfOpen(\'s4\')">' + ic('closer', 22) + '<div style="flex:1"><b>Fill your couple profile first</b><br><span>Three questions that shape every game</span></div></div>';
    anchor.insertAdjacentHTML('beforebegin', h);
  }
  if (typeof renderHome === 'function') { var _rh = renderHome; renderHome = function () { var r = _rh.apply(this, arguments); try { homeCard(); } catch (e) {} return r; }; }
  if (typeof goStep === 'function') { var _gs = goStep; goStep = function (n) { var r = _gs.apply(this, arguments); if (n === 4) { try { s4Strip(); } catch (e) {} } return r; }; }
  /* The game asks for the profile here instead of inside the game. */
  window.addEventListener('message', function (e) {
    if (!e.data) return;
    if (e.data.type === 'scNeedProfile') { try { closeTool(); } catch (x) {} pfOpen(); }
    if (e.data.type === 'scStage') setTimeout(function () { try { homeCard(); s4Strip(); } catch (x) {} }, 200);
  });
  try { if (document.getElementById('s-home').classList.contains('active')) homeCard(); } catch (e) {}
  window.cpfRefresh = function () { homeCard(); s4Strip(); };
})();
