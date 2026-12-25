/* Sacred Connection · "Who You Are": a one-time Enneagram mirror, done alone, before the Pillow Game (S4).
   Each partner chooses their own type and guesses the other's. When both have answered, the four answers
   are revealed side by side and stay pinned above the game. Types after Ian Morgan Cron & Suzanne Stabile,
   The Road Back to You (El camino de regreso a ti). Descriptions written by Marmaroph. */
(function () {
  if (typeof show !== 'function') return;
  var T = {
    1: { n: 'The Perfectionist', tri: 'gut', want: 'to be good and get things right', fear: 'being wrong, bad or careless', you: ['You notice what could be better, everywhere.', 'You hold yourself to higher standards than anyone else.', 'Resting feels earned, not given.'], love: 'Notice their effort, not only the result. Tell them they are good as they are.' },
    2: { n: 'The Helper', tri: 'heart', want: 'to be loved and needed', fear: 'being unwanted or unloved', you: ['You sense what others need before they say it.', 'Asking for help yourself feels strange.', 'You give a lot, and quietly hope someone gives back.'], love: 'Ask what they need, and wait for the answer. Thank them out loud.' },
    3: { n: 'The Performer', tri: 'heart', want: 'to be valuable and admired', fear: 'being worthless or a failure', you: ['You turn goals into plans, and plans into results.', 'You read the room and become what it needs.', 'Slowing down can feel like falling behind.'], love: 'Love them on the days they achieve nothing. Celebrate who they are.' },
    4: { n: 'The Romantic', tri: 'heart', want: 'to be truly seen and to matter', fear: 'having no identity or meaning', you: ['You feel things deeply, and you want depth back.', 'You often feel a little different from everyone.', 'Ordinary days can feel like something is missing.'], love: 'Stay with their feelings without fixing them. Ask about their inner world.' },
    5: { n: 'The Investigator', tri: 'head', want: 'to understand and be capable', fear: 'being overwhelmed or useless', you: ['You need time alone to recharge and think.', 'You would rather observe first and join later.', 'Big emotions arrive later, once you have processed.'], love: 'Give space and a heads-up before big talks. Respect their quiet.' },
    6: { n: 'The Loyalist', tri: 'head', want: 'to feel safe and supported', fear: 'being alone without support', you: ['You think ahead about what could go wrong.', 'Loyalty is everything to you.', 'You trust slowly, then fully.'], love: 'Be consistent and keep small promises. Listen to worries before calming them.' },
    7: { n: 'The Enthusiast', tri: 'head', want: 'to be free and happy', fear: 'being trapped in pain or boredom', you: ['You always have a next plan or adventure.', 'You reframe hard things fast, maybe too fast.', 'Routine feels like a cage.'], love: 'Plan fun together, and gently stay with them when feelings get heavy.' },
    8: { n: 'The Challenger', tri: 'gut', want: 'to protect themselves and their people', fear: 'being controlled or hurt', you: ['You say what you think, directly.', 'You protect the people you love fiercely.', 'Showing softness feels risky.'], love: 'Be honest and direct. Show you won\'t leave when they are strong or soft.' },
    9: { n: 'The Peacemaker', tri: 'gut', want: 'peace inside and around them', fear: 'conflict and separation', you: ['You see every side, so choosing one is hard.', 'You go along to keep the peace.', 'Your own wishes can get lost.'], love: 'Ask for their opinion and wait for it. Make it safe to disagree.' }
  };
  var TRI = { head: { n: 'Head', d: 'I think it through and look for safety or answers', t: [5, 6, 7] }, heart: { n: 'Heart', d: 'I feel it first and wonder what people think of me', t: [2, 3, 4] }, gut: { n: 'Gut', d: 'I react from my body, with instinct or a strong opinion', t: [8, 9, 1] } };

  function gs() { try { return JSON.parse(localStorage.getItem('scg_state') || 'null') || {}; } catch (e) { return {}; } }
  function save(g) { try { localStorage.setItem('scg_state', JSON.stringify(g)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function names() { var g = gs(); return { a: g.a || (typeof myName === 'function' && myName()) || 'You', b: g.b || 'your partner' }; }
  function twoPhones() { try { return !!(window._cpState && window._cpState.joined && coupleGet && coupleGet()); } catch (e) { return false; } }
  function M() { var g = gs(); g.mirror = g.mirror || {}; return g; }
  function bothDone(g) { return !!(g.mirror && g.mirror.a && g.mirror.a.self && g.mirror.b && g.mirror.b.self); }

  /* styles */
  var st = document.createElement('style');
  st.textContent =
    '#s-mirror .mi-wrap{padding:0 18px 30px}.mi-tag{font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:var(--gold);text-align:center;margin-top:10px}' +
    '.mi-title{font-family:"Cormorant Garamond",serif;font-style:italic;font-weight:300;font-size:32px;color:#fff;text-align:center;line-height:1.1;margin-top:6px}' +
    '.mi-sub{font-size:12.5px;color:rgba(255,255,255,.62);line-height:1.65;text-align:center;margin:10px 6px 0}' +
    '.mi-opt{display:block;width:100%;text-align:left;margin-top:10px;padding:14px 16px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#fff;font:inherit;cursor:pointer;transition:all .25s}' +
    '.mi-opt b{display:block;font-family:"Cormorant Garamond",serif;font-size:19px;font-weight:500}.mi-opt span{font-size:11.5px;color:rgba(255,255,255,.6);line-height:1.5}' +
    '.mi-opt.on{border-color:var(--gold);background:rgba(230,185,143,.12)}' +
    '.mi-type{border:1px solid rgba(255,255,255,.12);border-radius:16px;margin-top:10px;background:rgba(255,255,255,.035);overflow:hidden;transition:all .3s}' +
    '.mi-type.hint{border-color:rgba(230,185,143,.45)}.mi-type.open{background:rgba(230,185,143,.08);border-color:var(--gold)}' +
    '.mi-type .hd{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer}' +
    '.mi-num{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:19px;color:#2a0717;background:linear-gradient(135deg,#f3d9a4,#c9867a);flex:none}' +
    '.mi-type .nm{font-family:"Cormorant Garamond",serif;font-size:18px;color:#fff}.mi-type .ds{font-size:10.5px;color:rgba(255,255,255,.5)}' +
    '.mi-type .hint-tag{margin-left:auto;font-size:8px;letter-spacing:.14em;font-weight:700;color:#2a0717;background:var(--gold);border-radius:10px;padding:3px 7px}' +
    '.mi-type .bd{display:none;padding:0 14px 14px;font-size:12.5px;line-height:1.6;color:rgba(255,255,255,.75)}.mi-type.open .bd{display:block}' +
    '.mi-type .bd ul{margin:6px 0 10px;padding-left:18px}.mi-type .bd .k{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:700;margin-top:8px}' +
    '.mi-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}' +
    '.mi-cell{border-radius:14px;padding:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);text-align:center}' +
    '.mi-cell .w{font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5);line-height:1.4}' +
    '.mi-cell .v{font-family:"Cormorant Garamond",serif;font-size:30px;color:#fff;line-height:1.1;margin-top:4px}.mi-cell .n{font-size:11px;color:rgba(255,255,255,.7)}' +
    '.mi-match{margin-top:10px;border-radius:14px;padding:12px 14px;font-size:12.5px;line-height:1.6;color:rgba(255,255,255,.8);background:rgba(232,154,184,.08);border:1px solid rgba(232,154,184,.22)}' +
    '.mi-pin{margin:10px 18px 0;padding:14px 16px;border-radius:18px;border:1px solid rgba(230,185,143,.3);background:linear-gradient(135deg,rgba(243,217,164,.1),rgba(232,154,184,.06));cursor:pointer;display:flex;align-items:center;gap:12px}' +
    '.mi-pin .p{flex:1;text-align:center}.mi-pin .p b{display:block;font-family:"Cormorant Garamond",serif;font-size:22px;color:#fff;font-weight:500}.mi-pin .p span{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.55)}' +
    '.mi-pin .x{font-family:"Cormorant Garamond",serif;font-style:italic;color:var(--gold);font-size:20px}' +
    '.mi-part{display:flex;align-items:center;gap:12px;margin:22px 18px 0}.mi-pn{width:30px;height:30px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:17px;color:var(--gold);border:1.5px solid rgba(230,185,143,.55)}.mi-pn.ok{background:var(--gold);color:#2a0717}' +
    '.mi-pt{font-family:"Cormorant Garamond",serif;font-size:21px;color:#fff;line-height:1.1}.mi-ps{font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-top:3px}' +
    '.mi-invite{margin:10px 18px 0;padding:18px;border-radius:20px;border:1px solid rgba(230,185,143,.35);background:radial-gradient(circle at 20% 0%,rgba(243,217,164,.14),rgba(60,12,40,.35));text-align:center}' +
    '.mi-steps{display:flex;justify-content:center;gap:18px;margin:12px 0 2px}.mi-steps div{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}.mi-steps i{display:block;width:26px;height:26px;margin:0 auto 4px;border-radius:50%;border:1.5px solid rgba(230,185,143,.5);line-height:23px;font-style:normal;color:var(--gold);font-size:12px}.mi-steps .ok i{background:var(--gold);color:#2a0717}';
  document.head.appendChild(st);

  /* screen */
  var sec = document.createElement('section');
  sec.className = 'screen'; sec.id = 's-mirror';
  sec.innerHTML = '<div class="stage-head"><span class="back-link" onclick="miBack()">← My Ritual</span><span class="stage-count"></span></div><div class="mi-wrap" id="miBody"></div>';
  document.body.appendChild(sec);

  var F = { who: 'a', step: 'intro', tri: null, open: null, self: null };
  try { Object.defineProperty(window, '__miState', { get: function () { return F; }, configurable: true }); } catch (e) {}
  function body(h) { document.getElementById('miBody').innerHTML = h; window.scrollTo(0, 0); }
  window.miBack = function () { miHome(); };
  window.miHome = function () { if (window.pfHome) pfHome(); else show('s-welcome'); };

  window.miOpen = function () {
    var g = M();
    if (bothDone(g)) return reveal();
    var mine = g.mirror.a && g.mirror.a.self;
    if (mine) return waiting();
    F = { who: mine ? 'b' : 'a', step: 'intro', tri: null, open: null, self: null };
    show('s-mirror'); intro();
  };
  function who() { var n = names(); return F.who === 'a' ? n.a : n.b; }
  function partner() { var n = names(); return F.who === 'a' ? n.b : n.a; }

  function intro() {
    var one = !twoPhones() && F.who === 'b';
    body('<div class="mi-tag">S4 · Who you are</div><div class="mi-title">' + (one ? 'Your turn, ' + esc(who()) : 'Before you play,<br>find yourself') + '</div>' +
      '<p class="mi-sub">' + (one ? esc(partner()) + '\'s answers are sealed. Take the phone somewhere quiet.' : 'Do this alone, in a quiet place. About 10 minutes. ' + esc(partner()) + ' won\'t see your answers until you have both finished.') + '</p>' +
      '<div class="glass-card" style="margin:16px 0 0;padding:16px 18px"><div style="font-size:12.5px;line-height:1.75;color:rgba(255,255,255,.72)">' +
      '<b style="color:#fff">1.</b> Choose which of the nine types is you.<br><b style="color:#fff">2.</b> Choose which type you think ' + esc(partner()) + ' is.<br><b style="color:#fff">3.</b> When you both finish, you see all four answers side by side.</div>' +
      '<p style="font-size:10.5px;color:rgba(255,255,255,.4);margin-top:10px;line-height:1.5">Choose who you are, not who you\'d like to be. Types after <i>The Road Back to You</i> by Ian Morgan Cron &amp; Suzanne Stabile.</p></div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="miTri()">' + (one ? 'I\'m alone. Start.' : 'I\'m alone. Start.') + '</button>');
  }
  window.miGuessIntro = function () {
    var t = T[F.self];
    body('<div class="mi-tag">Step 1 done</div>' +
      '<div style="display:flex;justify-content:center;margin-top:14px"><div class="mi-num" style="width:58px;height:58px;font-size:30px">' + F.self + '</div></div>' +
      '<div class="mi-title" style="font-size:26px;margin-top:8px">You chose ' + t.n + '</div>' +
      '<div class="glass-card" style="margin:18px 0 0;padding:18px"><div style="font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);font-weight:700">Step 2 · Your guess</div>' +
      '<div style="font-family:Cormorant Garamond,serif;font-style:italic;font-size:24px;color:#fff;margin-top:6px;line-height:1.2">Now think about ' + esc(partner()) + '</div>' +
      '<p style="font-size:12.5px;line-height:1.7;color:rgba(255,255,255,.72);margin-top:8px">Which type do <b style="color:#fff">you</b> think ' + esc(partner()) + ' is? Picture how ' + esc(partner()) + ' really acts on a normal day, and when things get hard.</p>' +
      '<p style="font-size:12.5px;line-height:1.7;color:rgba(255,255,255,.72);margin-top:6px">' + esc(partner()) + ' chooses their own type separately. At the end you\'ll see if your guess matches how ' + esc(partner()) + ' sees themselves. Matching or not, it\'s a great conversation.</p></div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="miTri()">Guess ' + esc(partner()) + '\'s type</button>' +
      '<button class="btn btn-ghost" style="width:100%;margin-top:8px;font-size:11px" onclick="miRedoSelf()">← Change my own type</button>');
  };
  window.miRedoSelf = function () { F.step = 'self'; F.self = null; F.tri = null; F.open = null; miTri(); };
  window.miTri = function () {
    var target = F.step === 'guess' ? partner() : 'you';
    var h = '<div class="mi-tag">' + (F.step === 'guess' ? 'Step 2 · Your guess about ' + esc(partner()) : 'Step 1 · You') + '</div><div class="mi-title">' + (F.step === 'guess' ? 'When life gets hard, ' + esc(partner()) + ' first...' : 'When life gets hard,<br>I first...') + '</div>' +
      '<p class="mi-sub">Go with your gut. This only suggests where to start reading.</p>';
    ['head', 'heart', 'gut'].forEach(function (k) { h += '<button class="mi-opt" onclick="miPickTri(\'' + k + '\',this)"><b>' + TRI[k].n + '</b><span>' + (F.step === 'guess' ? TRI[k].d.replace(/\bI\b/g, 'they').replace(/\bme\b/g, 'them').replace(/\bmy\b/g, 'their') : TRI[k].d) + '</span></button>'; });
    h += '<button class="btn btn-ghost" style="width:100%;margin-top:12px;font-size:11px" onclick="miPickTri(null)">Skip, show all nine</button>';
    body(h);
  };
  window.miPickTri = function (k, el) { if (el) el.classList.add('on'); F.tri = k; setTimeout(list, 200); };
  function list() {
    var hint = F.tri ? TRI[F.tri].t : [], order = hint.concat([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (n) { return hint.indexOf(n) < 0; }));
    var guess = F.step === 'guess';
    var h = '<div class="mi-tag">' + (guess ? 'Step 2 · ' + esc(partner()) : 'Step 1 · You') + '</div><div class="mi-title">' + (guess ? 'Your guess: which one is ' + esc(partner()) + '?' : 'Which one is you?') + '</div><p class="mi-sub">Tap a type to read it. ' + (hint.length ? 'Start with the three marked.' : '') + '</p>';
    order.forEach(function (n) {
      var t = T[n], isH = hint.indexOf(n) > -1;
      h += '<div class="mi-type' + (isH ? ' hint' : '') + (F.open === n ? ' open' : '') + '" id="mi' + n + '"><div class="hd" onclick="miToggle(' + n + ')"><div class="mi-num">' + n + '</div><div><div class="nm">' + t.n + '</div><div class="ds">wants ' + t.want + '</div></div>' + (isH ? '<span class="hint-tag">START HERE</span>' : '') + '</div>' +
        '<div class="bd"><div class="k">' + (guess ? 'Might be ' + esc(partner()) + ' if' : 'This might be you if') + '</div><ul>' + t.you.map(function (x) { return '<li>' + (guess ? x.replace(/^You /, 'They ').replace(/\byou\b/g, 'they').replace(/\byour\b/g, 'their').replace(/\bYour\b/g, 'Their').replace(/\byourself\b/g, 'themselves') : x) + '</li>'; }).join('') + '</ul>' +
        '<div class="k">Deepest fear</div><div>' + t.fear.charAt(0).toUpperCase() + t.fear.slice(1) + '.</div>' +
        '<button class="btn btn-primary" style="width:100%;margin-top:12px" onclick="miChoose(' + n + ')">' + (guess ? 'I think this is ' + esc(partner()) : 'This is me') + '</button></div></div>';
    });
    body(h);
  }
  window.miToggle = function (n) { F.open = F.open === n ? null : n; document.querySelectorAll('.mi-type').forEach(function (e) { e.classList.toggle('open', e.id === 'mi' + F.open); }); var el = document.getElementById('mi' + n); if (el && F.open) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); };
  window.miChoose = function (n) {
    if (F.step !== 'guess') { F.self = n; F.step = 'guess'; F.tri = null; F.open = null; return miGuessIntro(); }
    var g = M(); g.mirror[F.who] = { self: F.self, wing: F.selfWing || 0, also: F.also || [], guess: n, guessWing: F.guessWing || 0, at: Date.now() };
    g.ennea = g.ennea || { a: null, b: null }; g.ennea[F.who] = F.self;
    save(g);
    try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
    if (bothDone(g)) return reveal();
    waiting();
  };
  function handOver() {
    body('<div style="text-align:center;font-size:40px;margin-top:30px">✦</div><div class="mi-title">Sealed</div><p class="mi-sub">Your answers are hidden. Now hand the phone to ' + esc(names().b) + '.</p>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="miStartB()">I\'m ' + esc(names().b) + '. Start.</button>' +
      '<button class="btn btn-ghost" style="width:100%;margin-top:8px;font-size:11px" onclick="miHome()">Later</button>');
  }
  window.miStartB = function () { F = { who: 'b', step: 'intro', tri: null, open: null, self: null }; miTri(); };
  function waiting() {
    show('s-mirror');
    body('<div style="text-align:center;font-size:40px;margin-top:30px">✦</div><div class="mi-title">Sealed</div><p class="mi-sub">Your answers are hidden until ' + esc(names().b) + ' answers on their own phone. Then you\'ll both see all four answers here and in Our profile.</p>' +
      (twoPhones() ? '' : '<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="pfInvite()">Invite ' + esc(names().b) + ' to answer on their phone</button>') +
      '<button class="btn ' + (twoPhones() ? 'btn-primary' : 'btn-ghost') + '" style="width:100%;margin-top:10px" onclick="miHome()">Back to my ritual</button>');
  }
  function reveal() {
    show('s-mirror');
    var g = gs(), m = g.mirror, n = names(), A = m.a, B = m.b;
    var cell = function (w, v, wg) { return '<div class="mi-cell"><div class="w">' + w + '</div><div class="v">' + v + (wg ? '<span style="font-size:17px;color:var(--gold)">w' + wg + '</span>' : '') + '</div><div class="n">' + T[v].n.replace('The ', '') + (wg ? ' · ' + (window.SC_WING ? SC_WING[wg] : '') + ' wing' : '') + '</div></div>'; };
    var talk = function (person, self, seen, by) {
      if (self === seen) return '<div class="mi-match">✦ <b>' + esc(by) + ' sees ' + esc(person) + ' exactly as ' + esc(person) + ' sees themselves:</b> type ' + self + '. Tell each other one moment that shows it.</div>';
      return '<div class="mi-match"><b>' + esc(person) + ' chose ' + self + ', ' + esc(by) + ' sees a ' + seen + '.</b> Talk about it on your pillows: ' + esc(by) + ', what do you see in ' + esc(person) + ' that looks like ' + T[seen].n.replace('The ', 'a ') + '? ' + esc(person) + ', what is it like inside that they might not see?</div>';
    };
    var h = '<div class="mi-tag">S4 · Who you are</div><div class="mi-title">Your mirror</div><p class="mi-sub">How you see yourselves, and how you see each other.</p>' +
      '<div class="mi-grid">' + cell(esc(n.a) + ' says<br>about ' + esc(n.a), A.self, A.wing) + cell(esc(n.b) + ' says<br>about ' + esc(n.a), B.guess, B.guessWing) + cell(esc(n.b) + ' says<br>about ' + esc(n.b), B.self, B.wing) + cell(esc(n.a) + ' says<br>about ' + esc(n.b), A.guess, A.guessWing) + '</div>' +
      talk(n.a, A.self, B.guess, n.b) + talk(n.b, B.self, A.guess, n.a) +
      ((A.also && A.also.length) || (B.also && B.also.length) ? '<div class="mi-match" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12)"><b>Also strong in your answers</b><br>' + [['a', A], ['b', B]].filter(function (x) { return x[1].also && x[1].also.length; }).map(function (x) { return esc(n[x[0]]) + ': ' + x[1].also.map(function (k) { return k + ' ' + T[k].n.replace('The ', ''); }).join(', '); }).join('<br>') + '<br><span style="opacity:.7">Everyone has a bit of all nine. These are the next types you lean on.</span></div>' : '');
    if (window.SCV) h += '<div class="scv-card" style="margin:14px 0 0"><div class="scv-h">' + SCV.icon('compass', 16) + 'Your types on the wheel</div>' + SCV.ennea(A.self, B.self, esc(n.a), esc(n.b), 'miTip') + '<div class="scv-tip" id="miTip">Tap any number to read about that type.</div></div>';
    [['a', A.self], ['b', B.self]].forEach(function (x) {
      var t = T[x[1]], nm = n[x[0]];
      h += '<div class="glass-card" style="margin:12px 0 0;padding:16px 18px"><div style="font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:700">How to love ' + esc(nm) + '</div><div style="font-family:Cormorant Garamond,serif;font-size:20px;color:#fff;margin-top:4px">' + x[1] + ' · ' + t.n + '</div><p style="font-size:12.5px;line-height:1.65;color:rgba(255,255,255,.72);margin-top:6px">' + t.love + '</p></div>';
    });
    h += '<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="miHome()">Done ✦</button>' +
      '<button class="btn btn-ghost" style="width:100%;margin-top:8px;font-size:11px" onclick="miRedo()">We\'ve changed our minds: do it again</button>';
    body(h);
  }
  window.miRedo = function () { var g = gs(); if (g.mirror) delete g.mirror; save(g); miOpen(); };

  /* Card above the game in S4: invite until done, then the pinned mirror. */
  function s4Card() {
    var s4 = document.getElementById('s-r4'); if (!s4) return;
    var gc = s4.querySelector('.game-card'); if (!gc) return;
    var old = document.getElementById('miCard'); if (old) old.remove();
    var g = gs(), m = g.mirror || {}, n = names(), h = '';
    if (false) {
      h = '<div class="mi-pin" id="miCard" onclick="miOpen()"><div class="p"><span>' + esc(n.a) + '</span><b>' + m.a.self + ' · ' + T[m.a.self].n.replace('The ', '') + '</b><span style="text-transform:none;letter-spacing:0">' + esc(n.b) + ' sees ' + m.b.guess + '</span></div><div class="x">&amp;</div><div class="p"><span>' + esc(n.b) + '</span><b>' + m.b.self + ' · ' + T[m.b.self].n.replace('The ', '') + '</b><span style="text-transform:none;letter-spacing:0">' + esc(n.a) + ' sees ' + m.a.guess + '</span></div></div>';
    } else if (false) {
      var ad = !!(m.a && m.a.self), bd = !!(m.b && m.b.self);
      h = '<div class="mi-invite" id="miCard">' +
        '<div style="font-family:Cormorant Garamond,serif;font-style:italic;font-size:24px;color:#fff;margin-top:6px">Find your type, alone</div>' +
        '<p style="font-size:12px;color:rgba(255,255,255,.62);line-height:1.6;margin-top:6px">Each of you chooses your Enneagram type and guesses the other\'s. Then you see how you see each other.</p>' +
        '<div class="mi-steps"><div class="' + (ad ? 'ok' : '') + '"><i>' + (ad ? '✓' : '1') + '</i>' + esc(n.a) + '</div><div class="' + (bd ? 'ok' : '') + '"><i>' + (bd ? '✓' : '2') + '</i>' + esc(n.b) + '</div><div><i>✦</i>Reveal</div></div>' +
        '<button class="btn btn-primary" style="width:100%;margin-top:10px" onclick="miOpen()">' + (ad && !twoPhones() ? 'Hand over to ' + esc(n.b) : ad ? 'Waiting for ' + esc(n.b) : 'Start alone') + '</button></div>';
    }
    ['miP1', 'miP2', 'miP2note'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
    var sub = s4.querySelector('.sec-title-sub'); if (sub && /three cards|one card a night/.test(sub.textContent)) sub.textContent = 'your profile · the card game';
    gc.querySelectorAll('p').forEach(function (p) {
      if (/^Then, every night/.test(p.textContent)) p.innerHTML = 'Then, every night: a deck of surprise cards. Turn them together, answer on your own (type it or snap your paper), and both answers open at the same time. You end with a pillow note.';
    });
    gc.querySelectorAll('p').forEach(function (p) {
      if (/each of you discovers your/.test(p.textContent)) p.innerHTML = 'Every card is chosen from your profile: your stage, your love languages (after Dr. Gary Chapman\'s <i>The 5 Love Languages</i>) and your Enneagram types. Your types and love languages come from <b style="color:#fff">Our profile</b> on your main screen.';
    });
    if (window.SCV) { var mc = gc.querySelector('.mini-cards'); if (mc && !mc.querySelector('svg')) { var ic = ['words', 'compass', 'touch'], cl = ['#e89ab8', '#c89be0', '#ff9fb0']; mc.querySelectorAll('span').forEach(function (sp, i) { sp.innerHTML = SCV.icon(ic[i] || 'heart', 22, cl[i] ? '#8a4a62' : '#8a4a62', 1.6); }); } }
    var gb = gc.querySelector('.btn-primary'); if (gb && /cards/.test(gb.textContent)) gb.textContent = 'Play tonight\'s card ✦';
  }
  if (typeof goStep === 'function') {
    var _gs = goStep;
    goStep = function (n) { var r = _gs.apply(this, arguments); if (n === 4) { try { s4Card(); } catch (e) {} } return r; };
  }
  window.addEventListener('message', function (e) { if (e.data && e.data.type === 'scRoundDone') try { s4Card(); } catch (x) {} });
  window.miRefresh = s4Card;
  window.SC_TYPES = T;
})();
