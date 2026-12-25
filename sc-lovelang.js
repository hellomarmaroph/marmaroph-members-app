/* Sacred Connection · Love languages on the main screen.
   What they are, your own language (10 choices), your guess about your partner's, then a comparison
   with what to do when the guesses miss. After Dr. Gary Chapman, The 5 Love Languages. Wording by Marmaroph. */
(function () {
  if (typeof show !== 'function') return;
  var QZ=[
  [['words','They tell me they\'re proud of me.'],['time','They spend a whole evening with me, no phone.']],
  [['words','A sweet note left for me to find.'],['gifts','A small surprise they picked just for me.']],
  [['words','Hearing "thank you, you\'re amazing."'],['service','They take a chore off my list without asking.']],
  [['words','Kind words when I\'m down.'],['touch','A long hug when I\'m down.']],
  [['time','A long walk together.'],['gifts','A gift that shows they were thinking of me.']],
  [['time','Their full attention when I talk.'],['service','Their help with something that\'s stressing me.']],
  [['time','A weekend away, just us.'],['touch','Cuddling on the sofa.']],
  [['gifts','A souvenir from their trip.'],['service','They cook dinner when I\'m tired.']],
  [['gifts','Flowers for no reason.'],['touch','Holding hands in public.']],
  [['service','They fix the thing I asked about.'],['touch','A back rub after a long day.']]
];
  var LL = {
    words: { n: 'Words of Affirmation', s: 'Words', c: '#e89ab8', ic: 'words', what: 'Love said out loud: praise, thanks, "I\'m proud of you", a note on the mirror.',
      how: 'Say it out loud and be specific: what they did, what it meant, what you admire in them. Notes and voice messages count.', hurts: 'Criticism, sarcasm and silence land much harder on them than on most people.',
      try: ['Send one specific message a day: "I loved how you...".', 'Say thank you for something small, out loud.', 'Leave a note in their pillow tonight.'] },
    time: { n: 'Quality Time', s: 'Time', c: '#e6b98f', ic: 'time', what: 'Love as full attention: phones away, eyes up, time that is only for the two of you.',
      how: 'Undivided attention: eye contact, no phone, no multitasking. Ten fully present minutes beat an evening half-together.', hurts: 'Phones at the table, cancelled plans and listening while doing something else.',
      try: ['Ten minutes a day, phones in another room, just talking.', 'One walk or dinner a week that is only yours.', 'Ask one real question and listen to the whole answer.'] },
    gifts: { n: 'Receiving Gifts', s: 'Gifts', c: '#f3d9a4', ic: 'gifts', what: 'Love you can hold: small, thoughtful things that say "I thought of you".',
      how: 'Gifts are visible proof they were in your thoughts. Price doesn\'t matter; meaning does: a stone from your walk, their snack, a flower.', hurts: 'Forgotten birthdays and anniversaries, or careless gifts that show no thought.',
      try: ['Bring home one tiny thing that made you think of them.', 'Write down the dates that matter to them.', 'Keep a list of things they mention wanting.'] },
    service: { n: 'Acts of Service', s: 'Service', c: '#f0a17f', ic: 'service', what: 'Love in action: doing something that makes their life lighter, without being asked.',
      how: 'Doing what they would like done: a task off their list, done without being asked twice. Actions say "I see your load."', hurts: 'Broken promises, laziness and making more work for them.',
      try: ['Take one task off their list this week, without asking.', 'Do what you promised, the first time they ask.', 'Ask: "What would make tomorrow easier for you?"'] },
    touch: { n: 'Physical Touch', s: 'Touch', c: '#ff9fb0', ic: 'touch', what: 'Love through closeness: a hand held, a long hug, sitting close on the sofa.',
      how: 'Non-sexual touch counts most: holding hands, a hand on the back, sitting close, a long hug. Touch in passing, many times a day.', hurts: 'Coldness, pulling away, and long days without any touch.',
      try: ['A hug of at least twenty seconds, every day.', 'Hold hands when you walk or watch something.', 'A hand on their back when you pass by.'] }
  };
  var LK = ['words', 'time', 'gifts', 'service', 'touch'];
  function gs() { try { return JSON.parse(localStorage.getItem('scg_state') || 'null') || {}; } catch (e) { return {}; } }
  function save(g) { try { localStorage.setItem('scg_state', JSON.stringify(g)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, s, c) { return window.SCV ? SCV.icon(n, s || 20, c) : ''; }
  function names() { var g = gs(); return { a: g.a || (typeof myName === 'function' && myName()) || 'You', b: g.b || 'your partner' }; }
  function twoPhones() { try { return !!(window._cpState && window._cpState.joined); } catch (e) { return false; } }
  function full(l) { return !!(l && l.p && l.guess); }

  var css = document.createElement('style');
  css.textContent =
    '#s-love .ll-wrap{padding:0 18px 30px}.ll-tag{font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:var(--gold);text-align:center;margin-top:10px}' +
    '.ll-title{font-family:"Cormorant Garamond",serif;font-style:italic;font-weight:300;font-size:30px;color:#fff;text-align:center;line-height:1.12;margin-top:6px}' +
    '.ll-sub{font-size:12.5px;color:rgba(255,255,255,.62);line-height:1.65;text-align:center;margin:10px 4px 0}' +
    '.ll-five{display:grid;gap:8px;margin-top:14px}.ll-five button{all:unset;cursor:pointer;display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);transition:all .25s}' +
    '.ll-five button.on{border-color:var(--gold);background:rgba(230,185,143,.12)}.ll-five b{display:block;font-family:"Cormorant Garamond",serif;font-size:18px;font-weight:500;color:#fff}.ll-five span{font-size:11.5px;line-height:1.5;color:rgba(255,255,255,.62)}' +
    '.ll-ico{width:38px;height:38px;flex:none;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}' +
    '.ll-pair{display:grid;gap:10px;margin-top:16px}.ll-pair button{all:unset;cursor:pointer;padding:18px;border-radius:18px;text-align:center;font-family:"Cormorant Garamond",serif;font-size:20px;color:#fff;background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(60,12,40,.35));border:1px solid rgba(230,185,143,.22);transition:all .25s}' +
    '.ll-pair button.on{border-color:var(--gold);transform:scale(.98)}.ll-or{text-align:center;font-family:"Cormorant Garamond",serif;font-style:italic;color:var(--gold);font-size:16px}' +
    '.ll-bars{margin-top:14px;display:grid;gap:8px}.ll-bar{display:flex;align-items:center;gap:10px;font-size:11px;color:rgba(255,255,255,.7)}.ll-bar>span{width:58px}.ll-bar div{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.07);overflow:hidden}.ll-bar i{display:block;height:100%;width:0;border-radius:5px;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}' +
    '.ll-res{text-align:center;margin-top:16px}.ll-big{width:84px;height:84px;margin:0 auto;border-radius:26px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 25%,rgba(243,217,164,.3),rgba(232,154,184,.08));border:1px solid rgba(230,185,143,.4);box-shadow:0 0 30px rgba(243,217,164,.2);animation:llPop .8s cubic-bezier(.2,1.4,.4,1) both}@keyframes llPop{from{transform:scale(.4);opacity:0}}' +
    '.ll-cmp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.ll-cell{border-radius:14px;padding:12px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}.ll-cell .w{font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5);line-height:1.4}.ll-cell b{display:block;font-family:"Cormorant Garamond",serif;font-size:19px;font-weight:500;color:#fff;margin-top:6px}' +
    '.ll-verdict{margin-top:10px;border-radius:16px;padding:14px 16px;font-size:12.5px;line-height:1.65;color:rgba(255,255,255,.8);background:rgba(232,154,184,.08);border:1px solid rgba(232,154,184,.22)}.ll-verdict.ok{background:rgba(159,211,199,.08);border-color:rgba(159,211,199,.3)}.ll-verdict h4{margin:0 0 4px;font-family:"Cormorant Garamond",serif;font-size:19px;font-weight:500;color:#fff}' +
    '.ll-verdict ul{margin:8px 0 0;padding-left:18px}.ll-verdict li{margin-top:4px}';
  document.head.appendChild(css);

  var sec = document.createElement('section'); sec.className = 'screen'; sec.id = 's-love';
  sec.innerHTML = '<div class="stage-head"><span class="back-link" onclick="llHome()">← My Ritual</span><span class="stage-count"></span></div><div class="ll-wrap" id="llBody"></div>';
  document.body.appendChild(sec);
  function body(h) { document.getElementById('llBody').innerHTML = h; window.scrollTo(0, 0); }
  window.llHome = function () { if (window.pfHome) pfHome(); else show('s-welcome'); };

  var F = { who: 'a', i: 0, score: {}, page: 0 };
  function who() { var n = names(); return F.who === 'a' ? n.a : n.b; }
  function other() { var n = names(); return F.who === 'a' ? n.b : n.a; }

  window.llOpen = function () {
    var g = gs(), l = g.lang || {};
    show('s-love');
    if (full(l.a) && full(l.b)) return compare();
    if (full(l.a)) return waiting();
    F = { who: 'a', i: 0, score: {}, page: 0 };
    page(0);
  };
  var PAGES = [
    function () {
      return '<div class="ll-tag">Love languages · 1 of 2</div><div class="ll-title">Five ways to say<br>"I love you"</div>' +
        '<p class="ll-sub">Dr. Gary Chapman noticed that people give and receive love in five main ways. Most of us have one that matters most. We tend to <b style="color:#fff">give</b> love in our own language, so a partner who speaks another one can feel unloved, even when we try hard.</p>' +
        '<div class="ll-five">' + LK.map(function (k) { return '<button onclick="this.classList.toggle(\'on\')"><span class="ll-ico">' + ic(LL[k].ic, 20, LL[k].c) + '</span><div><b>' + LL[k].n + '</b><span>' + LL[k].what + '</span></div></button>'; }).join('') + '</div>';
    },
    function () {
      var p = esc(other());
      return '<div class="ll-tag">Love languages · 2 of 2</div><div class="ll-title">How it works</div>' +
        '<div class="ll-five">' +
        '<button><span class="ll-ico" style="font-family:Cormorant Garamond,serif;font-size:18px;color:var(--gold)">1</span><div><b>Your love language</b><span>Ten quick choices between two moments. Pick the one that would make <i>you</i> feel more loved.</span></div></button>' +
        '<button><span class="ll-ico" style="font-family:Cormorant Garamond,serif;font-size:18px;color:var(--gold)">2</span><div><b>Your guess about ' + p + '</b><span>Which language do you think fills ' + p + '\'s heart most?</span></div></button>' +
        '<button><span class="ll-ico" style="font-family:Cormorant Garamond,serif;font-size:18px;color:var(--gold)">3</span><div><b>Compare</b><span>See if you read each other right, and what to do this week if you didn\'t.</span></div></button></div>' +
        '<p class="ll-sub" style="font-size:11.5px">Answer for yourself, quickly, with your gut. Your partner answers on their own phone, and your answers stay hidden until you both finish.</p>';
    }
  ];
  function page(i) {
    F.page = i;
    body(PAGES[i]() + '<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="llPage(' + (i + 1) + ')">' + (i < PAGES.length - 1 ? 'Next' : 'Start: my love language') + '</button>' +
      (i ? '<button class="btn btn-ghost" style="width:100%;margin-top:8px;font-size:11px" onclick="llPage(' + (i - 1) + ')">Back</button>' : ''));
  }
  window.llPage = function (i) { if (i >= PAGES.length) { F.i = 0; F.score = {}; F.tie = null; F.hist = []; return quiz(); } page(i); };

  function quiz() {
    var q = QZ[F.i];
    body('<div class="ll-tag">Step 1 · ' + esc(who()) + '\'s own love language · ' + (F.i + 1) + ' of ' + QZ.length + '</div>' +
      '<div class="qbar" style="margin-top:10px"><i style="width:' + (F.i / QZ.length * 100) + '%"></i></div>' +
      '<div class="ll-title" style="font-size:26px;margin-top:14px">Which would make you feel more loved?</div>' +
      '<div class="ll-pair"><button onclick="llPick(0,this)">' + esc(q[0][1]) + '</button><div class="ll-or">or</div><button onclick="llPick(1,this)">' + esc(q[1][1]) + '</button></div>' +
      '<button class="btn btn-ghost" style="width:100%;margin-top:14px;font-size:11px" onclick="llBack()">← Previous</button>');
  }
  window.llPick = function (k, el) {
    el.classList.add('on'); var key = QZ[F.i][k][0]; F.score[key] = (F.score[key] || 0) + 1; (F.hist = F.hist || []).push(key);
    setTimeout(function () { F.i++; if (F.i < QZ.length) quiz(); else result(); }, 240);
  };
  window.llBack = function () { F.hist = F.hist || []; if (!F.hist.length) return page(PAGES.length - 1); var key = F.hist.pop(); F.score[key]--; F.i = F.hist.length; F.tie = null; quiz(); };
  function result() {
    LK.forEach(function (k) { F.score[k] = F.score[k] || 0; });
    var order = LK.slice().sort(function (x, y) { return F.score[y] - F.score[x] || (F.tie === y) - (F.tie === x); });
    var tied = order.filter(function (k) { return F.score[k] === F.score[order[0]]; });
    if (tied.length > 1 && !F.tie) {
      body('<div class="ll-tag">Step 1 · ' + esc(who()) + ' · almost there</div><div class="ll-title">It\'s a tie</div>' +
        '<p class="ll-sub">' + tied.length + ' languages scored the same for you. Which one would you miss most if it disappeared?</p>' +
        '<div class="ll-five">' + tied.map(function (k) { return '<button onclick="llTie(\'' + k + '\',this)"><span class="ll-ico">' + ic(LL[k].ic, 20, LL[k].c) + '</span><div><b>' + LL[k].n + '</b><span>' + LL[k].what + '</span></div></button>'; }).join('') + '</div>');
      return;
    }
    F.mine = { p: order[0], s: order[1], score: F.score };
    var L = LL[order[0]];
    body('<div class="ll-tag">Step 1 done · ' + esc(who()) + '</div><div class="ll-res"><div class="ll-big">' + ic(L.ic, 40, L.c) + '</div>' +
      '<div class="ll-title" style="margin-top:12px">' + L.n + '</div><p class="ll-sub">Your second language: <b style="color:#fff">' + LL[order[1]].n + '</b></p></div>' +
      '<div class="ll-bars">' + order.map(function (k) { return '<div class="ll-bar"><span>' + LL[k].s + '</span><div><i data-w="' + (Math.min(100, F.score[k] / 4 * 100)) + '" style="background:' + LL[k].c + '"></i></div><b style="width:14px;color:#fff">' + F.score[k] + '</b></div>'; }).join('') + '</div>' +
      '<div class="glass-card" style="margin:14px 0 0;padding:14px 16px"><div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:700">What fills you up</div><p style="font-size:12.5px;line-height:1.6;color:rgba(255,255,255,.75);margin-top:6px">' + esc(L.how) + '</p>' +
      '<div style="font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--rose,#e89ab8);font-weight:700;margin-top:10px">What hurts most</div><p style="font-size:12.5px;line-height:1.6;color:rgba(255,255,255,.75);margin-top:6px">' + esc(L.hurts) + '</p></div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="llGuess()">Step 2: guess ' + esc(other()) + '\'s</button>');
    setTimeout(function () { document.querySelectorAll('.ll-bar i').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; }); }, 80);
  }
  window.llTie = function (k, el) { el.classList.add('on'); F.tie = k; F.score[k] += 0.5; setTimeout(result, 250); };
  window.llGuess = function () {
    var p = esc(other());
    body('<div class="ll-tag">Step 2 · Your guess about ' + p + '</div><div class="ll-title">Which one do you think is ' + p + '\'s love language?</div>' +
      '<p class="ll-sub">Think about what makes ' + p + ' light up, and what ' + p + ' complains about most. ' + p + ' takes the quiz separately, then you compare.</p>' +
      '<button class="btn btn-ghost" style="width:auto;padding:8px 14px;font-size:10.5px;margin:12px 0 0" onclick="llBackToResult()">← Back to my result</button>' +
      '<div class="ll-five">' + LK.map(function (k) { return '<button onclick="llChooseGuess(\'' + k + '\',this)"><span class="ll-ico">' + ic(LL[k].ic, 20, LL[k].c) + '</span><div><b>' + LL[k].n + '</b><span>' + LL[k].what + '</span></div></button>'; }).join('') + '</div>');
  };
  window.llBackToResult = function () { result(); };
  window.llChooseGuess = function (k, el) {
    el.classList.add('on');
    setTimeout(function () {
      var g = gs(); g.lang = g.lang || { a: null, b: null };
      g.lang[F.who] = { p: F.mine.p, s: F.mine.s, score: F.mine.score, guess: k };
      save(g);
      try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
      var l = g.lang;
      if (full(l.a) && full(l.b)) return compare();
      waiting();
    }, 260);
  };
  function handOver() {
    var n = names();
    body('<div style="text-align:center;font-size:40px;margin-top:30px">✦</div><div class="ll-title">Sealed</div><p class="ll-sub">' + esc(n.a) + '\'s answers are hidden. Now hand the phone to ' + esc(n.b) + '.</p>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="llStartB()">I\'m ' + esc(n.b) + '. Start.</button><button class="btn btn-ghost" style="width:100%;margin-top:8px;font-size:11px" onclick="llHome()">Later</button>');
  }
  window.llStartB = function () { F = { who: 'b', i: 0, score: {}, page: 0, tie: null }; page(0); };
  function waiting() {
    var n = names();
    body('<div style="text-align:center;font-size:40px;margin-top:30px">✦</div><div class="ll-title">Sealed</div><p class="ll-sub">Your answers are hidden until ' + esc(n.b) + ' answers on their own phone. Then you\'ll both see the comparison here and in Our profile.</p>' +
      (twoPhones() ? '' : '<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="pfInvite()">Invite ' + esc(n.b) + ' to answer on their phone</button>') +
      '<button class="btn ' + (twoPhones() ? 'btn-primary' : 'btn-ghost') + '" style="width:100%;margin-top:10px" onclick="llHome()">Back to my ritual</button>');
  }
  /* The comparison: own language vs the partner's guess, both ways */
  function verdict(person, actual, guessedBy, guess) {
    var A = LL[actual.p], G = LL[guess];
    if (guess === actual.p) return '<div class="ll-verdict ok"><h4>✦ ' + esc(guessedBy) + ' reads ' + esc(person) + ' right</h4>' + esc(guessedBy) + ' guessed <b>' + A.n + '</b>, and that is ' + esc(person) + '\'s language. Keep doing it on purpose:<ul>' + A.try.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    var second = guess === actual.s;
    return '<div class="ll-verdict"><h4>' + esc(guessedBy) + ' guessed ' + G.s + ', ' + esc(person) + ' needs ' + A.s + '</h4>' +
      (second ? esc(guessedBy) + ' wasn\'t far: ' + G.n + ' is ' + esc(person) + '\'s second language. ' : esc(guessedBy) + ' may have been loving ' + esc(person) + ' with ' + G.s.toLowerCase() + ', which ' + esc(person) + ' feels less. ') +
      'What reaches ' + esc(person) + ' most is <b>' + A.n + '</b>. ' + esc(A.how) + '<br><b style="color:#fff">' + esc(guessedBy) + ', try this week:</b><ul>' + A.try.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<span style="opacity:.75">' + esc(person) + ', tell ' + esc(guessedBy) + ' one moment when you felt this loved.</span></div>';
  }
  function compare() {
    show('s-love');
    var g = gs(), l = g.lang, n = names(), A = l.a, B = l.b;
    var cell = function (w, k) { return '<div class="ll-cell"><div class="w">' + w + '</div>' + ic(LL[k].ic, 22, LL[k].c) + '<b>' + LL[k].s + '</b></div>'; };
    var same = A.p === B.p;
    var h = '<div class="ll-tag">Love languages</div><div class="ll-title">How you love each other</div>' +
      '<div class="ll-cmp">' + cell(esc(n.a) + '\'s language', A.p) + cell(esc(n.b) + ' guessed', B.guess) + cell(esc(n.b) + '\'s language', B.p) + cell(esc(n.a) + ' guessed', A.guess) + '</div>' +
      verdict(n.a, A, n.b, B.guess) + verdict(n.b, B, n.a, A.guess) +
      '<div class="ll-verdict" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12)"><h4>' + (same ? 'You speak the same language' : 'You speak different languages') + '</h4>' +
      (same ? 'You both feel most loved through ' + LL[A.p].n.toLowerCase() + '. That makes it easy to give, and easy to forget when life gets busy. Protect it.' :
        esc(n.a) + ' feels loved through ' + LL[A.p].s.toLowerCase() + ', ' + esc(n.b) + ' through ' + LL[B.p].s.toLowerCase() + '. Each of you naturally gives what you need yourself. Love in the other one\'s language, even when it feels less natural. That\'s where the change happens.') + '</div>';
    if (window.SCV && A.score && B.score) h += '<div class="scv-card" style="margin:12px 0 0"><div class="scv-h">' + SCV.icon('heart', 15) + 'Your shapes</div>' + SCV.radar(SCV.langShape(A), SCV.langShape(B), esc(n.a), esc(n.b), 'llR') + '</div>';
    h += '<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="llHome()">Done ✦</button>' +
      '<button class="btn btn-ghost" style="width:100%;margin-top:8px;font-size:11px" onclick="llRedo()">Take it again</button>';
    body(h);
  }
  window.llRedo = function () { var g = gs(); g.lang = { a: null, b: twoPhones() ? (g.lang || {}).b : null }; save(g); llOpen(); };
  window.LL_DATA = LL;
})();
