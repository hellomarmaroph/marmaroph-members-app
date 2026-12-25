/* Who you are · deeper Enneagram: what it is, real-life situations, rich type pages.
   Loaded after sc-mirror.js; replaces its intro, sorting question and type list.
   Types after Ian Morgan Cron & Suzanne Stabile, The Road Back to You. All wording by Marmaroph. */
(function () {
  if (!window.SC_TYPES || !window.miTri) return;
  var D = {
    1: { core: 'Ones carry an inner voice that measures everything against how it should be. They want to be good, fair and responsible, and they work hard so nothing falls apart. Underneath is a fear of being wrong or bad.',
      home: 'Notices the crooked frame and the dishes left "to soak", and quietly fixes them.', fight: 'Gets precise and logical. Wants to talk about what was actually wrong, and can sound like a judge.', stress: 'More critical of everyone, including themselves. Tense jaw, short temper, "why am I the only one who cares?"', best: 'Wise, calm and generous. Accepts that good enough is often good, and laughs at small mistakes.',
      give: 'Reliability, honesty and a home that works.', need: 'To hear that they are good, that mistakes are allowed, and to be invited to rest and play.' },
    2: { core: 'Twos feel other people\'s needs almost before their own. They love by helping, giving and remembering. Underneath is a fear of being unwanted, so they can lose track of what they need themselves.',
      home: 'Remembers your dentist appointment, your mum\'s birthday and that you were tired yesterday.', fight: 'Feels hurt that their giving wasn\'t seen. Can say "after everything I do for you".', stress: 'Gives even more, then feels used and resentful, or suddenly cold.', best: 'Warm and generous without keeping score. Can say "I need help" out loud.',
      give: 'Care, attention and the feeling of being looked after.', need: 'To be asked what they need, and to be loved for who they are, not for what they do.' },
    3: { core: 'Threes are driven, adaptable and bright. They read what success looks like in any room and become it. Underneath is a fear of being worthless unless they achieve.',
      home: 'Turns the weekend into a to-do list, and somehow gets it all done.', fight: 'Wants to fix it fast and move on. Feelings can feel like a waste of time.', stress: 'Works harder, sleeps less, and gets distant behind a confident face.', best: 'Honest and real. Lets you see them tired, unsure and loved anyway.',
      give: 'Energy, ambition and a partner who makes things happen.', need: 'Love on the days they achieve nothing, and time to feel instead of perform.' },
    4: { core: 'Fours live close to their feelings. They want to be truly seen and to live a life with meaning and beauty. Underneath is a fear of having no real identity, and a sense that something is missing.',
      home: 'Lights a candle, curates the playlist and notices the mood of the room.', fight: 'Needs the feeling to be understood before any solution. Can pull back to feel it alone.', stress: 'Compares themselves to others, withdraws and feels misunderstood.', best: 'Creative, deeply empathic and able to sit with anyone\'s pain.',
      give: 'Depth, beauty and being truly understood.', need: 'Someone who stays with their feelings without trying to fix them.' },
    5: { core: 'Fives are observers. They want to understand the world and feel capable in it. Energy feels limited, so they guard their time and privacy. Underneath is a fear of being overwhelmed or useless.',
      home: 'Happiest with a book, a project or a long walk alone, then comes back fully present.', fight: 'Goes quiet and needs time to think before talking. Feelings arrive later.', stress: 'Withdraws further, holds back time and affection, and gets cynical.', best: 'Wise, calm and quietly generous with what they know and feel.',
      give: 'Loyal calm, thoughtful advice and never too much drama.', need: 'Space without guilt, a heads-up before big talks, and patience.' },
    6: { core: 'Sixes are loyal and alert. Their mind scans for what could go wrong so they can keep people safe. They trust slowly, then fully. Underneath is a fear of being without support.',
      home: 'Checks the door is locked, has a plan B and remembers the travel insurance.', fight: 'Asks many questions and needs to know you are still on the same side.', stress: 'Worst-case scenarios, doubt, and testing whether you will stay.', best: 'Brave, warm, funny and the most loyal friend in the room.',
      give: 'Commitment, protection and showing up, every time.', need: 'Consistency, reassurance and small promises kept.' },
    7: { core: 'Sevens are curious and optimistic. They love ideas, plans and new experiences, and they keep options open. Underneath is a fear of being trapped in pain or boredom.',
      home: 'Plans the next trip while still on this one, and turns errands into adventures.', fight: 'Reframes fast or changes the subject. Heavy feelings feel like a trap.', stress: 'Scattered and restless, looking for the next distraction.', best: 'Joyful and present. Can stay with hard feelings and still find the light.',
      give: 'Fun, spontaneity and a life that never feels small.', need: 'Freedom, shared adventures, and gentle company when feelings get heavy.' },
    8: { core: 'Eights are strong, direct and protective. They say what they think and stand up for those they love. Underneath is a fear of being controlled or hurt, so softness can feel risky.',
      home: 'Takes charge of the plan, the problem and the person who was rude to you.', fight: 'Loud and honest. Wants it out, then it\'s over, and respects you for pushing back.', stress: 'Controlling and blunt. Pushes harder instead of showing they are hurt.', best: 'A big-hearted protector who lets you see the tender side.',
      give: 'Protection, honesty and fierce loyalty.', need: 'Directness, and to know you won\'t leave when they are strong or soft.' },
    9: { core: 'Nines are easygoing and kind. They see every side and keep the peace. Underneath is a fear of conflict and separation, so their own wishes can quietly disappear.',
      home: '"I don\'t mind, you choose." Comfortable routines, the same show, the same sofa spot.', fight: 'Goes along to keep the peace, then shows the anger later in quiet ways.', stress: 'Numbs out with TV, scrolling or sleep, and puts off what matters.', best: 'Steady, present and able to bring people together.',
      give: 'Calm, acceptance and a peaceful home.', need: 'To be asked for their opinion, and to know it is safe to disagree.' }
  };
  Object.keys(D).forEach(function (k) { Object.assign(SC_TYPES[k], D[k]); });
  var T = SC_TYPES;

  /* Six real-life situations. Each option points to one or two types. */
  var SC = [
    { s: 'A free Saturday, nothing planned.', q: ['I would most likely...', '{p} would most likely...'], o: [
      ['Fix the things at home that have been bothering me', [1]], ['Check in on people and make plans to see them', [2, 7]], ['Get ahead on a goal or a project', [3, 8]],
      ['Follow my mood: music, journaling, something beautiful', [4]], ['Recharge alone with a book, a hobby or a documentary', [5, 9]], ['Make sure everything for the week is under control', [6]]] },
    { s: 'You two have an argument.', q: ['Usually I...', 'Usually {p}...'], o: [
      ['Point out, calmly and precisely, what was actually wrong', [1, 5]], ['Worry most about whether we are still okay', [2, 6]], ['Say it straight and loud, then it\'s done', [8]],
      ['Go quiet and wait for it to blow over', [9, 5]], ['Need my feelings to be really understood first', [4]], ['Joke, reframe, or move on to something lighter', [7, 3]]] },
    { s: 'Someone at work says something about you.', q: ['What would hurt me most is being called...', 'What would hurt {p} most is being called...'], o: [
      ['Careless or wrong', [1]], ['Selfish or ungrateful', [2]], ['A failure', [3]], ['Ordinary, like anyone else', [4]], ['Clueless or incompetent', [5]],
      ['Disloyal, or left alone when it matters', [6]], ['Boring, or stuck', [7]], ['Weak, or easy to push around', [8]], ['The cause of the conflict', [9]]] },
    { s: 'A party where you know almost no one.', q: ['I would...', '{p} would...'], o: [
      ['Find the host and help with something', [2]], ['Connect with the people who matter here', [3]], ['Find one deep conversation in a quiet corner', [4, 5]],
      ['Quietly scan who is safe and how long to stay', [6]], ['Make it fun and meet as many people as I can', [7]], ['Take the lead, or take my space', [8]], ['Settle somewhere comfortable and go with the flow', [9]]] },
    { s: 'The end of a long, hard week.', q: ['I am most likely to...', '{p} is most likely to...'], o: [
      ['Get critical and tense, everything feels like a mess', [1]], ['Feel unappreciated for everything I give', [2]], ['Work harder and push my feelings away', [3]],
      ['Withdraw into my feelings', [4]], ['Shut the door and need total quiet', [5]], ['Imagine everything that could go wrong', [6]],
      ['Get restless and look for a distraction', [7]], ['Get impatient and take control', [8]], ['Numb out with TV, scrolling or sleep', [9]]] },
    { s: 'What you want most from a partner.', q: ['Deep down, I want someone who...', 'Deep down, {p} wants someone who...'], o: [
      ['Sees how hard I try to do things right', [1]], ['Notices what I need without me asking', [2]], ['Loves me even when I am not achieving', [3]], ['Truly understands me', [4]],
      ['Respects my space and my quiet', [5]], ['I can count on, always', [6]], ['Is up for adventures with me', [7]], ['Is strong and honest with me', [8]], ['Is peaceful to come home to', [9]]] }
  ];
  function they(t) {
    return t.replace(/\bI am\b/g, 'they are').replace(/\bI\b/g, 'they').replace(/\bme\b/g, 'them').replace(/\bmy\b/g, 'their').replace(/\bMy\b/g, 'Their');
  }

  var css = document.createElement('style');
  css.textContent =
    '.mi-why{margin-top:12px;display:grid;gap:8px}.mi-why>div{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}' +
    '.mi-why b{display:block;font-family:"Cormorant Garamond",serif;font-size:17px;font-weight:500;color:#fff}.mi-why span{font-size:12px;line-height:1.55;color:rgba(255,255,255,.65)}' +
    '.mi-dots{display:flex;justify-content:center;gap:6px;margin-top:14px}.mi-dots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.2)}.mi-dots i.on{background:var(--gold);width:18px;border-radius:3px}' +
    '.mi-scene{margin-top:14px;padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,rgba(243,217,164,.1),rgba(232,154,184,.05));border:1px solid rgba(230,185,143,.25);text-align:center}' +
    '.mi-scene span{display:block;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);font-weight:700}.mi-scene b{display:block;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:22px;font-weight:400;color:#fff;margin-top:4px}' +
    '.mi-sq{font-family:"Cormorant Garamond",serif;font-size:19px;color:#fff;text-align:center;margin:14px 0 4px}' +
    '.mi-mtag{display:inline-block;font-size:8px;letter-spacing:.12em;font-weight:700;color:#2a0717;background:var(--gold);border-radius:10px;padding:3px 7px;margin-left:auto}' +
    '.mi-tabs{display:flex;gap:4px;margin:4px 0 10px;background:rgba(255,255,255,.04);border-radius:10px;padding:3px}.mi-tabs button{all:unset;cursor:pointer;flex:1;text-align:center;font-size:9px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:rgba(255,255,255,.5);padding:7px 0;border-radius:8px}.mi-tabs button.on{background:rgba(230,185,143,.16);color:#f3d9a4}' +
    '.mi-tp{display:none}.mi-tp.on{display:block;animation:miIn .35s ease both}@keyframes miIn{from{opacity:0;transform:translateY(4px)}}' +
    '.mi-life{display:grid;gap:8px}.mi-life div{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.035)}.mi-life span{display:block;font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);font-weight:700;margin-bottom:3px}';
  document.head.appendChild(css);

  function body(h) { document.getElementById('miBody').innerHTML = h; window.scrollTo(0, 0); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var st = { i: 0, score: {}, guess: false, page: 0 };
  function F() { return window.__miF ? window.__miF() : null; }
  function names() { var g; try { g = JSON.parse(localStorage.getItem('scg_state') || '{}'); } catch (e) { g = {}; } return { a: g.a || 'You', b: g.b || 'your partner' }; }

  /* ── 1. What is the Enneagram, and why it matters (3 short pages) ── */
  var PAGES = [
    function () {
      return '<div class="mi-tag">Who you are · 1 of 3</div><div class="mi-title">What is the Enneagram?</div>' +
        (window.SCV ? '<div style="max-width:250px;margin:0 auto">' + SCV.ennea(0, 0, '', '', 'x') + '</div>' : '') +
        '<p class="mi-sub">A map of nine personality types. It isn\'t about <b style="color:#fff">what</b> you do, but <b style="color:#fff">why</b> you do it.</p>' +
        '<p class="mi-sub">Each type is driven by one deep wish and one deep fear. Two people can do the same thing, like cleaning the kitchen at midnight, for completely different reasons: one because it should be done right, another to feel safe, another to avoid a fight.</p>' +
        '<p class="mi-sub">You have a little of all nine. One of them will feel like home.</p>';
    },
    function () {
      var p = esc(names().b);
      return '<div class="mi-tag">Who you are · 2 of 3</div><div class="mi-title">Why it matters for the two of you</div>' +
        '<div class="mi-why">' +
        '<div>' + (window.SCV ? SCV.icon('heart', 22) : '') + '<div><b>It\'s not about you</b><span>When ' + p + ' goes quiet, gets loud or makes a joke, you\'ll see the fear behind it, and stop taking it personally.</span></div></div>' +
        '<div>' + (window.SCV ? SCV.icon('words', 22) : '') + '<div><b>A shared language</b><span>"I\'m in my Six worry" says in four words what used to take a fight.</span></div></div>' +
        '<div>' + (window.SCV ? SCV.icon('compass', 22) : '') + '<div><b>Love that reaches them</b><span>Each type needs something different to feel safe and loved. Your cards and reflections use it.</span></div></div>' +
        '<div>' + (window.SCV ? SCV.icon('sprout', 22) : '') + '<div><b>Your growth</b><span>You\'ll recognise how you act under stress, and what you look like at your best.</span></div></div></div>';
    },
    function () {
      var p = esc(names().b);
      return '<div class="mi-tag">Who you are · 3 of 3</div><div class="mi-title">How it works</div>' +
        '<div class="mi-why">' +
        '<div><span class="mi-num" style="width:30px;height:30px;font-size:16px">1</span><div><b>Six real-life moments</b><span>A free Saturday, an argument, a hard week. Pick what you would really do.</span></div></div>' +
        '<div><span class="mi-num" style="width:30px;height:30px;font-size:16px">2</span><div><b>Read your top matches</b><span>Your answers point to a few types. Open each one, with real examples, and choose the one that feels like home.</span></div></div>' +
        '<div><span class="mi-num" style="width:30px;height:30px;font-size:16px">3</span><div><b>Guess ' + p + '\'s type</b><span>The same moments, about ' + p + '. Then you compare how you see yourselves and each other.</span></div></div></div>' +
        '<p class="mi-sub" style="font-size:11.5px">Do it alone, about 10 minutes. Be honest: who you are, not who you\'d like to be. Your partner answers on their own phone, and answers stay sealed until you both finish.</p>' +
        '<p style="font-size:10.5px;color:rgba(255,255,255,.4);text-align:center;margin-top:8px">Types after <i>The Road Back to You</i> by Ian Morgan Cron &amp; Suzanne Stabile.</p>';
    }
  ];
  function page(i) {
    st.page = i;
    var dots = '<div class="mi-dots">' + PAGES.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>';
    body(PAGES[i]() + dots + '<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="miPage(' + (i + 1) + ')">' + (i < PAGES.length - 1 ? 'Next' : 'I\'m alone. Start.') + '</button>' +
      (i ? '<button class="btn btn-ghost" style="width:100%;margin-top:8px;font-size:11px" onclick="miPage(' + (i - 1) + ')">Back</button>' : ''));
  }
  window.miPage = function (i) { if (i >= PAGES.length) return miTri(); page(i); };

  /* Replace the old intro: show the 3 pages the first time someone starts. */
  var _open = window.miOpen;
  window.miOpen = function () {
    _open();
    var b = document.getElementById('miBody');
    if (b && /I\'m alone\. Start\./.test(b.innerHTML) && !/Your turn/.test(b.innerHTML)) page(0);
  };

  var _sb = window.miStartB;
  window.miStartB = function () { _sb(); page(0); };

  /* ── 2. Real-life situations instead of a single sorting question ── */
  window.miTri = function () {
    var f = window.__miState; st.guess = !!(f && f.step === 'guess'); st.i = 0; st.score = {}; st.hist = [];
    scene();
  };
  function scene() {
    var sc = SC[st.i], n = names(), p = esc(n.b), who = (window.__miState && window.__miState.who === 'b') ? n.a : n.b;
    var other = esc(who);
    var qtxt = st.guess ? sc.q[1].replace('{p}', other) : sc.q[0];
    var h = '<div class="mi-tag">' + (st.guess ? 'Step 2 · Your guess about ' + other : 'Step 1 · You') + ' · ' + (st.i + 1) + ' of ' + SC.length + '</div>' +
      '<div class="qbar" style="margin-top:10px"><i style="width:' + (st.i / SC.length * 100) + '%"></i></div>' +
      '<div class="mi-scene"><span>Picture this</span><b>' + esc(sc.s) + '</b></div><div class="mi-sq">' + esc(qtxt) + '</div>';
    sc.o.forEach(function (o, k) { h += '<button class="mi-opt" onclick="miScene(' + k + ',this)"><span style="font-size:13px;color:#fff">' + esc(st.guess ? they(o[0]) : o[0]) + '</span></button>'; });
    h += '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-ghost" style="flex:1;font-size:11px" onclick="miSceneBack()">← Previous</button><button class="btn btn-ghost" style="flex:1;font-size:11px" onclick="miSkipScenes()">Show all nine</button></div>';
    body(h);
  }
  window.miScene = function (k, el) {
    el.classList.add('on');
    st.hist.push(k); SC[st.i].o[k][1].forEach(function (t, j) { st.score[t] = (st.score[t] || 0) + (j ? 1 : 2); });
    setTimeout(function () { st.i++; if (st.i < SC.length) scene(); else showTypes(); }, 220);
  };
  window.miSceneBack = function () {
    if (!st.hist.length) { if (st.guess) return miGuessIntro(); return page(PAGES.length - 1); }
    st.i = st.hist.length - 1; var k = st.hist.pop();
    SC[st.i].o[k][1].forEach(function (t, j) { st.score[t] -= (j ? 1 : 2); });
    scene();
  };
  window.miSkipScenes = function () { st.score = {}; showTypes(); };

  /* ── 3. Rich type list, ranked by the situations ── */
  function showTypes() {
    window.__miScore = st.score; window.__miShowTypes = showTypes;
    var f = window.__miState; if (f) { f.tri = null; }
    var order = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(function (a, b) { return (st.score[b] || 0) - (st.score[a] || 0); });
    var hasScore = Object.keys(st.score).length > 0, top = hasScore ? order.slice(0, 3) : [];
    var n = names(), who = (f && f.who === 'b') ? n.a : n.b, other = esc(who);
    var h = '<button class="btn btn-ghost" style="width:auto;padding:8px 14px;font-size:10.5px;margin:6px 0 0" onclick="miBackToScenes()">← Previous question</button>' +
      '<div class="mi-tag">' + (st.guess ? 'Step 2 · Your guess about ' + other : 'Step 1 · You') + '</div><div class="mi-title">' + (st.guess ? 'Your guess: which one is ' + other + '?' : 'Which one is you?') + '</div>' +
      '<p class="mi-sub">' + (hasScore ? 'Your answers point to the three marked types. Open each one and read the real-life examples. Choose the one that feels like home.' : 'Open each type and read the real-life examples. Choose the one that feels like home.') + '</p>';
    order.forEach(function (k, idx) {
      var t = T[k], isTop = top.indexOf(k) > -1;
      var you = st.guess ? t.you.map(function (x) { return x.replace(/^You /, 'They ').replace(/\byou\b/g, 'they').replace(/\byour\b/g, 'their').replace(/\bYour\b/g, 'Their').replace(/\byourself\b/g, 'themselves'); }) : t.you;
      h += '<div class="mi-type' + (isTop ? ' hint' : '') + '" id="mi' + k + '"><div class="hd" onclick="miToggle(' + k + ')"><div class="mi-num">' + k + '</div><div><div class="nm">' + t.n + '</div><div class="ds">wants ' + t.want + '</div></div>' + (isTop ? '<span class="hint-tag">' + (idx === 0 ? 'BEST MATCH' : 'MATCH') + '</span>' : '') + '</div>' +
        '<div class="bd"><div class="mi-tabs" id="mt' + k + '"><button class="on" onclick="miTab(' + k + ',0)">Who</button><button onclick="miTab(' + k + ',1)">Real life</button><button onclick="miTab(' + k + ',2)">In love</button></div>' +
        '<div class="mi-tp on" data-t="' + k + '"><p style="margin:0">' + esc(st.guess ? t.core : t.core) + '</p><div class="k">' + (st.guess ? 'Might be ' + other + ' if' : 'This might be you if') + '</div><ul>' + you.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><div class="k">Deepest fear</div><div>' + esc(t.fear.charAt(0).toUpperCase() + t.fear.slice(1)) + '.</div></div>' +
        '<div class="mi-tp" data-t="' + k + '"><div class="mi-life"><div><span>At home</span>' + esc(t.home) + '</div><div><span>In an argument</span>' + esc(t.fight) + '</div><div><span>Under stress</span>' + esc(t.stress) + '</div><div><span>At their best</span>' + esc(t.best) + '</div></div></div>' +
        '<div class="mi-tp" data-t="' + k + '"><div class="mi-life"><div><span>What they give</span>' + esc(t.give) + '</div><div><span>What they need</span>' + esc(t.need) + '</div><div><span>How to love them</span>' + esc(t.love) + '</div></div></div>' +
        '<button class="btn btn-primary" style="width:100%;margin-top:12px" onclick="miChoose(' + k + ')">' + (st.guess ? 'I think this is ' + other : 'This is me') + '</button></div></div>';
    });
    body(h);
  }
  window.miBackToScenes = function () { if (st.hist && st.hist.length) { miSceneBack(); } else { st.i = 0; st.score = {}; st.hist = []; scene(); } };
  window.miTab = function (k, i) {
    var bar = document.getElementById('mt' + k); bar.querySelectorAll('button').forEach(function (b, j) { b.classList.toggle('on', j === i); });
    document.querySelectorAll('.mi-tp[data-t="' + k + '"]').forEach(function (p, j) { p.classList.toggle('on', j === i); });
  };
})();

/* ── Wings: the neighbour type that colours the main one ── */
(function () {
  if (!window.miChoose || !window.SC_TYPES) return;
  var WING = { 1: 'principled', 2: 'warm', 3: 'driven', 4: 'deep', 5: 'thoughtful', 6: 'loyal', 7: 'playful', 8: 'bold', 9: 'easygoing' };
  var WD = {
    1: 'More principled and self-controlled: high standards, a sense of what is right.', 2: 'Warmer and more giving: tuned in to people and their needs.',
    3: 'More driven and polished: goal-focused, adaptable, likes to shine.', 4: 'Deeper and more creative: feeling-led, drawn to beauty and meaning.',
    5: 'More thoughtful and private: curious, needs time to think and recharge.', 6: 'More loyal and careful: cautious, committed, thinks ahead.',
    7: 'More playful and curious: optimistic, social, loves new things.', 8: 'Bolder and more direct: confident, protective, says what they think.',
    9: 'More easygoing and gentle: calm, accepting, keeps the peace.'
  };
  window.SC_WING = WING;
  function nb(n) { return [n === 1 ? 9 : n - 1, n === 9 ? 1 : n + 1]; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function names() { var g; try { g = JSON.parse(localStorage.getItem('scg_state') || '{}'); } catch (e) { g = {}; } return { a: g.a || 'You', b: g.b || 'your partner' }; }
  var T = SC_TYPES, _choose = window.miChoose;
  window.miChoose = function (n) {
    var F = window.__miState, guess = F && F.step === 'guess';
    var sc = window.__miScore || {}, ws = nb(n), hint = (sc[ws[0]] || 0) === (sc[ws[1]] || 0) ? 0 : ((sc[ws[0]] || 0) > (sc[ws[1]] || 0) ? ws[0] : ws[1]);
    var also = Object.keys(sc).map(Number).filter(function (k) { return k !== n && sc[k] > 0; }).sort(function (a, b) { return sc[b] - sc[a]; }).slice(0, 2);
    window.__miPending = { n: n, also: guess ? [] : also };
    var who = (F && F.who === 'b') ? names().a : names().b, other = esc(who);
    var h = '<div class="mi-tag">' + (guess ? 'Step 2 · Your guess about ' + other : 'Step 1 · You') + ' · wing</div>' +
      '<div style="display:flex;justify-content:center;margin-top:14px"><div class="mi-num" style="width:58px;height:58px;font-size:30px">' + n + '</div></div>' +
      '<div class="mi-title" style="font-size:26px;margin-top:8px">' + (guess ? other + ' is ' : 'You are ') + T[n].n + '</div>' +
      '<p class="mi-sub">Most people lean towards one of the two types next to their own on the circle. That neighbour is the <b style="color:#fff">wing</b>: it colours the main type. Which one sounds more like ' + (guess ? other : 'you') + '?</p>' +
      ws.map(function (w) { return '<button class="mi-opt" onclick="miWing(' + w + ',this)"><b>' + n + 'w' + w + ' · ' + T[n].n.replace('The ', '') + ' with a ' + WING[w] + ' wing' + (w === hint ? ' <span class="mi-mtag" style="vertical-align:2px">YOUR ANSWERS</span>' : '') + '</b><span>' + esc(WD[w]) + '</span></button>'; }).join('') +
      '<button class="mi-opt" onclick="miWing(0,this)"><b>Not sure</b><span>Both feel the same, or neither. You can change it later.</span></button>' +
      (!guess && also.length ? '<div class="mi-match" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);margin-top:12px"><b>Also strong in your answers</b><br>' + also.map(function (k) { return k + ' · ' + T[k].n; }).join('<br>') + '<br><span style="opacity:.7">These are the next types you lean on. Everyone has a bit of all nine.</span></div>' : '') +
      '<button class="btn btn-ghost" style="width:100%;margin-top:12px;font-size:11px" onclick="miBackToTypes()">← Back to the types</button>';
    document.getElementById('miBody').innerHTML = h; window.scrollTo(0, 0);
  };
  window.miWing = function (w, el) {
    if (el) el.classList.add('on');
    var F = window.__miState, p = window.__miPending || {};
    if (F) { if (F.step === 'guess') F.guessWing = w; else { F.selfWing = w; F.also = p.also || []; } }
    setTimeout(function () { _choose(p.n); }, 220);
  };
  window.miBackToTypes = function () { if (window.__miShowTypes) window.__miShowTypes(); };
})();
