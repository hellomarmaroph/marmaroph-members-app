/* Sacred Connection ritual: dashboard with charts + line icons. Loaded at the end of the ritual page. */
(function () {
  if (!window.SCV) return;
  SCV.css();
  var st = document.createElement('style');
  st.textContent = '.ptc-ico svg,.cp-ico svg,.pr-ico svg{display:block;margin:0 auto}.ptc-ico{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;margin:0 auto 8px;background:radial-gradient(circle at 30% 25%,rgba(243,217,164,.22),rgba(232,154,184,.08));border:1px solid rgba(230,185,143,.25)}' +
    '.soft-btn .scv-ico{margin-right:6px;vertical-align:-4px}';
  document.head.appendChild(st);

  /* Line icons instead of emoji */
  var MAP = { '🌬': 'breath', '💞': 'pillows', '🏠': 'home', '🎵': 'music', '📚': 'book', '✉': 'note', '♡': 'heart', '☾': 'moon' };
  function swapIcons() {
    document.querySelectorAll('.ptc-ico,.cp-ico,.pr-ico').forEach(function (el) {
      var t = el.textContent.trim(); if (MAP[t] && !el.querySelector('svg')) el.innerHTML = SCV.icon(MAP[t], el.classList.contains('ptc-ico') ? 24 : 20);
    });
    document.querySelectorAll('.soft-btn').forEach(function (b) { if (/Play tonight/.test(b.textContent) && !b.querySelector('svg')) b.innerHTML = SCV.icon('pillows', 18) + 'Play tonight\'s card'; });
  }
  /* Copy that changed with the new game */
  function fixCopy() {
    document.querySelectorAll('.rtl-desc,.ptc-sub').forEach(function (e) {
      e.innerHTML = e.innerHTML.replace('then play three cards a night.', 'then answer one card a night, each on your own paper.').replace('Three cards a night, played together', 'One card, two papers, every night');
    });
  }

  function gs() { try { return JSON.parse(localStorage.getItem('scg_state') || 'null') || {}; } catch (e) { return {}; } }
  function names() { var g = gs(); return [g.a || 'You', g.b || 'Your partner']; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function dashboard() {
    var host = document.getElementById('coupleCardHome'); if (!host || typeof S === 'undefined') return;
    var g = gs(), n = names(), na = esc(n[0]), nb = esc(n[1]);
    var mine = (S.days || []).filter(Boolean).length;
    var pd = typeof PDAYS !== 'undefined' && PDAYS && PDAYS.length ? PDAYS : null;
    var theirs = pd ? pd.filter(Boolean).length : null;
    var streak = typeof getStreak === 'function' ? getStreak() : 0;
    var nights = (g.nights || []).length, answers = (g.ans || []).filter(function (x) { return x.a && x.b; }).length;
    var sa = SCV.langShape(g.lang && g.lang.a), sb = SCV.langShape(g.lang && g.lang.b);
    var ta = g.ennea && g.ennea.a, tb = g.ennea && g.ennea.b;
    var stg = g.stage && window.SC_STAGE_NAMES ? SC_STAGE_NAMES[g.stage.l] : null;

    var h = '<div class="scv-card" id="scvDash">' +
      '<div class="scv-h">' + SCV.icon('chart', 16) + 'Your connection</div>' +
      '<div class="scv-t">' + na + ' &amp; ' + nb + '</div>' +
      '<div class="scv-row" style="margin-top:8px">' + SCV.ring(mine, theirs, 30) +
      '<div style="flex:1">' +
        '<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#fff"><i style="width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,#f0c9a6,#a8596a)"></i>' + na + '<b style="margin-left:auto;font-family:Cormorant Garamond,serif;font-size:18px;font-weight:500">' + mine + '</b></div>' +
        (theirs != null ? '<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#fff;margin-top:8px"><i style="width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,#ffc9dc,#b0567e)"></i>' + nb + '<b style="margin-left:auto;font-family:Cormorant Garamond,serif;font-size:18px;font-weight:500">' + theirs + '</b></div>' : '<div class="scv-sub" style="margin-top:8px">Invite your partner to see their ring here too.</div>') +
        '<div class="scv-sub" style="margin-top:10px">' + (stg ? 'Stage: <b style="color:#f3d9a4">' + stg + '</b>' : 'Days of the ritual done, out of 30.') + '</div>' +
      '</div></div>' +
      '<div class="scv-tiles">' +
        tile('calendar', mine, 'Days', 'Ritual days you have completed.') +
        tile('flame', streak, 'Streak', 'Days in a row without a break.') +
        tile('moon', nights, 'Nights', 'Nights you played the Pillow Game.') +
        tile('note', answers, 'Answers', 'Cards you have both answered on paper.') +
      '</div>' +
      SCV.tabs('scvTabs', ['Our weeks', 'Love languages', 'Who we are']) +
      '<div class="scv-panel on" data-tabs="scvTabs">' + SCV.weekBars(S.days, pd, na, nb) + '<div class="scv-legend"><span style="display:flex;gap:6px;align-items:center"><i style="background:#f3d9a4"></i>' + na + '</span>' + (pd ? '<span style="display:flex;gap:6px;align-items:center"><i style="background:#ffc9dc"></i>' + nb + '</span>' : '') + '</div></div>' +
      '<div class="scv-panel" data-tabs="scvTabs">' + (sa || sb ? SCV.radar(sa, sb, na, nb, 'scvR') : empty('Take the love language quiz in the Pillow Game to see your shapes here.')) + '</div>' +
      '<div class="scv-panel" data-tabs="scvTabs">' + (ta || tb ? SCV.ennea(ta, tb, na, nb, 'scvTip') : empty('Choose your Enneagram types in the Pillow Game to see them on the wheel.')) + '</div>' +
      '<div class="scv-tip" id="scvTip">Tap a bar, a tile or a number to learn more.</div>' +
      '</div>';
    var old = document.getElementById('scvDash'); if (old) old.remove();
    host.insertAdjacentHTML('afterend', h);
    var d = document.getElementById('scvDash');
    SCV.countUp(d); SCV.animateRings(d); SCV.animateBars(d, document.getElementById('scvTip'));
    d.querySelectorAll('.scv-tile').forEach(function (t) { t.addEventListener('click', function () { d.querySelectorAll('.scv-tile').forEach(function (x) { x.classList.remove('on'); }); t.classList.add('on'); document.getElementById('scvTip').textContent = t.getAttribute('data-tip'); }); });
  }
  function tile(ic, v, l, tip) { return '<div class="scv-tile" data-tip="' + tip + '">' + SCV.icon(ic, 20) + '<b data-count="' + v + '">0</b><span>' + l + '</span></div>'; }
  function empty(t) { return '<p class="scv-sub" style="text-align:center;padding:26px 10px">' + t + '</p>'; }

  window.SC_STAGE_NAMES = { 1: 'New Spark', 2: 'Building Us', 3: 'Our Home', 4: 'Deep Roots' };
  if (typeof renderHome === 'function') {
    var _rh = renderHome;
    renderHome = function () { var r = _rh.apply(this, arguments); try { dashboard(); swapIcons(); } catch (e) {} return r; };
  }
  if (typeof syncNow === 'function') {
    var _sn = syncNow;
    syncNow = function () { return Promise.resolve(_sn.apply(this, arguments)).then(function (x) { try { if (document.getElementById('s-home').classList.contains('active')) dashboard(); } catch (e) {} return x; }); };
  }
  window.addEventListener('message', function (e) { if (e.data && (e.data.type === 'scRoundDone' || e.data.type === 'scStage')) setTimeout(function () { try { dashboard(); } catch (x) {} }, 300); });
  swapIcons(); fixCopy();
  try { if (document.getElementById('s-home').classList.contains('active')) dashboard(); } catch (e) {}
})();
