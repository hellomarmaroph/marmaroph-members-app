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
    '.cpf-prog{height:3px;border-radius:3px;background:rgba(255,255,255,.1);margin:12px 0 4px;overflow:hidden}.cpf-prog i{display:block;height:100%;background:linear-gradient(90deg,#f3d9a4,#e89ab8);transition:width .6s}' +
    '.pfr{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.07)}.pfr:first-of-type{border-top:none}' +
    '.pfr-n{width:28px;height:28px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:16px;color:var(--gold);border:1.5px solid rgba(230,185,143,.5)}.pfr.done .pfr-n{background:var(--gold);color:#2a0717;border-color:var(--gold)}' +
    '.pfr-b{flex:1;min-width:0}.pfr-t{display:flex;align-items:center;gap:6px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:rgba(255,255,255,.8)}' +
    '.pfr-s{font-size:11px;color:rgba(255,255,255,.5);margin-top:3px}.pfr-a{margin-top:4px}.pfr-a b{display:block;font-family:"Cormorant Garamond",serif;font-size:17px;font-weight:500;color:#fff;line-height:1.25}.pfr-a span{display:block;font-size:10.5px;color:rgba(255,255,255,.5);margin-top:2px}' +
    '.pfr-btn{all:unset;cursor:pointer;flex:none;font-size:10px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#2a0717;background:linear-gradient(135deg,#f3d9a4,#c9867a);padding:9px 14px;border-radius:20px}.pfr-btn.ed{background:none;color:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.15);padding:7px 11px}' +
    '.s4-sum{margin:14px 18px 0;padding:14px 16px;border-radius:18px;border:1px solid rgba(230,185,143,.25);background:linear-gradient(135deg,rgba(243,217,164,.08),rgba(232,154,184,.05))}' +
    '.s4c{display:flex;align-items:center;gap:10px;margin-top:8px}.s4c span{display:block;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45)}.s4c b{display:block;font-family:"Cormorant Garamond",serif;font-size:16px;font-weight:500;color:#fff;line-height:1.2}.s4c i{font-style:italic;color:rgba(255,255,255,.4)}' +
    '.s4g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}.s4p{padding:10px;border-radius:12px;background:rgba(255,255,255,.04)}.s4n{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:700}' +
    '.s4-prof{margin:12px 18px 0;padding:10px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);display:flex;align-items:center;gap:10px;cursor:pointer}' +
    '.s4-prof b{font-family:"Cormorant Garamond",serif;font-size:17px;font-weight:500;color:#fff}.s4-prof span{font-size:10.5px;color:rgba(255,255,255,.55)}';
  document.head.appendChild(css);

  var sec = document.createElement('section');
  sec.className = 'screen'; sec.id = 's-profile';
  sec.innerHTML = '<div class="stage-head"><span class="back-link" onclick="pfBack()">← My Ritual</span><span class="stage-count"></span></div><div class="pf-wrap" id="pfBody"></div>';
  document.body.appendChild(sec);

  var CHECK = [
    { k: 'c1', q: 'Right now, the two of you feel most like...', o: [['Roommates who run a home', 'A', 'We talk about bills, plans and who\'s picking up what.'], ['Good, but on autopilot', 'B', 'There\'s love. There\'s also a lot of routine.'], ['Close, and we want more', 'C', 'We\'re solid. We want more spark and depth.']] },
    { k: 'c2', q: 'When something bothers you, you usually...', o: [['Keep it in', 'A', 'It\'s easier than starting a conversation that might go wrong.'], ['Bring it up, and it turns into a fight', 'B', 'We talk, but it gets heated fast.'], ['Talk it through', 'C', 'It\'s not always easy, but we get there.']] },
    { k: 'c3', q: 'Your last real conversation (not logistics) was...', o: [['I honestly can\'t remember', 'A', 'Life has been loud.'], ['Sometime last week', 'B', 'On a good day, when we had the energy.'], ['Today or yesterday', 'C', 'We make time, and we want to protect it.']] }
  ];
  var QS = CHECK.concat(STAGE_QUIZ);
  var PATHN = { A: 'Reconnect', B: 'Deepen', C: 'Ignite' };
  function chk() { try { return JSON.parse(localStorage.getItem('sc_check') || 'null') || {}; } catch (e) { return {}; } }
  function curPath() { try { return (window.S && window.S.path) || localStorage.getItem('sc_p') || ''; } catch (e) { return ''; } }
  var P = { i: 0, ans: {}, back: 's-home' };
  function body(h) { document.getElementById('pfBody').innerHTML = h; window.scrollTo(0, 0); }
  window.pfBack = function () { if (P.back === 's4') goStep(4); else pfHome(); };
  window.pfOpen = function (from) {
    var a0 = (gs().stage && gs().stage.ans) ? JSON.parse(JSON.stringify(gs().stage.ans)) : {}, c = chk();
    ['c1', 'c2', 'c3'].forEach(function (k, i) { var v = c[k] || (k === 'c1' ? curPath() : ''); var idx = ['A', 'B', 'C'].indexOf(v); if (idx > -1) a0[k] = idx; });
    P = { i: 0, ans: a0, back: from || 's-home' };
    show('s-profile'); pfIntro();
  };
  function pfIntro() {
    var g = gs();
    body('<div class="eyebrow" style="text-align:center;display:block;margin-top:12px">Our couple profile</div>' +
      '<div class="sec-title" style="margin-top:6px">Where are you two now?</div>' +
      '<p class="cpf-s" style="text-align:center;margin:10px 8px 0">Six questions, answered together, once. Answer for how it feels today, not how it looked on your best holiday. Every game in this ritual is built on these answers: the cards you get, the questions you\'re asked and the reflections you read. You can update it whenever your relationship moves.</p>' +
      '<div style="display:flex;justify-content:center;gap:18px;margin:22px 0 4px">' + [1, 2, 3, 4].map(function (l) { return '<div style="text-align:center;width:64px">' + ic(ICO[l], 26, STAGES[l].c) + '<div style="font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-top:6px">' + STAGES[l].n + '</div></div>'; }).join('') + '</div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="pfQ()">' + (g.stage ? 'Update our answers' : 'Start together') + '</button>');
  }
  window.pfQ = function () {
    var q = QS[P.i];
    body('<div class="pf-bar"><i style="width:' + (P.i / QS.length * 100) + '%"></i></div>' +
      '<div class="eyebrow" style="text-align:center;display:block;margin-top:16px">' + (P.i + 1) + ' of ' + QS.length + '</div>' +
      '<div class="pf-q">' + esc(q.q) + '</div>' +
      q.o.map(function (o, i) { return '<button class="pf-o' + (P.ans[q.k] === i ? ' on' : '') + '" onclick="pfPick(' + i + ',this)">' + esc(o[0]) + (typeof o[2] === 'string' && o[2].length > 6 ? '<span style="display:block;font-size:11.5px;color:rgba(255,255,255,.5);margin-top:3px">' + esc(o[2]) + '</span>' : '') + '</button>'; }).join('') +
      (P.i ? '<button class="btn btn-ghost" style="width:100%;margin-top:12px;font-size:11px" onclick="P_back()">Back</button>' : ''));
  };
  window.P_back = function () { P.i = Math.max(0, P.i - 1); pfQ(); };
  window.pfPick = function (i, el) {
    el.classList.add('on'); P.ans[QS[P.i].k] = i;
    setTimeout(function () { P.i++; if (P.i < QS.length) pfQ(); else pfDone(); }, 220);
  };
  function pfDone() {
    var c = { c1: 'ABC'[P.ans.c1] || 'B', c2: 'ABC'[P.ans.c2] || 'B', c3: 'ABC'[P.ans.c3] || 'B' };
    try { localStorage.setItem('sc_check', JSON.stringify(c)); } catch (e) {}
    try { if (window.S) { window.S.path = c.c1; if (typeof sv === 'function') sv(); } else localStorage.setItem('sc_p', c.c1); } catch (e) {}
    try { if (typeof applyPathCopy === 'function') applyPathCopy(); } catch (e) {}
    var g = gs(), old = g.stage ? g.stage.l : 0, r = stageOf({ time: P.ans.time, home: P.ans.home, bond: P.ans.bond });
    g.stage = { l: r.l, home: r.home, ans: r.ans, at: Date.now(), checkedAt: (g.nights || []).length };
    g.stageLog = g.stageLog || []; if (old !== r.l) { var d = new Date(); g.stageLog.push({ l: r.l, d: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) }); }
    save(g);
    try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
    var S = STAGES[r.l], moved = old && old !== r.l;
    body('<div style="text-align:center;margin-top:26px">' + '<div class="cpf-badge" style="margin:0 auto;width:84px;height:84px;border-radius:26px">' + ic(ICO[r.l], 40, S.c) + '</div></div>' +
      '<div class="eyebrow" style="text-align:center;display:block;margin-top:16px">' + (moved ? 'You\'ve moved to a new stage' : 'Your stage') + '</div>' +
      '<div class="sec-title" style="margin-top:4px">' + S.n + (r.home === 'ld' ? '<br><span style="font-size:18px">long distance</span>' : '') + '</div>' +
      '<p class="cpf-s" style="text-align:center;margin:10px 8px 0">' + esc(S.about) + '</p>' +
      '<div class="cpf-chips" style="justify-content:center"><span style="border-color:rgba(230,185,143,.5)">Path ' + c.c1 + ' · ' + PATHN[c.c1] + '</span>' + ansText(g.stage).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:20px" onclick="pfBack()">Save</button>');
  }

  /* ── Our profile: the three set-up quizzes, on the main screen ── */
  var LN = { words: 'Words', time: 'Quality Time', gifts: 'Gifts', service: 'Service', touch: 'Touch' };
  function names() { var g = gs(); return { a: g.a || (typeof myName === 'function' && myName()) || 'You', b: g.b || 'Partner' }; }
  function status() {
    var g = gs(), m = g.mirror || {}, l = g.lang || {};
    var linked = false; try { linked = !!(window._cpState && window._cpState.joined); } catch (e) {}
    return {
      stage: !!(g.stage && STAGES[g.stage.l]),
      who: !!(m.a && m.a.self && m.b && m.b.self), whoA: !!(m.a && m.a.self), whoB: !!(m.b && m.b.self),
      lang: !!(l.a && l.a.p && l.b && l.b.p), langA: !!(l.a && l.a.p), langB: !!(l.b && l.b.p), linked: linked
    };
  }
  window.pfLang = function () {
    openTool('game', 'Love languages');
    var fr = document.getElementById('toolFrame'); if (fr) fr.src = TOOL_URLS.game + (TOOL_URLS.game.indexOf('?') > -1 ? '&' : '?') + 'profile=lang';
  };
  function row(n, done, title, sub, answer, btn, onclick, ico) {
    return '<div class="pfr' + (done ? ' done' : '') + '"><div class="pfr-n">' + (done ? '✓' : n) + '</div><div class="pfr-b">' +
      '<div class="pfr-t">' + ic(ico, 15, done ? '#f3d9a4' : 'rgba(255,255,255,.55)') + title + '</div>' +
      (done ? '<div class="pfr-a">' + answer + '</div>' : '<div class="pfr-s">' + sub + '</div>') + '</div>' +
      '<button class="pfr-btn' + (done ? ' ed' : '') + '" onclick="' + onclick + '">' + (done ? 'Edit' : btn) + '</button></div>';
  }
  function hideOldCheck() {
    var qw = document.getElementById('quizWrap'); if (!qw) return;
    qw.style.display = 'none';
    var p = qw.previousElementSibling, n = 0;
    while (p && !p.classList.contains('deco-art')) { p.style.display = 'none'; p = p.previousElementSibling; }
    document.querySelectorAll('#s-welcome .flow-card').forEach(function (fc) {
      var t = fc.querySelector('.flow-title'); if (t && /Connection Check/.test(t.textContent)) {
        t.textContent = 'Our profile'; var d = fc.querySelector('.flow-desc'); if (d) d.textContent = 'Three quizzes that shape every game';
        fc.onclick = function () { var c = document.getElementById('cpfWrap'); if (c) c.scrollIntoView({ behavior: 'smooth' }); };
      }
    });
  }
  function homeCard() {
    hideOldCheck();
    var host = document.getElementById('quizWrap'); if (!host) return;
    var old = document.getElementById('cpfWrap'); if (old) old.remove();
    var g = gs(), st = status(), n = names(), cnt = (st.stage ? 1 : 0) + (st.who ? 1 : 0) + (st.lang ? 1 : 0);
    var m = g.mirror || {}, l = g.lang || {}, T = window.SC_TYPES || {};
    var stageAns = st.stage ? '<b>' + STAGES[g.stage.l].n + '</b><span>Path ' + curPath() + ' · ' + (PATHN[curPath()] || '') + ' · ' + esc(ansText(g.stage).join(' · ')) + '</span>' : '';
    var whoAns = st.who ? '<b>' + esc(n.a) + ' ' + m.a.self + ' · ' + (T[m.a.self] ? T[m.a.self].n.replace('The ', '') : '') + '</b><b>' + esc(n.b) + ' ' + m.b.self + ' · ' + (T[m.b.self] ? T[m.b.self].n.replace('The ', '') : '') + '</b><span>' + esc(n.b) + ' sees ' + esc(n.a) + ' as ' + m.b.guess + ' · ' + esc(n.a) + ' sees ' + esc(n.b) + ' as ' + m.a.guess + '</span>' : '';
    var whoSub = 'Each of you, alone, once' + (st.whoA || st.whoB ? ' · ' + (st.whoA ? esc(n.a) + ' ✓ ' : '') + (st.whoB ? esc(n.b) + ' ✓' : '') : '');
    var langAns = st.lang ? '<b>' + esc(n.a) + ': ' + LN[l.a.p] + '</b><b>' + esc(n.b) + ': ' + LN[l.b.p] + '</b><span>Second: ' + LN[l.a.s] + ' · ' + LN[l.b.s] + '</span>' : '';
    var langSub = '10 quick choices each' + (st.langA || st.langB ? ' · ' + (st.langA ? esc(n.a) + ' ✓ ' : '') + (st.langB ? esc(n.b) + ' ✓' : '') : '');
    var h = '<div class="cpf" id="cpfHome"><div class="cpf-h">' + ic('closer', 16) + 'Couple · you · your partner' + '<span style="margin-left:auto;color:rgba(255,255,255,.5);letter-spacing:.12em">' + cnt + ' of 3</span></div>' +
      '<div class="cpf-t">' + (cnt === 3 ? esc(n.a) + ' &amp; ' + esc(n.b) : 'Three quizzes, answered once') + '</div>' +
      (cnt < 3 ? '<p class="cpf-s">Your path, your cards, your questions and your reflections are all built on them.</p>' : '<p class="cpf-s">Your path and every game in this ritual are built on these answers.</p>') +
      '<div class="cpf-prog"><i style="width:' + (cnt / 3 * 100) + '%"></i></div>' +
      row(1, st.stage, 'Couple profile', 'Together · 6 questions · sets your path', stageAns, 'Start', 'pfOpen()', st.stage ? ICO[g.stage.l] : 'home') +
      row(2, st.who, 'Who you are', whoSub, whoAns, st.whoA && !st.linked ? 'Continue' : 'Start', 'miOpen()', 'compass') +
      row(3, st.lang, 'Love languages', langSub, langAns, 'Start', 'pfLang()', 'heart') +
      '</div>';
    host.insertAdjacentHTML('afterend', '<div id="cpfWrap"><div class="sec-title" style="font-size:22px;margin-top:32px">Our profile</div><div class="sec-title-sub">the base for every game</div>' + h + '</div>');
    var ow = document.querySelectorAll('#cpfWrap'); if (ow.length > 1) ow[0].remove();
  }
  /* Stage 4: the answers, read-only, above the card game */
  function s4Strip() {
    var s4 = document.getElementById('s-r4'); if (!s4) return;
    var old = document.getElementById('s4Prof'); if (old) old.remove();
    var gc = s4.querySelector('.game-card'); if (!gc) return;
    var g = gs(), st = status(), n = names(), m = g.mirror || {}, l = g.lang || {}, T = window.SC_TYPES || {};
    var cell = function (ico, k, v) { return '<div class="s4c">' + ic(ico, 18) + '<div><span>' + k + '</span><b>' + v + '</b></div></div>'; };
    var h = '<div class="s4-sum" id="s4Prof"><div class="cpf-h" style="margin-bottom:8px">' + ic('closer', 14) + 'Your profile<button class="cpf-edit" style="position:static;margin-left:auto" onclick="pfHome()">Edit</button></div>' +
      cell(st.stage ? ICO[g.stage.l] : 'home', 'Stage', st.stage ? STAGES[g.stage.l].n + (g.stage.home === 'ld' ? ' · long distance' : '') : '<i>not yet</i>') +
      '<div class="s4g">' +
      '<div class="s4p"><div class="s4n">' + esc(n.a) + '</div>' + cell('compass', 'Type', st.whoA ? m.a.self + ' · ' + (T[m.a.self] ? T[m.a.self].n.replace('The ', '') : '') : '<i>not yet</i>') + cell('heart', 'Love language', st.langA ? LN[l.a.p] : '<i>not yet</i>') + '</div>' +
      '<div class="s4p"><div class="s4n">' + esc(n.b) + '</div>' + cell('compass', 'Type', st.whoB ? m.b.self + ' · ' + (T[m.b.self] ? T[m.b.self].n.replace('The ', '') : '') : '<i>not yet</i>') + cell('heart', 'Love language', st.langB ? LN[l.b.p] : '<i>not yet</i>') + '</div>' +
      '</div>' + ((st.stage && st.who && st.lang) ? '' : '<button class="btn btn-ghost" style="width:100%;margin-top:10px;font-size:10.5px;padding:10px" onclick="pfHome()">Finish our profile on the main screen</button>') + '</div>';
    gc.insertAdjacentHTML('beforebegin', h);
  }
  window.pfHome = function () { show('s-welcome'); try { homeCard(); } catch (e) {} setTimeout(function () { var c = document.getElementById('cpfHome'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120); };
  if (typeof goWelcome === 'function') { var _gw = goWelcome; goWelcome = function () { var r = _gw.apply(this, arguments); try { homeCard(); } catch (e) {} return r; }; }
  if (typeof goStep === 'function') { var _gs = goStep; goStep = function (n) { var r = _gs.apply(this, arguments); if (n === 4) { try { s4Strip(); } catch (e) {} } return r; }; }
  /* The game asks for the profile here instead of inside the game. */
  window.addEventListener('message', function (e) {
    if (!e.data) return;
    if (e.data.type === 'scNeedProfile') { try { closeTool(); } catch (x) {} pfOpen(); }
    if (e.data.type === 'scLangDone') { try { closeTool(); } catch (x) {} setTimeout(function () { try { syncNow(); } catch (x) {} pfHome(); }, 300); }
    if (e.data.type === 'scStage') setTimeout(function () { try { homeCard(); s4Strip(); } catch (x) {} }, 200);
  });
  try { homeCard(); } catch (e) {}
  window.cpfRefresh = function () { homeCard(); s4Strip(); };
})();
