/* Marmaroph · Sacred Connection · Our calendar
   Birthdays, anniversaries, special occasions, dates and to-dos, shared by both partners.
   Kept in localStorage sc_cal (backed up to the account) and synced to the partner through
   coupleSync (side.cal). Merge: by id, newest `at` wins, deletions kept as tombstones.
   Upgrades every .month-cal that holds #calHome or #calSeed. */
(function () {
  var KINDS = {
    bday: { n: 'Birthday', ic: '🎂', c: '#e89ab8', y: 1 },
    anniv: { n: 'Anniversary', ic: '♥', c: '#e6b98f', y: 1 },
    occ: { n: 'Special occasion', ic: '✦', c: '#b9a3e8', y: 0 },
    date: { n: 'Date', ic: '🕯', c: '#f3a37c', y: 0 },
    task: { n: 'To do', ic: '✓', c: '#9ad0c2', y: 0 }
  };
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var view = {}; // host id -> {y, m}
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return ('0' + n).slice(-2); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = String(s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; }
  function todayD() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function names() { var g = null; try { g = JSON.parse(localStorage.getItem('scg_state') || 'null'); } catch (e) {} return { a: (g && g.a) || 'Me', b: (g && g.b) || 'My partner' }; }
  function load() { try { var o = JSON.parse(localStorage.getItem('sc_cal') || 'null'); return o && Array.isArray(o.items) ? o : { items: [] }; } catch (e) { return { items: [] }; } }
  function save(o) { try { localStorage.setItem('sc_cal', JSON.stringify(o)); } catch (e) {} }
  function live() { return load().items.filter(function (x) { return !x.del; }); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function put(item) { var o = load(), i = o.items.findIndex(function (x) { return x.id === item.id; }); item.at = Date.now(); item.by = names().a; if (i >= 0) o.items[i] = item; else o.items.push(item); save(o); syncSoon(); }
  function merge(list) {
    if (!Array.isArray(list)) return false; var o = load(), ch = false;
    list.forEach(function (r) { if (!r || !r.id) return; var i = o.items.findIndex(function (x) { return x.id === r.id; }); if (i < 0) { o.items.push(r); ch = true; } else if ((r.at || 0) > (o.items[i].at || 0)) { o.items[i] = r; ch = true; } });
    if (ch) { save(o); refresh(); } return ch;
  }
  var syncT = null;
  function syncSoon() { clearTimeout(syncT); syncT = setTimeout(function () { try { if (typeof syncNow === 'function') syncNow(); } catch (e) {} }, 1200); }

  /* Extra entries that come from the ritual itself */
  function extras() {
    var out = [];
    try { var dn = JSON.parse(localStorage.getItem('sc_date') || 'null'); if (dn && dn.at) { var a = new Date(dn.at); out.push({ id: 'x-date', t: 'Our Date Night', d: ymd(a), tm: pad(a.getHours()) + ':' + pad(a.getMinutes()), k: 'date', note: dn.idea, auto: 1 }); } } catch (e) {}
    try { var sd = localStorage.getItem('sc_sd'); var s = parse(sd); if (s) { var e30 = new Date(s); e30.setDate(e30.getDate() + 29); out.push({ id: 'x-30', t: 'Day 30 of Sacred Connection', d: ymd(e30), k: 'occ', auto: 1 }); } } catch (e) {}
    return out;
  }
  function all() { return live().concat(extras()); }
  function onDay(d) {
    var key = ymd(d), md = key.slice(5);
    return all().filter(function (x) { if (!x.d) return false; return x.y ? x.d.slice(5) === md && +x.d.slice(0, 4) <= d.getFullYear() : x.d === key; });
  }
  function nextOf(x) {
    if (!x.d) return null; var t = todayD(), d = parse(x.d); if (!d) return null;
    if (!x.y) return d >= t ? d : null;
    var n = new Date(t.getFullYear(), d.getMonth(), d.getDate()); if (n < t) n.setFullYear(n.getFullYear() + 1); return n;
  }
  function daysTo(d) { return Math.round((d - todayD()) / 864e5); }
  function whenTxt(n) { return n === 0 ? 'Today!' : n === 1 ? 'Tomorrow' : 'In ' + n + ' days'; }
  function extraLine(x, n) {
    if (x.k === 'bday' && x.d) { var b = parse(x.d); if (b && b.getFullYear() < n.getFullYear() - 3) return 'turns ' + (n.getFullYear() - b.getFullYear()); }
    if (x.k === 'anniv' && x.d) { var a = parse(x.d); var yrs = n.getFullYear() - a.getFullYear(); if (yrs > 0) return yrs + (yrs === 1 ? ' year' : ' years'); }
    return '';
  }

  /* ── Rendering ── */
  function hostOf(id) { var b = document.getElementById(id); return b && b.closest('.month-cal'); }
  function render(id) {
    var host = hostOf(id); if (!host) return;
    host.classList.add('oc'); host.dataset.cal = id;
    var t = todayD(), v = view[id] || (view[id] = { y: t.getFullYear(), m: t.getMonth() });
    var first = new Date(v.y, v.m, 1), dim = new Date(v.y, v.m + 1, 0).getDate(), off = first.getDay();
    var done = {}; try { var g = JSON.parse(localStorage.getItem('scg_state') || 'null'); (g && g.nights || []).forEach(function (x) { done[x] = 1; }); Object.keys(JSON.parse(localStorage.getItem('sc_day_dates') || '{}') || {}).forEach(function (x) { done[x] = 1; }); } catch (e) {}
    var h = '<div class="oc-top"><button class="oc-nav" onclick="SCCAL.go(\'' + id + '\',-1)" aria-label="Previous month">‹</button><div class="oc-mo">' + MONTHS[v.m] + ' <span>' + v.y + '</span></div><button class="oc-nav" onclick="SCCAL.go(\'' + id + '\',1)" aria-label="Next month">›</button></div>' +
      '<div class="mc-head"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div><div class="mc-body" id="' + id + '">';
    for (var i = 0; i < off; i++) h += '<div class="mc-day empty"></div>';
    for (var d = 1; d <= dim; d++) {
      var day = new Date(v.y, v.m, d), key = ymd(day), ev = onDay(day), isT = +day === +t;
      var dots = ev.slice(0, 3).map(function (x) { return '<i style="background:' + (KINDS[x.k] || KINDS.occ).c + '"></i>'; }).join('');
      var big = ev.filter(function (x) { return x.k === 'bday' || x.k === 'anniv'; })[0];
      h += '<button class="mc-day' + (isT ? ' today' : '') + (done[key] ? ' done' : '') + (ev.length ? ' has' : '') + '" onclick="SCCAL.day(\'' + key + '\')">' +
        (big ? '<em>' + KINDS[big.k].ic + '</em>' : '') + d + (dots ? '<b class="oc-dots">' + dots + '</b>' : '') + '</button>';
    }
    h += '</div><div class="oc-legend">' + ['bday', 'anniv', 'occ', 'date', 'task'].map(function (k) { return '<span><i style="background:' + KINDS[k].c + '"></i>' + KINDS[k].n + '</span>'; }).join('') + '<span><i class="rd"></i>Ritual day</span></div>' +
      '<button class="oc-add" onclick="SCCAL.add()">+ &nbsp;Add a date or a to-do</button>';
    host.innerHTML = h;
    renderExtras(host, id);
  }
  function renderExtras(host, id) {
    var ex = document.getElementById('ocx_' + id);
    if (!ex) { ex = document.createElement('div'); ex.id = 'ocx_' + id; ex.className = 'ocx'; host.insertAdjacentElement('afterend', ex); }
    var N = names(), items = live();
    var h = '';
    var hasBday = function (nm) { return items.some(function (x) { return x.k === 'bday' && x.who === nm; }); };
    var miss = [N.a, N.b].filter(function (nm) { return !hasBday(nm); });
    if (miss.length) {
      h += '<div class="oc-card oc-bd"><div class="oc-h">🎂 &nbsp;Your birthdays</div><p class="oc-p">Add both so neither of you ever forgets. They repeat every year.</p>' +
        miss.map(function (nm) { var k = nm === N.a ? 'a' : 'b'; return '<div class="oc-bdrow"><span>' + esc(nm) + '</span><input type="date" id="ocBd_' + id + '_' + k + '" class="oc-inp"><button onclick="SCCAL.bday(\'' + id + '\',\'' + k + '\')">Save</button></div>'; }).join('') + '</div>';
    }
    var up = all().map(function (x) { var n = nextOf(x); return n ? { x: x, n: n, in: daysTo(n) } : null; }).filter(function (z) { return z && z.in <= 120 && !(z.x.k === 'task' && z.x.done); }).sort(function (a, b) { return a.n - b.n; }).slice(0, 6);
    h += '<div class="oc-card"><div class="oc-h">Coming up</div>';
    if (!up.length) h += '<p class="oc-p">Nothing in the next months yet. Add birthdays, your anniversary, or a special day.</p>';
    up.forEach(function (z) {
      var K = KINDS[z.x.k] || KINDS.occ, ln = extraLine(z.x, z.n), soon = z.in <= 3;
      h += '<div class="oc-up' + (soon ? ' soon' : '') + '" style="--kc:' + K.c + '" onclick="SCCAL.day(\'' + ymd(z.n) + '\')"><span class="oc-ic">' + K.ic + '</span><div><b>' + esc(z.x.t) + '</b><small>' + z.n.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + (z.x.tm ? ' · ' + z.x.tm : '') + (ln ? ' · ' + ln : '') + (z.x.who && z.x.who !== 'both' && z.x.k === 'task' ? ' · ' + esc(z.x.who) : '') + '</small></div><em>' + whenTxt(z.in) + '</em></div>';
    });
    h += '</div>';
    var tasks = items.filter(function (x) { return x.k === 'task'; }).sort(function (a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0) || String(a.d || '9').localeCompare(String(b.d || '9')); });
    h += '<div class="oc-card"><div class="oc-h">Our to-do list</div>';
    tasks.slice(0, 12).forEach(function (x) {
      h += '<div class="oc-task' + (x.done ? ' done' : '') + '"><button class="oc-ck" onclick="SCCAL.tick(\'' + x.id + '\')">' + (x.done ? '✓' : '') + '</button><div><b>' + esc(x.t) + '</b><small>' + (x.d ? parse(x.d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' : '') + (x.who === 'both' || !x.who ? 'Both of us' : esc(x.who)) + '</small></div><button class="oc-del" onclick="SCCAL.del(\'' + x.id + '\')" aria-label="Delete">✕</button></div>';
    });
    h += '<div class="oc-quick"><input class="oc-inp" id="ocQ_' + id + '" placeholder="Add a to-do: book the restaurant, buy a gift..." maxlength="80" onkeydown="if(event.key===\'Enter\')SCCAL.quick(\'' + id + '\')"><button onclick="SCCAL.quick(\'' + id + '\')">Add</button></div></div>' +
      '<button class="oc-ics" onclick="SCCAL.ics()">📅 &nbsp;Add all our dates to my phone calendar</button><p class="oc-note">Reminders arrive the day before, on your phone. Everything here is shared with ' + esc(N.b) + '.</p>';
    ex.innerHTML = h;
  }
  function refresh() { Object.keys(view).forEach(function (id) { render(id); }); ['calHome', 'calSeed'].forEach(function (id) { if (!view[id] && document.getElementById(id)) render(id); }); }

  /* ── Sheet: one day, or add ── */
  var form = {};
  function sheet(html) {
    var old = document.querySelector('.oc-sheet'); if (old) old.remove();
    var s = document.createElement('div'); s.className = 'oc-sheet'; s.onclick = function (e) { if (e.target === s) s.remove(); };
    s.innerHTML = '<div class="oc-panel">' + html + '</div>'; document.body.appendChild(s); return s;
  }
  function formHTML() {
    var N = names(), f = form;
    return '<div class="oc-st">' + (f.id ? 'Edit' : 'Add to our calendar') + '</div>' +
      '<div class="oc-kinds">' + Object.keys(KINDS).map(function (k) { return '<button class="' + (f.k === k ? 'on' : '') + '" style="--kc:' + KINDS[k].c + '" onclick="SCCAL.kind(\'' + k + '\')"><span>' + KINDS[k].ic + '</span>' + KINDS[k].n + '</button>'; }).join('') + '</div>' +
      '<label class="oc-l">What</label><input class="oc-inp" id="ocT" maxlength="80" value="' + esc(f.t || '') + '" placeholder="' + ({ bday: N.b + '\'s birthday', anniv: 'Our anniversary', occ: 'Mother\'s day, a wedding, a trip...', date: 'Dinner at...', task: 'Book the restaurant' }[f.k] || '') + '">' +
      '<div class="oc-two"><div><label class="oc-l">Date' + (f.k === 'task' ? ' (optional)' : '') + '</label><input type="date" class="oc-inp" id="ocD" value="' + esc(f.d || '') + '"></div><div><label class="oc-l">Time (optional)</label><input type="time" class="oc-inp" id="ocTm" value="' + esc(f.tm || '') + '"></div></div>' +
      (f.k === 'task' ? '' : '<label class="oc-sw"><input type="checkbox" id="ocY"' + (f.y ? ' checked' : '') + '> Every year</label>') +
      '<label class="oc-l">' + (f.k === 'task' ? 'Who\'s on it' : (f.k === 'bday' ? 'Whose birthday' : 'For')) + '</label><div class="oc-who">' + [N.a, N.b, 'both'].map(function (w) { return '<button class="' + (f.who === w ? 'on' : '') + '" onclick="SCCAL.who(\'' + esc(w).replace(/'/g, '&#39;') + '\')">' + (w === 'both' ? 'Both of us' : esc(w)) + '</button>'; }).join('') + '</div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:14px" onclick="SCCAL.save()">Save ♥</button>' +
      (f.id ? '<button class="btn btn-ghost" style="width:100%;margin-top:8px" onclick="SCCAL.del(\'' + f.id + '\')">Delete</button>' : '') +
      '<button class="btn btn-ghost" style="width:100%;margin-top:8px;border:none" onclick="document.querySelector(\'.oc-sheet\').remove()">Close</button>';
  }
  function keepForm() { var g = function (i) { var e = document.getElementById(i); return e ? e.value : undefined; }; if (g('ocT') !== undefined) { form.t = g('ocT'); form.d = g('ocD'); form.tm = g('ocTm'); var y = document.getElementById('ocY'); if (y) form.y = y.checked ? 1 : 0; } }
  var API = {
    go: function (id, s) { var v = view[id]; v.m += s; if (v.m < 0) { v.m = 11; v.y--; } if (v.m > 11) { v.m = 0; v.y++; } render(id); },
    day: function (key) {
      var d = parse(key), ev = onDay(d), N = names();
      var h = '<div class="oc-st">' + d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '</div>';
      if (!ev.length) h += '<p class="oc-p" style="text-align:center">Nothing planned yet.</p>';
      ev.forEach(function (x) {
        var K = KINDS[x.k] || KINDS.occ, n = nextOf(x) || d, ln = extraLine(x, d);
        h += '<div class="oc-up" style="--kc:' + K.c + '"><span class="oc-ic">' + K.ic + '</span><div><b>' + esc(x.t) + '</b><small>' + K.n + (x.tm ? ' · ' + x.tm : '') + (ln ? ' · ' + ln : '') + (x.y ? ' · every year' : '') + (x.note ? ' · ' + esc(x.note) : '') + (x.by && x.by !== N.a ? ' · added by ' + esc(x.by) : '') + '</small></div>' + (x.auto ? '' : '<button class="oc-ed" onclick="SCCAL.edit(\'' + x.id + '\')">Edit</button>') + '</div>';
      });
      h += '<button class="btn btn-primary" style="width:100%;margin-top:12px" onclick="SCCAL.add(\'' + key + '\')">+ Add on this day</button><button class="btn btn-ghost" style="width:100%;margin-top:8px;border:none" onclick="document.querySelector(\'.oc-sheet\').remove()">Close</button>';
      sheet(h);
    },
    add: function (key) { form = { k: 'occ', d: key || '', who: 'both', y: 0 }; sheet(formHTML()); },
    edit: function (id) { var x = live().filter(function (z) { return z.id === id; })[0]; if (!x) return; form = JSON.parse(JSON.stringify(x)); sheet(formHTML()); },
    kind: function (k) { keepForm(); form.k = k; if (KINDS[k].y) form.y = 1; else if (form.k !== 'occ') form.y = 0; if (k === 'bday' && form.who === 'both') form.who = names().b; document.querySelector('.oc-panel').innerHTML = formHTML(); },
    who: function (w) { keepForm(); form.who = w; document.querySelector('.oc-panel').innerHTML = formHTML(); },
    save: function () {
      keepForm(); var N = names(), f = form;
      if (!f.t || !f.t.trim()) { if (f.k === 'bday') f.t = (f.who === 'both' ? N.b : f.who) + '\'s birthday'; else if (f.k === 'anniv') f.t = 'Our anniversary'; else { var e = document.getElementById('ocT'); if (e) { e.focus(); e.style.borderColor = '#e89ab8'; } return; } }
      if (f.k !== 'task' && !f.d) { var de = document.getElementById('ocD'); if (de) { de.focus(); de.style.borderColor = '#e89ab8'; } return; }
      put({ id: f.id || uid(), t: f.t.trim().slice(0, 80), d: f.d || '', tm: f.tm || '', k: f.k, y: f.k === 'task' ? 0 : (f.y ? 1 : 0), who: f.who || 'both', done: f.done ? 1 : 0 });
      var s = document.querySelector('.oc-sheet'); if (s) s.remove(); refresh(); toast(f.k === 'task' ? 'Added to your to-do list ✓' : 'Saved. Nobody will forget ♥');
    },
    del: function (id) { var x = load().items.filter(function (z) { return z.id === id; })[0]; if (!x) return; x.del = 1; put(x); var s = document.querySelector('.oc-sheet'); if (s) s.remove(); refresh(); },
    tick: function (id) { var x = live().filter(function (z) { return z.id === id; })[0]; if (!x) return; x.done = x.done ? 0 : 1; put(x); refresh(); if (x.done) toast('Done ✓'); },
    quick: function (id) { var e = document.getElementById('ocQ_' + id); var t = e && e.value.trim(); if (!t) return; put({ id: uid(), t: t.slice(0, 80), d: '', tm: '', k: 'task', y: 0, who: 'both', done: 0 }); refresh(); toast('Added ✓'); },
    bday: function (id, k) { var N = names(), nm = k === 'a' ? N.a : N.b, e = document.getElementById('ocBd_' + id + '_' + k); if (!e || !e.value) { if (e) e.focus(); return; } put({ id: uid(), t: nm + '\'s birthday', d: e.value, tm: '', k: 'bday', y: 1, who: nm, done: 0 }); refresh(); toast('🎂 Saved for every year'); },
    ics: function () {
      var f = function (d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }, now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      var ev = all().filter(function (x) { return x.d && !(x.k === 'task' && x.done); }).map(function (x) {
        var d = parse(x.d), nx = new Date(d); nx.setDate(nx.getDate() + 1);
        return 'BEGIN:VEVENT\r\nUID:' + x.id + '@marmaroph.com\r\nDTSTAMP:' + now + '\r\nDTSTART;VALUE=DATE:' + f(d) + '\r\nDTEND;VALUE=DATE:' + f(nx) + '\r\n' + (x.y ? 'RRULE:FREQ=YEARLY\r\n' : '') + 'SUMMARY:' + String((KINDS[x.k] || KINDS.occ).ic + ' ' + x.t).replace(/[,;\n]/g, ' ') + (x.tm ? ' · ' + x.tm : '') + '\r\nBEGIN:VALARM\r\nTRIGGER:-PT15H\r\nACTION:DISPLAY\r\nDESCRIPTION:Tomorrow: ' + String(x.t).replace(/[,;\n]/g, ' ') + '\r\nEND:VALARM\r\nEND:VEVENT';
      });
      if (!ev.length) { toast('Add a date first ♥'); return; }
      var t = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Marmaroph//Our calendar//EN\r\n' + ev.join('\r\n') + '\r\nEND:VCALENDAR';
      var u = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })), l = document.createElement('a'); l.href = u; l.download = 'our-calendar.ics'; document.body.appendChild(l); l.click(); setTimeout(function () { l.remove(); URL.revokeObjectURL(u); }, 500);
    },
    merge: merge, list: function () { return load().items; }, refresh: refresh, render: render
  };
  function toast(m) { try { if (typeof showToast === 'function') return showToast(m); } catch (e) {} }
  window.SCCAL = API;
  /* The page's month calendars become Our calendar */
  window.buildCal = function (id) { render(id); };
  window.addEventListener('storage', function (e) { if (e.key === 'sc_cal' || e.key === 'sc_date') refresh(); });

  var st = document.createElement('style');
  st.textContent = '.month-cal.oc{padding:10px 8px 14px}.oc-top{display:flex;align-items:center;justify-content:space-between;padding:2px 4px 4px}.oc-mo{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:22px;color:#fff}.oc-mo span{color:var(--gold)}' +
    '.oc-nav{width:34px;height:34px;border-radius:50%;border:1px solid rgba(230,185,143,.35);background:rgba(255,255,255,.04);color:var(--gold);font-size:20px;line-height:1;cursor:pointer}' +
    '.oc .mc-day{border:none;background:none;font:inherit;font-family:"Cormorant Garamond",serif;font-size:15px;cursor:pointer;color:rgba(255,255,255,.55);padding:0}.oc .mc-day.done{background:rgba(230,185,143,.15);color:var(--gold)}.oc .mc-day.today{border:1.5px solid var(--gold);color:#fff}' +
    '.oc .mc-day.has{color:#fff}.oc .mc-day em{position:absolute;top:-5px;right:-3px;font-style:normal;font-size:11px}.oc .mc-day.done::after{bottom:auto;top:1px;left:4px}' +
    '.oc-dots{position:absolute;bottom:3px;left:0;right:0;display:flex;justify-content:center;gap:2px}.oc-dots i{width:5px;height:5px;border-radius:50%}' +
    '.oc-legend{display:flex;flex-wrap:wrap;gap:6px 10px;justify-content:center;margin:12px 4px 0}.oc-legend span{display:inline-flex;align-items:center;gap:4px;font-size:9.5px;color:rgba(255,255,255,.5)}.oc-legend i{width:7px;height:7px;border-radius:50%}.oc-legend i.rd{background:rgba(230,185,143,.35);border:1px solid var(--gold)}' +
    '.oc-add{display:block;width:calc(100% - 8px);margin:12px 4px 0;padding:11px;border-radius:99px;border:1px dashed rgba(230,185,143,.5);background:rgba(230,185,143,.07);color:var(--gold);font:600 11px/1 Montserrat,sans-serif;letter-spacing:.05em;cursor:pointer}' +
    '.ocx{margin:0 18px}.oc-card{margin-top:12px;padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(230,185,143,.22)}.oc-h{font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin-bottom:8px}.oc-p{font-size:12px;line-height:1.55;color:rgba(255,255,255,.6);margin:0 0 6px}' +
    '.oc-bd{background:linear-gradient(160deg,rgba(232,154,184,.14),rgba(255,255,255,.03));border-color:rgba(232,154,184,.4)}.oc-bdrow{display:grid;grid-template-columns:80px 1fr auto;gap:8px;align-items:center;margin-top:8px}.oc-bdrow span{font-family:"Cormorant Garamond",serif;font-size:17px;color:#fff}' +
    '.oc-bdrow button,.oc-quick button{padding:10px 14px;border-radius:12px;border:none;background:var(--gold);color:#2a0717;font:700 11px/1 Montserrat,sans-serif;cursor:pointer}' +
    '.oc-inp{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:1px solid rgba(230,185,143,.35);background:rgba(255,255,255,.06);color:#fff;font:500 13px/1.2 Montserrat,sans-serif;color-scheme:dark}' +
    '.oc-up{display:flex;align-items:center;gap:10px;padding:10px;margin-top:6px;border-radius:12px;background:rgba(255,255,255,.04);border-left:3px solid var(--kc);cursor:pointer}.oc-up.soon{background:rgba(232,154,184,.12);box-shadow:0 0 0 1px rgba(232,154,184,.35),0 0 18px rgba(232,154,184,.2);animation:ocGlow 2.4s ease-in-out infinite}@keyframes ocGlow{50%{box-shadow:0 0 0 1px rgba(232,154,184,.55),0 0 26px rgba(232,154,184,.35)}}' +
    '.oc-ic{width:30px;height:30px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);font-size:14px;color:var(--kc)}.oc-up div{flex:1;min-width:0}.oc-up b,.oc-task b{display:block;font-size:13px;font-weight:600;color:#fff}.oc-up small,.oc-task small{display:block;font-size:10.5px;color:rgba(255,255,255,.55);margin-top:2px}.oc-up em{font-style:normal;font-size:10px;font-weight:700;color:var(--kc);white-space:nowrap}' +
    '.oc-ed{border:1px solid rgba(255,255,255,.2);background:none;color:#fff;border-radius:99px;padding:6px 10px;font:600 10px/1 Montserrat,sans-serif;cursor:pointer}' +
    '.oc-task{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)}.oc-task div{flex:1;min-width:0}.oc-task.done b{text-decoration:line-through;color:rgba(255,255,255,.45)}' +
    '.oc-ck{width:24px;height:24px;flex:none;border-radius:8px;border:1.5px solid #9ad0c2;background:none;color:#2a0717;font-weight:800;cursor:pointer}.oc-task.done .oc-ck{background:#9ad0c2}.oc-del{border:none;background:none;color:rgba(255,255,255,.35);font-size:13px;cursor:pointer}' +
    '.oc-quick{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:10px}' +
    '.oc-ics{display:block;width:100%;margin-top:12px;padding:12px;border-radius:99px;border:1px solid rgba(230,185,143,.45);background:rgba(230,185,143,.1);color:#f3d9a4;font:600 11px/1 Montserrat,sans-serif;cursor:pointer}.oc-note{font-size:10.5px;color:rgba(255,255,255,.45);text-align:center;margin:6px 0 0}' +
    '.oc-sheet{position:fixed;inset:0;z-index:9500;background:rgba(15,2,9,.7);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;animation:ocF .25s both}@keyframes ocF{from{opacity:0}}' +
    '.oc-panel{width:100%;max-width:520px;max-height:88vh;overflow:auto;box-sizing:border-box;padding:18px 18px 28px;border-radius:22px 22px 0 0;background:linear-gradient(180deg,#4a0f2c,#22050f);border:1px solid rgba(230,185,143,.3);animation:ocU .35s cubic-bezier(.2,.8,.2,1) both}@keyframes ocU{from{transform:translateY(40px);opacity:0}}' +
    '.oc-st{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:24px;color:#fff;text-align:center;margin-bottom:10px}.oc-l{display:block;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5);margin:12px 0 6px}' +
    '.oc-kinds{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.oc-kinds button,.oc-who button{display:inline-flex;align-items:center;gap:5px;padding:8px 11px;border-radius:99px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:rgba(255,255,255,.8);font:600 11px/1 Montserrat,sans-serif;cursor:pointer}' +
    '.oc-kinds button.on{border-color:var(--kc);background:rgba(255,255,255,.12);color:#fff}.oc-who{display:flex;flex-wrap:wrap;gap:6px}.oc-who button.on{border-color:var(--gold);background:rgba(230,185,143,.15);color:#fff}' +
    '.oc-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.oc-sw{display:flex;align-items:center;gap:8px;margin-top:12px;font-size:12px;color:rgba(255,255,255,.8)}.oc-sw input{width:18px;height:18px;accent-color:#e6b98f}';
  document.head.appendChild(st);
})();
