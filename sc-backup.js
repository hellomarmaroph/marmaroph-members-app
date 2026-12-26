/* Sacred Connection · account backup
   Everything a person fills in for the ritual (quizzes, Enneagram, love languages, stage,
   path, days, reflection, checklist, game progress) is saved to their account and restored
   on any device they sign in on.
   Merge rule, the same here and on the server: an empty value never replaces a filled one;
   when both are filled, objects merge field by field, lists of dates join together, lists of
   ticks keep every tick, and otherwise the most recent change wins. */
(function () {
  var API = 'https://www.marmaroph.com/_functions';
  var RITUAL = 'sacred-connection';
  var SKIP = { sc_bk_owner: 1, sc_couple: 1, sc_photos: 1, sc_breath_sound: 1, sc_bk_meta: 1, sc_bk_done: 1, sc_bph: 1 };
  var META = 'sc_bk_meta';
  function tracked(k) { return typeof k === 'string' && !SKIP[k] && !/^sc_ans_full_|^sc_matched_|^sc_bk/.test(k) && (/^sc_[a-z0-9_]{1,40}$/.test(k) || k === 'scg_state'); }

  var rawSet = Storage.prototype.setItem, rawGet = Storage.prototype.getItem;
  function lget(k) { try { return rawGet.call(localStorage, k); } catch (e) { return null; } }
  function lset(k, v) { try { rawSet.call(localStorage, k, v); } catch (e) {} }
  function meta() { try { return JSON.parse(lget(META) || '{}') || {}; } catch (e) { return {}; } }
  function memberId() {
    try { var q = new URLSearchParams(location.search).get('memberId'); if (q) return q; } catch (e) {}
    try { var m = JSON.parse(lget('marmaroph_member') || 'null'); return (m && (m.memberId || m.id)) || ''; } catch (e) { return ''; }
  }

  /* ── merge ── */
  function parse(v) { if (typeof v !== 'string') return v; try { return JSON.parse(v); } catch (e) { return v; } }
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function empty(x) {
    if (x === null || x === undefined || x === '' || x === false || x === 0 || x === 'null') return true;
    if (Array.isArray(x)) return x.every(empty);
    if (isObj(x)) { for (var k in x) if (!empty(x[k])) return false; return true; }
    return false;
  }
  function merge(x, y, tx, ty) {
    if (empty(x)) return y; if (empty(y)) return x;
    if (isObj(x) && isObj(y)) {
      var o = {}, k;
      for (k in x) o[k] = k in y ? merge(x[k], y[k], tx, ty) : x[k];
      for (k in y) if (!(k in o)) o[k] = y[k];
      return o;
    }
    if (Array.isArray(x) && Array.isArray(y)) {
      if (x.concat(y).every(function (v) { return typeof v === 'boolean' || v === null; })) {
        var n = Math.max(x.length, y.length), r = []; for (var i = 0; i < n; i++) r.push(!!(x[i] || y[i])); return r;
      }
      if (x.concat(y).every(function (v) { return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v); })) {
        var u = x.slice(); y.forEach(function (v) { if (u.indexOf(v) < 0) u.push(v); }); return u.sort();
      }
    }
    return tx >= ty ? x : y;
  }

  /* A restart (Edit profile → start again) clears these; older copies must not bring them back */
  function stripReset(o) {
    o = JSON.parse(JSON.stringify(o)); o.stage = null;
    ['mirror', 'ennea', 'lang'].forEach(function (f) { if (o[f] && typeof o[f] === 'object') o[f].a = null; });
    return o;
  }
  function mergeTop(k, x, y, tx, ty) {
    if (k === 'scg_state' && isObj(x) && isObj(y)) {
      var rx = x.stageResetAt || 0, ry = y.stageResetAt || 0;
      if (rx > ry && ty < rx) y = stripReset(y);
      else if (ry > rx && tx < ry) x = stripReset(x);
    }
    return merge(x, y, tx, ty);
  }
  window.SCBK_merge = merge; window.SCBK_empty = empty;

  /* ── remember when each value last changed on this device ── */
  Storage.prototype.setItem = function (k, v) {
    if (this === localStorage && tracked(k)) {
      var old = lget(k);
      if (old !== String(v)) { var m = meta(); m[k] = Date.now(); lset(META, JSON.stringify(m)); schedule(); }
    }
    return rawSet.apply(this, arguments);
  };

  function snapshot() {
    var out = {}, m = meta();
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (!tracked(k)) continue;
      var v = lget(k); if (v === null) continue;
      if (k === 'scg_state') { try { var g = JSON.parse(v); delete g.diagAI; v = JSON.stringify(g); } catch (e) {} }
      if (v.length > 120000) continue;
      out[k] = { v: v, t: m[k] || 0 };
    }
    return out;
  }

  var ready = false, timer = null, pushing = false, again = false;
  function schedule() { if (!ready) return; clearTimeout(timer); timer = setTimeout(push, 2500); }
  function push() {
    var mid = memberId(); if (!mid || !ready) return Promise.resolve();
    if (pushing) { again = true; return Promise.resolve(); }
    pushing = true;
    return fetch(API + '/ritualBackup', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ memberId: mid, ritual: RITUAL, data: snapshot() }), keepalive: true })
      .catch(function () {}).then(function () { pushing = false; if (again) { again = false; schedule(); } });
  }

  /* Bring the account's saved answers onto this device; reload once if anything arrived */
  function restore() {
    var mid = memberId(); if (!mid) { ready = true; return Promise.resolve(false); }
    /* Another account used this phone before: its answers are already in its own account, so start clean */
    var owner = lget('sc_bk_owner');
    if (owner && owner !== mid) {
      var drop = []; for (var i = 0; i < localStorage.length; i++) { var k0 = localStorage.key(i); if (tracked(k0) || k0 === 'sc_couple' || k0 === 'sc_photos' || /^sc_ans_full_|^sc_matched_/.test(k0)) drop.push(k0); }
      drop.forEach(function (k1) { try { localStorage.removeItem(k1); } catch (e) {} }); try { localStorage.removeItem(META); } catch (e) {}
    }
    lset('sc_bk_owner', mid);
    return fetch(API + '/ritualBackup?memberId=' + encodeURIComponent(mid) + '&ritual=' + RITUAL, { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var changed = false, m = meta();
        var srv = (j && j.found && j.data) || {};
        Object.keys(srv).forEach(function (k) {
          if (!tracked(k) || !srv[k] || typeof srv[k].v !== 'string') return;
          var local = lget(k), tl = m[k] || 0, ts = srv[k].t || 0;
          if (k === 'sc_check' && +(lget('sc_check_reset') || 0) > ts) return;
          var mv = local === null ? parse(srv[k].v) : mergeTop(k, parse(local), parse(srv[k].v), tl, ts);
          var out = typeof mv === 'string' ? mv : JSON.stringify(mv);
          if (out !== local) { lset(k, out); m[k] = Math.max(tl, ts); changed = true; }
        });
        lset(META, JSON.stringify(m));
        ready = true;
        push();
        var key = 'sc_bk_reload';
        if (!changed) { try { sessionStorage.removeItem(key); } catch (e) {} }
        if (changed) {
          try { if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, '1'); location.reload(); return new Promise(function () {}); } } catch (e) {}
        }
        return changed;
      })
      .catch(function () { ready = true; return false; });
  }

  window.SCBK = { ready: restore(), push: push, isReady: function () { return ready; } };
  document.addEventListener('visibilitychange', function () { if (document.hidden && ready) push(); });
  window.addEventListener('pagehide', function () { if (ready) push(); });
})();
