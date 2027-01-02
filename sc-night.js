/* Sacred Connection · The Pillow Game as one guided night.
   Loaded last on the game page. Replaces the deck menu with:
   1. Tonight's 5 questions, picked for the couple (stage, path, love languages, types)
   2. Each answers privately (type it or a photo of paper), both answers reveal together
   3. A weekly check-in night, on the day the couple chooses
   4. A pillow note that opens on the partner's phone at 7:00 the next morning
   5. Results: topics, feelings over the weeks, AI readings, what you learned
   Question wording written by Marmaroph. */
(function () {
  if (typeof G === 'undefined') return;

  /* ── Question bank: [light, deep] per topic ── */
  var TOPICS = {
    childhood: { n: 'Childhood', ic: 'sprout', c: '#9fd3c7', q: [[
      "What was your favourite place to play or hide as a child?",
      "Which smell or song takes you straight back to being a kid?",
      "What did you want to be when you grew up, and why?",
      "Which adult outside your family saw something special in you?",
      "What's a birthday or holiday from childhood you still remember clearly?",
      "What were you like at school: the quiet one, the funny one or the rebel?",
      "Who were your best friends growing up, and what did you do together?"
    ], [
      "What's something you needed as a child and didn't get?",
      "When did you first feel you had to grow up fast?",
      "What did you learn as a child about showing your feelings?",
      "Which part of your childhood do you see in how you love me?",
      "What would you tell your 10-year-old self tonight?",
      "What's a moment from your childhood that still hurts a little?",
      "When you were little and upset, who came to you, and how?"
    ]] },
    family: { n: 'Family', ic: 'home', c: '#e6b98f', q: [[
      "Which family tradition would you like us to keep?",
      "Who in your family are you most like, and how?",
      "What's the funniest family story that gets told at every dinner?",
      "What did weekends look like in your house growing up?",
      "Which family member do you wish I knew better?",
      "What dish means \"home\" to you?",
      "Which family member are you closest to right now, and why?"
    ], [
      "How did your parents handle arguments, and what did you take from it?",
      "What's one pattern from your family you don't want to repeat with us?",
      "How close do you want us to be with our families: how often, how involved?",
      "What's something about your family that's hard to talk about?",
      "How did your family show love, or not show it?",
      "If we raise children one day, what would you do differently from your parents?",
      "What did you learn at home about how couples argue and make up?"
    ]] },
    fears: { n: 'Fears', ic: 'moon', c: '#c89be0', q: [[
      "What's a small, silly fear you have?",
      "What are you nervous about this month?",
      "What scares you more: heights, the deep ocean or speaking in public?",
      "What's a risk you're glad you took?",
      "Which worry comes back when you're tired?",
      "What would you try if you knew you couldn't fail?",
      "What is stressing you most this week?"
    ], [
      "What's your biggest fear about us?",
      "When do you feel most insecure in our relationship?",
      "What are you afraid I'd think if I saw all of you?",
      "What fear about the future do you rarely say out loud?",
      "What do you do when you're scared, and what do you need from me then?",
      "Is there something you're afraid to ask me for?",
      "When do you feel I'm not really there for you?",
      "What do you need from me when you feel alone, even next to me?"
    ]] },
    dreams: { n: 'Dreams & goals', ic: 'star', c: '#f3d9a4', q: [[
      "Where in the world would you live for one year if anything were possible?",
      "What's one thing you want to learn this year?",
      "What does a perfect ordinary Sunday look like for you?",
      "What's on your bucket list that would surprise me?",
      "What would you do with a free month and no money worries?",
      "What small goal are you working on right now?",
      "What is one dream you'd like us to start on this year?"
    ], [
      "What does a life well lived look like to you at 80?",
      "Which dream have you quietly given up on, and do you want it back?",
      "Where do you see us in five years: home, work, family, travel?",
      "Which goal of yours do you want me to support more?",
      "What would you regret not doing together?",
      "What dream do you think we share without ever saying it?",
      "Is there a dream of yours hiding inside one of our disagreements?"
    ]] },
    money: { n: 'Money', ic: 'chart', c: '#a9d18e', q: [[
      "What's the best thing you ever spent money on?",
      "Honestly, are you a saver or a spender?",
      "What would you buy first if you won a small prize tomorrow?",
      "What's something cheap that makes you really happy?",
      "Did you get pocket money as a kid? What did you do with it?",
      "Which of my money habits do you like?",
      "What would you love us to save for together?",
      "What's the smartest money decision you've ever made?",
      "What's one thing you'd happily spend more on, and one you'd cut?",
      "What did you buy with your very first salary?",
      "What's a small luxury you'd never give up?"
    ], [
      "What did money mean in your family when you were growing up?",
      "What do you feel when we talk about money: calm, stressed, guilty?",
      "What does \"enough\" money look like to you?",
      "How do you want us to share money, expenses and big decisions?",
      "Is there a money worry you haven't told me about?",
      "What would financial freedom let you do that you can't do now?",
      "What does money mean to you: safety, freedom, love or status?",
      "What's a money memory from your childhood that still shapes you?",
      "What did you hear about money at home that you still believe?",
      "What did you promise yourself you'd do differently with money than your parents?",
      "How did your parents argue, or not argue, about money?",
      "When you spend on yourself, do you feel joy or guilt? Where does that come from?",
      "What would make you feel truly safe with money as a couple?",
      "What's a money fear you'd like me to understand?",
      "If we had a money date once a month, what would make it feel good, not stressful?"
    ]] },
    values: { n: 'Values', ic: 'key', c: '#9fc3e6', q: [[
      "What's one thing you'll never compromise on?",
      "Who do you admire most, and why?",
      "What makes you proud of yourself?",
      "What small kindness from a stranger do you still remember?",
      "What do you think makes a person truly good?",
      "What rule do you live by, even if you never say it?",
      "What are you most proud of in us?"
    ], [
      "What do you believe about faith, meaning or what comes after?",
      "When did you last act against your own values, and how did it feel?",
      "Which value of mine do you respect most, and which one challenges you?",
      "What do we disagree on that still matters to you?",
      "What do you want people to say about us as a couple?",
      "What would you stand up for, even if it cost you?",
      "Which rituals do you want our family to always have?"
    ]] },
    work: { n: 'Work & purpose', ic: 'flame', c: '#f0a17f', q: [[
      "Which part of your work do you secretly enjoy the most?",
      "What was your very first job, and what did it teach you?",
      "Who at work makes your day better?",
      "If you could swap jobs with anyone for a week, who would it be?",
      "What skill do you have that most people don't know about?",
      "What do you need from me after a long day?",
      "What good news from this week did you want to tell me about?"
    ], [
      "Does your work feel meaningful right now? Why or why not?",
      "What would you do with your life if money didn't matter?",
      "When do you feel most like yourself: at work, at home or somewhere else?",
      "Is there something about your work you're tired of carrying alone?",
      "How does your work change you at home, for good or for hard?",
      "What would you need to feel truly fulfilled in the next few years?",
      "When work stresses you, what do you need me to say, and not say?"
    ]] },
    spicy: { n: 'Spicy', ic: 'flame', c: '#ff7a8a', q: [[
      "What did I wear that you still think about?",
      "When did you last look at me and think \"wow\"?",
      "What's the most romantic thing I've ever done for you?",
      "Where is the most unexpected place you've wanted to kiss me?",
      "What small thing I do drives you crazy, in a good way?",
      "Describe our perfect date night, from the first look to falling asleep.",
      "What's a compliment about my body you've never said out loud?",
      "Which song makes you think of us in a flirty way?",
      "What's the first moment you felt attracted to me?",
      "If we had a whole hotel weekend, no plans, what would you want?",
      "What's one way I could flirt with you more during the week?",
      "Which kiss of ours do you remember best, and why?"
    ], [
      "When do you feel most desired by me?",
      "What helps you feel relaxed and open to being close?",
      "Is there something new you'd like us to try together? Start small.",
      "What do you need more of from me to feel close: words, time, touch or surprise?",
      "What gets in the way of intimacy for you lately: tiredness, stress, timing?",
      "What's a fantasy or idea you've been shy to share? Only what feels safe.",
      "How do you like me to start things when you're in the mood?",
      "What makes you feel beautiful or attractive in your own skin?",
      "What's one thing about our intimacy you'd never want to change?",
      "When you're not in the mood, how can I still make you feel loved?",
      "How has what you want changed since we first met?",
      "What would make our bedroom feel more like ours?"
    ]] },
    funny: { n: 'End with a laugh', ic: 'sparkle', c: '#ffd27f', q: [[
      "If we were a movie, what would it be called and who would play us?",
      "What's the most embarrassing thing that happened to you in public?",
      "Which animal am I most like, and why?",
      "What weird food combination do you secretly love?",
      "Describe me in three emojis. Then explain them.",
      "What's the worst haircut or outfit you've ever had?",
      "If our home had a theme song, what would it be?",
      "What would be your entrance song walking into a room?",
      "What's the strangest dream you remember?",
      "Which of my habits would make a great reality TV episode?",
      "If you could have one useless superpower, what would it be?",
      "What word do you always say wrong, or used to?",
      "If we opened a tiny shop together, what would we sell, and who would be the boss?",
      "What's the most ridiculous thing you've ever cried at?",
      "Write how I sound when I'm hungry. Then give it a name.",
      "What's the first thing you'd do if you woke up as me tomorrow?",
      "What new, slightly crazy thing could we try together this month?"
    ]] }
  };
  /* Every topic follows one of the studies the ritual is built on */
  var SRC = {
    childhood: ['Gottman · Love Maps', 'Sue Johnson · Hold Me Tight'], family: ['Gottman · Eight Dates: family'],
    fears: ['Gottman · Love Maps', 'Sue Johnson · Hold Me Tight'], dreams: ['Gottman · Eight Dates: dreams', 'Gottman · dreams within conflict'],
    money: ['Gottman · Eight Dates: money', 'Klontz · money scripts'], values: ['Gottman · shared meaning'],
    work: ['Gable et al. · sharing good news', 'Gottman · turning toward'], funny: ['Aron et al. · play & novelty'],
    spicy: ['Esther Perel · Mating in Captivity', 'Gottman · Eight Dates: intimacy'], love: ['Chapman · The 5 Love Languages'],
    stage: ['Gottman · The Seven Principles'], who: ['Cron & Stabile · The Road Back to You'], checkin: ['Gottman · soft start-up & repair']
  };
  function srcOf(k, deep) { var a = SRC[k]; return a ? a[deep && a[1] ? 1 : 0] : ''; }
  var CORE = ['childhood', 'family', 'fears', 'dreams', 'money', 'values', 'work'];
  var US = { love: { n: 'How we love', ic: 'heart', c: '#e89ab8' }, stage: { n: 'Where we are now', ic: 'sparkle', c: '#f3d9a4' }, who: { n: 'Who you are', ic: 'compass', c: '#c89be0' } };

  /* Weekly check-in */
  var CI_MOOD = "How are you feeling in our relationship this week?";
  var CI_FIX = [
    "Is there something in our relationship you'd like to change?",
    "Did I do something this week that bothered you? Try: \"I felt ... when ...\"",
    "How could I make it different next time?"
  ];
  var CI_ROT = [
    "What did I do this week that made you feel loved?",
    "What do you need from me in the coming week?",
    "What can we improve as a team next week?",
    "Is there something you didn't say this week that you want to say now?",
    "What's one small promise we can both keep next week?"
  ];
  var MOODS = [['1', 'Distant'], ['2', 'Low'], ['3', 'Okay'], ['4', 'Good'], ['5', 'Close']];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* ── helpers ── */
  function ic(n, s, c) { return window.SCV ? SCV.icon(n, s || 20, c || '#e6b98f') : ''; }
  function hash(s) { var h = 7; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; return h; }
  function dayNum(d) { return Math.floor(Date.parse(d + 'T12:00:00Z') / 864e5); }
  function seed() { var c = scgCouple(); return hash(c && c.code ? c.code : [G.a, G.b].sort().join('|')); }
  function pathNow() { try { return (JSON.parse(localStorage.getItem('sc_check') || 'null') || {}).c1 || localStorage.getItem('sc_p') || 'B'; } catch (e) { return 'B'; } }
  function topicOf(id) {
    if (/^ci-/.test(id)) return 'checkin';
    var m = id.match(/^t-([a-z]+)-/); if (m) return m[1];
    if (/^love-/.test(id)) return 'love'; if (/^stage/.test(id)) return 'stage'; if (/^who-/.test(id)) return 'who';
    return 'other';
  }
  function tInfo(k) {
    if (TOPICS[k]) return TOPICS[k]; if (US[k]) return US[k];
    if (k === 'checkin') return { n: 'Weekly check-in', ic: 'candle', c: '#f3d9a4' };
    return null;
  }
  window.ntTInfo = function (k) { return tInfo(k); };
  function at7() { var d = new Date(); var m = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 7, 0, 0); if (d.getHours() >= 4) m.setDate(m.getDate() + 1); return m; }
  function bothOf(e) { return !!(e && e.a && e.b); }
  function moodOf(a) { var m = a && String(a.text || '').match(/^\s*([1-5])\s*\/\s*5/); return m ? +m[1] : 0; }

  /* Make the old deck names work in the book and charts for the new topics. */
  var _deckInfo = deckInfo;
  deckInfo = function (k) { var t = tInfo(k); if (t) return { n: t.n, ic: '✦', c: t.c }; return _deckInfo(k); };

  /* ── Which night is it? ── */
  function isCheckinDate(d) {
    if (G.ciDay === undefined || G.ciDay === null) return false;
    if (G.ciDay === 'n7') { var before = G.nights.filter(function (x) { return x < d; }).length; return (before + 1) % 7 === 0; }
    return new Date(d + 'T12:00:00').getDay() === +G.ciDay;
  }
  function deepCount() {
    var l = G.stage ? G.stage.l : 2, base = { 1: 0, 2: 1, 3: 2, 4: 2 }[l];
    var p = pathNow(); if (p === 'A') base--; if (p === 'C') base++;
    if (G.nights.length >= 10) base++;
    if (G.nights.length < 3) base = Math.min(base, 1);
    return Math.max(0, Math.min(3, base));
  }
  function usKinds() {
    var k = ['love'];
    if (G.stage && STAGES[G.stage.l]) k.push('stage');
    if ((G.ennea && (G.ennea.a || G.ennea.b))) k.push('who');
    return k;
  }
  function usQuestion(kind, n, sw) {
    if (kind === 'love') {
      var ls = []; if (G.lang && G.lang.a) ls.push(G.lang.a.p); if (G.lang && G.lang.b) ls.push(G.lang.b.p);
      ls = ls.filter(function (x, i) { return ls.indexOf(x) === i && QDECKS[x]; }).sort();
      if (!ls.length) ls = ['words', 'time', 'gifts', 'service', 'touch'];
      var L = ls[(n + sw) % ls.length], p = QDECKS[L].q, i = (seed() + n + sw) % p.length;
      return { id: 'love-' + L + '-' + i, k: 'love', q: p[i] };
    }
    if (kind === 'stage') { var sc = stageCards(), j = (seed() + n + sw) % sc.length; return { id: 'stage' + G.stage.l + '-' + j, k: 'stage', q: sc[j] }; }
    var w = (seed() + n + sw) % WHO.length; return { id: 'who-' + w, k: 'who', q: WHO[w] };
  }
  function buildNight(d) {
    var n = dayNum(d), s = seed(), sw = (G.swaps && G.swaps[d]) || {};
    if (isCheckinDate(d)) {
      var wk = Math.floor(n / 7);
      var list = [{ id: 'ci-' + wk + '-0', k: 'checkin', q: CI_MOOD, mood: 1 }];
      CI_FIX.forEach(function (q, i) { list.push({ id: 'ci-' + wk + '-' + (i + 1), k: 'checkin', q: q }); });
      list.push({ id: 'ci-' + wk + '-4', k: 'checkin', q: CI_ROT[(wk + s) % CI_ROT.length] });
      return { ci: true, list: list };
    }
    var start = (s + n * 3) % CORE.length, deep = deepCount(), out = [];
    for (var i = 0; i < 3; i++) {
      var t = CORE[(start + i) % CORE.length], lvl = i >= 3 - deep ? 1 : 0, pool = TOPICS[t].q[lvl], x = (s + n + (sw[i] || 0)) % pool.length;
      out.push({ id: 't-' + t + '-' + lvl + '-' + x, k: t, q: pool[x], deep: lvl });
    }
    var kinds = usKinds();
    out.push(usQuestion(kinds[n % kinds.length], n, sw[3] || 0));
    if (G.spicy) {
      var sl = (G.stage && G.stage.l >= 2 && (n % 2 || pathNow() === 'C')) && G.nights.length >= 2 ? 1 : 0, sp = TOPICS.spicy.q[sl], y = (s + n + (sw[5] || 0)) % sp.length;
      out.push({ id: 't-spicy-' + sl + '-' + y, k: 'spicy', q: sp[y], deep: sl, sw: 5 });
    }
    var fp = TOPICS.funny.q[0], f = (s + n + (sw[4] || 0)) % fp.length;
    out.push({ id: 't-funny-0-' + f, k: 'funny', q: fp[f] });
    return { ci: false, list: out };
  }
  /* The partner may have answered a different question (another phone, a swap). Follow them. */
  function adopt(night, d) {
    var theirs = (G.ans || []).filter(function (x) { return x.d === d && x.b; });
    if (!night.ci && theirs.some(function (x) { return topicOf(x.id) === 'checkin'; })) {
      var keep = G.ciDay; G.ciDay = new Date(d + 'T12:00:00').getDay(); night = buildNight(d); G.ciDay = keep; night.adopted = true;
    }
    theirs.forEach(function (x) {
      if (night.list.some(function (q) { return q.id === x.id; })) return;
      var t = topicOf(x.id), slot = -1;
      night.list.forEach(function (q, i) { if (slot < 0 && (q.k === t || (US[t] && US[q.k]))) slot = i; });
      if (slot < 0 && t === 'spicy' && !night.ci) { night.list.splice(night.list.length - 1, 0, { id: x.id, k: 'spicy', q: x.q }); return; }
      if (slot >= 0 && !(findAns(night.list[slot].id, d) || {}).a) night.list[slot] = { id: x.id, k: t, q: x.q };
    });
    return night;
  }
  function tonight() { var d = today(); return adopt(buildNight(d), d); }
  window.ntTonight = tonight;
  function stateOf(q) {
    var e = findAns(q.id, today()); var sk = G.skip && G.skip[today()] && G.skip[today()][q.id];
    if (bothOf(e)) return 'both'; if (e && e.a) return 'me'; if (e && e.b) return 'them'; if (sk) return 'skip'; return 'new';
  }
  function seenQ(id) { return !!(G.seen && G.seen[today()] && G.seen[today()][id]); }
  function markSeen(id) { G.seen = G.seen || {}; var d = today(); Object.keys(G.seen).forEach(function (k) { if (k < daysAgo(3)) delete G.seen[k]; }); G.seen[d] = G.seen[d] || {}; G.seen[d][id] = 1; save(); }
  function slotOf(q, i) { return q.sw !== undefined ? q.sw : q.k === 'funny' ? 4 : i; }
  function noteDone() { return !!(G.noteDay && G.noteDay[today()]); }

  /* ── styles ── */
  var css = document.createElement('style');
  css.textContent =
    '.nt-h{font-family:"Cormorant Garamond",serif;font-style:italic;font-weight:300;font-size:34px;line-height:1.05;text-align:center;color:#fff;margin:16px 0 2px}' +
    '.nt-h em{color:var(--gold)}' +
    '.nt-chip{display:inline-flex;align-items:center;gap:6px;font-size:9.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;padding:6px 12px;border-radius:99px;background:rgba(230,185,143,.12);color:var(--gold);border:1px solid rgba(230,185,143,.3)}' +
    '.nt-how{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}' +
    '.nt-how div{text-align:center;padding:12px 6px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);font-size:10.5px;line-height:1.45;color:rgba(255,255,255,.7)}' +
    '.nt-how b{display:block;font-family:"Cormorant Garamond",serif;font-size:22px;font-weight:400;color:var(--gold);margin-bottom:2px}' +
    '.nt-path{position:relative;margin-top:18px;padding-left:28px}' +
    '.nt-path:before{content:"";position:absolute;left:11px;top:14px;bottom:14px;width:2px;background:linear-gradient(var(--gold),rgba(232,154,184,.5));opacity:.35}' +
    '.nt-q{position:relative;display:block;width:100%;text-align:left;border-radius:16px;padding:13px 14px 13px 14px;margin-bottom:10px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(135deg,rgba(255,255,255,.06),rgba(255,255,255,.02));color:#fff;cursor:pointer;font-family:inherit;transition:transform .2s,border-color .2s}' +
    '.nt-q:active{transform:scale(.985)}' +
    '.nt-q.cur{border-color:rgba(230,185,143,.6);box-shadow:0 0 0 3px rgba(230,185,143,.12),0 10px 30px rgba(0,0,0,.3)}' +
    '.nt-q .dot{position:absolute;left:-26px;top:16px;width:20px;height:20px;border-radius:50%;background:#2a0b1c;border:2px solid var(--c,#e6b98f);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--c,#e6b98f)}' +
    '.nt-q.done .dot{background:var(--c,#e6b98f);color:#2a0717}' +
    '.nt-q .tp{display:flex;align-items:center;gap:7px;font-size:9px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;color:var(--c,#e6b98f)}' +
    '.nt-q .tq{font-family:"Cormorant Garamond",serif;font-size:18px;line-height:1.3;margin-top:5px;color:rgba(255,255,255,.92)}' +
    '.nt-q .st{font-size:10.5px;margin-top:7px;color:rgba(255,255,255,.55)}' +
    '.nt-q .st.ok{color:#9fd3c7}.nt-q .st.wait{color:var(--rose)}' +
    '.nt-q .sw{position:absolute;right:10px;top:9px;font-size:10px;color:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:4px 9px;background:transparent;font-family:inherit;cursor:pointer}' +
    '.nt-q.note{border-style:dashed;border-color:rgba(232,154,184,.4)}' +
    '.nt-days{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}' +
    '.nt-days button{font-family:inherit;font-size:11px;padding:8px 11px;border-radius:99px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:#fff;cursor:pointer}' +
    '.nt-days button.on{background:var(--gold);color:#2a0717;border-color:var(--gold)}' +
    '.nt-inbox{margin-top:14px;border-radius:18px;padding:16px;background:linear-gradient(135deg,rgba(232,154,184,.18),rgba(230,185,143,.08));border:1px solid rgba(232,154,184,.35);text-align:center}' +
    '.nt-inbox .tx{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:20px;line-height:1.35;color:#fff;margin-top:8px}' +
    '.nt-bar{display:flex;gap:6px;justify-content:center;margin:14px 0 4px}' +
    '.nt-bar i{width:26px;height:4px;border-radius:4px;background:rgba(255,255,255,.12)}.nt-bar i.on{background:var(--gold)}.nt-bar i.cur{background:var(--rose)}' +
    '.nt-react{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin-top:14px}' +
    '.nt-react button{font-family:inherit;font-size:11.5px;padding:9px 13px;border-radius:99px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#fff;cursor:pointer}' +
    '.nt-react button.on{background:rgba(232,154,184,.25);border-color:var(--rose)}' +
    '.nt-nav{display:flex;gap:8px;margin-top:12px}.nt-nav .btn{flex:1}' +
    '.nt-mood{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:6px 0 10px}' +
    '.nt-mood button{font-family:inherit;padding:10px 2px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#fff;cursor:pointer;font-size:10px}' +
    '.nt-mood button b{display:block;font-family:"Cormorant Garamond",serif;font-size:22px;font-weight:400;color:var(--gold)}' +
    '.nt-mood button.on{background:var(--gold);color:#2a0717}.nt-mood button.on b{color:#2a0717}' +
    '.nt-spice{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px;padding:12px 14px;border-radius:16px;border:1px solid rgba(255,122,138,.3);background:linear-gradient(135deg,rgba(255,122,138,.12),rgba(255,255,255,.02));cursor:pointer}' +
    '.nt-spice span{display:flex;flex-direction:column;gap:2px;font-size:12.5px;color:#fff}.nt-spice span svg{margin-bottom:2px}.nt-spice small{font-size:10.5px;color:rgba(255,255,255,.55)}' +
    '.nt-spice i{flex:none;width:44px;height:26px;border-radius:26px;background:rgba(255,255,255,.14);position:relative;transition:background .3s}' +
    '.nt-spice i:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .3s}' +
    '.nt-spice i.on{background:#ff7a8a}.nt-spice i.on:after{transform:translateX(18px)}' +
    '#wQ.wq{margin:6px 0 0}' +
    '.nt-card{height:300px;max-width:340px;margin-top:12px}' +
    '.nt-card .front .fq{font-size:25px}' +
    '.nt-card .back svg{max-width:150px;height:auto}' +
    '.nt-q.nt-back{background:linear-gradient(150deg,#6b1247 0%,#3b0a24 60%,#1d0612 100%);border-color:rgba(230,185,143,.35)}' +
    '.nt-back .nb-in{display:flex;align-items:center;gap:14px;padding:4px 2px}' +
    '.nt-back .nb-t{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:21px;color:var(--gold)}' +
    '.nt-back .nb-s{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.45);margin-top:2px}' +
    '.nt-back .nb-s.ok{color:#9fd3c7}.nt-back .nb-s.wait{color:var(--rose)}' +
    '.nt-back.done{opacity:.85}' +
    '.nt-back.cur{animation:ntPulse 2.4s ease-in-out infinite}' +
    '@keyframes ntPulse{0%,100%{box-shadow:0 0 0 3px rgba(230,185,143,.12),0 10px 30px rgba(0,0,0,.3)}50%{box-shadow:0 0 0 6px rgba(230,185,143,.22),0 10px 30px rgba(0,0,0,.3)}}' +
    '.mr-ban{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin-top:12px;padding:14px 16px;border-radius:18px;border:1px solid rgba(230,185,143,.35);background:rgba(255,255,255,.04);color:#fff;font-family:inherit}' +
    '.mr-ban.open{cursor:pointer;background:linear-gradient(135deg,#f3d9a4,#e6b98f 45%,#e89ab8);color:#2a0717;border:none;box-shadow:0 10px 30px rgba(243,217,164,.35);animation:mrGlow 2.4s ease-in-out infinite}@keyframes mrGlow{0%,100%{box-shadow:0 10px 26px rgba(243,217,164,.25)}50%{box-shadow:0 10px 38px rgba(243,217,164,.6)}}' +
    '.mr-ban .mr-ic{width:46px;height:46px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.35)}.mr-ban:not(.open) .mr-ic{background:rgba(230,185,143,.15)}' +
    '.mr-ban span{flex:1}.mr-ban small{display:block;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;opacity:.75}.mr-ban b{display:block;font-family:"Cormorant Garamond",serif;font-size:21px;font-weight:500;line-height:1.15}.mr-ban i{display:block;font-style:normal;font-size:10.5px;opacity:.7;margin-top:2px}.mr-ban em{font-style:normal;font-size:20px}' +
    '.mr-sheet{position:fixed;inset:0;z-index:9000;overflow:auto;background:radial-gradient(circle at 50% 0%,#5a1438,#1a0512 70%);padding:30px 18px 40px;animation:ntUp .4s both}.mr-in{max-width:440px;margin:0 auto}' +
    '.mr-card{margin-top:14px;padding:16px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(230,185,143,.25);animation:ntUp .6s both}.mr-card .q{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:20px;color:#fff;line-height:1.25}' +
    '.mr-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.mr-two div{padding:10px;border-radius:12px;background:rgba(230,185,143,.08);font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.85)}.mr-two .pb{background:rgba(232,154,184,.1)}.mr-two b{display:block;font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:#e6b98f;margin-bottom:4px}.mr-two .pb b{color:#e89ab8}' +
    '.mr-card .tg{margin-top:10px;font-size:11.5px;line-height:1.55;color:rgba(255,255,255,.7)}' +
    '.mr-seal{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:14px 10px;border-radius:14px;background:rgba(230,185,143,.08);border:1px dashed rgba(230,185,143,.4)}.mr-seal .mr-env{animation:mrFloat 3.5s ease-in-out infinite}@keyframes mrFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.mr-seal b{font-family:"Cormorant Garamond",serif;font-size:19px;font-weight:500;color:#fff}.mr-seal span{font-size:11px;line-height:1.5;color:rgba(255,255,255,.6)}' +
    '.br{margin-top:16px;padding:18px 16px;border-radius:22px;background:linear-gradient(160deg,rgba(243,217,164,.12),rgba(232,154,184,.08) 60%,rgba(255,255,255,.03));border:1px solid rgba(230,185,143,.32);text-align:left;animation:ntUp .5s both}' +
    '.br-ey{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#e6b98f;font-weight:700}.br-t{font-family:"Cormorant Garamond",serif;font-size:25px;line-height:1.15;color:#fff;margin:6px 0 10px}.br-p{font-size:12px;color:rgba(255,255,255,.65);line-height:1.6}' +
    '.br-st{display:flex;gap:8px;margin-bottom:12px}.br-st span{flex:1;text-align:center;padding:9px 4px;border-radius:12px;background:rgba(255,255,255,.05);font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55)}.br-st b{display:block;font-family:"Cormorant Garamond",serif;font-size:22px;letter-spacing:0;color:#f3d9a4;font-weight:500}' +
    '.br-i{padding:10px 0;border-top:1px solid rgba(255,255,255,.07)}.br-q{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:16px;color:#fff;line-height:1.3}.br-l{font-size:11.5px;line-height:1.55;color:rgba(255,255,255,.7);margin-top:4px}.br-tg{margin-top:6px}.br-tg i{display:inline-block;font-style:normal;font-size:9.5px;padding:3px 8px;border-radius:99px;margin:0 4px 4px 0;background:rgba(232,154,184,.14);color:#f3c1cf}' +
    '.br-n{font-size:11.5px;color:rgba(255,255,255,.7);margin-top:8px}.br-tm{margin-top:12px;padding:12px;border-radius:14px;background:rgba(243,217,164,.1);font-size:12.5px;line-height:1.55;color:#fff}.br-tm span{display:block;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#e6b98f;font-weight:700;margin-bottom:4px}.br-f{font-size:11px;color:rgba(255,255,255,.5);margin-top:12px;text-align:center}' +
    '.rs{display:grid;gap:10px;margin-top:12px}.rs-c{padding:12px;border-radius:14px;background:rgba(255,255,255,.04)}.rs-h{font-size:9px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;display:flex;align-items:center;gap:6px;margin-bottom:6px}.rs-i{padding:7px 0;border-top:1px solid rgba(255,255,255,.06);animation:ntUp .5s both}.rs-i:first-of-type{border-top:none}.rs-i b{display:block;font-size:12.5px;color:#fff}.rs-i span{display:block;font-size:11.5px;line-height:1.5;color:rgba(255,255,255,.65);margin-top:2px}' +
    '.mr-pg{width:80%;height:6px;border-radius:6px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:4px}.mr-pg i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#e6b98f,#e89ab8)}' +
    '.nt-wait{opacity:.75;cursor:default;display:inline-flex;align-items:center;justify-content:center;gap:8px}.nt-dots{display:inline-flex;gap:3px}.nt-dots i{width:5px;height:5px;border-radius:50%;background:#2a0717;animation:ntDot 1.2s ease-in-out infinite}.nt-dots i:nth-child(2){animation-delay:.2s}.nt-dots i:nth-child(3){animation-delay:.4s}@keyframes ntDot{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}' +
    '.nt-mode{margin-top:16px;padding:18px 16px;border-radius:22px;background:radial-gradient(circle at 80% 0%,rgba(232,154,184,.18),rgba(40,10,28,.5));border:1px solid rgba(230,185,143,.3)}' +
    '.nt-mopt{display:flex;align-items:center;gap:14px;width:100%;text-align:left;margin-top:12px;padding:16px;border-radius:18px;border:1px solid rgba(230,185,143,.3);background:rgba(255,255,255,.04);color:#fff;font-family:inherit;cursor:pointer;transition:transform .2s,border-color .2s;animation:ntUp .5s both}' +
    '.nt-mopt:nth-of-type(2){animation-delay:.08s}.nt-mopt:active{transform:scale(.98)}.nt-mopt:hover{border-color:#e6b98f}' +
    '.nt-mopt .mi{width:52px;height:52px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(243,217,164,.22),rgba(243,217,164,.04));border:1px solid rgba(243,217,164,.35)}.nt-mopt.big .mi{width:60px;height:60px}' +
    '.nt-mopt b{display:block;font-family:"Cormorant Garamond",serif;font-size:22px;font-weight:500}.nt-mopt small{display:block;font-size:11.5px;line-height:1.5;color:rgba(255,255,255,.65);margin-top:2px}' +
    '@keyframes ntUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}' +
    '.nt-mode-chip{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:20px;font-size:11px;color:rgba(255,255,255,.75);background:rgba(230,185,143,.1);border:1px solid rgba(230,185,143,.3)}.nt-mode-chip u{color:#e6b98f}' +
    '.nt-live{display:flex;align-items:center;gap:14px;width:100%;text-align:left;margin-top:14px;padding:14px 16px;border-radius:18px;border:1px solid rgba(230,185,143,.35);background:linear-gradient(135deg,rgba(230,185,143,.14),rgba(232,154,184,.08));color:#fff;font-family:inherit;cursor:pointer}' +
    '.nt-live.go{border-color:var(--rose);background:linear-gradient(135deg,rgba(232,154,184,.3),rgba(230,185,143,.12));animation:ntPulse 2s ease-in-out infinite}' +
    '.nt-live b{display:block;font-family:"Cormorant Garamond",serif;font-size:20px;font-weight:500}.nt-live small{display:block;font-size:11px;line-height:1.5;color:rgba(255,255,255,.65);margin-top:2px}' +
    '.nt-orbit{position:relative;width:44px;height:44px;flex:none;border-radius:50%;border:1px dashed rgba(230,185,143,.4);animation:ntSpin 6s linear infinite}' +
    '.nt-orbit span{position:absolute;width:12px;height:12px;border-radius:50%;top:-6px;left:16px;background:#e6b98f;box-shadow:0 0 10px #e6b98f}' +
    '.nt-orbit span+span{top:auto;bottom:-6px;background:#e89ab8;box-shadow:0 0 10px #e89ab8}' +
    '.nt-orbit.idle{animation-duration:14s}' +
    '@keyframes ntSpin{to{transform:rotate(360deg)}}' +
    '.nt-pres{position:fixed;left:50%;top:10px;white-space:nowrap;transform:translateX(-50%);z-index:60;display:none;align-items:center;gap:8px;padding:9px 16px;border-radius:99px;background:rgba(30,6,20,.88);border:1px solid rgba(230,185,143,.35);color:#fff;font-size:11.5px;box-shadow:0 10px 30px rgba(0,0,0,.4);backdrop-filter:blur(8px)}' +
    '.nt-pres i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.35)}.nt-pres i.on{background:#9fd3c7;box-shadow:0 0 8px #9fd3c7}' +
    '.nw-card .nw-arc{stroke-dasharray:400;stroke-dashoffset:400;animation:ntDraw2 1.4s .3s ease-out forwards}' +
    '@keyframes ntDraw2{to{stroke-dashoffset:0}}' +
    '.nw-link{stroke-dasharray:4 5;animation:nwFlow 1.6s linear infinite}@keyframes nwFlow{to{stroke-dashoffset:-18}}' +
    '.nw-legs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}' +
    '.nw-leg{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}' +
    '.nw-leg b{display:block;font-size:12px;color:#fff;font-weight:600}.nw-leg small{display:block;font-size:10px;color:rgba(255,255,255,.55);line-height:1.35}' +
    '.nw-meet{display:flex;gap:8px;align-items:flex-start;margin-top:10px;padding:11px 12px;border-radius:14px;background:rgba(232,154,184,.08);border:1px solid rgba(232,154,184,.22);font-size:12px;line-height:1.55;color:rgba(255,255,255,.8)}' +
    '.nm-card{position:relative;margin-top:14px;border-radius:22px;padding:18px 16px 16px;background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.1);overflow:hidden}' +
    '.nm-card:before{content:"";position:absolute;right:-60px;top:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(var(--c),transparent 70%);opacity:.18}' +
    '.nm-head{position:relative;display:flex;align-items:center;gap:14px}' +
    '.nm-name{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:28px;color:#fff;line-height:1}' +
    '.nm-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}' +
    '.nm-chips span{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;padding:5px 10px;border-radius:99px;background:rgba(255,255,255,.06);border:1px solid var(--lc,rgba(230,185,143,.35));color:#fff}' +
    '.nm-chips span.ty{border-color:rgba(200,155,224,.45)}.nm-chips span.off{color:rgba(255,255,255,.5);border-style:dashed;border-color:rgba(255,255,255,.2)}' +
    '.nm-bars{margin-top:14px;display:grid;gap:7px}' +
    '.nm-bar{display:grid;grid-template-columns:22px 1fr 54px;align-items:center;gap:8px}' +
    '.nm-bar i{height:8px;border-radius:8px;background:rgba(255,255,255,.07);overflow:hidden}.nm-bar i b{display:block;height:100%;width:0;border-radius:8px;transition:width 1.1s cubic-bezier(.2,.9,.3,1)}' +
    '.nm-bar em{font-style:normal;font-size:10.5px;color:rgba(255,255,255,.6)}' +
    '.nm-duo{display:flex;gap:10px;margin-top:14px}.nm-duo div{flex:1;text-align:center;padding:12px 6px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}' +
    '.nm-duo b{display:block;font-family:"Cormorant Garamond",serif;font-size:19px;color:#fff;font-weight:500;margin-top:4px}.nm-duo small{font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.45)}' +
    '.nm-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:14px}' +
    '.nm-tabs button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 2px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:rgba(255,255,255,.6);font-family:inherit;font-size:9.5px;cursor:pointer;transition:all .25s}' +
    '.nm-tabs button.on{background:linear-gradient(160deg,rgba(230,185,143,.25),rgba(232,154,184,.12));border-color:var(--c);color:#fff;transform:translateY(-2px)}' +
    '.nm-pane{margin-top:10px}.nm-pane.in .nm-p-in{animation:fade .35s ease}' +
    '.nm-p-in{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:16px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.06)}' +
    '.nm-p-ic{flex:none;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(230,185,143,.22),rgba(230,185,143,.04))}' +
    '.nm-p-k{font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}' +
    '.nm-p-in p{font-size:12.5px;line-height:1.65;color:rgba(255,255,255,.82);margin:5px 0 0}.nm-p-in p.nm-wing{font-size:11px;color:#c89be0}' +
    '.nt-us{position:relative;display:block;margin:-6px -18px 0;width:calc(100% + 36px);cursor:pointer;animation:fade .8s ease;isolation:isolate}' +
    '.nt-us img{display:block;width:100%;aspect-ratio:4/3.4;object-fit:cover;filter:saturate(.92) contrast(1.03) sepia(.08);-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 14%,#000 58%,transparent 98%),radial-gradient(ellipse 86% 90% at 50% 46%,#000 50%,transparent 96%);-webkit-mask-composite:source-in;mask-image:linear-gradient(180deg,transparent 0,#000 14%,#000 58%,transparent 98%),radial-gradient(ellipse 86% 90% at 50% 46%,#000 50%,transparent 96%);mask-composite:intersect;animation:ntKen 22s ease-in-out infinite alternate}' +
    '@keyframes ntKen{from{transform:scale(1)}to{transform:scale(1.07) translate(-1.5%,-1%)}}' +
    '.nt-us:after{content:none}' +
    '.nt-us:before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(circle at 18% 22%,rgba(243,217,164,.9) 0 1px,transparent 2px),radial-gradient(circle at 82% 18%,rgba(255,255,255,.8) 0 1px,transparent 2px),radial-gradient(circle at 74% 64%,rgba(232,154,184,.8) 0 1.5px,transparent 2.5px),radial-gradient(circle at 12% 70%,rgba(255,255,255,.7) 0 1px,transparent 2px),radial-gradient(circle at 50% 8%,rgba(243,217,164,.8) 0 1px,transparent 2px);animation:ntTwinkle 4s ease-in-out infinite}' +
    '@keyframes ntTwinkle{0%,100%{opacity:.4}50%{opacity:1}}' +
    '.nt-us-ch{position:absolute;right:26px;top:16px;z-index:3;font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.75);padding:5px 10px;border-radius:99px;background:rgba(42,7,23,.35);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(6px)}' +
    '.nt-us:not(.empty) + .nt-h{position:relative;z-index:3;margin-top:-40px;text-shadow:0 4px 24px rgba(42,7,23,.9)}' +
    '.nt-us.empty{display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px;background:linear-gradient(135deg,rgba(230,185,143,.1),rgba(232,154,184,.08));border:1px dashed rgba(230,185,143,.45);color:#fff;font-family:inherit;box-shadow:none}' +
    '.nt-us.empty:after{display:none}.nt-us.empty b{font-family:"Cormorant Garamond",serif;font-size:20px;font-weight:500}.nt-us.empty small{font-size:10.5px;color:rgba(255,255,255,.55)}' +
    '.nt-us-av{display:flex}' +
    '.nt-deck{position:relative;height:300px;margin:26px auto 34px;width:220px;cursor:pointer;perspective:900px}' +
    '.nd-c{position:absolute;left:0;top:0;width:220px;height:290px;border-radius:22px;background:linear-gradient(150deg,#6b1247 0%,#3b0a24 55%,#1d0612 100%);border:1px solid rgba(230,185,143,.4);box-shadow:0 18px 40px rgba(0,0,0,.45);transform:rotate(calc((var(--i) - 1) * 5deg)) translate(calc(var(--i) * 6px),calc(var(--i) * 4px));transition:transform .5s cubic-bezier(.2,.9,.3,1)}' +
    '.nd-c[style*="--i:0"]{animation:ndFloat 3.2s ease-in-out infinite;z-index:5}' +
    '@keyframes ndFloat{0%,100%{transform:rotate(-2deg) translateY(0)}50%{transform:rotate(1.5deg) translateY(-10px)}}' +
    '.nt-deck:hover .nd-c,.nt-deck:active .nd-c{transform:rotate(calc((var(--i) - 1) * 9deg)) translate(calc(var(--i) * 14px),calc(var(--i) * 2px))}' +
    '.nd-in{position:absolute;inset:10px;border-radius:16px;border:1px solid rgba(230,185,143,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:radial-gradient(circle at 50% 35%,rgba(230,185,143,.16),transparent 60%)}' +
    '.nd-in b{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:30px;font-weight:400;color:var(--gold)}.nd-in small{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.5)}' +
    '.nd-spark{position:absolute;inset:-30px;border-radius:50%;background:radial-gradient(rgba(232,154,184,.25),transparent 65%);animation:msGlow2 3s ease-in-out infinite;pointer-events:none;z-index:-1}' +
    '@keyframes msGlow2{0%,100%{opacity:.5;transform:scale(.9)}50%{opacity:1;transform:scale(1.08)}}' +
    '.nt-score{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:8px 0 14px}' +
    '.nt-score span{display:inline-flex;align-items:center;gap:6px;font-size:11px;padding:6px 12px;border-radius:99px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#fff}.nt-score span.wait{border-color:var(--rose);color:var(--rose)}' +
    '.nt-card.deal{animation:ntDeal .75s cubic-bezier(.2,.9,.3,1.15) both}' +
    '@keyframes ntDeal{from{transform:translateY(-120px) rotate(-16deg) scale(.6);opacity:0}to{transform:none;opacity:1}}' +
    '.nt-card.deal.away{animation:ntAway .42s ease-in forwards}@keyframes ntAway{to{transform:translateX(130%) rotate(24deg);opacity:0}}' +
    '.nt-pt{position:fixed;z-index:80;pointer-events:none;transform:translate(-50%,-50%);animation:ntPt 1.2s cubic-bezier(.2,.8,.3,1) forwards;text-shadow:0 0 10px currentColor}' +
    '@keyframes ntPt{0%{opacity:1;transform:translate(-50%,-50%) scale(.4)}70%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.1) rotate(25deg)}}' +
    '.nt-toast{position:fixed;left:50%;top:56px;white-space:nowrap;transform:translateX(-50%);z-index:90;padding:10px 18px;border-radius:99px;background:linear-gradient(135deg,#f0c9a6,#e6b98f 35%,#c9867a 75%,#a8596a);color:#2a0717;font-size:12px;font-weight:700;letter-spacing:.06em;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:ntToastIn 2.3s ease forwards}' +
    '@keyframes ntToastIn{0%{opacity:0;transform:translate(-50%,10px) scale(.9)}12%{opacity:1;transform:translate(-50%,0) scale(1.04)}20%{transform:translate(-50%,0) scale(1)}85%{opacity:1}100%{opacity:0;transform:translate(-50%,-8px)}}' +
    '.nt-card .front .fsrc{display:flex;align-items:center;gap:5px;font-size:9px;letter-spacing:.06em;color:#a0607a;margin:-8px 0 10px;font-style:italic}' +
    '.dg{margin-top:14px;border-radius:22px;padding:18px 16px;background:linear-gradient(160deg,rgba(159,211,199,.09),rgba(232,154,184,.07));border:1px solid rgba(230,185,143,.28)}' +
    '.dg-h{display:flex;align-items:center;gap:8px;font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}' +
    '.dg-sub{font-size:11.5px;line-height:1.6;color:rgba(255,255,255,.6);margin-top:6px}' +
    '.dg-meter{display:flex;align-items:center;gap:14px;margin-top:14px;padding:12px;border-radius:16px;background:rgba(0,0,0,.18)}.dg-meter div{flex:1;text-align:center}.dg-meter i{width:1px;height:34px;background:rgba(255,255,255,.12)}' +
    '.dg-meter b{display:block;font-family:"Cormorant Garamond",serif;font-size:34px;font-weight:400;line-height:1;color:#fff}.dg-meter div:first-child b{color:#9fd3c7}.dg-meter div:last-child b{color:#f0a17f}.dg-meter span{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5)}' +
    '.dg-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:12px}.dg-tabs button{display:flex;align-items:center;justify-content:center;gap:6px;padding:10px 6px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:rgba(255,255,255,.65);font-family:inherit;font-size:11px;cursor:pointer}.dg-tabs button.on{background:rgba(230,185,143,.16);border-color:rgba(230,185,143,.5);color:#fff}' +
    '.dg-i{display:flex;gap:12px;margin-top:10px;padding:13px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);animation:fade .4s ease}.dg-i.ok{border-left:3px solid #9fd3c7}.dg-i.wk{border-left:3px solid #f0a17f}' +
    '.dg-ic{flex:none;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06)}' +
    '.dg-i b{display:block;font-family:"Cormorant Garamond",serif;font-size:18px;font-weight:500;color:#fff;line-height:1.25}.dg-i p{font-size:12px;line-height:1.6;color:rgba(255,255,255,.75);margin:4px 0 0}' +
    '.dg-try{display:flex;gap:6px;align-items:flex-start;margin-top:8px;font-size:11.5px;line-height:1.5;color:#f3d9a4}' +
    '.dg-src{display:inline-flex;align-items:center;gap:5px;margin-top:8px;font-size:9.5px;letter-spacing:.04em;padding:3px 9px;border-radius:99px;background:rgba(255,255,255,.05);color:rgba(255,255,255,.55)}' +
    '.dg-miss{margin-top:12px;font-size:11px;line-height:1.55;color:rgba(255,255,255,.6)}' +
    '.dg-ai{margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.08)}.dg-sum{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:18px;line-height:1.4;color:#fff;margin:8px 0 0}' +
    '.dg-focus{margin-top:10px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(230,185,143,.22),rgba(232,154,184,.12));font-size:13px;color:#fff}.dg-focus span{display:block;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin-bottom:3px}' +
    '.dg-load{display:flex;align-items:center;gap:8px;font-size:12px;color:rgba(255,255,255,.7);padding:12px 0}' +
    '.nt-sec{font-size:9.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin:22px 0 8px;display:flex;align-items:center;gap:8px}' +
    '.nt-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}' +
    '.nt-stats div{text-align:center;padding:14px 4px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}' +
    '.nt-stats b{display:block;font-family:"Cormorant Garamond",serif;font-size:30px;font-weight:400;color:#fff;line-height:1}' +
    '.nt-stats span{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5)}' +
    '.nt-tb{display:flex;align-items:center;gap:10px;margin-top:9px;font-size:12px;color:rgba(255,255,255,.8)}' +
    '.nt-tb .nm{width:128px;font-size:11.5px;display:flex;align-items:center;gap:6px}' +
    '.nt-tb .tr{flex:1;height:8px;border-radius:8px;background:rgba(255,255,255,.07);overflow:hidden}' +
    '.nt-tb .tr i{display:block;height:100%;border-radius:8px;width:0;transition:width 1s cubic-bezier(.2,.9,.3,1)}' +
    '.nt-tb .ct{width:22px;text-align:right;color:rgba(255,255,255,.5);font-size:11px}' +
    '.nt-read{border-radius:16px;padding:14px 16px;margin-top:10px;background:rgba(232,154,184,.07);border:1px solid rgba(232,154,184,.22);font-size:12.5px;line-height:1.65;color:rgba(255,255,255,.8)}' +
    '.nt-read .d{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--rose);margin-bottom:5px}' +
    '.nt-learn{border-left:2px solid var(--gold);padding:8px 12px;margin-top:10px;background:rgba(255,255,255,.03);border-radius:0 12px 12px 0;font-size:12px;line-height:1.55;color:rgba(255,255,255,.78)}' +
    '.nt-learn .q{font-family:"Cormorant Garamond",serif;font-size:16px;color:#fff;margin-bottom:4px}' +
    '.nt-learn i{color:var(--gold);font-style:normal}' +
    '@keyframes ntDraw{from{stroke-dashoffset:600}to{stroke-dashoffset:0}}' +
    '.nt-line{stroke-dasharray:600;animation:ntDraw 1.6s ease-out forwards}';
  document.head.appendChild(css);

  /* ── tabs: Tonight · Results · Our map · Book ── */
  var tabs = document.querySelector('#g-table .tabs');
  if (tabs) tabs.innerHTML = '<button class="on" data-t="play" onclick="tab(\'play\')">Tonight</button><button data-t="results" onclick="tab(\'results\')">Results</button><button data-t="map" onclick="tab(\'map\')">Our map</button><button data-t="book" onclick="tab(\'book\')">Book</button>';
  var tp = document.getElementById('t-play');
  if (tp) { tp.innerHTML = '<div id="ntBody"></div>'; tp.insertAdjacentHTML('afterend', '<div id="t-results" style="display:none"></div>'); }
  var nm2 = document.getElementById('tableNames'); if (nm2) nm2.style.display = 'none';
  var eb = document.querySelector('#g-table > .eyebrow'); if (eb) eb.style.display = 'none';

  tab = function (t) {
    ['play', 'results', 'map', 'stars', 'book', 'repair'].forEach(function (k) { var el = document.getElementById('t-' + k); if (el) el.style.display = k === t ? 'block' : 'none'; });
    document.querySelectorAll('#g-table .tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.t === t); });
    if (t === 'book') renderBook();
    if (t === 'map') renderMap();
    if (t === 'results') renderResults();
    if (t === 'play') renderTonight();
    window.scrollTo(0, 0);
  };
  window.ntRepair = function () { tab('repair'); };

  goTable = function () {
    newRoundIfNeeded(); show('g-table'); tab('play');
    pullAnswers().then(function () { if (document.getElementById('t-play').style.display !== 'none') renderTonight(); });
    loadInbox();
  };

  /* ── Tonight ── */
  var INBOX = null;
  function loadInbox() {
    var c = scgCouple(); if (!c) return;
    scgGet('coupleState?code=' + encodeURIComponent(c.code) + '&token=' + encodeURIComponent(c.token)).then(function (j) {
      COUP.joined = !!j.joined; COUP.checked = true; INBOX = j;
      if (document.getElementById('t-play').style.display !== 'none') renderTonight();
    }).catch(function () {});
  }
  /* The pillow note lives in sc-note.js (shared with the ritual's main page and the dashboard) */
  function inboxHTML() { return window.SCNOTE ? SCNOTE.cardHTML(INBOX, G.b) : ''; }
  window.ntOpenNote = function () { if (window.SCNOTE) SCNOTE.open(function () { renderTonight(); }); };
  /* The couple map summary, kept so the ritual's daily page can show it (synced with the account backup) */
  function cacheDiag() {
    try {
      var D = diagLocal(), pick = function (x) { return { ic: x.ic, t: x.t, why: x.why, tr: x.tr || '', src: x.src || '' }; };
      var v = JSON.stringify({ S: D.S.map(pick), W: D.W.map(pick), miss: D.miss, n: D.n });
      if (localStorage.getItem('sc_dg') !== v) localStorage.setItem('sc_dg', v);
    } catch (e) {}
  }
  /* End of the night: a short brief of what you shared */
  function briefHTML(day) {
    var L = (G.ans || []).filter(function (x) { return x.d === day && bothOf(x); });
    if (!L.length) return '';
    if (L.some(function (x) { return mrLocked(x); })) { var PG = mrProgress(day); return '<div class="br"><div class="br-ey">' + ic('moon', 13, '#e6b98f') + ' Tonight\'s results</div><div class="br-t">Sealed until you both finish</div><p class="br-p">' + PG.both + ' of ' + PG.total + ' cards answered by both. Your answers and your results open together as soon as ' + esc(G.b) + ' finishes too. You\'ll both get an email ♥</p></div>'; }
    var R = G.react || {}, rx = { new: 0, laugh: 0, love: 0, talk: 0 };
    L.forEach(function (x) { (R[x.id] || []).forEach(function (k) { if (k in rx) rx[k]++; }); });
    var D = {}; try { D = diagLocal(); } catch (e) {}
    var tip = (D.W || []).filter(function (x) { return x.tr; })[0];
    var moods = L.filter(function (x) { return /^ci-\d+-0$/.test(x.id); })[0];
    var h = '<div class="br"><div class="br-ey">' + ic('sparkle', 13, '#e6b98f') + ' Tonight\'s brief · ' + new Date(day + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }) + '</div>';
    h += '<div class="br-t">You shared ' + L.length + ' answer' + (L.length > 1 ? 's' : '') + ' tonight</div>';
    h += '<div class="br-st"><span><b>' + L.length + '</b>cards</span><span><b>' + (G.hearts || 0) + '</b>hearts</span><span><b>' + (rx.new + rx.laugh + rx.love) + '</b>moments</span>' + (moods ? '<span><b>' + (moodOf(moods.a) || '–') + '·' + (moodOf(moods.b) || '–') + '</b>check-in</span>' : '') + '</div>';
    h += L.slice(0, 5).map(function (x) {
      var line = x.together || (x.a && x.b ? esc(G.a) + ': ' + cut(x.a.text) + ' · ' + esc(G.b) + ': ' + cut(x.b.text) : '');
      var tags = (R[x.id] || []).map(function (k) { return { new: 'new to us', laugh: 'laughed', love: 'loved it', talk: 'talk more' }[k]; }).filter(Boolean);
      return '<div class="br-i"><div class="br-q">' + esc(x.q) + '</div>' + (line ? '<div class="br-l">' + (x.together ? esc(line) : line) + '</div>' : '') + (tags.length ? '<div class="br-tg">' + tags.map(function (t) { return '<i>' + t + '</i>'; }).join('') + '</div>' : '') + '</div>';
    }).join('');
    if (rx.talk) h += '<div class="br-n">' + ic('words', 13, '#f3d9a4') + ' ' + rx.talk + ' conversation' + (rx.talk > 1 ? 's' : '') + ' to come back to this weekend.</div>';
    h += resultsHTML(L, D);
    h += '<div class="br-tm"><span>For tomorrow</span>' + esc(tip ? tip.tr : 'One small moment of attention: ask about their day and really listen.') + '</div>';
    h += '<p class="br-f">Sleep well. Your pillow note opens on ' + esc(G.b) + '\'s phone at 7:00.</p><button class="btn btn-g" style="margin-top:10px" onclick="tab(\'results\')">See our map</button></div>';
    return h;
  }
  /* What you are doing well, and what you can improve: from tonight's cards and your map */
  function resultsHTML(L, D) {
    var good = [], grow = [], R = G.react || {};
    var loved = L.filter(function (x) { return (R[x.id] || []).some(function (k) { return k === 'love' || k === 'laugh' || k === 'new'; }); });
    if (loved.length) good.push({ t: 'You opened up to each other', why: loved.length + ' answer' + (loved.length > 1 ? 's' : '') + ' made you smile, laugh or learn something new tonight.' });
    if (L.length >= 3) good.push({ t: 'You showed up for every card', why: 'Answering every question is what makes this ritual work. Small and steady beats big and rare.' });
    ((D && D.S) || []).slice(0, 2).forEach(function (x) { good.push({ t: x.t, why: x.why }); });
    var talk = L.filter(function (x) { return (R[x.id] || []).indexOf('talk') >= 0; });
    if (talk.length) grow.push({ t: 'Come back to ' + (talk.length > 1 ? 'these' : 'this') + ' together', why: talk.map(function (x) { return x.q; }).slice(0, 2).join(' · ') });
    var flagged = L.filter(function (x) { return (x.a && x.a.flag) || (x.b && x.b.flag); });
    flagged.slice(0, 1).forEach(function (x) { grow.push({ t: 'Something to be gentle with', why: (x.a && x.a.flag) || (x.b && x.b.flag) }); });
    ((D && D.W) || []).filter(function (x) { return x.tr; }).slice(0, 2).forEach(function (x) { grow.push({ t: x.t, why: x.tr }); });
    var col = function (title, icn, c, arr) { return '<div class="rs-c"><div class="rs-h" style="color:' + c + '">' + ic(icn, 14, c) + ' ' + title + '</div>' + arr.slice(0, 3).map(function (x, i) { return '<div class="rs-i" style="animation-delay:' + (i * .12) + 's"><b>' + esc(x.t) + '</b><span>' + esc(x.why) + '</span></div>'; }).join('') + '</div>'; };
    if (!good.length && !grow.length) return '';
    return '<div class="rs">' + (good.length ? col('What you are doing well', 'heart', '#9fd3c7', good) : '') + (grow.length ? col('What you can improve', 'sprout', '#f0a17f', grow) : '') + '</div>';
  }
  function cut(t) { t = String(t || ''); return esc(t.length > 90 ? t.slice(0, 88) + '…' : t); }
  window.renderTonight = function () {
    var box = document.getElementById('ntBody'); if (!box) return;
    cacheDiag();
    var N = tonight(), list = N.list, st = list.map(stateOf);
    var doneQ = st.filter(function (s) { return s === 'both'; }).length;
    var nextI = st.findIndex(function (s) { return s === 'new' || s === 'them' || s === 'skip'; });
    var allDone = nextI < 0;
    var finished = G.round && G.round.done;
    if (N.ci && list.length && doneQ === list.length && G.ciLast !== today()) { G.ciLast = today(); G.ciLastAt = Date.now(); save(); }
    var nightNo = G.nights.length + (G.nights.indexOf(today()) < 0 ? 1 : 0);
    var h = inboxHTML() + morningHTML();
    var cp = window.SCP ? SCP.couple() : '';
    h += cp ? '<div class="nt-us" onclick="ntUsPhoto()"><img src="' + esc(cp) + '" alt=""><span class="nt-us-ch">Change</span></div>'
      : '<button class="nt-us empty" onclick="ntUsPhoto()"><span class="nt-us-av">' + (window.SCP ? SCP.avatar('a', 46, G.a) + SCP.avatar('b', 46, G.b, 'margin-left:-12px') : '') + '</span><b>Add a photo of you two</b><small>It stays here at the top of your nights, on both phones.</small></button>';
    h += '<div class="nt-h">Tonight, <em>' + esc(G.a) + ' &amp; ' + esc(G.b) + '</em></div>';
    h += '<div style="text-align:center;margin-top:8px"><span class="nt-chip">' + (N.ci ? ic('candle', 14) + 'Weekly check-in' : ic('moon', 14) + 'Night ' + nightNo) + '</span></div>';
    if (!(G.tm && G.tm.day === today()) && (G.ans || []).some(function (x) { return x.d === today() && x.mr; })) { G.tm = { day: today(), m: 'own' }; save(); }
    var TM = G.tm && G.tm.day === today() ? G.tm.m : '';
    if (!TM && !doneQ && !finished) {
      h += modeChooserHTML(N);
      box.innerHTML = h; return;
    }
    if (TM) h += '<div style="text-align:center;margin-top:10px"><button class="nt-mode-chip" onclick="ntModeChange()">' + MODE[TM].chip + ' · <u>change</u></button></div>';
    h += '<div id="ntLiveBox"></div>';
    if (N.ci) h += '<p class="sub">Once a week, instead of the usual questions: how you feel, what bothered you and what to change. Gently.</p>';
    if (!G.seenHow) {
      h += '<div class="nt-how"><div><b>1</b>Answer ' + list.length + ' questions on your own. Type it, or write on paper and snap it.</div><div><b>2</b>Both answers open together. Read them and talk.</div><div><b>3</b>Write a pillow note. It opens on their phone at 7:00.</div></div>';
    }
    if (G.ciDay === undefined || G.ciDay === null) {
      h += '<div class="glass" style="text-align:center"><div class="eyebrow" style="color:var(--gold)">Choose your check-in night</div><p class="sub" style="margin-top:6px">Once a week the night becomes a check-in: how you feel, what bothered you, what to change. Pick what works for you.</p><div class="nt-days">' +
        DAYS.map(function (d, i) { return '<button onclick="ntCiDay(' + i + ')">' + d.slice(0, 3) + '</button>'; }).join('') + '<button onclick="ntCiDay(\'n7\')">Every 7th night we play</button></div></div>';
    }
    h += '<div class="nt-bar">' + list.map(function (q, i) { return '<i class="' + (st[i] === 'both' ? 'on' : i === nextI && !allDone ? 'cur' : '') + '"></i>'; }).join('') + '<i class="' + (noteDone() ? 'on' : allDone && !noteDone() ? 'cur' : '') + '"></i></div>';
    var left = list.length - doneQ, nDeck = Math.max(1, Math.min(5, left || 1));
    h += '<div class="nt-deck' + (allDone ? ' empty' : '') + '" onclick="' + (finished && noteDone() ? 'tab(\'results\')' : allDone ? 'ntNote()' : 'ntOpen(' + nextI + ')') + '">';
    for (var di = nDeck - 1; di >= 0; di--) h += '<div class="nd-c" style="--i:' + di + '"><div class="nd-in">' + (di === 0 ? ic('pillows', 40, '#e6b98f') + '<b>' + (allDone ? (noteDone() ? 'All done' : 'Pillow note') : 'Card ' + (nextI + 1)) + '</b><small>' + (allDone ? (noteDone() ? 'see you tomorrow' : 'one last thing') : 'of ' + list.length + ' tonight') + '</small>' : '') + '</div></div>';
    h += '<div class="nd-spark"></div></div>';
    h += '<div class="nt-score"><span>' + ic('heart', 14, '#e89ab8') + (G.hearts || 0) + ' hearts</span><span>' + ic('star', 14, '#f3d9a4') + doneQ + ' / ' + list.length + ' tonight</span>' + (st.some(function (x) { return x === 'them'; }) ? '<span class="wait">' + esc(G.b) + ' answered one</span>' : '') + '</div>';
    if (finished && noteDone()) h += briefHTML(today()) + '<div class="glass" style="text-align:center;display:none"><div class="eyebrow" style="color:var(--gold)">Tonight is complete</div><p class="sub" style="margin-top:6px">Sleep well. Your note opens at 7:00. Come back tomorrow for new questions.</p><button class="btn btn-g" style="margin-top:12px" onclick="tab(\'results\')">See our results</button></div>';
    else if (allDone) h += '<button class="btn btn-p" style="margin-top:6px" onclick="ntNote()">Write your pillow note ♥</button>';
    else h += '<button class="btn btn-p" style="margin-top:6px" onclick="ntOpen(' + nextI + ')">' + (doneQ || nextI > 0 ? 'Continue: card ' + (nextI + 1) : 'Start playing') + ' ✦</button>';
    h += '<p class="small">' + (MODE[TM] ? MODE[TM].hint : 'On the pillows: face to face, holding hands. Phones down between questions.') + '</p>';
    h += '<div class="nt-spice" onclick="ntSpicy()"><span>' + ic('flame', 16, '#ff7a8a') + '<b>Spicy question</b><small>' + (G.spicy ? 'One flirty or intimate question each night' : 'Add one flirty or intimate question each night') + '</small></span><i class="' + (G.spicy ? 'on' : '') + '"></i></div>';
    h += '<p class="small" style="margin-top:4px">Weekly check-in: <b style="color:var(--gold)">' + (G.ciDay === 'n7' ? 'every 7th night' : G.ciDay !== undefined && G.ciDay !== null ? DAYS[G.ciDay] + 's' : 'not chosen') + '</b> · <a href="#" style="color:var(--gold)" onclick="ntCiChange();return false">change</a> &nbsp;·&nbsp; <a href="#" style="color:var(--rose)" onclick="ntRepair();return false">Rough day? Repair first</a></p>';
    box.innerHTML = h;
  };
  /* Apart nights: a card at the top while sealed (with progress), then "your answers are open" once you both finish */
  function mrDays() {
    var out = {}; (G.ans || []).forEach(function (x) { if (x.d >= daysAgo(3) && (x.mr || (G.tm && G.tm.day === x.d && G.tm.m === 'own'))) (out[x.d] = out[x.d] || []).push(x); });
    return out;
  }
  function morningHTML() {
    var D = mrDays(), days = Object.keys(D).sort().reverse(), h = '';
    days.forEach(function (d) {
      var P = mrProgress(d), open = P.done, seen = G.mrSeen && G.mrSeen[d];
      if (open && seen) return;
      if (!open && !P.mine) return;
      if (!open && d < today() && P.mine === P.total) { /* you finished, still waiting for them */ }
      h += '<button class="mr-ban' + (open ? ' open' : '') + '" onclick="' + (open ? 'ntMorning(\'' + d + '\')' : '') + '"><span class="mr-ic">' + ic(open ? 'sparkle' : 'moon', 26, '#2a0717') + '</span><span><small>' + (open ? 'You both finished' : 'Sealed until you both finish') + '</small><b>' + (open ? 'Your answers are open ♥' : P.both + ' of ' + P.total + ' answered by both') + '</b><i>' + (open ? 'Read each other\'s words and see your results' : (P.mine === P.total ? 'You\'re done. Waiting for ' + esc(G.b) : 'You answered ' + P.mine + ' of ' + P.total)) + '</i></span>' + (open ? '<em>→</em>' : '') + '</button>';
    });
    return h;
  }
  window.ntMorning = function (d) {
    var L = (mrDays()[d] || []).filter(bothOf); G.mrSeen = G.mrSeen || {}; G.mrSeen[d] = 1; save();
    var o = document.createElement('div'); o.className = 'mr-sheet';
    o.innerHTML = '<div class="mr-in"><div class="eyebrow" style="color:var(--gold);text-align:center">You both finished, ' + esc(G.a) + '</div><div class="nt-h" style="font-size:30px">' + (d === today() ? 'Tonight' : 'That night') + ', in your words</div>' +
      L.map(function (x, i) { return '<div class="mr-card" style="animation-delay:' + (i * .15) + 's"><div class="q">' + esc(x.q) + '</div><div class="mr-two"><div><b>' + esc(G.a) + '</b>' + esc((x.a || {}).text || '') + '</div><div class="pb"><b>' + esc(G.b) + '</b>' + esc((x.b || {}).text || '') + '</div></div>' + (x.together ? '<div class="tg">' + ic('sparkle', 12, '#e6b98f') + ' ' + esc(x.together) + '</div>' : '') + '</div>'; }).join('') +
      (function () { var Dg = {}; try { Dg = diagLocal(); } catch (e) {} return resultsHTML(L, Dg); })() +
      '<button class="btn btn-p" style="margin-top:16px" onclick="this.closest(\'.mr-sheet\').remove();renderTonight()">Close ♥</button></div>';
    document.body.appendChild(o);
    setTimeout(function () { ntBurst(o.querySelector('.nt-h'), ['♥', '✦', '♡', '☀'], 26); }, 300);
  };
  /* Tonight's setting: together on the pillows, or apart (on a video call, or each in our own time) */
  var MODE = {
    together: { chip: ic('pillows', 14, '#e6b98f') + ' Together tonight', hint: 'Each of you writes on your own phone. When you both answer, the answers open together.' },
    video: { chip: ic('chat', 14, '#e6b98f') + ' Apart · on a video call', hint: 'Talk on video while you play. Both phones show the same card, and answers open together.' },
    own: { chip: ic('moon', 14, '#e6b98f') + ' Apart · in your own time', hint: 'Answer whenever you have time, each on your own phone. Your answers stay sealed and open together, with your results, once you have both finished. You\'ll both get an email.' }
  };
  function modeChooserHTML(N) {
    var ap = G.tmStep === 'apart';
    return '<div class="nt-mode">' +
      '<div class="eyebrow" style="color:var(--gold);text-align:center">' + (ap ? 'Apart tonight' : 'Before the first card') + '</div>' +
      '<div class="nt-h" style="font-size:26px;margin-top:6px">' + (ap ? 'How will you play?' : 'Tonight we are...') + '</div>' +
      (ap ?
        '<button class="nt-mopt" onclick="ntMode(\'video\')"><span class="mi">' + ic('chat', 26, '#f3d9a4') + '</span><span><b>On a video call</b><small>Call each other first. Both phones show the same card at the same time, and the answers open together.</small></span></button>' +
        '<button class="nt-mopt" onclick="ntMode(\'own\')"><span class="mi">' + ic('sun', 26, '#f3d9a4') + '</span><span><b>In our own time</b><small>Answer whenever you each have time. Everything opens, with your results, once you have both finished.</small></span></button>' +
        '<button class="btn btn-g" style="margin-top:10px;border:none;font-size:10.5px" onclick="G.tmStep=\'\';renderTonight()">Back</button>'
      :
        '<button class="nt-mopt big" onclick="ntMode(\'together\')"><span class="mi">' + ic('pillows', 30, '#f3d9a4') + '</span><span><b>Together</b><small>Side by side on the pillows. Each of you writes on your own phone, then both answers are revealed.</small></span></button>' +
        '<button class="nt-mopt big" onclick="G.tmStep=\'apart\';renderTonight()"><span class="mi">' + ic('compass', 30, '#f3d9a4') + '</span><span><b>Apart</b><small>Long distance or travelling tonight. Play on a video call, or each answer in your own time and open it together once you both finish.</small></span></button>') +
      '<p class="small" style="margin-top:12px">' + (N.ci ? 'Tonight is your weekly check-in. ' : '') + 'Your answers are saved for both of you, and your weekly reading is made from them after each check-in.</p></div>';
  }
  window.ntMode = function (m) {
    G.tm = { day: today(), m: m }; G.tmStep = ''; G.mode = m === 'together' ? 'together' : 'apart'; save();
    if (m === 'own') { if (LV.on) ntLiveStop(); }
    else if (window.ntLiveStart && COUP.joined && !LV.on) ntLiveStart();
    renderTonight(); heart();
  };
  window.ntToApart = function () { G.tm = { day: today(), m: 'own' }; G.mode = 'apart'; save(); if (LV.on) ntLiveStop(); try { ntToast('Apart tonight: answer at your own pace. Answers open when you both finish.'); } catch (e) {} renderWrite(); };
  window.ntModeChange = function () { G.tm = null; G.tmStep = ''; save(); if (LV.on) ntLiveStop(); renderTonight(); };
  window.ntSpicy = function () { G.spicy = !G.spicy; save(); renderTonight(); if (G.spicy) heart(); };
  window.ntUsPhoto = function () { if (window.SCP) SCP.pick(function () { renderTonight(); heart(); }, 'couple'); };
  window.ntCiDay = function (d) { G.ciDay = d; save(); renderTonight(); };
  window.ntCiChange = function () { G.ciDay = null; save(); renderTonight(); window.scrollTo(0, 0); };
  window.ntSwap = function (i) {
    G.swaps = G.swaps || {}; var d = today(); G.swaps[d] = G.swaps[d] || {}; G.swaps[d][i] = (G.swaps[d][i] || 0) + 1;
    Object.keys(G.swaps).forEach(function (k) { if (k < daysAgo(3)) delete G.swaps[k]; });
    save(); renderTonight();
  };

  /* ── One question ── */
  var NI = 0, NL = [];
  window.ntOpen = function (i) {
    G.seenHow = true; save();
    var N = tonight(); NL = N.list; NI = i; var q = NL[i];
    cur = { k: q.k, i: i, q: q.q, id: q.id, mood: q.mood };
    toWrite();
    W.mood = q.mood ? 1 : 0;
    renderWrite();
  };
  var _slot = slotHTML;
  slotHTML = function (w) {
    if (W && W.mood && !W[w] && !busy[w] && canScan(w)) {
      var sel = (typing['m_' + w] || 0);
      var h = '<h4>' + esc(nm(w)) + '</h4><div class="nt-mood">' + MOODS.map(function (m) { return '<button class="' + (sel == m[0] ? 'on' : '') + '" onclick="ntMood(\'' + w + '\',' + m[0] + ')"><b>' + m[0] + '</b>' + m[1] + '</button>'; }).join('') + '</div>' +
        '<textarea class="inp" id="type_' + w + '" rows="3" style="resize:vertical" placeholder="A few words: why this number?"></textarea>' +
        '<button class="btn btn-p" style="margin-top:8px" onclick="ntMoodSend(\'' + w + '\')">Save my answer</button>';
      if (errs[w]) h += '<div class="err">' + esc(errs[w]) + '</div>';
      return h;
    }
    var out = _slot(w);
    out = out.replace(/📷 &nbsp;Scan ([^<]*)'s paper/, '📷 &nbsp;Photo of paper').replace('>Type it<', '>✎ &nbsp;Type it<').replace(' to scan on their phone...', ' to answer on their phone...').replace('✓ Scanned. Hidden until', '✓ Saved. Hidden until').replace(' scans too.', ' answers too.');
    if (W && W[w] && bothOf(W) && W.mood) { var m = moodOf(W[w]); if (m) out = out.replace('<h4>', '<h4>' + '<span style="float:right;color:var(--gold);font-family:Cormorant Garamond,serif;font-size:22px">' + m + '/5</span>'); }
    return out;
  };
  window.ntMood = function (w, v) { var t = document.getElementById('type_' + w); var keep = t ? t.value : ''; typing['m_' + w] = v; renderWrite(); var t2 = document.getElementById('type_' + w); if (t2) t2.value = keep; };
  window.ntMoodSend = function (w) {
    var v = typing['m_' + w]; if (!v) { errs[w] = 'Tap a number first.'; renderWrite(); return; }
    var t = ((document.getElementById('type_' + w) || {}).value || '').trim();
    busy[w] = true; errs[w] = ''; renderWrite();
    analyze(w, { text: v + '/5 · ' + MOODS[v - 1][1] + (t ? '. ' + t : '') }).catch(function (e) { busy[w] = false; errs[w] = friendlyErr(e); renderWrite(); });
  };
  var REACT = [['new', 'I didn\'t know this'], ['laugh', 'Made me laugh'], ['love', 'Loved this'], ['talk', 'Let\'s talk more']];
  var _rw = renderWrite;
  renderWrite = function () {
    _rw();
    if (!W) return;
    var q = NL[NI] || { k: W.k }, t = tInfo(q.k) || {};
    var bar = NL.map(function (x, i) { return '<i class="' + (i < NI ? 'on' : i === NI ? 'cur' : '') + '"></i>'; }).join('');
    document.getElementById('turnDots3').innerHTML = '<div class="nt-bar" style="margin:0">' + bar + '</div>';
    document.getElementById('wDeck').innerHTML = '<span style="color:' + t.c + ';display:inline-flex;align-items:center;gap:6px">' + ic(t.ic, 14, t.c) + 'Question ' + (NI + 1) + ' of ' + NL.length + ' · ' + esc(t.n || '') + '</span>';
    var wq = document.getElementById('wQ');
    if (wq && wq.dataset.id !== W.id) {
      wq.dataset.id = W.id;
      wq.innerHTML = '<div class="stage nt-card deal"><div class="card" id="ntCard"><div class="face back">' + (typeof pillowsSVG === 'function' ? pillowsSVG(140) : '') + '<div class="bm">Sacred Connection</div><div class="bs">tap to turn the card</div></div>' +
        '<div class="face front"><div class="fdeck"><i style="background:' + t.c + '"></i><span style="color:#8a4a62;display:inline-flex;align-items:center;gap:6px">' + ic(t.ic, 13, '#8a4a62') + esc(t.n || '') + (q.deep ? ' · deep' : '') + '</span></div>' +
        '<div class="fq">' + esc(W.q) + '</div>' + (srcOf(q.k, q.deep) ? '<div class="fsrc">' + ic('book', 11, '#a0607a') + 'Based on ' + esc(srcOf(q.k, q.deep)) + '</div>' : '') + '<div class="ffor">' + (W.mood ? 'Tap a number · then a few words' : 'Both answer · no peeking') + '</div><div class="fnum">' + (NI + 1) + ' / ' + NL.length + '</div>' +
        '<div class="orn" style="background:linear-gradient(90deg,' + t.c + ',#e6b98f)"></div></div></div></div>';
      var cd = document.getElementById('ntCard');
      var flipIt = function () { if (cd.classList.contains('flip')) return; cd.classList.add('flip'); setTimeout(function () { ntBurst(cd, ['✦', '✧', '♥'], 12); }, 380); try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {} };
      if (seenQ(W.id) || W.a || W.b) cd.classList.add('flip');
      else { cd.onclick = flipIt; setTimeout(flipIt, 900); }
      markSeen(W.id);
    }
    var how = document.getElementById('wHow');
    if (how) how.innerHTML = '<ol class="steps"><li>Answer on your own, no peeking. Honest, not perfect.</li><li>Type it, or write on paper and snap a photo.</li><li>Both answers open together. Read them out loud, holding hands.</li></ol>';
    document.getElementById('wDone').style.display = 'none';
    var old = document.getElementById('ntNav'); if (old) old.remove();
    var h = '<div id="ntNav">';
    var sealed = bothOf(W) && window.mrLocked && mrLocked(W);
    var TMm = G.tm && G.tm.day === today() ? G.tm.m : '', together = TMm === 'together' || TMm === 'video';
    if (sealed) { var PG = mrProgress(W.d); h += '<p class="small" style="margin-top:4px">' + ic('moon', 13, '#e6b98f') + ' Both answered. Sealed until you finish all ' + PG.total + ' cards (' + PG.both + ' done) ✦</p>'; }
    else if (bothOf(W)) {
      G.rev = G.rev || {};
      if (!G.rev[W.id]) { G.rev[W.id] = 1; G.hearts = (G.hearts || 0) + 1; save(); setTimeout(function () { var a = document.getElementById('slotA'); ntBurst(a || document.body, ['♥', '♥', '✦', '♡'], 22); ntToast('+1 heart · you both answered'); }, 120); }
      var r = (G.react && G.react[W.id]) || [];
      h += '<div class="nt-react">' + REACT.map(function (x) { return '<button class="' + (r.indexOf(x[0]) >= 0 ? 'on' : '') + '" onclick="ntReact(\'' + x[0] + '\')">' + x[1] + '</button>'; }).join('') + '</div>';
    }
    var last = NI >= NL.length - 1;
    h += '<div class="nt-nav">' + (NI > 0 ? '<button class="btn btn-g" onclick="ntGo(-1)">← Previous</button>' : '') +
      (bothOf(W) ? '<button class="btn btn-p" onclick="ntGo(1)">' + (last ? 'Pillow note ♥' : 'Next question →') + '</button>' :
        together ? '<button class="btn btn-p nt-wait" disabled>' + (W.a || W.b ? '<span class="nt-dots"><i></i><i></i><i></i></span> Waiting for ' + esc(W.a ? G.b : G.a) : 'Answer to continue') + '</button>' :
        '<button class="btn btn-p" onclick="ntSkip()">' + (W.a ? 'Next, while we wait →' : 'Next question →') + '</button>') + '</div>' +
      (together && !bothOf(W) ? '<p class="small" style="margin-top:8px;text-align:center">Together tonight: the next card opens when you have both answered, with your analysis for this one.</p>' +
        (W.a && !W.b ? '<button class="btn btn-g" style="width:100%;margin-top:6px" onclick="ntToApart()">' + esc(G.b) + ' isn\'t here right now? Keep going on your own →</button>' : '') : '');
    var N0 = tonight();
    if (!W.a && !W.b && !N0.ci && !N0.adopted && !W.mood) h += '<button class="btn btn-g" style="margin-top:8px;font-size:10.5px;padding:10px" onclick="ntAnother()">↻ &nbsp;Draw another card</button>';
    h += '<button class="btn btn-g" style="margin-top:8px;border:none;font-size:10.5px" onclick="goTable()">Back to tonight</button></div>';
    var wd = document.getElementById('wDone'); wd.insertAdjacentHTML('afterend', h);
    document.querySelectorAll('#g-write button[onclick="goTable()"]').forEach(function (b) { if (!b.closest('#ntNav')) b.style.display = 'none'; });
  };
  window.ntAnother = function () {
    var q = NL[NI]; if (!q) return;
    var sl = slotOf(q, NI); G.swaps = G.swaps || {}; var d = today(); G.swaps[d] = G.swaps[d] || {}; G.swaps[d][sl] = (G.swaps[d][sl] || 0) + 1; save();
    var wq = document.getElementById('wQ'), cdx = document.getElementById('ntCard');
    if (cdx) { cdx.parentNode.classList.add('away'); }
    setTimeout(function () { if (wq) wq.dataset.id = ''; ntOpen(NI); }, 420);
  };
  window.ntBurst = function (el, chars, n) {
    if (!el || !el.getBoundingClientRect) return; var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + Math.min(r.height / 2, 160);
    var cols = ['#e6b98f', '#e89ab8', '#f3d9a4', '#9fd3c7', '#ffffff'];
    for (var i = 0; i < n; i++) {
      var p = document.createElement('span'); p.className = 'nt-pt'; p.textContent = chars[i % chars.length];
      var a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 110;
      p.style.left = cx + 'px'; p.style.top = cy + 'px'; p.style.color = cols[i % cols.length];
      p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d - 40 + 'px'); p.style.fontSize = (12 + Math.random() * 14) + 'px';
      document.body.appendChild(p); (function (q) { setTimeout(function () { q.remove(); }, 1300); })(p);
    }
  };
  window.ntToast = function (t) { var e = document.createElement('div'); e.className = 'nt-toast'; e.innerHTML = t; document.body.appendChild(e); setTimeout(function () { e.remove(); }, 2300); };
  window.ntReact = function (k) {
    G.react = G.react || {}; var r = G.react[W.id] || []; var i = r.indexOf(k);
    if (i >= 0) r.splice(i, 1); else { r.push(k); heart(); var bt = document.querySelector('.nt-react button:nth-child(' + (REACT.findIndex(function (x) { return x[0] === k; }) + 1) + ')'); ntBurst(bt, k === 'laugh' ? ['😂', '✦'] : k === 'love' ? ['♥', '♡'] : k === 'new' ? ['✧', '!'] : ['💬', '✦'], 8); }
    G.react[W.id] = r; save(); renderWrite();
  };
  /* Typed but not saved yet? Moving on saves it, so no answer is ever lost */
  window.ntAutoSave = function () {
    if (!W) return 0; var n = 0;
    ['a', 'b'].forEach(function (w) {
      if (W[w] || busy[w]) return;
      var el = document.getElementById('type_' + w), t = ((el && el.value) || '').trim(), m = typing['m_' + w];
      if (!t && !m) return;
      var text = m ? m + '/5 · ' + MOODS[m - 1][1] + (t ? '. ' + t : '') : t;
      W[w] = { text: text, refl: '', flag: '' }; save(); n++;
      var card = W;
      analyze(w, { text: text }).catch(function () { /* kept on the phone; the account backup still has it */ if (!card[w]) card[w] = { text: text, refl: '', flag: '' }; save(); });
    });
    if (n) ntToast('Answer saved ✓');
    return n;
  };
  function ntToast(msg) {
    var t = document.createElement('div'); t.textContent = msg;
    t.style.cssText = 'position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:26px;z-index:9999;padding:10px 18px;border-radius:99px;background:rgba(42,7,23,.92);border:1px solid rgba(230,185,143,.45);color:#f3d9a4;font:600 12px/1 inherit;letter-spacing:.06em;box-shadow:0 8px 24px rgba(0,0,0,.35);animation:ntUp .3s both';
    document.body.appendChild(t); setTimeout(function () { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(function () { t.remove(); }, 450); }, 1600);
  }
  function ntTogetherNow() { var m = G.tm && G.tm.day === today() ? G.tm.m : ''; return m === 'together' || m === 'video'; }
  window.ntGo = function (d) {
    ntAutoSave();
    if (d > 0 && W && ntTogetherNow() && !bothOf(W)) { window.ntToast && window.ntToast('The next card opens when you have both answered ♥'); renderWrite(); return; }
    clearInterval(pollT);
    if (d > 0 && W && bothOf(W) && !(G.counted || {})[W.id]) { G.counted = G.counted || {}; G.counted[W.id] = 1; G.cards++; save(); }
    var n = NI + d;
    if (n >= NL.length) return ntNote();
    if (n < 0) n = 0;
    ntOpen(n);
  };
  window.ntSkip = function () {
    ntAutoSave();
    if (W && ntTogetherNow() && !bothOf(W)) { window.ntToast && window.ntToast('The next card opens when you have both answered ♥'); renderWrite(); return; }
    if (W && !W.a) { G.skip = G.skip || {}; var d = today(); G.skip[d] = G.skip[d] || {}; G.skip[d][W.id] = 1; save(); }
    ntGo(1);
  };

  /* ── Pillow note ── */
  var sec = document.createElement('section'); sec.className = 'screen'; sec.id = 'g-pnote';
  document.getElementById('g-done').insertAdjacentElement('beforebegin', sec);
  window.ntNote = function () {
    clearInterval(pollT);
    var c = scgCouple(), joined = COUP.joined, sent = noteDone();
    var h = '<div style="text-align:center;margin-top:24px">' + ic('pillows', 44, '#e89ab8') + '</div>' +
      '<div class="nt-h" style="margin-top:6px">A note for <em>' + esc(G.b) + '</em></div>' +
      '<p class="sub">Something you love about them, something from tonight, or simply thank you. It stays inside the pillow and opens on their phone at <b style="color:var(--gold)">7:00 tomorrow</b>.</p>';
    if (sent) {
      h += '<div class="glass" style="text-align:center"><div class="eyebrow" style="color:var(--gold)">✓ Your note is in the pillow</div><p class="sub" style="margin-top:6px">It opens at 7:00. No peeking for ' + esc(G.b) + '.</p></div>' +
        '<button class="btn btn-p" style="margin-top:14px" onclick="ntFinish()">Finish tonight ✦</button>';
    } else if (c && joined) {
      h += '<div class="glass"><textarea class="inp" id="pnText" rows="5" maxlength="600" style="resize:vertical" placeholder="' + esc(G.b) + ', tonight I loved..."></textarea>' +
        '<button class="btn btn-p" style="margin-top:10px" onclick="ntNoteSend()">Put it in the pillow ♥</button><div class="err" id="pnErr"></div></div>' +
        '<p class="small">Want it on paper too? Write it, fold it, and slip it inside their pillow.</p>' +
        '<button class="btn btn-g" style="margin-top:8px;border:none;font-size:10.5px" onclick="ntFinish(true)">We wrote ours on paper tonight</button>';
    } else {
      h += '<div class="glass" style="text-align:center"><p class="sub" style="margin:0;color:rgba(255,255,255,.8)">Each of you writes your note on paper, folds it and slips it inside the other\'s pillow. You\'ll find them in the morning.</p>' +
        '<p class="small">When ' + esc(G.b) + ' joins on their own phone, your notes can also open on their phone at 7:00.</p></div>' +
        '<button class="btn btn-p" style="margin-top:14px" onclick="ntFinish(true)">Our notes are in the pillows ✦</button>';
    }
    h += '<button class="btn btn-g" style="margin-top:8px;border:none;font-size:10.5px" onclick="goTable()">Back to tonight</button>';
    sec.innerHTML = h; show('g-pnote');
  };
  window.ntNoteSend = function () {
    var t = (document.getElementById('pnText').value || '').trim(); if (!t) return;
    var c = scgCouple(), e = document.getElementById('pnErr'); e.textContent = '';
    scgPost('coupleNote', { code: c.code, token: c.token, text: t, unlockAt: at7().toISOString() }).then(function () {
      G.noteDay = G.noteDay || {}; G.noteDay[today()] = 1; save(); heart(); ntNote();
    }).catch(function () { e.textContent = 'Couldn\'t send it right now. Check your connection and try again.'; });
  };
  window.ntFinish = function (paper) {
    if (paper) { G.noteDay = G.noteDay || {}; G.noteDay[today()] = 1; }
    G.round.step = 3; G.round.done = true;
    if (G.nights.indexOf(today()) < 0) G.nights.push(today());
    save(); roundDone();
    var n = nightsCount();
    var ds = document.getElementById('doneSub'); if (ds) ds.textContent = n >= 30 ? 'Thirty nights. Your constellation is complete.' : 'A new star tonight. ' + (30 - n) + ' nights left to complete your constellation.';
    document.querySelectorAll('#g-done .glass').forEach(function (g) { if (/Before you sleep/.test(g.textContent)) g.style.display = 'none'; });
    var stay = document.querySelector('#g-done button[onclick="goTable()"]'); if (stay) stay.textContent = 'See tonight\'s answers';
    try { parent.postMessage({ type: 'scRoundDone', nights: n }, '*'); } catch (e) {}
  };

  /* ── Results ── */
  function moodSVG() {
    var pts = { a: [], b: [] };
    (G.ans || []).forEach(function (x) { if (!/^ci-\d+-0$/.test(x.id)) return; ['a', 'b'].forEach(function (w) { var m = moodOf(x[w]); if (m) pts[w].push([x.d, m]); }); });
    var dates = pts.a.concat(pts.b).map(function (p) { return p[0]; }).filter(function (d, i, s) { return s.indexOf(d) === i; }).sort().slice(-8);
    if (!dates.length) return '';
    var W0 = 320, H0 = 150, L = 30, R = 12, T = 12, B = 26, sx = function (i) { return dates.length === 1 ? (L + W0 - R) / 2 : L + i * (W0 - L - R) / (dates.length - 1); }, sy = function (v) { return T + (5 - v) * (H0 - T - B) / 4; };
    var s = '<svg viewBox="0 0 ' + W0 + ' ' + H0 + '" width="100%" style="display:block">';
    for (var v = 1; v <= 5; v++) s += '<line x1="' + L + '" x2="' + (W0 - R) + '" y1="' + sy(v) + '" y2="' + sy(v) + '" stroke="rgba(255,255,255,.07)"/><text x="' + (L - 8) + '" y="' + (sy(v) + 3) + '" fill="rgba(255,255,255,.4)" font-size="9" text-anchor="end">' + v + '</text>';
    dates.forEach(function (d, i) { s += '<text x="' + sx(i) + '" y="' + (H0 - 8) + '" fill="rgba(255,255,255,.4)" font-size="8.5" text-anchor="middle">' + new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + '</text>'; });
    [['a', '#e6b98f'], ['b', '#e89ab8']].forEach(function (z) {
      var p = pts[z[0]].filter(function (x) { return dates.indexOf(x[0]) >= 0; }).sort(function (x, y) { return x[0] < y[0] ? -1 : 1; });
      if (!p.length) return;
      var d = p.map(function (x, i) { return (i ? 'L' : 'M') + sx(dates.indexOf(x[0])).toFixed(1) + ' ' + sy(x[1]).toFixed(1); }).join(' ');
      s += '<path class="nt-line" d="' + d + '" fill="none" stroke="' + z[1] + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
      p.forEach(function (x) { s += '<circle cx="' + sx(dates.indexOf(x[0])) + '" cy="' + sy(x[1]) + '" r="4" fill="#2a0b1c" stroke="' + z[1] + '" stroke-width="2"/>'; });
    });
    return s + '</svg><div class="rmap-legend" style="display:flex;justify-content:center;gap:14px;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-top:6px"><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#e6b98f;margin-right:5px"></i>' + esc(G.a) + '</span><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#e89ab8;margin-right:5px"></i>' + esc(G.b) + '</span></div>';
  }
  window.renderResults = function () {
    cacheDiag();
    var box = document.getElementById('t-results'); if (!box) return;
    var both = (G.ans || []).filter(bothOf);
    var h = '<div class="nt-stats"><div><b>' + nightsCount() + '</b><span>Nights</span></div><div><b>' + both.length + '</b><span>Answered</span></div><div><b>' + streak() + '</b><span>In a row</span></div></div>';
    h += '<div class="scv-card" style="margin-top:12px;text-align:center"><svg id="constSvgR" width="300" height="230" viewBox="0 0 320 250"></svg><div class="small" style="margin-top:0">' + Math.min(30, nightsCount()) + ' of 30 stars lit</div></div>';
    var cnt = {}; both.forEach(function (x) { var t = topicOf(x.id); if (t === 'other') t = x.k; cnt[t] = (cnt[t] || 0) + 1; });
    var keys = CORE.concat(['love', 'stage', 'who', 'spicy', 'funny', 'checkin']), max = Math.max.apply(null, keys.map(function (k) { return cnt[k] || 0; }).concat([1]));
    h += '<div class="nt-sec">' + ic('compass', 14) + 'What you\'ve explored</div>';
    keys.forEach(function (k) {
      var t = tInfo(k); if (!t) return; if ((k === 'stage' || k === 'who' || k === 'spicy') && !cnt[k]) return;
      h += '<div class="nt-tb"><div class="nm">' + ic(t.ic, 14, t.c) + esc(t.n) + '</div><div class="tr"><i data-w="' + Math.round((cnt[k] || 0) / max * 100) + '" style="background:' + t.c + (cnt[k] ? '' : ';opacity:.3') + '"></i></div><div class="ct">' + (cnt[k] || '·') + '</div></div>';
    });
    var unexplored = CORE.filter(function (k) { return !cnt[k]; });
    if (unexplored.length && both.length) h += '<p class="small" style="text-align:left">Not explored yet: ' + unexplored.map(function (k) { return TOPICS[k].n; }).join(', ') + '. They\'ll come up in the next nights.</p>';
    h += '<div class="nt-sec">' + ic('heart', 14) + 'How you feel, week by week</div>';
    var ms = moodSVG();
    h += ms ? '<div class="scv-card" style="margin:0">' + ms + '</div>' : '<p class="small" style="text-align:left;margin-top:0">Your first weekly check-in starts this chart: each of you rates the week from 1 (distant) to 5 (close).</p>';
    var reads = (G.ans || []).filter(function (x) { return bothOf(x) && x.together && !(window.mrLocked && mrLocked(x)); }).sort(function (x, y) { return x.d < y.d ? 1 : -1; });
    var ciRead = reads.filter(function (x) { return x.k === 'checkin'; })[0];
    h += '<div class="nt-sec">' + ic('sparkle', 14) + 'Your reading</div>';
    if (!reads.length) h += '<p class="small" style="text-align:left;margin-top:0">After you both answer a question, AI reads the two answers together and writes what you share, where you differ and one small thing to try.</p>';
    var shown = ciRead ? [ciRead].concat(reads.filter(function (x) { return x !== ciRead; }).slice(0, 1)) : reads.slice(0, 2);
    shown.forEach(function (x) {
      h += '<div class="nt-read"><div class="d">' + (x.k === 'checkin' ? 'This week\'s check-in' : esc((tInfo(topicOf(x.id)) || deckInfo(x.k) || {}).n || '')) + ' · ' + new Date(x.d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + '</div>' + esc(x.together) + '</div>';
    });
    var learned = both.filter(function (x) { var r = (G.react || {})[x.id] || []; return r.indexOf('new') >= 0 || r.indexOf('talk') >= 0; }).slice(0, 6);
    h += '<div class="nt-sec">' + ic('book', 14) + 'Things you learned</div>';
    if (!learned.length) h += '<p class="small" style="text-align:left;margin-top:0">Tap "I didn\'t know this" or "Let\'s talk more" after reading your answers, and they\'ll be kept here.</p>';
    learned.forEach(function (x) {
      var cut = function (s) { s = String(s || ''); return s.length > 140 ? s.slice(0, 137) + '...' : s; };
      var r = (G.react || {})[x.id] || [];
      h += '<div class="nt-learn"><div class="q">' + esc(x.q) + '</div><i>' + esc(G.a) + ':</i> ' + esc(cut(x.a.text)) + '<br><i>' + esc(G.b) + ':</i> ' + esc(cut(x.b.text)) + (r.indexOf('talk') >= 0 ? '<div style="color:var(--rose);font-size:10.5px;margin-top:4px">To talk more about</div>' : '') + '</div>';
    });
    h += '<p class="small" style="margin-top:18px">The Pillow Game is a connection practice, not couples therapy.</p>';
    box.innerHTML = h;
    if (typeof drawConst === 'function') drawConst('constSvgR', true);
    setTimeout(function () { box.querySelectorAll('.nt-tb .tr i').forEach(function (i) { i.style.width = i.dataset.w + '%'; }); }, 60);
  };



  /* ── Our map: wheel with wings and both of you, and graphical person cards ── */
  var EN_LINK = { 1: [4, 7], 2: [4, 8], 3: [6, 9], 4: [1, 2], 5: [7, 8], 6: [3, 9], 7: [1, 5], 8: [2, 5], 9: [3, 6] };
  var LCOL = { words: '#e89ab8', time: '#e6b98f', gifts: '#f3d9a4', service: '#f0a17f', touch: '#ff9fb0' };
  function typeOf(w) {
    var m = (G.mirror || {})[w]; if (m && m.self) return { t: m.self, wing: m.wing || 0, also: m.also || [], guess: false };
    if (G.ennea && G.ennea[w]) return { t: G.ennea[w], wing: 0, also: [], guess: false };
    var mine = (G.mirror || {}).a;
    if (w === 'b' && mine && mine.guess) return { t: mine.guess, wing: mine.guessWing || 0, also: [], guess: true };
    return null;
  }
  function wheelSVG(A, B) {
    var cx = 150, cy = 140, R = 100, pt = function (n, r) { var a = -Math.PI / 2 + (n % 9) / 9 * 2 * Math.PI; return [cx + Math.cos(a) * (r || R), cy + Math.sin(a) * (r || R)]; };
    var arc = function (t, w, r) { var a1 = -Math.PI / 2 + (t % 9) / 9 * 2 * Math.PI, a2 = -Math.PI / 2 + (w % 9) / 9 * 2 * Math.PI; var d = a2 - a1; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; a2 = a1 + d; var p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r], p2 = [cx + Math.cos(a2) * r, cy + Math.sin(a2) * r]; return 'M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1); };
    var s = '<svg viewBox="0 0 300 290" width="100%" style="display:block;max-width:340px;margin:0 auto">';
    s += '<defs><radialGradient id="nwGlow"><stop offset="0" stop-color="#e89ab8" stop-opacity=".22"/><stop offset="1" stop-color="#e89ab8" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="nwClipA"><circle r="17"/></clipPath><clipPath id="nwClipB"><circle r="17"/></clipPath>' +
      '<linearGradient id="nwBoth"><stop offset=".5" stop-color="#e6b98f"/><stop offset=".5" stop-color="#e89ab8"/></linearGradient></defs>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 26) + '" fill="url(#nwGlow)"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="rgba(230,185,143,.28)"/>';
    s += '<polygon points="' + [9, 3, 6].map(function (n) { return pt(n).join(','); }).join(' ') + '" fill="none" stroke="rgba(230,185,143,.14)"/>';
    s += '<polyline points="' + [1, 4, 2, 8, 5, 7, 1].map(function (n) { return pt(n).join(','); }).join(' ') + '" fill="none" stroke="rgba(230,185,143,.14)"/>';
    /* the line that connects your two types, if there is one */
    if (A && B && A.t !== B.t && EN_LINK[A.t].indexOf(B.t) >= 0) { var pa = pt(A.t), pb = pt(B.t); s += '<line class="nw-link" x1="' + pa[0] + '" y1="' + pa[1] + '" x2="' + pb[0] + '" y2="' + pb[1] + '" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>'; }
    [[A, '#e6b98f', R + 14], [B, '#e89ab8', R + 22]].forEach(function (z) {
      var P = z[0]; if (!P || !P.wing) return;
      s += '<path class="nw-arc" d="' + arc(P.t, P.wing, z[2]) + '" fill="none" stroke="' + z[1] + '" stroke-width="4" stroke-linecap="round"' + (P.guess ? ' stroke-dasharray="2 6"' : '') + '/>';
      var q = pt(P.wing, z[2]); s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4.5" fill="#2a0b1c" stroke="' + z[1] + '" stroke-width="2"/>';
    });
    for (var n = 1; n <= 9; n++) {
      var q = pt(n), isA = A && A.t === n, isB = B && B.t === n, also = (A && A.also.indexOf(n) >= 0) || (B && B.also.indexOf(n) >= 0);
      s += '<g style="cursor:pointer" onclick="SCV.enTip(' + n + ',\'nwTip\')">';
      if (isA || isB) {
        s += '<circle class="scv-pulse" cx="' + q[0] + '" cy="' + q[1] + '" r="24" fill="none" stroke="' + (isA && isB ? '#fff' : isA ? '#e6b98f' : '#e89ab8') + '" stroke-opacity=".6"/>';
        var w = isA ? 'a' : 'b', ph = window.SCP ? SCP.of(w) : '';
        if (isA && isB) s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="19" fill="url(#nwBoth)"/><text x="' + q[0] + '" y="' + (q[1] + 6) + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="18" fill="#2a0717">' + n + '</text>';
        else if (ph) s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="19" fill="' + (isA ? '#e6b98f' : '#e89ab8') + '"/><image href="' + esc(ph) + '" x="' + (q[0] - 17) + '" y="' + (q[1] - 17) + '" width="34" height="34" clip-path="circle(17px at 17px 17px)" preserveAspectRatio="xMidYMid slice"' + ((isB && B.guess) ? ' opacity=".55"' : '') + '/><circle cx="' + (q[0] + 13) + '" cy="' + (q[1] + 13) + '" r="8" fill="#2a0b1c" stroke="' + (isA ? '#e6b98f' : '#e89ab8') + '"/><text x="' + (q[0] + 13) + '" y="' + (q[1] + 16.5) + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="11" fill="#fff">' + n + '</text>';
        else s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="19" fill="' + (isA ? '#e6b98f' : '#e89ab8') + '"' + ((isB && !isA && B.guess) ? ' fill-opacity=".55" stroke="#e89ab8" stroke-dasharray="3 3"' : '') + '/><text x="' + q[0] + '" y="' + (q[1] + 6) + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="18" fill="#2a0717">' + n + '</text>';
      } else {
        s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12" fill="rgba(40,10,28,.95)" stroke="' + (also ? 'rgba(232,154,184,.7)' : 'rgba(230,185,143,.4)') + '"' + (also ? ' stroke-dasharray="2 2"' : '') + '/><text x="' + q[0] + '" y="' + (q[1] + 4) + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="12" fill="rgba(255,255,255,.75)">' + n + '</text>';
      }
      s += '</g>';
    }
    var lab = function (P) { return P ? P.t + (P.wing ? 'w' + P.wing : '') : '?'; };
    s += '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="24" fill="#fff">' + lab(A) + ' <tspan fill="rgba(255,255,255,.45)" font-size="16">&amp;</tspan> ' + lab(B) + '</text>';
    s += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="7.5" letter-spacing="2" fill="rgba(255,255,255,.45)">TAP A NUMBER</text>';
    return s + '</svg>';
  }
  function meetLine(A, B) {
    if (!A || !B) return '';
    var T = window.SC_TYPES || {}, na = (ENN[A.t] || {}).n || '', nb = (ENN[B.t] || {}).n || '';
    if (A.t === B.t) return 'You share the same type. You understand each other fast, and you can fall into the same blind spots. Name them kindly.';
    if ((A.wing && A.wing === B.t) || (B.wing && B.wing === A.t)) return 'One of you carries the other\'s type as a wing. You already speak a bit of each other\'s language.';
    if (Math.abs(A.t - B.t) === 1 || Math.abs(A.t - B.t) === 8) return 'Your types sit side by side on the circle: neighbours who balance each other.';
    if (EN_LINK[A.t].indexOf(B.t) >= 0) return 'A line connects your types on the wheel. Under stress or in growth, each of you moves towards the other: a natural teacher for each other.';
    return 'Your types sit far apart on the wheel. ' + na.replace('The ', '') + ' and ' + nb.replace('The ', '') + ' see life differently, which is exactly what you can learn from each other.';
  }
  function personCard(w) {
    var nm0 = w === 'a' ? G.a : G.b, L = G.lang && G.lang[w], P = typeOf(w), E = P ? ENN[P.t] : null, LL = L && L.p ? LANGS[L.p] : null;
    var h = '<div class="nm-card" style="--c:' + (w === 'a' ? '#e6b98f' : '#e89ab8') + '">';
    h += '<div class="nm-head">' + (window.SCP ? SCP.avatar(w, 56, nm0) : '') + '<div><div class="nm-name">' + esc(nm0) + '</div><div class="nm-chips">' +
      (LL ? '<span style="--lc:' + LCOL[L.p] + '">' + ic(L.p, 13, LCOL[L.p]) + LL.n + '</span>' : '<span class="off">' + (w === 'b' ? 'Love language: waiting' : 'Love language: take the quiz') + '</span>') +
      (P ? '<span class="ty">' + ic('compass', 13, '#c89be0') + 'Type ' + P.t + (P.wing ? 'w' + P.wing : '') + (P.guess ? ' · your guess' : '') + '</span>' : '<span class="off">Type: not yet</span>') + '</div></div></div>';
    /* love language bars */
    if (L && L.score) {
      var tot = 0; LKEYS.forEach(function (k) { tot = Math.max(tot, L.score[k] || 0); });
      h += '<div class="nm-bars">' + LKEYS.map(function (k) { var v = L.score[k] || 0; return '<div class="nm-bar"><span>' + ic(k, 16, LCOL[k]) + '</span><i><b style="--w:' + Math.round(v / Math.max(1, tot) * 100) + '%;background:' + LCOL[k] + '"></b></i><em>' + LANGS[k].short + '</em></div>'; }).join('') + '</div>';
    } else if (LL) {
      h += '<div class="nm-duo"><div>' + ic(L.p, 30, LCOL[L.p]) + '<b>' + LL.short + '</b><small>first</small></div>' + (L.s && LANGS[L.s] ? '<div>' + ic(L.s, 24, LCOL[L.s]) + '<b>' + LANGS[L.s].short + '</b><small>then</small></div>' : '') + '</div>';
    }
    var tabs = [['love', 'heart', 'Love me', LL ? LL.how : ''], ['hurt', 'moon', 'Hurts', LL ? LL.hurts : ''], ['need', 'compass', 'Needs', E ? E.need : ''], ['stress', 'flame', 'Stress', E ? E.stress : ''], ['gift', 'gifts', 'Gift', E ? E.gift : '']];
    h += '<div class="nm-tabs">' + tabs.map(function (t, i) { return '<button class="' + (i ? '' : 'on') + '" onclick="ntMapTab(this,\'' + w + '\',' + i + ')">' + ic(t[1], 16) + '<span>' + t[2] + '</span></button>'; }).join('') + '</div>';
    h += '<div class="nm-pane" id="nmPane_' + w + '">' + paneHTML(w, 0) + '</div></div>';
    return h;
  }
  function paneHTML(w, i) {
    var nm0 = w === 'a' ? G.a : G.b, L = G.lang && G.lang[w], P = typeOf(w), E = P ? ENN[P.t] : null, LL = L && L.p ? LANGS[L.p] : null;
    var T = [['How to love ' + nm0, LL ? LL.how : '', 'heart'], ['What hurts ' + nm0 + ' most', LL ? LL.hurts : '', 'moon'], ['What ' + (E ? 'a ' + E.n.replace('The ', '') : nm0) + ' needs', E ? E.need : '', 'compass'], ['Under stress', E ? E.stress : '', 'flame'], [nm0 + '\'s gift to you', E ? E.gift : '', 'gifts']][i];
    var empty = i < 2 ? (w === 'b' ? 'Shows up when ' + nm0 + ' takes the love language quiz.' : 'Take the love language quiz to see this.') : (w === 'b' ? 'Shows up when ' + nm0 + ' finds their type.' : 'Find your type to see this.');
    return '<div class="nm-p-in"><div class="nm-p-ic">' + ic(T[2], 26) + '</div><div><div class="nm-p-k">' + esc(T[0]) + '</div><p>' + esc(T[1] || empty) + '</p>' + (i === 2 && P && P.wing && ENN[P.wing] ? '<p class="nm-wing">' + ic('sparkle', 12) + ' Wing ' + P.wing + ': a touch of ' + ENN[P.wing].n.replace('The ', '') + ', ' + ENN[P.wing].d + '.</p>' : '') + '</div></div>';
  }
  window.ntMapTab = function (btn, w, i) {
    btn.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); }); btn.classList.add('on');
    var p = document.getElementById('nmPane_' + w); p.classList.remove('in'); void p.offsetWidth; p.innerHTML = paneHTML(w, i); p.classList.add('in');
  };
  var _rmN = renderMap;
  renderMap = function () {
    _rmN();
    var c = document.getElementById('mapContent'); if (!c) return;
    c.querySelectorAll('.scv-card').forEach(function (k) { if (/Enneagram wheel/i.test(k.textContent)) k.remove(); });
    c.querySelectorAll('.map-card').forEach(function (k) { var h3 = k.querySelector('h3'); if (h3 && (h3.textContent === G.a || h3.textContent === G.b)) k.remove(); });
    var A = typeOf('a'), B = typeOf('b');
    var leg = function (w, P) { var nm0 = w === 'a' ? G.a : G.b; return '<div class="nw-leg">' + (window.SCP ? SCP.avatar(w, 26, nm0) : '') + '<div><b>' + esc(nm0) + '</b><small>' + (P ? P.t + (P.wing ? 'w' + P.wing : '') + ' · ' + esc((ENN[P.t] || {}).n || '').replace('The ', '') + (P.guess ? ' · your guess' : '') : (w === 'b' ? 'Waiting for their type' : 'Find your type')) + '</small></div></div>'; };
    var h = '<div class="scv-card nw-card" style="margin:12px 0 0"><div class="scv-h">' + ic('compass', 16) + 'Your types on the wheel</div>' +
      '<div class="scv-sub">Big circles are your main types, the arcs reach to your wings, dotted circles are the types you also lean on.</div>' + wheelSVG(A, B) +
      '<div class="nw-legs">' + leg('a', A) + leg('b', B) + '</div>' +
      (meetLine(A, B) ? '<div class="nw-meet">' + ic('sparkle', 14) + '<span>' + esc(meetLine(A, B)) + '</span></div>' : '') +
      '<div class="scv-tip" id="nwTip">Tap any number to read about that type.</div></div>';
    h += personCard('a') + personCard('b');
    if (window.SCM) h += SCM.mapHTML(G);
    var t = c.querySelector('.terr-title');
    var radar = Array.prototype.filter.call(c.querySelectorAll('.scv-card'), function (k) { return /Love languages/i.test(k.textContent); })[0];
    if (radar) radar.insertAdjacentHTML('afterend', h); else if (t) t.insertAdjacentHTML('afterend', h); else c.insertAdjacentHTML('beforeend', h);
    setTimeout(function () { c.querySelectorAll('.nm-bar b').forEach(function (b) { b.style.width = b.style.getPropertyValue('--w'); }); }, 80);
    if (window.SCM) SCM.animate(c);
  };


  /* ── Couple diagnosis: where you match and what to work on ── */
  var CENTER = { 8: 'gut', 9: 'gut', 1: 'gut', 2: 'heart', 3: 'heart', 4: 'heart', 5: 'head', 6: 'head', 7: 'head' };
  var CENTER_T = { gut: 'the gut: you sense and act first', heart: 'the heart: you feel and connect first', head: 'the head: you think and plan first' };
  var LACT = { words: 'specific kind words', time: 'moment of full attention', gifts: 'small surprise', service: 'helpful act', touch: 'warm touch' };
  function diagLocal() {
    var A = G.a, B = G.b, La = G.lang && G.lang.a, Lb = G.lang && G.lang.b, Ma = (G.mirror || {}).a, Mb = (G.mirror || {}).b;
    var Ta = typeOf('a'), Tb = typeOf('b'); if (Tb && Tb.guess) Tb = null;
    var S = [], Wk = [], miss = [];
    var LN2 = function (k) { return LANGS[k] ? LANGS[k].n : k; };
    /* Love languages · Chapman */
    if (La && La.p && Lb && Lb.p) {
      if (La.p === Lb.p) S.push({ ic: La.p, t: 'You speak the same love language', why: 'You both feel most loved through ' + LN2(La.p) + '. What you naturally give is what the other one needs.', src: 'Chapman · The 5 Love Languages' });
      else Wk.push({ ic: 'heart', t: 'You love in different languages', why: A + ' feels loved through ' + LN2(La.p) + ', ' + B + ' through ' + LN2(Lb.p) + '. Chapman found most of us give love the way we want to receive it, so it can miss.', tr: A + ': one ' + LACT[Lb.p] + ' a day for ' + B + '. ' + B + ': one ' + LACT[La.p] + ' a day for ' + A + '.', src: 'Chapman · The 5 Love Languages' });
      [['a', La, Lb, A, B], ['b', Lb, La, B, A]].forEach(function (z) {
        var me = z[1], them = z[2]; if (!me.score) return;
        var low = LKEYS.slice().sort(function (x, y) { return (me.score[x] || 0) - (me.score[y] || 0); })[0];
        if (low === them.p && them.p !== me.p) Wk.push({ ic: them.p, t: z[4] + '\'s language is ' + z[3] + '\'s quietest', why: LN2(them.p) + ' is what ' + z[4] + ' needs most, and it scored lowest for ' + z[3] + '. It won\'t come naturally, so it needs a plan.', tr: z[3] + ': put one ' + LACT[them.p] + ' for ' + z[4] + ' in your calendar this week.', src: 'Chapman · The 5 Love Languages' });
        if (me.guess) {
          if (me.guess === them.p) S.push({ ic: 'sparkle', t: z[3] + ' already knows how ' + z[4] + ' loves', why: z[3] + ' guessed ' + LN2(me.guess) + ', and that is exactly ' + z[4] + '\'s language.', src: 'Gottman · Love Maps' });
          else Wk.push({ ic: 'compass', t: z[3] + ' guessed a different language', why: z[3] + ' thought ' + z[4] + ' loves through ' + LN2(me.guess) + ', but it\'s ' + LN2(them.p) + '. A small gap in your love map.', tr: z[4] + ': tell ' + z[3] + ' one moment when you felt really loved.', src: 'Gottman · Love Maps' });
        }
      });
    } else miss.push('both love language quizzes');
    /* Enneagram · Cron & Stabile */
    if (Ta && Tb) {
      var ca = CENTER[Ta.t], cb = CENTER[Tb.t];
      if (Ta.t === Tb.t) S.push({ ic: 'compass', t: 'You share the same type', why: 'You are both ' + Ta.t + 's (' + ENN[Ta.t].n.replace('The ', '') + '). You understand each other fast. Watch for the same blind spot together.', src: 'Cron & Stabile · The Road Back to You' });
      else if (ca === cb) S.push({ ic: 'compass', t: 'You meet life from the same place', why: 'Types ' + Ta.t + ' and ' + Tb.t + ' both live in ' + CENTER_T[ca] + '. Your reactions make sense to each other.', src: 'Cron & Stabile · The Road Back to You' });
      else Wk.push({ ic: 'compass', t: 'You meet life from different places', why: A + ' (' + Ta.t + ') starts from ' + CENTER_T[ca] + '; ' + B + ' (' + Tb.t + ') from ' + CENTER_T[cb] + '. In stress you can misread each other.', tr: 'Before a hard talk, ask: "Do you need me to listen, to think it through, or to act?"', src: 'Cron & Stabile · The Road Back to You' });
      if (EN_LINK[Ta.t].indexOf(Tb.t) >= 0 || Ta.wing === Tb.t || Tb.wing === Ta.t) S.push({ ic: 'sparkle', t: 'Your types are connected', why: 'On the wheel, ' + Ta.t + ' and ' + Tb.t + ' are linked by a line or a wing: each of you carries a piece of the other\'s way of loving.', src: 'Cron & Stabile · The Road Back to You' });
      [[Ta, A, B], [Tb, B, A]].forEach(function (z) { var E = ENN[z[0].t]; if (E && Wk.length < 5) Wk.push({ ic: 'flame', t: 'When ' + z[1] + ' is stressed', why: E.stress, tr: z[2] + ': ' + E.need, src: 'Cron & Stabile · The Road Back to You' }); });
      if (Ma && Ma.guess && Mb && Mb.self) { if (Ma.guess === Mb.self) S.push({ ic: 'sparkle', t: A + ' sees ' + B + ' clearly', why: A + ' guessed type ' + Ma.guess + ', the same type ' + B + ' chose.', src: 'Gottman · Love Maps' }); }
      if (Mb && Mb.guess && Ma && Ma.self) { if (Mb.guess === Ma.self) S.push({ ic: 'sparkle', t: B + ' sees ' + A + ' clearly', why: B + ' guessed type ' + Mb.guess + ', the same type ' + A + ' chose.', src: 'Gottman · Love Maps' }); }
    } else miss.push('both Enneagram types');
    /* Answers, reactions and check-ins · Gottman, Aron, Johnson */
    var both = (G.ans || []).filter(bothOf), R = G.react || {};
    var cnt = function (k) { return both.filter(function (x) { return (R[x.id] || []).indexOf(k) >= 0; }).length; };
    if (cnt('new') >= 1) S.push({ ic: 'book', t: 'Your love maps are growing', why: cnt('new') + ' answer' + (cnt('new') > 1 ? 's' : '') + ' surprised you. Knowing each other\'s inner world is the first floor of a lasting relationship.', src: 'Gottman · Love Maps' });
    if (cnt('laugh') >= 1) S.push({ ic: 'sparkle', t: 'You make each other laugh', why: 'Laughing together over ' + cnt('laugh') + ' card' + (cnt('laugh') > 1 ? 's' : '') + '. Play and novelty are linked to higher satisfaction.', src: 'Aron et al. · play & novelty' });
    var talk = both.filter(function (x) { return (R[x.id] || []).indexOf('talk') >= 0; });
    if (talk.length) Wk.push({ ic: 'words', t: 'Unfinished conversations', why: 'You marked "' + talk[0].q + '"' + (talk.length > 1 ? ' and ' + (talk.length - 1) + ' more' : '') + ' to talk more about.', tr: 'Pick one for a calm 20-minute talk this weekend, phones away.', src: 'Gottman · Eight Dates' });
    var moods = both.filter(function (x) { return /^ci-\d+-0$/.test(x.id); }).sort(function (x, y) { return x.d < y.d ? -1 : 1; });
    if (moods.length) {
      var last = moods[moods.length - 1], ma = moodOf(last.a), mb = moodOf(last.b);
      if (ma >= 4 && mb >= 4) S.push({ ic: 'heart', t: 'You both feel close this week', why: A + ' said ' + ma + '/5 and ' + B + ' ' + mb + '/5 in your last check-in.', src: 'Sue Johnson · Hold Me Tight' });
      if (ma && ma <= 2 || mb && mb <= 2) Wk.push({ ic: 'heart', t: 'One of you feels far away', why: (ma <= 2 ? A : B) + ' rated the week ' + Math.min(ma || 9, mb || 9) + '/5. At the heart of distance is one question: are you there for me?', tr: 'Ask: "When did you feel alone this week?" Listen, then say "Thank you for telling me."', src: 'Sue Johnson · Hold Me Tight' });
      if (moods.length >= 2) { var p0 = moods[moods.length - 2], d0 = (moodOf(p0.a) + moodOf(p0.b)), d1 = (ma + mb); if (d1 > d0) S.push({ ic: 'star', t: 'You\'re getting closer', why: 'Your check-in scores went up from ' + d0 + ' to ' + d1 + ' out of 10.', src: 'Gottman · turning toward' }); }
    } else miss.push('your first weekly check-in');
    if (both.length < 3) miss.push('a few more answered cards');
    /* Money · Dew, Britt & Huston; Klontz; Gottman */
    if (window.SCM) { var MI = SCM.insights(G); if (MI.missing) miss.push('both money quizzes'); else { S = S.slice(0, 5).concat(MI.S).concat(S.slice(5)); Wk = Wk.slice(0, 5).concat(MI.W).concat(Wk.slice(5)); } }
    return { S: S.slice(0, 8), W: Wk.slice(0, 8), miss: miss, n: both.length };
  }
  function itemHTML(x, kind) {
    return '<div class="dg-i ' + kind + '"><div class="dg-ic">' + ic(x.ic || (kind === 'ok' ? 'heart' : 'sprout'), 18, kind === 'ok' ? '#9fd3c7' : '#f0a17f') + '</div><div><b>' + esc(x.t) + '</b><p>' + esc(x.why) + '</p>' + (x.tr ? '<div class="dg-try">' + ic('sparkle', 11, '#f3d9a4') + ' <span>Try this week: ' + esc(x.tr) + '</span></div>' : '') + '<span class="dg-src">' + ic('book', 10, 'rgba(255,255,255,.5)') + esc(x.src) + '</span></div></div>';
  }
  window.ntDiagTab = function (b, k) { b.parentNode.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); document.querySelectorAll('.dg-pane').forEach(function (p) { p.style.display = p.dataset.k === k ? 'block' : 'none'; }); };
  function diagHTML() {
    var D = diagLocal(), AI = G.diagAI;
    var h = '<div class="dg"><div class="dg-h">' + ic('compass', 16) + 'Our diagnosis</div><div class="dg-sub">From your love languages, both Enneagram types, your money map, your guesses about each other, your answers and your check-ins. Every point names the study it rests on.</div>';
    h += window.SCMAP ? '<div id="scMapGame" style="margin-top:12px"></div>' : '<div class="dg-meter"><div><b>' + D.S.length + '</b><span>where you match</span></div><i></i><div><b>' + D.W.length + '</b><span>to work on</span></div></div>';
    if (D.miss.length) h += '<div class="dg-miss">' + ic('sparkle', 12) + ' To make it sharper: ' + D.miss.join(', ') + '.</div>';
    h += '<div class="dg-ai" id="dgAI">';
    if (AI && AI.strengths) {
      h += '<div class="dg-h" style="margin-top:4px">' + ic('sparkle', 16) + 'Your reading from your answers</div>' + (AI.summary ? '<p class="dg-sum">' + esc(AI.summary) + '</p>' : '') + (AI.focus ? '<div class="dg-focus"><span>This week\'s focus</span>' + esc(AI.focus) + '</div>' : '') +
        (window.SCMAP ? '<p class="small" style="text-align:left">Its matches and next steps are in your map above, marked “From your reading”.</p>' : AI.strengths.map(function (x) { return itemHTML({ ic: 'heart', t: x.t, why: x.why, src: x.source }, 'ok'); }).join('') + AI.work.map(function (x) { return itemHTML({ ic: 'sprout', t: x.t, why: x.why, tr: x.try, src: x.source }, 'wk'); }).join('')) +
        (AI.flag ? '<div class="dg-miss" style="color:#ffd2d2">' + esc(AI.flag) + '</div>' : '') +
        '<p class="small">' + ic('closer', 11, '#e89ab8') + ' Weekly reading, shared on both phones · ' + new Date(AI.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' + (AI.answers || 0) + ' answers. It updates after your next weekly check-in. <a href="#" style="color:var(--gold)" onclick="ntDiagAI(true);return false">Read again</a></p>';
    } else {
      h += '<button class="btn btn-p" onclick="ntDiagAI(false)" ' + (D.n < 2 || !scgCouple() ? 'disabled style="opacity:.5"' : '') + '>' + ic('sparkle', 14, '#2a0717') + ' Read our answers together</button><p class="small">AI (Claude) reads both of your answers with the studies above and writes your matches, what to work on and one focus for the week. You both see the same reading.' + (D.n < 2 ? ' Answer at least two cards together first.' : '') + '</p>';
    }
    return h + '</div></div>';
  }
  window.ntDiagAI = function (refresh) {
    var c = scgCouple(), box = document.getElementById('dgAI'); if (!c || !box) return;
    box.innerHTML = '<div class="dg-load"><span class="spin"></span> Reading your answers together...</div>';
    var prof = { a: { name: G.a, lang: G.lang && G.lang.a, type: typeOf('a'), money: (G.money || {}).a || null }, b: { name: G.b, lang: G.lang && G.lang.b, type: typeOf('b'), money: (G.money || {}).b || null }, stage: G.stage ? STAGES[G.stage.l].n : '', moods: (G.ans || []).filter(function (x) { return /^ci-\d+-0$/.test(x.id) && bothOf(x); }).map(function (x) { return { d: x.d, a: moodOf(x.a), b: moodOf(x.b) }; }), reactions: Object.keys(G.react || {}).slice(-30).map(function (k) { var e = (G.ans || []).filter(function (x) { return x.id === k; })[0]; return e ? { q: e.q, r: G.react[k] } : null; }).filter(Boolean) };
    scgPost('coupleDiagnosis', { code: c.code, token: c.token, profile: prof, refresh: !!refresh }).then(function (j) { G.diagAI = j; save(); renderResults(); setTimeout(function () { var e = document.getElementById('dgAI'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100); })
      .catch(function () { box.innerHTML = '<div class="dg-miss">Couldn\'t read it right now. Check your connection and try again.</div><button class="btn btn-g" style="margin-top:8px" onclick="ntDiagAI(false)">Try again</button>'; });
  };
  var _rr = renderResults, _dgPulled = false, _dgAutoAt = 0;
  /* Both phones get the same reading: it is saved once for the couple, so whoever opens Results sees it, no tap needed */
  function diagAuto() {
    var c = scgCouple(); if (!c || Date.now() - _dgAutoAt < 10 * 60e3) return;
    if (diagLocal().n < 2) return;
    _dgAutoAt = Date.now();
    var had = G.diagAI && G.diagAI.at;
    /* A new reading once a week: after both of you finish the weekly check-in */
    var ciAt = G.ciLastAt || 0;
    if (!had || (ciAt && G.diagAI.at < ciAt)) { ntDiagAI(!!had); return; }
    scgPost('coupleDiagnosis', { code: c.code, token: c.token, profile: {}, peek: true }).then(function (j) {
      if (j && j.at && j.at !== G.diagAI.at) { G.diagAI = j; save(); if (document.getElementById('t-results').style.display !== 'none') renderResults(); }
    }).catch(function () {});
  }
  window.renderResults = renderResults = function () {
    _rr(); var box = document.getElementById('t-results'); if (!box) return;
    var st = box.querySelector('.nt-stats'); if (st) st.insertAdjacentHTML('afterend', diagHTML()); else box.insertAdjacentHTML('afterbegin', diagHTML());
    cacheDiag(); if (window.SCMAP) SCMAP.card('scMapGame', { noMore: 1 });
    if (!_dgPulled && scgCouple()) { _dgPulled = true; pullAnswers().then(function () { if (document.getElementById('t-results').style.display !== 'none') renderResults(); diagAuto(); }); }
    else setTimeout(diagAuto, 60);
  };

  /* ── Play together, live: same card on both phones at the same time ── */
  var LV = { on: false, sent: null, partner: null, t: null, joinedAt: 0 };
  function liveFresh(p) { return !!(p && p.on && p.night === today() && Date.now() - (p.at || 0) < 4 * 3600e3); }
  function liveSend(i, on) {
    var c = scgCouple(); if (!c) return;
    var key = (on === false ? 'off' : 'on') + ':' + i; if (LV.sent === key) return; LV.sent = key;
    scgPost('coupleLive', { code: c.code, token: c.token, live: { on: on !== false, night: today(), i: i } }).then(function (j) { if (j && j.partner) { LV.partner = j.partner; liveTick(); } }).catch(function () { LV.sent = null; });
  }
  function livePoll() {
    var c = scgCouple(); if (!c || !COUP.joined) return;
    scgGet('coupleState?code=' + encodeURIComponent(c.code) + '&token=' + encodeURIComponent(c.token)).then(function (j) {
      INBOX = j; LV.partner = j.live || null; liveTick();
    }).catch(function () {});
    if (LV.on && document.getElementById('g-write').classList.contains('on')) pullAnswers();
  }
  function onScreen(id) { var e = document.getElementById(id); return e && e.classList.contains('on'); }
  function liveTick() {
    var p = liveFresh(LV.partner) ? LV.partner : null;
    var bar = document.getElementById('ntLive');
    if (onScreen('g-table') && document.getElementById('t-play').style.display !== 'none') {
      renderLiveBox();
      if (LV.on && p) { var N = tonight(); var start = Math.max(0, p.i || 0); if (start >= N.list.length) ntNote(); else ntOpen(start); }
      return;
    }
    if (!LV.on) return;
    if (onScreen('g-write')) {
      paintPresence(p);
      if (p && typeof p.i === 'number' && p.i > NI) { if (p.i >= NL.length) ntNote(); else ntOpen(p.i); }
    }
    if (onScreen('g-pnote')) paintPresence(p);
  }
  function paintPresence(p) {
    var el = document.getElementById('ntPres');
    if (!el) { el = document.createElement('div'); el.id = 'ntPres'; el.className = 'nt-pres'; document.body.appendChild(el); }
    el.style.display = LV.on ? 'flex' : 'none';
    el.innerHTML = p ? '<i class="on"></i>' + esc(G.b) + ' is here · same card' : '<i></i>Waiting for ' + esc(G.b) + '...';
  }
  window.renderLiveBox = function () {
    var box = document.getElementById('ntLiveBox'); if (!box) return;
    var p = liveFresh(LV.partner) ? LV.partner : null;
    if (!COUP.joined || (G.tm && G.tm.day === today() && G.tm.m === 'own')) { box.innerHTML = ''; return; }
    if (LV.on) {
      box.innerHTML = '<div class="nt-live"><div class="nt-orbit"><span></span><span></span></div><div><b>Waiting for ' + esc(G.b) + '</b><small>When ' + esc(G.b) + ' taps Begin together, the first card opens on both phones.</small></div></div><button class="btn btn-g" style="margin-top:8px;border:none;font-size:10.5px" onclick="ntLiveStop()">Play on my own instead</button>';
    } else if (p) {
      box.innerHTML = '<button class="nt-live go" onclick="ntLiveStart()"><div class="nt-orbit"><span></span><span></span></div><div><b>' + esc(G.b) + ' is ready</b><small>Tap to begin together. You\'ll see each card at the same time.</small></div></button>';
    } else {
      box.innerHTML = '<button class="nt-live" onclick="ntLiveStart()"><div class="nt-orbit idle"><span></span><span></span></div><div><b>Begin together</b><small>Both phones show the same card at the same time, and move on together.</small></div></button>';
    }
  };
  window.ntLiveStart = function () { LV.on = true; G.liveDay = today(); save(); liveSend(-1, true); renderLiveBox(); livePoll(); };
  window.ntLiveStop = function () { LV.on = false; G.liveDay = ''; save(); liveSend(-1, false); var el = document.getElementById('ntPres'); if (el) el.style.display = 'none'; renderLiveBox(); };
  if (G.liveDay === today()) LV.on = true;
  var _open2 = ntOpen;
  window.ntOpen = function (i) { _open2(i); if (LV.on) { liveSend(i, true); paintPresence(liveFresh(LV.partner) ? LV.partner : null); } };
  ntOpen = window.ntOpen;
  var _note2 = ntNote;
  window.ntNote = function () { _note2(); if (LV.on) { liveSend(NL.length || 9, true); paintPresence(liveFresh(LV.partner) ? LV.partner : null); } };
  ntNote = window.ntNote;
  var _fin2 = ntFinish;
  window.ntFinish = function (x) { _fin2(x); if (LV.on) ntLiveStop(); };
  var _gt2 = goTable;
  goTable = function () { _gt2(); var el = document.getElementById('ntPres'); if (el) el.style.display = 'none'; };

  /* ── Drafts: typed words survive every refresh and every move ── */
  function dKey(w) { return W ? 'sc_draft_' + W.d + '_' + W.id + '_' + w : ''; }
  function dGet(k) { try { return k ? localStorage.getItem(k) || '' : ''; } catch (e) { return ''; } }
  function dSet(k, v) { try { if (!k) return; if (v && v.trim()) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  function dCapture() { ['a', 'b'].forEach(function (w) { var el = document.getElementById('type_' + w); if (el && el.dataset.dk) dSet(el.dataset.dk, el.value); }); }
  var _rw3 = renderWrite;
  renderWrite = function () {
    dCapture();
    if (W) ['a', 'b'].forEach(function (w) { if (!W[w] && typing[w] === undefined && dGet(dKey(w))) typing[w] = true; });
    _rw3();
    if (!W) return;
    ['a', 'b'].forEach(function (w) {
      var k = dKey(w);
      if (W[w]) { dSet(k, ''); return; }
      var el = document.getElementById('type_' + w); if (!el) return;
      el.dataset.dk = k;
      var d = dGet(k); if (d && !el.value) el.value = d;
      el.addEventListener('input', function () { dSet(k, el.value); });
    });
  };
  window.renderWrite = renderWrite;
  /* Saves what is typed, or the draft kept for this card, before any move */
  var _as = ntAutoSave;
  window.ntAutoSave = function () {
    if (!W) return 0;
    dCapture();
    ['a', 'b'].forEach(function (w) {
      if (W[w] || busy[w] || typing[w] === false) return;
      var el = document.getElementById('type_' + w), d = dGet(dKey(w));
      if (!el && d && canScan(w)) { var t = document.createElement('textarea'); t.id = 'type_' + w; t.style.display = 'none'; t.value = d; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 0); }
      else if (el && !el.value.trim() && d) el.value = d;
    });
    var n = _as();
    ['a', 'b'].forEach(function (w) { if (W && W[w]) dSet(dKey(w), ''); });
    return n;
  };
  ntAutoSave = window.ntAutoSave;
  /* When the partner moves both phones on (Begin together), save first */
  var _open3 = ntOpen;
  /* "Reading..." belongs to the card it started on: a new card always starts clear
     (before, an answer still being read when you tapped Next left every later card stuck loading) */
  window.ntOpen = function (i) { var moving = !(W && typeof NI === 'number' && i === NI); if (W && moving) ntAutoSave(); if (moving) { Object.keys(busy).forEach(function (k) { delete busy[k]; }); Object.keys(errs).forEach(function (k) { delete errs[k]; }); } _open3(i); };
  ntOpen = window.ntOpen;
  /* Leaving the page or the app: keep the draft */
  window.addEventListener('pagehide', dCapture);
  document.addEventListener('visibilitychange', function () { if (document.hidden) dCapture(); });

  /* ── Never redraw the card under someone who is typing ──
     A background refresh (partner answered, sync) waits until the typing box loses focus,
     so the keyboard doesn't close and the box doesn't jump. Taps always redraw at once. */
  var lastTap = 0, pendingRW = false;
  document.addEventListener('pointerdown', function () { lastTap = Date.now(); }, true);
  document.addEventListener('click', function () { lastTap = Date.now(); }, true);
  var _rw5 = renderWrite;
  renderWrite = function () {
    var a = document.activeElement;
    if (a && a.tagName === 'TEXTAREA' && /^type_/.test(a.id || '') && Date.now() - lastTap > 900) {
      if (!pendingRW) { pendingRW = true; a.addEventListener('blur', function () { setTimeout(function () { if (pendingRW) { pendingRW = false; renderWrite(); } }, 250); }, { once: true }); }
      return;
    }
    pendingRW = false; _rw5();
  };
  window.renderWrite = renderWrite;

  /* ── Cards that point to Our map carry what they need right on the card ── */
  function tipsHTML() {
    var T = typeOf('b'), E = T && window.ENN && ENN[T.t];
    var h = '<div class="tt-box"><div class="tt-ey">' + ic('compass', 14, '#b9a3e8') + (E ? esc(G.b) + ' · Type ' + T.t + ' · ' + esc(E.n.replace('The ', '')) + (T.guess ? ' <i>(your guess)</i>' : '') : 'Your partner\'s type') + '</div>';
    if (E) {
      h += [['heart', '#e89ab8', 'What ' + esc(G.b) + ' needs', E.need], ['moon', '#e6b98f', 'Under stress', E.stress], ['sparkle', '#9ad0c2', 'The gift', E.gift]].map(function (x, i) {
        return '<div class="tt-tip" style="--tc:' + x[1] + '"><span class="tt-n">' + (i + 1) + '</span><div><b>' + ic(x[0], 12, x[1]) + x[2] + '</b><p>' + esc(x[3]) + '</p></div></div>';
      }).join('');
    } else h += '<p class="tt-none">' + esc(G.b) + ' hasn\'t picked a type yet. Open Our map to add it, then come back to this card.</p>';
    return h + '<button class="tt-open" onclick="ttMap()">' + ic('compass', 14, '#f3d9a4') + 'Open Our map</button></div>';
  }
  window.ttMap = function () {
    var sh = document.createElement('div'); sh.className = 'tt-sheet';
    sh.innerHTML = '<div class="tt-in"><button class="tt-x" onclick="this.closest(\'.tt-sheet\').remove()">Back to the card ✕</button><div id="scMapSheet"></div></div>';
    document.body.appendChild(sh);
    if (window.SCMAP) { cacheDiag && cacheDiag(); SCMAP.card('scMapSheet', { noMore: 1 }); }
  };
  var _rw4 = renderWrite;
  renderWrite = function () {
    _rw4();
    var old = document.getElementById('ttTips'); if (old) old.remove();
    if (!W || !/type tips|things about your partner's personality type/i.test(W.q || '')) return;
    var how = document.getElementById('wHow'); if (!how) return;
    how.insertAdjacentHTML('beforebegin', '<div id="ttTips">' + tipsHTML() + '</div>');
  };
  window.renderWrite = renderWrite;
  (function () {
    var st = document.createElement('style');
    st.textContent = '.tt-box{margin:14px 0 4px;padding:14px;border-radius:18px;background:linear-gradient(160deg,rgba(185,163,232,.14),rgba(255,255,255,.03));border:1px solid rgba(185,163,232,.35)}' +
      '.tt-ey{display:flex;align-items:center;gap:7px;font:700 10px/1.3 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#d8c9f5;margin-bottom:10px}.tt-ey i{font-style:normal;text-transform:none;letter-spacing:0;color:rgba(255,255,255,.5)}' +
      '.tt-tip{display:flex;gap:10px;padding:10px;margin-top:8px;border-radius:14px;background:rgba(255,255,255,.05);border-left:3px solid var(--tc);animation:ntUp .4s both}.tt-tip:nth-child(3){animation-delay:.08s}.tt-tip:nth-child(4){animation-delay:.16s}' +
      '.tt-n{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--tc);color:#2a0717;font:700 12px/1 Montserrat,sans-serif}' +
      '.tt-tip b{display:flex;align-items:center;gap:5px;font:600 11px/1.2 Montserrat,sans-serif;color:#fff;margin-bottom:3px}.tt-tip p{margin:0;font-size:12.5px;line-height:1.45;color:rgba(255,255,255,.78)}' +
      '.tt-none{font-size:12.5px;color:rgba(255,255,255,.7);margin:0}' +
      '.tt-open{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;margin-top:12px;padding:11px;border-radius:99px;border:1px solid rgba(230,185,143,.45);background:rgba(230,185,143,.1);color:#f3d9a4;font:600 11px/1 Montserrat,sans-serif;letter-spacing:.06em;cursor:pointer}' +
      '.tt-sheet{position:fixed;inset:0;z-index:9000;background:rgba(20,3,12,.86);backdrop-filter:blur(8px);overflow:auto;animation:ntUp .3s both}.tt-in{max-width:520px;margin:0 auto;padding:18px 16px 40px}' +
      '.tt-x{display:block;margin:0 0 12px auto;padding:9px 14px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font:600 11px/1 Montserrat,sans-serif;cursor:pointer}';
    document.head.appendChild(st);
  })();

  /* ── Pillow note prompts: a theme to write from, shuffle for another ── */
  var NP = [
    ['Personality', '#e6b98f', 'The trait I love most in you', 'The thing I love most about who you are is '],
    ['Personality', '#e6b98f', 'Something about your character that makes me proud', 'I admire how you '],
    ['Physical', '#e89ab8', 'What I find most beautiful about you', 'The part of you I could look at all day is '],
    ['Physical', '#e89ab8', 'Your smile, your hands, your eyes: pick one', 'I melt every time I see your '],
    ['Dreams & goals', '#9ad0c2', 'A dream of yours I believe in', 'I believe in you so much, especially when it comes to '],
    ['Dreams & goals', '#9ad0c2', 'A goal I want to cheer you on for this year', 'This year I want to be right next to you while you '],
    ['A memory', '#b9a3e8', 'A moment with you I keep replaying', 'I still smile when I remember '],
    ['A memory', '#b9a3e8', 'The first time I knew', 'I knew you were my person when '],
    ['Tonight', '#e6b98f', 'Something from tonight\'s answers', 'Tonight I loved hearing that '],
    ['Thank you', '#f0c987', 'Something you did this week that I noticed', 'Thank you for '],
    ['Future us', '#9ad0c2', 'Something I can\'t wait to do with you', 'I can\'t wait for the day we '],
    ['Future us', '#9ad0c2', 'A little picture of our future home', 'I picture us on a slow Sunday, '],
    ['Little things', '#e89ab8', 'A tiny habit of yours I secretly adore', 'I secretly love the way you '],
    ['Little things', '#e89ab8', 'Something small that makes my day', 'My day gets better when you '],
    ['Admiration', '#f0c987', 'Something you do better than anyone', 'Nobody does it like you when you '],
    ['Safe with you', '#b9a3e8', 'How you make me feel at home', 'With you I feel safe when '],
    ['Playful', '#f3a37c', 'Tomorrow\'s tiny mission for you', 'Your mission today, if you accept it: '],
    ['Playful', '#f3a37c', 'A compliment you have never heard from me', 'I have never told you this, but '],
    ['Proud of you', '#f0c987', 'Something I am proud of you for', 'I am so proud of you for '],
    ['Wake up smiling', '#e6b98f', 'Three words for you this morning', 'Good morning, my '],
  ];
  function npSeed() { var d = today(), h = 0, s = d + myRole(); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h % NP.length; }
  var npI = -1;
  function npHTML(i, anim) {
    var p = NP[i];
    return '<div class="np-card' + (anim ? ' np-in' : '') + '" style="--npc:' + p[1] + '">' +
      '<div class="np-top"><span class="np-chip"><i></i>' + esc(p[0]) + '</span><span class="np-n">' + (i + 1) + ' / ' + NP.length + '</span></div>' +
      '<div class="np-q">' + esc(p[2]) + '</div>' +
      '<div class="np-start">“' + esc(p[3].trim()) + '...”</div>' +
      '<div class="np-row"><button class="np-b" onclick="npShuffle()">↻ &nbsp;Another one</button><button class="np-b np-use" onclick="npUse()">✎ &nbsp;Start with this</button></div></div>';
  }
  window.npShuffle = function () {
    var j; do { j = Math.floor(Math.random() * NP.length); } while (j === npI && NP.length > 1);
    npI = j; var box = document.getElementById('npBox'); if (box) box.innerHTML = npHTML(npI, true);
    try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
  };
  window.npUse = function () {
    var t = document.getElementById('pnText'); if (!t) return;
    var st = NP[npI][3], cur = t.value.trim();
    t.value = cur ? cur + '\n\n' + st : st;
    t.focus(); try { t.setSelectionRange(t.value.length, t.value.length); } catch (e) {}
    dSet('sc_draft_note_' + today(), t.value);
    ntBurst(t, ['♥', '✦', '♡'], 10);
  };
  var _note3 = ntNote;
  window.ntNote = function () {
    _note3();
    var t = document.getElementById('pnText'); if (!t) return;
    if (npI < 0) npI = npSeed();
    var nk = 'sc_draft_note_' + today();
    t.insertAdjacentHTML('beforebegin', '<div class="eyebrow" style="color:var(--gold);text-align:center;margin-bottom:8px">Tonight\'s prompt · tap ↻ for another</div><div id="npBox">' + npHTML(npI, false) + '</div>');
    t.placeholder = 'Write from the prompt, or anything you feel...';
    var d = dGet(nk); if (d) t.value = d;
    t.addEventListener('input', function () { dSet(nk, t.value); });
  };
  ntNote = window.ntNote;
  var _send3 = ntNoteSend;
  window.ntNoteSend = function () { var t = document.getElementById('pnText'); var k = 'sc_draft_note_' + today(); var v = t ? t.value : ''; _send3(); if (v.trim()) setTimeout(function () { if (noteDone()) dSet(k, ''); }, 4000); };
  (function () {
    var st = document.createElement('style');
    st.textContent = '.np-card{position:relative;background:linear-gradient(160deg,#fbf3e6,#f1e2cc);color:#4a1a30;border-radius:18px;padding:16px 16px 14px;margin:0 0 12px;box-shadow:0 14px 34px rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.6);overflow:hidden}' +
      '.np-card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--npc)}' +
      '.np-card:after{content:"♥";position:absolute;right:-6px;bottom:-22px;font-size:90px;color:var(--npc);opacity:.13;transform:rotate(-14deg)}' +
      '.np-in{animation:npIn .5s cubic-bezier(.2,.8,.2,1) both}@keyframes npIn{0%{opacity:0;transform:rotateY(70deg) translateX(30px)}100%{opacity:1;transform:none}}' +
      '.np-top{display:flex;justify-content:space-between;align-items:center}' +
      '.np-chip{display:inline-flex;align-items:center;gap:6px;font:700 9.5px/1 Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#8a4a62}' +
      '.np-chip i{width:8px;height:8px;border-radius:50%;background:var(--npc);box-shadow:0 0 0 3px rgba(0,0,0,.05)}' +
      '.np-n{font:500 10px/1 Montserrat,sans-serif;color:#b08a98}' +
      '.np-q{font-family:"Cormorant Garamond",serif;font-size:23px;line-height:1.15;margin:10px 0 6px;color:#3a0f22}' +
      '.np-start{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:16px;color:#8a4a62}' +
      '.np-row{display:flex;gap:8px;margin-top:12px;position:relative;z-index:1}' +
      '.np-b{flex:1;border:1px solid rgba(138,74,98,.3);background:rgba(255,255,255,.55);color:#6a2a44;border-radius:99px;padding:10px 8px;font:600 10.5px/1 Montserrat,sans-serif;letter-spacing:.04em;cursor:pointer}' +
      '.np-use{background:#5a1430;color:#f8e6cf;border-color:#5a1430}';
    document.head.appendChild(st);
  })();
  setInterval(function () { if (!document.hidden) livePoll(); }, 3500);
  /* Faster reveal while waiting for the partner's answer */
  setInterval(function () { if (!document.hidden && !LV.on && onScreen('g-write') && W && W.a && !W.b) pullAnswers(); }, 5000);

  /* Done screen keeps its own buttons; "Stay at the table" goes to Tonight. */
  window.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelector('#g-done button[onclick="goTable()"]'); if (b) b.textContent = 'See tonight\'s answers';
  });
})();
