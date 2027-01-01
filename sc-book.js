/* Marmaroph · Sacred Connection · Our Book
   A real book of your 30 nights: a leather cover with your names, a contents page, a title page
   for every night, one page per card with both answers in two inks, the reflection pressed like a
   flower, your reactions as stamps, a ribbon bookmark on every page, a "Things we learned" page
   with sticky notes, and pages that turn with a swipe or a tap. Bookmarks live in G.bm (synced). */
(function () {
  if (typeof G === 'undefined') return;
  var esc = window.esc || function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ic = function (n, s, c) { return window.SCV ? SCV.icon(n, s || 16, c) : ''; };
  var STAMP = { new: ['✦', 'New to us'], laugh: ['☺', 'We laughed'], love: ['♥', 'Loved it'], talk: ['❝', 'Talk more'] };
  var PAGES = [], AT = 0, OPEN = false;
  function nmA() { return G.a || 'You'; } function nmB() { return G.b || 'Partner'; }
  function fmt(d, o) { return new Date(d + 'T12:00:00').toLocaleDateString('en-US', o || { weekday: 'long', month: 'long', day: 'numeric' }); }
  function uniqBook() { var seen = {}; return (G.book || []).filter(function (b) { var k = String(b.t || '').trim().toLowerCase(); if (!k || seen[k]) return false; seen[k] = 1; return true; }); }
  function info(k) { var t = window.ntTInfo && ntTInfo(k); return t || { n: 'Tonight', ic: 'sparkle', c: '#e6b98f' }; }
  function sealedFor(x) { return (x.a && x.b && window.mrLocked && mrLocked(x)) || !(x.a && x.b); }
  function build() {
    var ans = (G.ans || []).filter(function (x) { return x.a || x.b; }).slice().sort(function (x, y) { return x.d < y.d ? -1 : x.d > y.d ? 1 : 0; });
    var nights = []; ans.forEach(function (x) { var n = nights[nights.length - 1]; if (!n || n.d !== x.d) nights.push(n = { d: x.d, cards: [] }); n.cards.push(x); });
    PAGES = [{ t: 'contents' }];
    nights.forEach(function (n, i) { PAGES.push({ t: 'night', n: n, no: i + 1 }); n.cards.forEach(function (x) { PAGES.push({ t: 'card', x: x, no: i + 1 }); }); });
    PAGES.push({ t: 'learned' }); PAGES.push({ t: 'end' });
    return nights;
  }
  function pid(p) { return p.t === 'card' ? 'c:' + p.x.d + ':' + p.x.id : p.t === 'night' ? 'n:' + p.n.d : p.t; }
  function marked(p) { return !!(G.bm && G.bm[pid(p)]); }

  function pageHTML(p, i) {
    var h = '', num = '<div class="bk-no">' + (i + 1) + '</div>';
    var rib = p.t === 'card' || p.t === 'night' ? '<button class="bk-rib' + (marked(p) ? ' on' : '') + '" onclick="event.stopPropagation();bkMark(' + i + ')" aria-label="Bookmark this page"><i></i></button>' : '';
    if (p.t === 'contents') {
      var ns = PAGES.map(function (q, k) { return q.t === 'night' ? '<button class="bk-toc" onclick="bkGo(' + k + ')"><b>Night ' + q.no + '</b><span>' + fmt(q.n.d, { month: 'short', day: 'numeric' }) + ' · ' + q.n.cards.length + ' card' + (q.n.cards.length > 1 ? 's' : '') + '</span><i></i><em>' + (k + 1) + '</em></button>' : ''; }).join('');
      var bms = PAGES.map(function (q, k) { return marked(q) ? '<button class="bk-toc bm" onclick="bkGo(' + k + ')"><b>🔖 ' + esc(q.t === 'card' ? q.x.q : 'Night ' + q.no) + '</b><i></i><em>' + (k + 1) + '</em></button>' : ''; }).join('');
      h = '<div class="bk-h">Contents</div>' + (ns || '<p class="bk-p">Your first night will be written here.</p>') +
        '<button class="bk-toc" onclick="bkGo(' + (PAGES.length - 2) + ')"><b>Things we learned</b><span>' + uniqBook().length + ' notes</span><i></i><em>' + (PAGES.length - 1) + '</em></button>' +
        (bms ? '<div class="bk-sub">Our bookmarks</div>' + bms : '<p class="bk-tip">Tap the ribbon on any page to keep it here.</p>');
    } else if (p.t === 'night') {
      var decks = {}; p.n.cards.forEach(function (x) { var t = info(x.k); decks[t.n] = t; });
      h = '<div class="bk-night"><div class="bk-orn">✦ ✦ ✦</div><div class="bk-ey">Night ' + p.no + '</div><div class="bk-big">' + fmt(p.n.d) + '</div>' +
        '<div class="bk-chips">' + Object.keys(decks).map(function (k) { return '<span style="border-color:' + decks[k].c + '">' + ic(decks[k].ic, 12, decks[k].c) + ' ' + esc(k) + '</span>'; }).join('') + '</div>' +
        '<p class="bk-p">' + p.n.cards.filter(function (x) { return x.a && x.b; }).length + ' of ' + p.n.cards.length + ' pages written by both of you</p><div class="bk-orn">❦</div></div>';
    } else if (p.t === 'card') {
      var x = p.x, t = info(x.k), R = (G.react || {})[x.id] || [];
      h = '<div class="bk-ey" style="color:' + t.c + '">' + ic(t.ic, 12, t.c) + ' ' + esc(t.n) + ' · night ' + p.no + '</div><div class="bk-q">' + esc(x.list ? x.list.join(' · ') : x.q) + '</div>';
      if (sealedFor(x)) {
        h += '<div class="bk-seal"><div class="bk-wax">♥</div><b>This page is still being written</b><span>' + (x.a ? esc(nmA()) + ' answered. ' + esc(nmB()) + '\'s words appear here once they answer too.' : esc(nmB()) + ' answered. Write yours and this page opens.') + '</span></div>';
      } else {
        h += '<div class="bk-ink a"><span>' + esc(nmA()) + '</span>' + esc(x.a.text) + '</div><div class="bk-ink b"><span>' + esc(nmB()) + '</span>' + esc(x.b.text) + '</div>';
        if (x.together) h += '<div class="bk-pressed"><i>❀</i>' + esc(x.together) + '</div>';
        if (R.length) h += '<div class="bk-stamps">' + R.map(function (k, j) { var s = STAMP[k]; return s ? '<span class="bk-stamp" style="--r:' + (j % 2 ? 6 : -7) + 'deg"><b>' + s[0] + '</b>' + s[1] + '</span>' : ''; }).join('') + '</div>';
      }
    } else if (p.t === 'learned') {
      var L = uniqBook();
      h = '<div class="bk-h">Things we learned</div>' + (L.length ? '<div class="bk-notes">' + L.map(function (b, j) { return '<div class="bk-sticky" style="--r:' + ((j % 3) - 1) * 3 + 'deg;--c:' + ['#fff3c4', '#fde0ea', '#e3f3ee'][j % 3] + '"><small>' + fmt(b.d, { month: 'short', day: 'numeric' }) + '</small>' + esc(b.t) + '</div>'; }).join('') + '</div>' : '<p class="bk-p">Nothing here yet.</p>') +
        '<div class="bk-add"><textarea id="bkNew" rows="2" placeholder="Something new you learned about each other..."></textarea><button onclick="bkAdd()">Add to our book ♥</button></div>';
    } else if (p.t === 'end') {
      var n = Math.min(30, (G.nights || []).length);
      h = '<div class="bk-night"><div class="bk-orn">❦</div><div class="bk-big" style="font-size:26px">To be continued…</div><p class="bk-p">' + n + ' of 30 nights written. On night 30, read it all back together, from the first page.</p><div class="bk-prog"><i style="width:' + Math.round(n / 30 * 100) + '%"></i></div></div>';
    }
    return '<div class="bk-page" data-i="' + i + '">' + rib + '<div class="bk-in">' + h + '</div>' + num + '</div>';
  }
  function coverHTML() {
    var n = Math.min(30, (G.nights || []).length), ini = function (s) { return esc(String(s || '?').trim().charAt(0).toUpperCase()); };
    return '<div class="bk-cover" onclick="bkOpen()"><div class="bk-spine"></div><div class="bk-frame"><div class="bk-mono">' + ini(nmA()) + '<i>♥</i>' + ini(nmB()) + '</div>' +
      '<div class="bk-ct">Our Book</div><div class="bk-cs">' + esc(nmA()) + ' &amp; ' + esc(nmB()) + '</div><div class="bk-cl"></div><div class="bk-cn">Sacred Connection · ' + n + ' of 30 nights</div></div><div class="bk-ribbon"></div>' +
      '<div class="bk-open">Tap to open</div></div>';
  }
  function css() {
    if (document.getElementById('bkCss')) return;
    var s = document.createElement('style'); s.id = 'bkCss';
    s.textContent = '#bookList{perspective:1600px}.bk-wrap{position:relative;margin:10px auto 0;max-width:420px}' +
      '.bk-cover{position:relative;height:520px;border-radius:6px 16px 16px 6px;cursor:pointer;background:radial-gradient(circle at 30% 20%,#7a1f48,#3d0a22 70%);box-shadow:inset 10px 0 18px rgba(0,0,0,.35),0 30px 60px rgba(0,0,0,.5),0 0 0 1px rgba(230,185,143,.25);transform-origin:left center;transition:transform 1s cubic-bezier(.6,.05,.3,1),opacity .4s .7s;animation:bkFloat 5s ease-in-out infinite}' +
      '@keyframes bkFloat{50%{transform:translateY(-6px) rotate(-.4deg)}}.bk-cover.opening{animation:none;transform:rotateY(-105deg);opacity:0}' +
      '.bk-cover:before{content:"";position:absolute;inset:0;border-radius:inherit;background:repeating-linear-gradient(115deg,rgba(255,255,255,.025) 0 2px,transparent 2px 5px);pointer-events:none}' +
      '.bk-spine{position:absolute;left:0;top:0;bottom:0;width:22px;border-radius:6px 0 0 6px;background:linear-gradient(90deg,#2a0616,#5a1436 60%,#3a0a20)}' +
      '.bk-frame{position:absolute;inset:26px 22px 26px 42px;border:1.5px solid rgba(230,185,143,.55);border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:inset 0 0 0 5px rgba(230,185,143,.12)}' +
      '.bk-mono{font-family:"Cormorant Garamond",serif;font-size:46px;color:#f3d9a4;display:flex;align-items:center;gap:6px;text-shadow:0 2px 0 rgba(0,0,0,.35)}.bk-mono i{font-style:normal;font-size:22px;color:#e89ab8;animation:bkBeat 1.8s ease-in-out infinite}@keyframes bkBeat{50%{transform:scale(1.3)}}' +
      '.bk-ct{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:44px;color:#f6e3c3;margin-top:18px;background:linear-gradient(180deg,#fff1d6,#d9a877);-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '.bk-cs{font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#e6b98f;margin-top:8px}.bk-cl{width:60px;height:1px;background:#e6b98f;margin:18px 0;opacity:.6}.bk-cn{font-size:10px;letter-spacing:.12em;color:rgba(243,217,164,.7)}' +
      '.bk-ribbon{position:absolute;right:46px;top:-4px;width:16px;height:120px;background:linear-gradient(90deg,#b8324f,#e05a78);clip-path:polygon(0 0,100% 0,100% 100%,50% 86%,0 100%);box-shadow:0 4px 8px rgba(0,0,0,.3)}' +
      '.bk-open{position:absolute;left:0;right:0;bottom:-34px;text-align:center;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#e6b98f;animation:bkBlink 2s ease-in-out infinite}@keyframes bkBlink{50%{opacity:.4}}' +
      '.bk-book{position:relative;height:540px;display:none}.bk-book.on{display:block;animation:bkIn .6s both}@keyframes bkIn{from{opacity:0;transform:scale(.96)}}' +
      '.bk-page{position:absolute;inset:0;border-radius:4px 14px 14px 4px;background:linear-gradient(90deg,#efe0c8 0,#fbf4e8 6%,#fdf8ef 60%,#f4e8d4 100%);box-shadow:0 22px 50px rgba(0,0,0,.45),inset 6px 0 14px rgba(120,80,40,.15);color:#3b1a28;overflow:hidden;transform-origin:left center;transition:transform .8s cubic-bezier(.5,.05,.3,1),opacity .8s;backface-visibility:hidden}' +
      '.bk-page:after{content:"";position:absolute;right:0;top:0;bottom:0;width:10px;background:repeating-linear-gradient(90deg,#e8d8bd 0 1px,#f8efe0 1px 3px);opacity:.8}' +
      '.bk-page.gone{transform:rotateY(-100deg);opacity:0;pointer-events:none}.bk-page.wait{transform:rotateY(0);opacity:0;pointer-events:none}.bk-page.cur{z-index:2}' +
      '.bk-in{position:absolute;inset:0;padding:34px 28px 46px 30px;overflow-y:auto}.bk-no{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:14px;color:#a0607a}' +
      '.bk-h{font-family:"Cormorant Garamond",serif;font-size:32px;text-align:center;margin-bottom:14px;color:#5a1436}.bk-sub{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#a0607a;font-weight:700;margin:18px 0 6px}' +
      '.bk-toc{display:flex;align-items:baseline;gap:8px;width:100%;padding:9px 0;border:none;background:none;font-family:inherit;text-align:left;cursor:pointer;color:#3b1a28}.bk-toc b{font-family:"Cormorant Garamond",serif;font-size:17px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62%}.bk-toc span{font-size:11px;color:#8a5a68;white-space:nowrap}.bk-toc i{flex:1;border-bottom:1px dotted rgba(90,20,54,.35);transform:translateY(-4px)}.bk-toc em{font-style:normal;font-family:"Cormorant Garamond",serif;color:#a0607a}' +
      '.bk-tip{font-size:11.5px;color:#8a5a68;margin-top:16px;text-align:center;font-style:italic}.bk-p{font-size:13px;line-height:1.6;color:#6b4553;text-align:center}' +
      '.bk-night{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}.bk-orn{color:#c9a06a;letter-spacing:.4em}.bk-ey{font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;color:#a0607a;font-weight:700;display:flex;align-items:center;gap:6px}.bk-night .bk-ey{justify-content:center}' +
      '.bk-big{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:34px;line-height:1.15;color:#5a1436}.bk-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.bk-chips span{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;border:1px solid;font-size:10.5px;color:#5a1436;background:rgba(255,255,255,.5)}' +
      '.bk-q{font-family:"Cormorant Garamond",serif;font-size:25px;line-height:1.25;color:#2a0f1c;margin:10px 0 16px}' +
      '.bk-ink{position:relative;padding:12px 14px 12px 16px;margin-bottom:10px;border-radius:4px;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:19px;line-height:1.45;background:repeating-linear-gradient(180deg,transparent 0 27px,rgba(160,96,122,.13) 27px 28px);animation:bkInk .8s both}.bk-ink span{display:block;font-family:inherit;font-style:normal;font-size:9px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;margin-bottom:2px}' +
      '.bk-ink.a{color:#7a4a12;border-left:3px solid #d6a46a}.bk-ink.a span{color:#b07a3a}.bk-ink.b{color:#8a1f45;border-left:3px solid #e07a9a;animation-delay:.2s}.bk-ink.b span{color:#c2416b}@keyframes bkInk{from{opacity:0;clip-path:inset(0 100% 0 0)}to{opacity:1;clip-path:inset(0 0 0 0)}}' +
      '.bk-pressed{position:relative;margin-top:14px;padding:12px 14px 12px 38px;border-radius:10px;background:rgba(232,154,184,.12);font-size:12.5px;line-height:1.55;color:#5a2a3c}.bk-pressed i{position:absolute;left:12px;top:10px;font-style:normal;font-size:18px;color:#c2416b}' +
      '.bk-stamps{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.bk-stamp{display:inline-flex;flex-direction:column;align-items:center;padding:6px 10px;border:2px dashed rgba(162,61,90,.55);border-radius:8px;color:#a23d5a;font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;transform:rotate(var(--r));animation:bkStamp .4s both}.bk-stamp b{font-size:18px;line-height:1}@keyframes bkStamp{from{transform:scale(2) rotate(var(--r));opacity:0}}' +
      '.bk-seal{margin-top:24px;padding:26px 18px;border:1.5px dashed rgba(160,96,122,.4);border-radius:12px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}.bk-seal b{font-family:"Cormorant Garamond",serif;font-size:20px;color:#5a1436}.bk-seal span{font-size:12px;color:#8a5a68;line-height:1.55}' +
      '.bk-wax{width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d2506f,#8e2444);color:#f8c9d5;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 4px 10px rgba(142,36,68,.4)}' +
      '.bk-rib{position:absolute;right:26px;top:-6px;z-index:3;width:30px;height:74px;border:none;background:none;cursor:pointer;padding:0}.bk-rib i{display:block;width:16px;height:46px;margin:0 auto;background:rgba(160,96,122,.25);clip-path:polygon(0 0,100% 0,100% 100%,50% 82%,0 100%);transition:height .35s cubic-bezier(.3,1.6,.5,1),background .3s}.bk-rib.on i{height:74px;background:linear-gradient(90deg,#b8324f,#e05a78)}' +
      '.bk-notes{display:grid;grid-template-columns:1fr 1fr;gap:12px}.bk-sticky{padding:12px 10px 14px;background:var(--c);transform:rotate(var(--r));box-shadow:0 6px 12px rgba(90,40,20,.15);font-family:"Cormorant Garamond",serif;font-style:italic;font-size:15.5px;line-height:1.35;color:#3b1a28;animation:bkIn .5s both}.bk-sticky small{display:block;font-family:inherit;font-style:normal;font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#a0607a;margin-bottom:4px}' +
      '.bk-add{margin-top:16px}.bk-add textarea{width:100%;box-sizing:border-box;border:1px solid rgba(160,96,122,.3);border-radius:10px;padding:10px;background:rgba(255,255,255,.6);font-family:"Cormorant Garamond",serif;font-size:16px;color:#3b1a28;resize:none}.bk-add button{margin-top:8px;width:100%;padding:11px;border:none;border-radius:10px;background:#5a1436;color:#f6e3c3;font-family:inherit;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;cursor:pointer}' +
      '.bk-prog{width:70%;height:6px;border-radius:6px;background:rgba(90,20,54,.12);overflow:hidden}.bk-prog i{display:block;height:100%;background:linear-gradient(90deg,#d6a46a,#e07a9a)}' +
      '.bk-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px}.bk-nav button{flex:none;width:46px;height:46px;border-radius:50%;border:1px solid rgba(230,185,143,.4);background:rgba(255,255,255,.05);color:#f3d9a4;font-size:18px;cursor:pointer}.bk-nav button:disabled{opacity:.3}' +
      '.bk-dots{flex:1;display:flex;align-items:center;justify-content:center;gap:4px;overflow:hidden}.bk-dots i{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.25);flex:none;transition:all .3s}.bk-dots i.on{width:16px;border-radius:5px;background:#e6b98f}.bk-dots i.m{background:#e05a78}' +
      '.bk-tools{display:flex;justify-content:center;gap:8px;margin-top:10px}.bk-tools button{padding:8px 14px;border-radius:99px;border:1px solid rgba(230,185,143,.35);background:none;color:#e6b98f;font-family:inherit;font-size:11px;cursor:pointer}';
    document.head.appendChild(s);
  }
  function paint() {
    var c = document.getElementById('bookList'); if (!c) return;
    var intro = c.parentNode && c.parentNode.querySelector('p.sub'); if (intro) intro.style.display = 'none';
    css(); build(); if (AT >= PAGES.length) AT = PAGES.length - 1;
    c.innerHTML = '<div class="bk-wrap">' + (OPEN ? '' : coverHTML()) + '<div class="bk-book' + (OPEN ? ' on' : '') + '" id="bkBook">' + PAGES.map(pageHTML).join('') + '</div>' +
      (OPEN ? '<div class="bk-nav"><button onclick="bkTurn(-1)" ' + (AT ? '' : 'disabled') + '>‹</button><div class="bk-dots">' + PAGES.map(function (p, i) { return '<i class="' + (i === AT ? 'on' : marked(p) ? 'm' : '') + '"></i>'; }).join('') + '</div><button onclick="bkTurn(1)" ' + (AT < PAGES.length - 1 ? '' : 'disabled') + '>›</button></div>' +
        '<div class="bk-tools"><button onclick="bkGo(0)">☰ Contents</button><button onclick="bkNextMark()">🔖 Next bookmark</button><button onclick="bkClose()">Close the book</button></div>' : '') + '</div>';
    place(false);
    var bk = document.getElementById('bkBook'); if (!bk) return;
    var x0 = null; bk.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    bk.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) bkTurn(dx < 0 ? 1 : -1); }, { passive: true });
  }
  function place() {
    document.querySelectorAll('#bkBook .bk-page').forEach(function (el) { var i = +el.getAttribute('data-i'); el.className = 'bk-page ' + (i < AT ? 'gone' : i === AT ? 'cur' : 'wait'); });
    document.querySelectorAll('.bk-dots i').forEach(function (d, i) { d.className = i === AT ? 'on' : marked(PAGES[i]) ? 'm' : ''; });
    var nav = document.querySelectorAll('.bk-nav button'); if (nav.length) { nav[0].disabled = !AT; nav[1].disabled = AT >= PAGES.length - 1; }
    var dots = document.querySelector('.bk-dots .on'); if (dots && dots.scrollIntoView) dots.parentNode.scrollLeft = dots.offsetLeft - 120;
  }
  window.bkOpen = function () { var cv = document.querySelector('.bk-cover'); if (cv) cv.classList.add('opening'); setTimeout(function () { OPEN = true; paint(); }, 650); };
  window.bkClose = function () { OPEN = false; AT = 0; paint(); };
  window.bkTurn = function (d) { var n = AT + d; if (n < 0 || n >= PAGES.length) return; AT = n; place(); try { if (navigator.vibrate) navigator.vibrate(6); } catch (e) {} };
  window.bkGo = function (i) { AT = Math.max(0, Math.min(PAGES.length - 1, i)); place(); };
  window.bkMark = function (i) { var k = pid(PAGES[i]); G.bm = G.bm || {}; if (G.bm[k]) delete G.bm[k]; else G.bm[k] = Date.now(); save(); var el = document.querySelector('.bk-page[data-i="' + i + '"] .bk-rib'); if (el) el.classList.toggle('on', !!G.bm[k]); place(); var cp = document.querySelector('.bk-page[data-i="0"] .bk-in'); if (cp) { var tmp = document.createElement('div'); tmp.innerHTML = pageHTML(PAGES[0], 0); cp.innerHTML = tmp.querySelector('.bk-in').innerHTML; } };
  window.bkNextMark = function () { for (var k = 1; k <= PAGES.length; k++) { var i = (AT + k) % PAGES.length; if (marked(PAGES[i])) { bkGo(i); return; } } window.ntToast && ntToast('No bookmarks yet. Tap the ribbon on a page ♥'); };
  window.bkAdd = function () { var t = (document.getElementById('bkNew') || {}).value; t = String(t || '').trim(); if (!t) return; G.book = G.book || []; if (!G.book.some(function (b) { return b.t === t; })) G.book.unshift({ d: today(), t: t }); save(); paint(); AT = PAGES.length - 2; place(); };
  window.renderBook = function () { paint(); };
})();
