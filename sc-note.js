/* Marmaroph · Sacred Connection · the pillow note
   A note one partner leaves at night opens on the other's phone at 7:00 the next morning:
   sealed envelope card (wiggles, glows) → tap → the wax seal breaks, hearts pop, the paper rises
   and the words type themselves. Used by the Pillow Game, the ritual's main page and the dashboard.
   State comes from coupleState (inbox, waiting, waitingAt); "opened" is kept in sc_note_open,
   which the account backup syncs across devices. */
(function () {
  var API = 'https://www.marmaroph.com/_functions';
  var ENV = '<svg viewBox="0 0 120 84" width="92" height="64"><rect x="4" y="10" width="112" height="70" rx="7" fill="#f3e0cc"/><path d="M4 16 L60 52 L116 16" fill="none" stroke="#c99c78" stroke-width="2"/><path d="M4 14 Q4 10 8 10 L112 10 Q116 10 116 14 L60 50 Z" fill="#ead0b6" stroke="#c99c78" stroke-width="1.5"/><g class="seal"><circle cx="60" cy="48" r="12" fill="#a23d5a"/><path d="M60 54s-6-3.6-7.6-7.3c-1.2-2.7.5-5.8 3.4-5.8 1.7 0 2.9 1 3.4 1.9h1.6c.5-.9 1.7-1.9 3.4-1.9 2.9 0 4.6 3.1 3.4 5.8C66 50.4 60 54 60 54z" fill="#f3c1cf"/></g></svg>';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function couple() { try { return JSON.parse(localStorage.getItem('sc_couple') || 'null'); } catch (e) { return null; } }
  function opened() { try { return JSON.parse(localStorage.getItem('sc_note_open') || '{}') || {}; } catch (e) { return {}; } }
  function key(n) { return String(n.createdAt || n.unlockAt || ''); }
  function partnerName(st) {
    if (st && st.role) return st.role === 'a' ? (st.partnerName || 'your partner') : (st.ownerName || 'your partner');
    try { return (JSON.parse(localStorage.getItem('scg_state') || 'null') || {}).b || 'your partner'; } catch (e) { return 'your partner'; }
  }
  var CUR = null, WHO = '';
  function current(st) {
    var recent = ((st && st.inbox) || []).filter(function (n) { return Date.now() - Date.parse(n.unlockAt) < 20 * 3600e3 && Date.parse(n.unlockAt) <= Date.now(); });
    return recent.length ? recent[recent.length - 1] : null;
  }
  function css() {
    if (document.getElementById('pnCss')) return;
    var s = document.createElement('style'); s.id = 'pnCss';
    s.textContent = '.pn-card{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;text-align:left;margin:12px 0 0;padding:14px 16px;border-radius:20px;border:1px solid rgba(243,217,164,.45);background:linear-gradient(135deg,rgba(243,217,164,.16),rgba(232,154,184,.12));color:#fff;font-family:inherit;cursor:pointer;box-shadow:0 10px 30px rgba(232,154,184,.18);animation:pnGlow 2.6s ease-in-out infinite}.pn-card.wait{cursor:default;animation:none;border-style:dashed;opacity:.92}.pn-card.read{animation:none;cursor:pointer}' +
      '.pn-card.light{background:linear-gradient(135deg,#fff7ee,#fde8ef);color:#3b1a28;border-color:rgba(194,65,107,.25)}.pn-card.light .pn-t i{color:#8a5a68}' +
      '@keyframes pnGlow{50%{box-shadow:0 10px 38px rgba(243,217,164,.45)}}.pn-env{flex:none;animation:pnWiggle 3s ease-in-out infinite}.pn-card.wait .pn-env,.pn-card.read .pn-env{animation:none}@keyframes pnWiggle{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(-6deg)}90%{transform:rotate(6deg)}95%{transform:rotate(-3deg)}}' +
      '.pn-t small{display:block;font-size:8.5px;letter-spacing:.2em;text-transform:uppercase;color:#e6b98f;font-weight:700}.pn-card.light .pn-t small{color:#c2416b}.pn-t b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-size:20px;font-weight:500;line-height:1.2;margin:3px 0}.pn-t i{display:block;font-style:normal;font-size:11px;color:rgba(255,255,255,.65)}' +
      '.pn-sheet{position:fixed;inset:0;z-index:9500;background:radial-gradient(circle at 50% 30%,#5a1438,#14040e 75%);display:flex;align-items:center;justify-content:center;padding:24px;animation:pnIn .35s both}@keyframes pnIn{from{opacity:0}}.pn-stage{position:relative;width:100%;max-width:400px;text-align:center}' +
      '.pn-big{transition:transform .6s cubic-bezier(.3,1.6,.5,1),opacity .6s}.pn-big .seal{transform-origin:60px 48px;transition:transform .5s,opacity .5s}.pn-big.crack{animation:pnShake .5s}.pn-big.crack .seal{transform:scale(1.25) rotate(-12deg)}.pn-big.open .seal{transform:scale(.2) rotate(40deg);opacity:0}.pn-big.open{transform:translateY(60px) scale(.7);opacity:0;pointer-events:none}@keyframes pnShake{20%,60%{transform:rotate(-4deg)}40%,80%{transform:rotate(4deg)}}' +
      '.pn-paper{position:relative;z-index:2;margin:-60px auto 0;width:88%;padding:26px 22px 22px;border-radius:6px;background:linear-gradient(180deg,#fffaf3,#f7eadb);color:#3b1a28;text-align:left;box-shadow:0 20px 50px rgba(0,0,0,.45);opacity:0;transform:translateY(60px) rotate(-1deg);transition:all .9s cubic-bezier(.2,.9,.3,1)}.pn-paper.up{opacity:1;transform:translateY(-150px) rotate(-1deg)}' +
      '.pn-from{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#a0607a;font-weight:700;margin-bottom:10px}.pn-txt{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:22px;line-height:1.45;min-height:64px;white-space:pre-wrap}.pn-txt.typing:after{content:"|";font-style:normal;color:#a23d5a;animation:pnCar .8s steps(1) infinite}@keyframes pnCar{50%{opacity:0}}' +
      '.pn-sign{text-align:right;font-family:"Cormorant Garamond",Georgia,serif;font-size:18px;color:#a23d5a;margin-top:12px;opacity:0;transition:opacity .8s}.pn-sign.on{opacity:1}' +
      '.pn-close{position:relative;z-index:3;display:block;width:100%;margin-top:-120px;padding:15px;border:none;border-radius:16px;font-family:inherit;font-weight:700;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#2a0717;background:linear-gradient(135deg,#f0c9a6,#e6b98f 35%,#e89ab8 80%);box-shadow:0 8px 22px rgba(232,154,184,.3);cursor:pointer;opacity:0;transition:opacity .6s;pointer-events:none}.pn-close.on{opacity:1;pointer-events:auto}' +
      '.pn-skip{position:fixed;right:18px;top:18px;z-index:9601;background:none;border:none;color:rgba(255,255,255,.6);font-family:inherit;font-size:12px;cursor:pointer}' +
      '.pn-pt{position:fixed;z-index:9600;pointer-events:none;animation:pnPop 1.3s cubic-bezier(.2,.8,.3,1) forwards}@keyframes pnPop{0%{transform:translate(0,0) scale(.4);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1.1);opacity:0}}';
    document.head.appendChild(s);
  }
  function burst(el, n) {
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, ch = ['♥', '♡', '✦', '♥'], cols = ['#e6b98f', '#e89ab8', '#f3d9a4', '#ffffff', '#f3c1cf'];
    for (var i = 0; i < n; i++) { var p = document.createElement('span'); p.className = 'pn-pt'; p.textContent = ch[i % ch.length]; var a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130;
      p.style.left = cx + 'px'; p.style.top = cy + 'px'; p.style.color = cols[i % cols.length]; p.style.fontSize = (13 + Math.random() * 16) + 'px';
      p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d - 50 + 'px'); document.body.appendChild(p); (function (q) { setTimeout(function () { q.remove(); }, 1400); })(p); }
  }
  function cardHTML(st, who, opt) {
    css(); opt = opt || {}; WHO = who || partnerName(st);
    var n = current(st), cls = 'pn-card' + (opt.light ? ' light' : '');
    if (n) {
      CUR = n; var done = opened()[key(n)];
      if (!done) return '<button class="' + cls + '" onclick="SCNOTE.open()"><div class="pn-env">' + ENV + '</div><div class="pn-t"><small>Good morning ♥</small><b>A note from ' + esc(WHO) + ' is in your pillow</b><i>Tap to break the seal</i></div></button>';
      return '<button class="' + cls + ' read" onclick="SCNOTE.open()"><div class="pn-env">' + ENV + '</div><div class="pn-t"><small>In your pillow this morning</small><b>“' + esc(String(n.text).slice(0, 70)) + (String(n.text).length > 70 ? '…' : '') + '”</b><i>From ' + esc(WHO) + ' · tap to read it again</i></div></button>';
    }
    if (st && st.waiting) {
      var at = st.waitingAt ? Date.parse(st.waitingAt) : 0, hrs = at ? Math.max(0, Math.round((at - Date.now()) / 36e5)) : 0;
      return '<div class="' + cls + ' wait"><div class="pn-env">' + ENV + '</div><div class="pn-t"><small>Sealed until 7:00</small><b>' + esc(WHO) + ' left a note in your pillow</b><i>It opens in the morning' + (hrs ? ', in about ' + hrs + ' hour' + (hrs > 1 ? 's' : '') : '') + '. You\'ll get an email.</i></div></div>';
    }
    return '';
  }
  function open(after) {
    var n = CUR; if (!n) return;
    var o = opened(); o[key(n)] = 1; try { localStorage.setItem('sc_note_open', JSON.stringify(o)); } catch (e) {}
    css();
    var sh = document.createElement('div'); sh.className = 'pn-sheet';
    sh.innerHTML = '<div class="pn-stage"><button class="pn-skip" aria-label="Close">Close ✕</button><div class="pn-big">' + ENV.replace('width="92" height="64"', 'width="220" height="154"') + '</div>' +
      '<div class="pn-paper"><div class="pn-from">From ' + esc(WHO) + ', for you</div><div class="pn-txt"></div><div class="pn-sign">— ' + esc(WHO) + ' ♥</div></div>' +
      '<button class="pn-close">Keep it in my heart ♥</button></div>';
    document.body.appendChild(sh);
    var closed = false, close = function () { if (closed) return; closed = true; sh.remove(); SCNOTE.refresh(); if (typeof after === 'function') after(); };
    sh.querySelector('.pn-close').addEventListener('click', close);
    sh.querySelector('.pn-skip').addEventListener('click', close);
    var big = sh.querySelector('.pn-big'), txt = sh.querySelector('.pn-txt'), t = String(n.text || ''), i = 0;
    setTimeout(function () { big.classList.add('crack'); try { if (navigator.vibrate) navigator.vibrate([20, 40, 20]); } catch (e) {} }, 500);
    setTimeout(function () { burst(big, 30); big.classList.add('open'); }, 1100);
    setTimeout(function () {
      sh.querySelector('.pn-paper').classList.add('up');
      (function type() { if (closed) return; i++; txt.textContent = t.slice(0, i); txt.classList.add('typing');
        if (i < t.length) setTimeout(type, /[.,!?]/.test(t[i - 1]) ? 170 : 38);
        else { txt.classList.remove('typing'); sh.querySelector('.pn-sign').classList.add('on'); sh.querySelector('.pn-close').classList.add('on'); setTimeout(function () { burst(txt, 14); }, 200); } })();
    }, 1700);
  }
  /* Load the note state and paint every host on the page (ritual main page, dashboard) */
  var HOSTS = {}, ST = null;
  function paint() { Object.keys(HOSTS).forEach(function (id) { var h = document.getElementById(id); if (h) h.innerHTML = cardHTML(ST, null, HOSTS[id]); }); }
  function load() {
    var c = couple(); if (!c || !c.code || !c.token) return Promise.resolve(null);
    return fetch(API + '/coupleState?code=' + encodeURIComponent(c.code) + '&token=' + encodeURIComponent(c.token), { cache: 'no-store' })
      .then(function (r) { return r.json(); }).then(function (j) { ST = j; paint(); return j; }).catch(function () { return null; });
  }
  window.SCNOTE = {
    cardHTML: cardHTML, open: open, load: load,
    mount: function (id, opt) { HOSTS[id] = opt || {}; if (ST) paint(); else load(); },
    refresh: function () { paint(); },
    pending: function () { var n = current(ST); return !!(n && !opened()[key(n)]); }
  };
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Object.keys(HOSTS).length) load(); });
})();
