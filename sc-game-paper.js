/* Sacred Connection · Pillow Game: paper answers, scan, AI reflection, partner sync.
   Loaded after the game's main script; it replaces the round and card functions. */
var SCG_API = 'https://www.marmaroph.com/_functions';
var W = null;          // tonight's card being answered: {id,k,q,list?, a:{text,refl}|null, b:..., together}
var scanSide = null;   // 'a' | 'b' while the camera is open
var busy = {};         // side -> true while reading
var errs = {};
var typing = {};
var pollT = null;

function scgCouple() { try { return JSON.parse(localStorage.getItem('sc_couple') || 'null'); } catch (e) { return null; } }
function scgPost(path, obj) {
  return fetch(SCG_API + '/' + path, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(obj) })
    .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || r.status); return j; }); });
}
function scgGet(path) {
  return fetch(SCG_API + '/' + path).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || r.status); return j; }); });
}
/* Local 'a' is always this phone's person; map to the server's roles. */
var COUP = { joined: false, checked: false };
function myRole() { var c = scgCouple(); return c && c.role === 'b' ? 'b' : 'a'; }
function srv(w) { var m = myRole(); return w === 'a' ? m : (m === 'a' ? 'b' : 'a'); }
function loc(r) { return r === myRole() ? 'a' : 'b'; }
function ensureCouple() {
  var c = scgCouple();
  if (c && c.code && c.token) return Promise.resolve(c);
  var mid = ''; try { var md = JSON.parse(localStorage.getItem('marmaroph_member') || 'null'); mid = (md && (md.memberId || md.id)) || ''; } catch (e) {}
  return scgPost('coupleCreate', { ownerName: G.a || 'Me', memberId: mid }).then(function (j) {
    var o = { code: j.code, token: j.token, role: 'a', myName: G.a };
    try { localStorage.setItem('sc_couple', JSON.stringify(o)); } catch (e) {}
    return o;
  });
}
function checkJoined() {
  var c = scgCouple(); if (!c) { COUP.joined = false; COUP.checked = true; return Promise.resolve(false); }
  return scgGet('coupleState?code=' + encodeURIComponent(c.code) + '&token=' + encodeURIComponent(c.token))
    .then(function (j) {
      COUP.joined = !!j.joined; COUP.checked = true;
      /* Names chosen on purpose win over the names this phone had */
      try {
        var na = j.nameAt || {}, r = j.role || c.role, o = r === 'a' ? 'b' : 'a';
        var mine = r === 'a' ? j.ownerName : j.partnerName, theirs = r === 'a' ? j.partnerName : j.ownerName, ch = false;
        if (na[r] && mine && (G.a !== mine || na[r] > (+localStorage.getItem('sc_name_at') || 0))) { G.a = mine; c.myName = mine; localStorage.setItem('sc_couple', JSON.stringify(c)); localStorage.setItem('sc_name_at', String(na[r])); ch = true; }
        if (na[o] && theirs && G.b !== theirs) { G.b = theirs; ch = true; }
        if (ch) save();
      } catch (e) {}
      return COUP.joined;
    })
    .catch(function () { COUP.checked = true; return COUP.joined; });
}
/* Can this phone scan for side w? Same phone for both until the partner joins with their own phone. */
function canScan(w) { return w === 'a' || !COUP.joined; }

/* ── round: one card a night, both write ── */
function turnInfo() { return { who: 'together' }; }
function isCheckinNight() { if (G.round && G.round.done) return false; return (nightsCount() + 1) % 7 === 0; }
function drawCheckin() {
  var set = Math.floor(nightsCount() / 7) % CHECKINS.length;
  cur = { k: 'checkin', i: set, q: 'Weekly check-in', list: CHECKINS[set], id: 'checkin-' + set };
  openCard();
}
var _goTable = goTable;
goTable = function () {
  _goTable();
  var done = G.round.done && !G.round.bonus;
  document.getElementById('turnWho').innerHTML = done ? 'See you tomorrow' : 'Tonight, <em>' + esc(G.a) + ' &amp; ' + esc(G.b) + '</em>';
  var sugg = G.lang && G.lang.b ? G.lang.b.p : null;
  document.getElementById('turnHint').innerHTML = done ? '' : (isCheckinNight() ? 'It\'s your weekly check-in night. Start with the candle card.' :
    'One card, two papers. ' + (sugg ? esc(G.b) + '\'s love language is <b style="color:var(--gold)">' + QDECKS[sugg].n + '</b>.' : 'Pick any deck.'));
  renderDecks(sugg);
  var dc = document.getElementById('doneToday'); if (dc) { var p = dc.querySelector('.sub'); if (p) p.textContent = 'Tonight\'s card is answered. Before you sleep, write your pillow note and slip it inside your partner\'s pillow.'; }
  partnerBanner();
};
function dotsFor(step) { var h = ''; for (var i = 0; i < 3; i++) h += '<span class="dot' + (i < step ? ' done' : (i === step ? ' on' : '')) + '"></span>'; return h; }
dotsHTML = function () { return dotsFor(G.round.done ? 3 : 0); };

var _openCard = openCard;
openCard = function () {
  _openCard();
  var d = deckInfo(cur.k);
  document.getElementById('turnDots2').innerHTML = dotsFor(0);
  document.getElementById('cardWho').innerHTML = '<em>' + esc(G.a) + ' &amp; ' + esc(G.b) + '</em>';
  var fq = document.getElementById('fQ');
  if (cur.list) { fq.innerHTML = '<div style="font-size:15px;line-height:1.45">' + cur.list.map(function (x, i) { return (i + 1) + '. ' + esc(x); }).join('<br><br>') + '</div>'; }
  document.getElementById('fFor').textContent = 'Both write · one paper each';
  document.getElementById('fNum').textContent = cur.k === 'checkin' ? 'weekly' : (cur.i + 1) + ' / ' + pool(cur.k).length;
  document.getElementById('fDeck').innerHTML = '<i style="background:' + d.c + '"></i><span style="color:#8a4a62">' + d.ic + ' ' + d.n + '</span>';
};

/* ── write & scan ── */
function findAns(id, date) { G.ans = G.ans || []; for (var i = 0; i < G.ans.length; i++) if (G.ans[i].id === id && G.ans[i].d === date) return G.ans[i]; return null; }
function toWrite() {
  var e = findAns(cur.id, today());
  if (!e) { e = { d: today(), id: cur.id, k: cur.k, q: cur.q, list: cur.list || null, a: null, b: null, together: '' }; G.ans = G.ans || []; G.ans.unshift(e); G.ans = G.ans.slice(0, 120); save(); }
  W = e; errs = {}; typing = {};
  show('g-write');
  var d = deckInfo(W.k);
  document.getElementById('wDeck').innerHTML = '<span style="color:' + d.c + '">' + d.ic + ' ' + esc(d.n) + '</span>';
  document.getElementById('wQ').innerHTML = W.list ? '<ol>' + W.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : esc(W.q);
  var r = document.getElementById('wRules');
  if (W.k === 'checkin') { r.style.display = 'block'; r.innerHTML = '<h4>Check-in agreements</h4><ul>' + CHECKIN_RULES.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  else r.style.display = 'none';
  renderWrite();
  checkJoined().then(function () { renderWrite(); pullAnswers(); });
  clearInterval(pollT); pollT = setInterval(function () { if (document.getElementById('g-write').classList.contains('on')) pullAnswers(); }, 9000);
}
function bothIn() { return !!(W && W.a && W.b); }
/* Apart: answer whenever you have time. Your partner's words stay sealed until you have BOTH finished
   every card of that night; then everything opens at once, with your results. */
function mrOn(day) { return !!(G.tm && G.tm.day === day && G.tm.m === 'own'); }
function mrProgress(day) {
  var list = null;
  try { if (day === today() && window.ntTonight) { var N = ntTonight(); if (N && N.list) list = N.list.map(function (q) { return q.id; }); } } catch (e) {}
  var L = (G.ans || []).filter(function (x) { return x.d === day; });
  if (!list) list = L.map(function (x) { return x.id; });
  var both = list.filter(function (id) { var e = findAns(id, day); return e && e.a && e.b; }).length;
  var mine = list.filter(function (id) { var e = findAns(id, day); return e && e.a; }).length;
  return { total: list.length, both: both, mine: mine, done: list.length > 0 && both === list.length };
}
function mrLocked(e) { if (!e || !(e.mr || mrOn(e.d))) return false; return !mrProgress(e.d).done; }
function mrSealHTML(w) {
  var P = mrProgress(W.d), pct = P.total ? Math.round(100 * P.both / P.total) : 0;
  return '<h4>' + esc(nm(w)) + '</h4><div class="mr-seal"><div class="mr-env">' +
    '<svg viewBox="0 0 120 84" width="86" height="60"><rect x="4" y="10" width="112" height="70" rx="7" fill="#f3e0cc"/><path d="M4 16 L60 52 L116 16" fill="none" stroke="#c99c78" stroke-width="2"/><path d="M4 14 Q4 10 8 10 L112 10 Q116 10 116 14 L60 50 Z" fill="#ead0b6" stroke="#c99c78" stroke-width="1.5"/><circle cx="60" cy="48" r="12" fill="#a23d5a"/><path d="M60 54s-6-3.6-7.6-7.3c-1.2-2.7.5-5.8 3.4-5.8 1.7 0 2.9 1 3.4 1.9h1.6c.5-.9 1.7-1.9 3.4-1.9 2.9 0 4.6 3.1 3.4 5.8C66 50.4 60 54 60 54z" fill="#f3c1cf"/></svg></div>' +
    '<b>Sealed until you both finish</b><span>' + esc(nm(w)) + ' answered. Everything opens, with your results, once you have both answered all ' + P.total + ' cards.</span>' +
    '<div class="mr-pg"><i style="width:' + pct + '%"></i></div><span style="font-size:10px">' + P.both + ' of ' + P.total + ' answered by both</span></div>';
}
function slotHTML(w) {
  var n = esc(nm(w)), ans = W[w];
  if (w === 'b' && ans && bothIn() && mrLocked(W)) return mrSealHTML(w);
  var h = '<h4>' + n + '</h4>';
  if (ans) {
    if (bothIn()) {
      h += '<div class="tx">' + esc(ans.text) + '</div>';
      if (ans.refl) h += '<div class="rf"><b>Reflection for ' + n + '</b>' + esc(ans.refl) + '</div>';
      if (ans.flag) h += '<div class="rf" style="color:#ffd2d2">' + esc(ans.flag) + '</div>';
    } else h += '<div class="st">✓ Scanned. Hidden until ' + esc(nm(other(w))) + ' scans too.</div>';
    return h;
  }
  if (busy[w]) return h + '<div class="st"><span class="spin"></span>Reading ' + n + '\'s handwriting...</div>';
  if (!canScan(w)) return h + '<div class="st" style="color:rgba(255,255,255,.55)">Waiting for ' + n + ' to scan on their phone...</div>';
  if (typing[w]) {
    h += '<textarea class="inp" id="type_' + w + '" rows="5" style="resize:vertical" placeholder="Type exactly what you wrote..."></textarea>' +
      '<div class="row" style="margin-top:8px"><button class="btn btn-p" onclick="sendTyped(\'' + w + '\')">Save my answer</button><button class="btn btn-g" onclick="typing.' + w + '=false;renderWrite()">Cancel</button></div>';
  } else {
    h += '<div class="row"><button class="btn btn-p" onclick="startScan(\'' + w + '\')">📷 &nbsp;Scan ' + n + '\'s paper</button><button class="btn btn-g" onclick="typing.' + w + '=true;renderWrite()">Type it</button></div>';
  }
  if (errs[w]) h += '<div class="err">' + esc(errs[w]) + '</div>';
  return h;
}
function renderWrite() {
  if (!W) return;
  document.getElementById('turnDots3').innerHTML = dotsFor(bothIn() ? 2 : 1);
  document.getElementById('slotA').innerHTML = slotHTML('a');
  document.getElementById('slotB').innerHTML = slotHTML('b');
  var tb = document.getElementById('togetherBox');
  if (bothIn() && W.together && !mrLocked(W)) { tb.style.display = 'block'; tb.innerHTML = '<div class="eyebrow" style="color:var(--rose)">For the two of you</div><p class="sub" style="margin-top:8px;text-align:left">' + esc(W.together) + '</p>'; }
  else tb.style.display = 'none';
  document.getElementById('wHow').style.display = bothIn() ? 'none' : 'block';
  document.getElementById('wDone').style.display = bothIn() ? 'block' : 'none';
}
function startScan(w) { scanSide = w; var i = document.getElementById('scanInput'); i.value = ''; i.click(); }
function shrinkImage(file) {
  return new Promise(function (res, rej) {
    var u = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var m = 1400, k = Math.min(1, m / Math.max(img.naturalWidth, img.naturalHeight));
      var c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', 0.8).split(',')[1]);
    };
    img.onerror = function () { URL.revokeObjectURL(u); rej(new Error('That photo could not be opened.')); };
    img.src = u;
  });
}
function onScan(inp) {
  var f = inp.files && inp.files[0], w = scanSide; if (!f || !w) return;
  busy[w] = true; errs[w] = ''; renderWrite();
  shrinkImage(f).then(function (b64) { return analyze(w, { image: b64 }); })
    .catch(function (e) { busy[w] = false; errs[w] = friendlyErr(e); renderWrite(); });
}
function sendTyped(w) {
  var t = (document.getElementById('type_' + w) || {}).value || ''; t = t.trim();
  if (!t) return;
  typing[w] = false; busy[w] = true; errs[w] = ''; renderWrite();
  analyze(w, { text: t }).catch(function (e) { busy[w] = false; errs[w] = friendlyErr(e); typing[w] = true; renderWrite(); });
}
function friendlyErr(e) {
  var m = String(e && e.message || e);
  if (/limit/i.test(m)) return 'You\'ve reached tonight\'s reading limit. Type your answer instead, or try tomorrow.';
  if (/unreadable|no text/i.test(m)) return 'I couldn\'t read that photo. Try again in good light, with the whole page in the frame.';
  return 'Couldn\'t read it right now. Check your connection and try again, or type it instead.';
}
function analyze(w, payload) {
  var card = W; /* the card this answer belongs to, even if they move on before the reply comes back */
  return ensureCouple().then(function (c) {
    var W = card;
    var o = { code: c.code, token: c.token, as: srv(w), name: nm(w), partnerName: nm(other(w)), date: W.d, cardId: W.id, deck: W.k,
      q: W.list ? W.list.join(' | ') : W.q };
    if (payload.image) o.image = payload.image; else o.text = payload.text;
    if (payload.stage) o.stage = payload.stage;
    if (mrOn(W.d) || W.mr) {
      o.mr = 1; o.off = new Date().getTimezoneOffset(); try { o.tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {} W.mr = 1;
      /* is this the last answer of the night for both of us? (the partner's answers are already here) */
      try { var P = mrProgress(W.d), oth = W[w === 'a' ? 'b' : 'a'], was = W[w]; if (!was && oth && P.both === P.total - 1) o.mrDone = 1; } catch (e) {}
    }
    return scgPost('coupleAnalyze', o);
  }).then(function (j) {
    if (W === card) busy[w] = false;
    card[w] = { text: j.text || payload.text || '', refl: j.reflection || '', flag: j.flag || '' };
    if (j.together) card.together = j.together;
    save();
    if (W !== card) return;
    renderWrite();
    if (bothIn()) { var el = document.getElementById('slotA'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
}
/* Pull the partner's answers (separate phones) and the shared reflection. */
function pullAnswers() {
  var c = scgCouple(); if (!c) return Promise.resolve();
  /* First pull on this phone takes the whole history (partner joined later, new phone); then the last 2 days */
  var fullKey = 'sc_ans_full_' + c.code, full = false; try { full = !!localStorage.getItem(fullKey); } catch (e) {}
  return scgGet('coupleAnswers?code=' + encodeURIComponent(c.code) + '&token=' + encodeURIComponent(c.token) + '&since=' + encodeURIComponent(full ? daysAgo(2) : '0000'))
    .then(function (j) {
      try { localStorage.setItem(fullKey, '1'); } catch (e) {}
      var changed = false;
      (j.list || []).forEach(function (r) {
        var e = findAns(r.cardId, r.date);
        if (!e) { e = { d: r.date, id: r.cardId, k: r.deck || 'closer', q: r.q, list: /^checkin-/.test(r.cardId) ? String(r.q).split(' | ') : null, a: null, b: null, together: '' }; G.ans = G.ans || []; G.ans.unshift(e); changed = true; }
        var w = loc(r.by);
        if (!e[w] || e[w].text !== r.text) { e[w] = { text: r.text, refl: r.reflection || '', flag: r.flag || '' }; changed = true; }
        if (r.together && e.together !== r.together) { e.together = r.together; changed = true; }
        if (r.mr && !e.mr) { e.mr = 1; changed = true; }
      });
      if (changed) { save(); if (W) { W = findAns(W.id, W.d) || W; renderWrite(); } }
      return j;
    }).catch(function () {});
}
function daysAgo(n) { var d = new Date(Date.now() - n * 864e5); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
/* On the table: the partner answered a card on their phone that this phone hasn't. */
function partnerBanner() {
  var g = document.getElementById('deckGrid'); if (!g || !scgCouple()) return;
  pullAnswers().then(function () {
    var e = (G.ans || []).filter(function (x) { return x.d === today() && x.b && !x.a; })[0];
    var old = document.getElementById('pBanner'); if (old) old.remove();
    if (!e) return;
    var b = document.createElement('button'); b.id = 'pBanner'; b.className = 'deck wide suggest'; b.style.setProperty('--c', '#e89ab8');
    b.innerHTML = '<span class="sg">WAITING FOR YOU</span><div class="ic">💌</div><div><div class="nm">' + esc(G.b) + ' answered a card</div><div class="ds">Write yours to open both answers</div></div>';
    b.onclick = function () { cur = { k: e.k, i: 0, q: e.q, list: e.list, id: e.id }; toWrite(); };
    g.style.display = 'grid'; g.insertBefore(b, g.firstChild);
  });
}
function finishWrite() {
  clearInterval(pollT); heart(); G.cards++;
  if (G.round.bonus) { G.round.bonus = false; save(); goTable(); return; }
  G.round.step = 3; G.round.done = true;
  if (G.nights.indexOf(today()) < 0) G.nights.push(today());
  save(); roundDone();
  var ds = document.getElementById('doneSub'), n = nightsCount();
  if (ds) ds.textContent = n >= 30 ? 'Thirty nights. Your constellation is complete.' : 'One card, two hearts, a new star. ' + (30 - n) + ' nights left to complete your constellation.';
  try { parent.postMessage({ type: 'scRoundDone', nights: n }, '*'); } catch (e) {}
}

/* ── book: answers + notes ── */
var _renderBook = renderBook;
renderBook = function () {
  _renderBook();
  var c = document.getElementById('bookList');
  var list = (G.ans || []).filter(function (x) { return x.a || x.b; });
  if (!list.length) return;
  var h = '<div class="eyebrow" style="margin-top:16px;color:var(--gold)">Your answers</div>';
  h += list.slice(0, 40).map(function (x) {
    var dt = new Date(x.d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    var both = x.a && x.b;
    var line = function (w) { var a = x[w]; if (!a) return '<div class="a"><i>' + esc(nm(w)) + ':</i> not yet</div>'; return '<div class="a"><i>' + esc(nm(w)) + ':</i> ' + (both ? esc(a.text) : 'hidden until you both answer') + '</div>'; };
    return '<div class="qa"><div class="nd">' + dt + (x.k === 'checkin' ? ' · weekly check-in' : '') + '</div><div class="q">' + esc(x.list ? x.list.join(' · ') : x.q) + '</div>' + line('a') + line('b') +
      (both && x.together ? '<div class="a" style="color:var(--rose)">' + esc(x.together) + '</div>' : '') + '</div>';
  }).join('');
  if (!G.book.length) c.innerHTML = h; else c.innerHTML += h;
};

/* ── Relationship stage ── */
var stIdx = 0, stAns = {}, stFrom = null;
function stageInfo() { return G.stage && STAGES[G.stage.l] ? STAGES[G.stage.l] : null; }
function livesTogether() { return G.stage && (G.stage.home === 'home' || G.stage.home === 'new'); }
function isLD() { return G.stage && G.stage.home === 'ld'; }
function startStage(from) {
  if (!from && window.parent && window.parent !== window) { try { window.parent.postMessage({ type: 'scNeedProfile' }, '*'); return; } catch (e) {} }
  stFrom = from || null; stIdx = 0; stAns = {};
  show('g-stage');
  document.getElementById('stResult').style.display = 'none';
  document.getElementById('stPick').style.display = '';
  document.getElementById('stTitle').textContent = from === 'update' ? 'Has your relationship moved?' : 'Where are you two now?';
  renderStageQ();
}
function renderStageQ() {
  var q = STAGE_QUIZ[stIdx];
  document.getElementById('stBar').style.width = (stIdx / STAGE_QUIZ.length * 100) + '%';
  document.getElementById('stNum').textContent = (stIdx + 1) + ' of ' + STAGE_QUIZ.length + ' · ' + q.q;
  var prev = G.stage && G.stage.ans ? G.stage.ans[q.k] : null;
  document.getElementById('stPick').innerHTML = q.o.map(function (o, i) {
    return '<button' + (prev === i ? ' class="on"' : '') + ' onclick="pickStage(' + i + ',this)">' + esc(o[0]) + '</button>';
  }).join('');
}
function pickStage(i, el) {
  el.classList.add('on'); stAns[STAGE_QUIZ[stIdx].k] = i;
  setTimeout(function () { stIdx++; if (stIdx < STAGE_QUIZ.length) renderStageQ(); else finishStage(); }, 220);
}
function finishStage() {
  var old = G.stage ? G.stage.l : 0;
  var r = stageOf(stAns);
  G.stage = { l: r.l, home: r.home, ans: r.ans, at: Date.now(), checkedAt: nightsCount() };
  if (!G.stageLog) G.stageLog = [];
  if (old !== r.l) G.stageLog.push({ l: r.l, d: today() });
  save();
  try { parent.postMessage({ type: 'scStage', stage: G.stage }, '*'); } catch (e) {}
  var S = STAGES[r.l];
  document.getElementById('stBar').style.width = '100%';
  document.getElementById('stNum').textContent = '';
  document.getElementById('stPick').style.display = 'none';
  var moved = old && old !== r.l, up = r.l > old;
  document.getElementById('stTitle').textContent = moved ? (up ? 'You\'ve grown into a new stage' : 'Your stage has changed') : (old ? 'Still in the same stage' : 'Your stage');
  document.getElementById('stSub').textContent = '';
  var dots = [1, 2, 3, 4].map(function (k) { var T = STAGES[k]; return '<div style="flex:1;text-align:center;opacity:' + (k === r.l ? 1 : .35) + '"><div style="font-size:' + (k === r.l ? 30 : 20) + 'px">' + T.ic + '</div><div style="font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;margin-top:4px;color:' + (k === r.l ? T.c : 'rgba(255,255,255,.6)') + '">' + T.n + '</div></div>'; }).join('');
  var box = document.getElementById('stResult'); box.style.display = 'block';
  box.innerHTML = '<div class="glass"><div style="display:flex;gap:4px;align-items:flex-end">' + dots + '</div></div>' +
    '<div class="glass"><div class="eyebrow" style="color:' + S.c + '">' + S.ic + ' ' + S.n + (isLD() ? ' · long distance' : '') + '</div><p class="sub" style="margin-top:8px;text-align:left">' + esc(S.about) + '</p>' +
    '<p class="sub" style="margin-top:8px;text-align:left;color:rgba(255,255,255,.55)">' + (moved ? 'New cards for this stage are now in your deck.' : 'Your deck now has ' + S.q.length + (isLD() ? ' + ' + STAGE_LD.length : '') + ' cards made for this stage.') + '</p></div>' +
    '<button class="btn btn-p" style="margin-top:14px" onclick="afterStage()">' + (stFrom ? 'Back to the table' : 'Continue') + '</button>';
  if (moved && up) heart();
}
function afterStage() { if (stFrom) { goTable(); tab('play'); } else nextProfileStep(); }
/* Ask for the stage before the love-language quiz. */
var _nextProfileStep = nextProfileStep;
nextProfileStep = function () { if (!G.stage) return startStage(); _nextProfileStep(); };
function stageDue() { return G.stage && (nightsCount() - (G.stage.checkedAt || 0)) >= 30; }

/* Stage deck + filter the other decks for stage and living situation. */
QDECKS.stage = { n: 'Our Stage', short: 'Our Stage', ic: '✨', c: '#f3d9a4', q: [] };
function stageCards() { var S = stageInfo(); if (!S) return []; return S.q.concat(isLD() ? STAGE_LD : []); }
function fits(k, i) {
  var f = CARD_FIT[k + '-' + i]; if (!f) return true;
  var l = G.stage ? G.stage.l : 2;
  if (f.min && l < f.min) return false;
  if (f.max && l > f.max) return false;
  if (f.home && !livesTogether()) return false;
  return true;
}
pool = function (k) {
  if (k === 'checkin') return CHECKINS;
  if (k === 'who') return WHO;
  if (k === 'stage') return stageCards();
  return QDECKS[k].q;
};
draw = function (k) {
  if (k === 'surprise') { var all = QKEYS.concat(['who', 'stage']); k = all[Math.floor(Math.random() * all.length)]; }
  var p = pool(k), used = G.used[k + (k === 'stage' ? (G.stage ? G.stage.l : '') : '')] || [];
  var opts = []; for (var i = 0; i < p.length; i++) if (used.indexOf(i) < 0 && fits(k, i)) opts.push(i);
  if (!opts.length) { used = []; for (i = 0; i < p.length; i++) if (fits(k, i)) opts.push(i); }
  var idx = opts[Math.floor(Math.random() * opts.length)]; used.push(idx);
  G.used[k + (k === 'stage' ? (G.stage ? G.stage.l : '') : '')] = used; save();
  var id = k === 'stage' ? 'stage' + (G.stage ? G.stage.l : 0) + '-' + idx : k + '-' + idx;
  cur = { k: k, i: idx, q: p[idx], id: id }; openCard();
};
deckInfo = function (k) {
  if (k === 'checkin') return { n: 'Weekly check-in', ic: '🕯️', c: '#f3d9a4' };
  if (k === 'who') return { n: 'Who You Are', ic: '🧭', c: '#c89be0' };
  if (k === 'stage') { var S = stageInfo() || { n: 'Our Stage', ic: '✨', c: '#f3d9a4' }; return { n: S.n, ic: S.ic, c: S.c }; }
  return QDECKS[k];
};
var _renderDecks = renderDecks;
renderDecks = function (sugg) {
  _renderDecks(sugg);
  var g = document.getElementById('deckGrid'), S = stageInfo(); if (!S) return;
  var b = document.createElement('button'); b.className = 'deck wide'; b.style.setProperty('--c', S.c);
  b.innerHTML = '<span class="sg">YOUR STAGE</span><div class="ic">' + S.ic + '</div><div><div class="nm">' + esc(S.n) + '</div><div class="ds">' + stageCards().length + ' cards for where you are now' + (isLD() ? ', and for long distance' : '') + '</div></div>';
  b.onclick = function () { draw('stage'); };
  var first = g.querySelector('.deck:not(.wide)'); g.insertBefore(b, first);
  if (stageDue()) {
    var r = document.createElement('button'); r.className = 'deck wide suggest'; r.style.setProperty('--c', '#9fd3c7');
    r.innerHTML = '<span class="sg">30 NIGHTS</span><div class="ic">🧭</div><div><div class="nm">Has anything changed?</div><div class="ds">Moved in, engaged, married? Update your stage</div></div>';
    r.onclick = function () { startStage('update'); };
    g.insertBefore(r, g.firstChild);
  }
};
/* Our map: stage card on top. */
var _renderMap = renderMap;
renderMap = function () {
  _renderMap();
  var S = stageInfo(), c = document.getElementById('mapContent'); if (!S || !c) return;
  var log = (G.stageLog || []).map(function (x) { return STAGES[x.l].ic + ' ' + STAGES[x.l].n + ' <span style="opacity:.5">' + new Date(x.d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) + '</span>'; }).join(' &nbsp;→&nbsp; ');
  c.insertAdjacentHTML('afterbegin', '<div class="map-card"><h3>' + S.ic + ' ' + esc(S.n) + (isLD() ? ' · long distance' : '') + '</h3><p class="map-p">' + esc(S.about) + '</p>' +
    (log ? '<div class="map-sec">Your path</div><p class="map-p">' + log + '</p>' : '') +
    '<button class="btn btn-g" style="margin-top:10px;font-size:10.5px;padding:10px" onclick="startStage(\'update\')">Our relationship changed: update our stage</button></div>');
};
/* Tell the AI the stage so reflections fit where they are. */
var _analyze = analyze;
analyze = function (w, payload) {
  var S = stageInfo();
  if (S) payload.stage = S.n + (isLD() ? ', long distance' : livesTogether() ? ', living together' : ', not living together') + ', ' + STAGE_QUIZ[2].o[G.stage.ans.bond][0].toLowerCase() + ', together ' + STAGE_QUIZ[0].o[G.stage.ans.time][0].toLowerCase();
  return _analyze(w, payload);
};

/* ── Our map: an illustrated sea chart of the relationship ── */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.rmap{position:relative;margin:14px -4px 0;border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45)}' +
    '.rmap svg{display:block;width:100%;height:auto}' +
    '.rmap .isl{cursor:pointer;transition:opacity .4s}' +
    '.rmap .wave{animation:rmWave 6s ease-in-out infinite}' +
    '.rmap .wave.w2{animation-delay:-2s}.rmap .wave.w3{animation-delay:-4s}' +
    '@keyframes rmWave{0%,100%{transform:translateX(0);opacity:.35}50%{transform:translateX(6px);opacity:.7}}' +
    '.rmap .route{stroke-dasharray:3 7;animation:rmRoute 2.4s linear infinite}' +
    '@keyframes rmRoute{to{stroke-dashoffset:-20}}' +
    '.rmap .comp{transform-origin:62px 72px;animation:rmSpin 80s linear infinite}' +
    '@keyframes rmSpin{to{transform:rotate(360deg)}}' +
    '.rmap .needle{transform-origin:62px 72px;animation:rmNeedle 5s ease-in-out infinite}' +
    '@keyframes rmNeedle{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}' +
    '.rmap .pin{animation:rmPin 1.8s ease-in-out infinite}' +
    '@keyframes rmPin{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}' +
    '.rmap .glow{animation:rmGlow 3s ease-in-out infinite}' +
    '@keyframes rmGlow{0%,100%{opacity:.35}50%{opacity:.8}}' +
    '.rmap .tw{animation:rmTw 2.6s ease-in-out infinite}' +
    '@keyframes rmTw{0%,100%{opacity:.15}50%{opacity:.9}}' +
    '.rmap .fog{animation:rmFog 9s ease-in-out infinite}' +
    '@keyframes rmFog{0%,100%{transform:translateX(-4px);opacity:.55}50%{transform:translateX(5px);opacity:.8}}' +
    '.rmap-info{margin-top:10px;border:1px solid rgba(230,185,143,.25);border-radius:14px;padding:14px 16px;background:rgba(230,185,143,.05)}' +
    '.rmap-info h4{margin:0;font-family:"Cormorant Garamond",serif;font-weight:500;font-size:19px;color:#fff}' +
    '.rmap-info .k{font-size:9px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;margin-top:2px}' +
    '.rmap-info p{font-size:12.5px;line-height:1.6;color:rgba(255,255,255,.72);margin:8px 0 0}' +
    '.rmap-legend{display:flex;justify-content:center;gap:14px;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-top:10px}' +
    '.rmap-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:0}' +
    '.terr-title{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:22px;color:#fff;text-align:center;margin:22px 0 2px}' +
    '@media (prefers-reduced-motion:reduce){.rmap *{animation:none!important}}';
  document.head.appendChild(css);
})();

var RM = {
  pos: { 1: [84, 418], 2: [262, 330], 3: [96, 226], 4: [262, 112] },
  size: { 1: 34, 2: 40, 3: 46, 4: 54 },
  seg: { 1: 'M84 418', 2: 'C150 440 230 400 262 330', 3: 'C292 262 150 290 96 226', 4: 'C50 170 200 160 262 112' }
};
function rmRand(seed) { var x = seed * 9301 + 49297; return function () { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
function rmBlob(cx, cy, r, seed, k) {
  var rnd = rmRand(seed), n = 16, pts = [];
  for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, rr = r * (0.78 + rnd() * 0.34) * k; pts.push([cx + Math.cos(a) * rr * 1.18, cy + Math.sin(a) * rr * 0.82]); }
  var d = 'M' + ((pts[0][0] + pts[n - 1][0]) / 2).toFixed(1) + ' ' + ((pts[0][1] + pts[n - 1][1]) / 2).toFixed(1);
  for (i = 0; i < n; i++) { var p = pts[i], q = pts[(i + 1) % n]; d += 'Q' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' ' + ((p[0] + q[0]) / 2).toFixed(1) + ' ' + ((p[1] + q[1]) / 2).toFixed(1); }
  return d + 'Z';
}
function rmIcon(l, x, y, col) {
  var s = 'fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  if (l === 1) return '<path ' + s + ' d="M' + x + ' ' + (y - 13) + 'L' + (x + 3.5) + ' ' + (y - 3.5) + 'L' + (x + 13) + ' ' + y + 'L' + (x + 3.5) + ' ' + (y + 3.5) + 'L' + x + ' ' + (y + 13) + 'L' + (x - 3.5) + ' ' + (y + 3.5) + 'L' + (x - 13) + ' ' + y + 'L' + (x - 3.5) + ' ' + (y - 3.5) + 'Z"/>';
  if (l === 2) return '<path ' + s + ' d="M' + x + ' ' + (y + 12) + 'V' + (y - 2) + 'M' + x + ' ' + (y + 2) + 'C' + (x - 2) + ' ' + (y - 8) + ' ' + (x - 12) + ' ' + (y - 8) + ' ' + (x - 13) + ' ' + (y - 2) + 'C' + (x - 8) + ' ' + (y + 2) + ' ' + (x - 2) + ' ' + (y + 2) + ' ' + x + ' ' + (y + 2) + 'M' + x + ' ' + (y - 2) + 'C' + (x + 2) + ' ' + (y - 12) + ' ' + (x + 12) + ' ' + (y - 13) + ' ' + (x + 14) + ' ' + (y - 7) + 'C' + (x + 10) + ' ' + (y - 2) + ' ' + (x + 3) + ' ' + (y - 1) + ' ' + x + ' ' + (y - 2) + '"/>';
  if (l === 3) return '<path ' + s + ' d="M' + (x - 13) + ' ' + (y - 1) + 'L' + x + ' ' + (y - 12) + 'L' + (x + 13) + ' ' + (y - 1) + 'M' + (x - 10) + ' ' + (y - 3) + 'V' + (y + 11) + 'H' + (x + 10) + 'V' + (y - 3) + 'M' + (x - 3) + ' ' + (y + 11) + 'V' + (y + 4) + 'H' + (x + 3) + 'V' + (y + 11) + '"/><path fill="' + col + '" d="M' + x + ' ' + (y - 4) + 'c-1.6-1.8-4.4-.6-3.6 1.4c.5 1.2 2.4 2.4 3.6 3.2c1.2-.8 3.1-2 3.6-3.2c.8-2-2-3.2-3.6-1.4z"/>';
  return '<path ' + s + ' d="M' + x + ' ' + (y + 14) + 'V' + (y - 1) + 'M' + x + ' ' + (y + 5) + 'L' + (x - 6) + ' ' + y + 'M' + x + ' ' + (y + 2) + 'L' + (x + 6) + ' ' + (y - 3) + 'M' + (x - 6) + ' ' + (y + 14) + 'Q' + x + ' ' + (y + 10) + ' ' + (x + 6) + ' ' + (y + 14) + '"/><path ' + s + ' d="' + rmBlob(x, y - 9, 10, 7, 1) + '"/>';
}
function mapSVG() {
  var cur = G.stage ? G.stage.l : 1, ld = isLD(), visited = {};
  (G.stageLog || []).forEach(function (x) { visited[x.l] = x.d; });
  for (var v = 1; v <= cur; v++) if (!visited[v]) visited[v] = v === cur ? today() : '';
  var gold = '#e6b98f', ink = 'rgba(230,185,143,', h = '';
  h += '<svg viewBox="0 0 360 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of your relationship">';
  h += '<defs><radialGradient id="rmSea" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#4a1236"/><stop offset=".6" stop-color="#2c0a20"/><stop offset="1" stop-color="#16060f"/></radialGradient>' +
    '<radialGradient id="rmLand" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#6a2a48"/><stop offset="1" stop-color="#3d1029"/></radialGradient>' +
    '<radialGradient id="rmHere" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f3d9a4" stop-opacity=".55"/><stop offset="1" stop-color="#f3d9a4" stop-opacity="0"/></radialGradient>' +
    '<filter id="rmGrain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .9  0 0 0 0 .72  0 0 0 0 .56  0 0 0 .07 0"/></filter>' +
    '<path id="rmFull" d="' + RM.seg[1] + RM.seg[2] + RM.seg[3] + RM.seg[4] + '"/></defs>';
  h += '<rect width="360" height="520" fill="url(#rmSea)"/><rect width="360" height="520" filter="url(#rmGrain)"/>';
  // grid lines like a sea chart
  for (var gx = 30; gx < 360; gx += 60) h += '<line x1="' + gx + '" y1="14" x2="' + gx + '" y2="506" stroke="' + ink + '.07)" stroke-width=".6"/>';
  for (var gy = 40; gy < 520; gy += 60) h += '<line x1="14" y1="' + gy + '" x2="346" y2="' + gy + '" stroke="' + ink + '.07)" stroke-width=".6"/>';
  // rhumb lines from the compass
  for (var a = 0; a < 16; a++) { var an = a / 16 * Math.PI * 2; h += '<line x1="62" y1="72" x2="' + (62 + Math.cos(an) * 420).toFixed(0) + '" y2="' + (72 + Math.sin(an) * 420).toFixed(0) + '" stroke="' + ink + '.05)" stroke-width=".6"/>'; }
  // whale
  h += '<image href="img/deco-whale-gold.png" x="196" y="404" width="118" height="70" opacity=".35" preserveAspectRatio="xMidYMid meet"/>';
  // waves
  [[40, 300], [200, 230], [300, 420], [150, 140], [230, 470], [30, 490], [310, 200]].forEach(function (w, i) {
    h += '<path class="wave w' + (i % 3 + 1) + '" d="M' + w[0] + ' ' + w[1] + 'q5 -4 10 0t10 0t10 0" fill="none" stroke="' + ink + '.5)" stroke-width="1" stroke-linecap="round"/>';
  });
  // stars
  [[300, 40], [330, 70], [180, 34], [26, 150], [340, 300], [20, 380], [150, 500], [210, 80]].forEach(function (s, i) {
    h += '<circle class="tw" style="animation-delay:' + (-i * .7) + 's" cx="' + s[0] + '" cy="' + s[1] + '" r="' + (i % 3 ? 1 : 1.6) + '" fill="#fff"/>';
  });
  // route: travelled part solid-dashed gold, future part faint
  var done = RM.seg[1], fut = 'M' + RM.pos[cur][0] + ' ' + RM.pos[cur][1];
  for (var s = 2; s <= 4; s++) { if (s <= cur) done += RM.seg[s]; else fut += RM.seg[s]; }
  h += '<path d="' + fut + '" fill="none" stroke="' + ink + '.22)" stroke-width="1.4" stroke-dasharray="2 6" stroke-linecap="round"/>';
  if (cur > 1) h += '<path class="route" d="' + done + '" fill="none" stroke="' + gold + '" stroke-width="1.8" stroke-linecap="round"/>';
  if (ld) h += '<text x="178" y="378" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="11" fill="' + ink + '.55)">~ the sea between you ~</text>';
  // islands
  [1, 2, 3, 4].forEach(function (l) {
    var S = STAGES[l], p = RM.pos[l], r = RM.size[l], isCur = l === cur, past = l < cur, fut2 = l > cur;
    var col = fut2 ? ink + '.45)' : S.c;
    h += '<g class="isl" onclick="rmShow(' + l + ')" opacity="' + (fut2 ? .55 : 1) + '">';
    if (isCur) h += '<circle class="glow" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r * 1.9) + '" fill="url(#rmHere)"/>';
    h += '<path d="' + rmBlob(p[0], p[1], r, l * 3, 1.42) + '" fill="none" stroke="' + ink + '.18)" stroke-width=".8" stroke-dasharray="1.5 3"/>';
    h += '<path d="' + rmBlob(p[0], p[1], r, l * 3, 1.2) + '" fill="none" stroke="' + ink + '.3)" stroke-width=".8"/>';
    h += '<path d="' + rmBlob(p[0], p[1], r, l * 3, 1) + '" fill="url(#rmLand)" stroke="' + (fut2 ? ink + '.35)' : gold) + '" stroke-width="1.4"/>';
    h += rmIcon(l, p[0], p[1] - 4, col);
    var ty = l === 1 || l === 3 ? p[1] + r + 22 : p[1] + r + 22;
    h += '<text x="' + p[0] + '" y="' + ty + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="17" fill="' + (fut2 ? 'rgba(255,255,255,.5)' : '#fff') + '">' + S.n + '</text>';
    var sub = isCur ? 'you are here' : past ? (visited[l] ? 'visited · ' + new Date(visited[l] + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'visited') : 'uncharted';
    h += '<text x="' + p[0] + '" y="' + (ty + 13) + '" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="7.5" letter-spacing="1.6" fill="' + (isCur ? gold : 'rgba(255,255,255,.4)') + '">' + sub.toUpperCase() + '</text>';
    if (fut2) h += '<g class="fog"><ellipse cx="' + (p[0] - 8) + '" cy="' + (p[1] + 6) + '" rx="' + (r * 1.3) + '" ry="' + (r * .42) + '" fill="#2c0a20" opacity=".55"/><ellipse cx="' + (p[0] + 14) + '" cy="' + (p[1] - 10) + '" rx="' + r + '" ry="' + (r * .3) + '" fill="#2c0a20" opacity=".45"/></g>';
    h += '</g>';
  });
  // boat sailing to where you are
  var pc = RM.pos[cur];
  h += '<g transform="translate(' + (cur === 1 ? 0 : 36) + ' 18)"><g id="rmBoat"><g transform="translate(-9 -14)"><path d="M1 12h16l-3 5H4z" fill="#f3d9a4"/><path d="M9 0v11M9 1l7 9H9z" fill="none" stroke="#f3d9a4" stroke-width="1.2" stroke-linejoin="round"/><path d="M9 1L3 10h6" fill="rgba(243,217,164,.55)"/></g>' +
    (cur > 1 ? '<animateMotion dur="' + (2 + cur) + 's" fill="freeze" path="' + done + '" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .25 1"/>' : '') + '</g></g>';
  if (cur === 1) h = h.replace('<g id="rmBoat">', '<g id="rmBoat" transform="translate(' + (pc[0] + 44) + ' ' + (pc[1] + 6) + ')">');
  // pin
  h += '<g class="pin"><path d="M' + pc[0] + ' ' + (pc[1] - RM.size[cur] - 4) + 'c-7-9-11-13-11-19a11 11 0 0 1 22 0c0 6-4 10-11 19z" fill="#e89ab8" stroke="#fff" stroke-width="1.2"/><circle cx="' + pc[0] + '" cy="' + (pc[1] - RM.size[cur] - 23) + '" r="4" fill="#fff"/></g>';
  // compass rose
  h += '<g class="comp"><circle cx="62" cy="72" r="34" fill="none" stroke="' + ink + '.45)" stroke-width=".8"/><circle cx="62" cy="72" r="28" fill="none" stroke="' + ink + '.25)" stroke-width=".6" stroke-dasharray="1 3"/>';
  for (a = 0; a < 8; a++) { var r1 = a % 2 ? 16 : 30, an2 = a / 8 * Math.PI * 2 - Math.PI / 2, ax = 62 + Math.cos(an2) * r1, ay = 72 + Math.sin(an2) * r1, lx = 62 + Math.cos(an2 + .35) * 6, ly = 72 + Math.sin(an2 + .35) * 6, rx = 62 + Math.cos(an2 - .35) * 6, ry = 72 + Math.sin(an2 - .35) * 6;
    h += '<path d="M' + lx.toFixed(1) + ' ' + ly.toFixed(1) + 'L' + ax.toFixed(1) + ' ' + ay.toFixed(1) + 'L' + rx.toFixed(1) + ' ' + ry.toFixed(1) + 'Z" fill="' + (a % 2 ? ink + '.4)' : gold) + '"/>'; }
  h += '</g><g class="needle"><path d="M62 50L65 72L62 76L59 72Z" fill="#e89ab8"/></g>';
  h += '<text x="62" y="31" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="11" fill="' + gold + '">N</text>';
  // cartouche
  h += '<g><rect x="132" y="22" width="206" height="44" rx="6" fill="rgba(22,6,15,.55)" stroke="' + ink + '.5)" stroke-width=".8"/><rect x="136" y="26" width="198" height="36" rx="4" fill="none" stroke="' + ink + '.25)" stroke-width=".6"/>' +
    '<text x="235" y="42" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="7" letter-spacing="2.2" fill="' + ink + '.75)">THE MAP OF</text>' +
    '<text x="235" y="57" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="15" fill="#fff">' + esc(G.a) + ' &amp; ' + esc(G.b) + '</text></g>';
  // frame
  h += '<rect x="7" y="7" width="346" height="506" rx="12" fill="none" stroke="' + ink + '.55)" stroke-width="1"/><rect x="12" y="12" width="336" height="496" rx="9" fill="none" stroke="' + ink + '.22)" stroke-width=".6"/>';
  [[12, 12], [348, 12], [12, 508], [348, 508]].forEach(function (c) { h += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="3" fill="' + gold + '"/>'; });
  // scale bar = nights together
  var n = nightsCount();
  h += '<g transform="translate(238 486)"><text x="0" y="-6" font-family="Montserrat,sans-serif" font-size="6.5" letter-spacing="1.4" fill="' + ink + '.6)">' + n + ' NIGHT' + (n === 1 ? '' : 'S') + ' TOGETHER</text>';
  for (var b = 0; b < 6; b++) h += '<rect x="' + b * 14 + '" y="0" width="14" height="3" fill="' + (b % 2 ? 'none' : gold) + '" stroke="' + gold + '" stroke-width=".5" opacity="' + (b < Math.ceil(Math.min(n, 30) / 5) ? 1 : .35) + '"/>';
  h += '</g></svg>';
  return h;
}
function rmShow(l) {
  var S = STAGES[l], cur = G.stage ? G.stage.l : 1, box = document.getElementById('rmInfo'); if (!box) return;
  var tag = l === cur ? 'You are here' : l < cur ? 'Already sailed' : 'Still ahead';
  box.innerHTML = '<h4>' + S.ic + ' ' + esc(S.n) + '</h4><div class="k" style="color:' + S.c + '">' + tag + '</div><p>' + esc(S.about) + '</p>' +
    (l === cur ? '<p style="color:rgba(255,255,255,.5)">' + stageCards().length + ' cards in your stage deck.</p>' : l > cur ? '<p style="color:rgba(255,255,255,.5)">This island opens when your relationship moves here. Update your stage when it does.</p>' : '');
}
renderMap = function () {
  _renderMap();
  var c = document.getElementById('mapContent'); if (!c || !G.stage) return;
  c.insertAdjacentHTML('afterbegin',
    '<div class="rmap">' + mapSVG() + '</div>' +
    '<div class="rmap-legend"><span><i style="background:#e89ab8"></i>You are here</span><span><i style="background:#e6b98f"></i>Sailed</span><span><i style="background:rgba(230,185,143,.3)"></i>Uncharted</span></div>' +
    '<div class="rmap-info" id="rmInfo"></div>' +
    '<button class="btn btn-g" style="margin-top:10px;font-size:10.5px;padding:10px" onclick="startStage(\'update\')">Our relationship changed: update our stage</button>' +
    '<div class="terr-title">Your two territories</div><p class="small" style="margin-top:0">How each of you loves, and what each of you needs.</p>');
  rmShow(G.stage.l);
};

/* ── Charts and icons in the game ── */
if (window.SCV) {
  SCV.css();
  var _rm2 = renderMap;
  renderMap = function () {
    _rm2();
    var c = document.getElementById('mapContent'); if (!c) return;
    var t = c.querySelector('.terr-title'); if (!t) return;
    var sa = SCV.langShape(G.lang && G.lang.a), sb = SCV.langShape(G.lang && G.lang.b);
    var h = '<div class="scv-card" style="margin:12px 0 0"><div class="scv-h">' + SCV.icon('heart', 16) + 'Love languages</div><div class="scv-sub">Where your shapes overlap, love lands easily. Where they don\'t, that\'s what to learn. Tap a name to show or hide it.</div>' +
      (sa || sb ? SCV.radar(sa, sb, esc(G.a), esc(G.b), 'gmR') : '<p class="scv-sub">Take the quiz to see your shapes.</p>') + '</div>' +
      '<div class="scv-card" style="margin:12px 0 0"><div class="scv-h">' + SCV.icon('compass', 16) + 'Enneagram wheel</div>' +
      SCV.ennea(G.ennea && G.ennea.a, G.ennea && G.ennea.b, esc(G.a), esc(G.b), 'gmTip') + '<div class="scv-tip" id="gmTip">Tap any number to read about that type.</div></div>';
    t.insertAdjacentHTML('afterend', h);
  };
  var _tab2 = tab;
  tab = function (k) {
    _tab2(k);
    if (k === 'stars') {
      var w = document.getElementById('t-stars'); var old = document.getElementById('gmLine'); if (old) old.remove();
      w.insertAdjacentHTML('afterbegin', '<div class="scv-card" id="gmLine" style="margin:14px 0 0"><div class="scv-h">' + SCV.icon('moon', 16) + 'Nights on the pillows</div><div class="scv-t">' + nightsCount() + ' nights · ' + streak() + ' in a row</div>' + SCV.nightsLine(G.nights) + '</div>');
    }
    if (k === 'book') {
      var b = document.getElementById('bookList'), cnt = {}, lab = {}, col = {};
      (G.ans || []).forEach(function (x) { if (x.a || x.b) { var d = deckInfo(x.k) || {}; cnt[x.k] = (cnt[x.k] || 0) + 1; lab[x.k] = d.n || x.k; col[x.k] = d.c; } });
      var dn = SCV.donut(cnt, lab, col, 'CARDS');
      if (dn && b) b.insertAdjacentHTML('afterbegin', '<div class="scv-card" style="margin:14px 0 0"><div class="scv-h">' + SCV.icon('book', 16) + 'What you talk about</div><div class="scv-sub" style="margin-bottom:8px">The decks your answers came from.</div>' + dn + '</div>');
    }
  };
}
/* Badges with line icons; the game's main deck emoji too */
if (window.SCV) {
  var BICO = { '🕯': 'candle', '💬': 'words', '🧭': 'compass', '🔥': 'flame', '📖': 'book', '🗝': 'key', '💞': 'pillows', '✦': 'star' };
  var _rb = renderBadges;
  renderBadges = function () {
    _rb();
    document.querySelectorAll('#badgeRow .bi').forEach(function (e) { var k = BICO[e.textContent.trim()]; var off = e.parentNode.classList.contains('off'); if (k) e.innerHTML = SCV.icon(k, 24, off ? 'rgba(255,255,255,.35)' : '#f3d9a4'); });
  };
  var DICO = { words: 'words', time: 'time', gifts: 'gifts', service: 'service', touch: 'touch', closer: 'closer', keys: 'key', who: 'compass', stage: 'sparkle', stage1: 'sparkle', stage2: 'sprout', stage3: 'home', stage4: 'tree', checkin: 'candle', surprise: 'sparkle' };
  var _rd2 = renderDecks;
  renderDecks = function (sugg) {
    _rd2(sugg);
    document.querySelectorAll('#deckGrid .deck').forEach(function (d) {
      var m = (d.getAttribute('onclick') || '').match(/draw(?:Checkin)?\('?(\w*)'?\)/); var k = m ? (m[1] || 'checkin') : (d.id === 'pBanner' ? 'note' : 'stage');
      if (/drawCheckin/.test(d.getAttribute('onclick') || '')) k = 'checkin';
      if (k === 'stage' && G.stage) k = 'stage' + G.stage.l;
      var ic = d.querySelector('.ic'); if (ic && DICO[k]) ic.innerHTML = SCV.icon(DICO[k], 24, getComputedStyle(d).getPropertyValue('--c').trim() || '#e6b98f');
    });
  };
}

/* Opened from the ritual's profile (?profile=lang): run only the love-language quiz, then hand back. */
(function () {
  var mode = /[?&]profile=lang\b/.test(location.search);
  if (!mode) return;
  var _n = nextProfileStep;
  nextProfileStep = function () {
    var L = linked();
    if (!G.a || !G.b) return _n();
    if (!G.lang.a && !G.skipA) return startQuiz('a');
    if (!L && !G.lang.b && !G.skipB) return startQuiz('b');
    try { parent.postMessage({ type: 'scLangDone', lang: G.lang }, '*'); } catch (e) {}
  };
  if (G.lang && G.lang.a) { G.lang.a = null; G.skipA = false; }
  if (G.lang && G.lang.b && !linked()) { G.lang.b = null; G.skipB = false; }
})();
