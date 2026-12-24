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
    .then(function (j) { COUP.joined = !!j.joined; COUP.checked = true; return COUP.joined; })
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
function slotHTML(w) {
  var n = esc(nm(w)), ans = W[w];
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
  if (bothIn() && W.together) { tb.style.display = 'block'; tb.innerHTML = '<div class="eyebrow" style="color:var(--rose)">For the two of you</div><p class="sub" style="margin-top:8px;text-align:left">' + esc(W.together) + '</p>'; }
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
  return ensureCouple().then(function (c) {
    var o = { code: c.code, token: c.token, as: srv(w), name: nm(w), partnerName: nm(other(w)), date: W.d, cardId: W.id, deck: W.k,
      q: W.list ? W.list.join(' | ') : W.q };
    if (payload.image) o.image = payload.image; else o.text = payload.text;
    if (payload.stage) o.stage = payload.stage;
    return scgPost('coupleAnalyze', o);
  }).then(function (j) {
    busy[w] = false;
    W[w] = { text: j.text || payload.text || '', refl: j.reflection || '', flag: j.flag || '' };
    if (j.together) W.together = j.together;
    save(); renderWrite();
    if (bothIn()) { var el = document.getElementById('slotA'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
}
/* Pull the partner's answers (separate phones) and the shared reflection. */
function pullAnswers() {
  var c = scgCouple(); if (!c) return Promise.resolve();
  return scgGet('coupleAnswers?code=' + encodeURIComponent(c.code) + '&token=' + encodeURIComponent(c.token) + '&since=' + encodeURIComponent(daysAgo(2)))
    .then(function (j) {
      var changed = false;
      (j.list || []).forEach(function (r) {
        var e = findAns(r.cardId, r.date);
        if (!e) { e = { d: r.date, id: r.cardId, k: r.deck || 'closer', q: r.q, list: /^checkin-/.test(r.cardId) ? String(r.q).split(' | ') : null, a: null, b: null, together: '' }; G.ans = G.ans || []; G.ans.unshift(e); changed = true; }
        var w = loc(r.by);
        if (!e[w] || e[w].text !== r.text) { e[w] = { text: r.text, refl: r.reflection || '', flag: r.flag || '' }; changed = true; }
        if (r.together && e.together !== r.together) { e.together = r.together; changed = true; }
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
