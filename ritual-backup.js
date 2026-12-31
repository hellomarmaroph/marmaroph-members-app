/* Marmaroph · account backup for every ritual
   Everything a person fills in for a ritual is saved to their account and restored on any
   device they sign in on (phone, iPad, computer). Each ritual page loads this file with:
     <script src="ritual-backup.js?v=1" data-ritual="quiet-abundance" data-keys="^qa_[a-z0-9_]{1,37}$" data-skip="qa_bph"></script>
   data-keys: which saved answers belong to the ritual. data-skip: keys that stay on the device
   (photos, money amounts). The server only accepts names that start with sc_, so each key
   travels as sc_<key> (as in ie-backup.js), kept apart per ritual. Same merge rule as sc-backup.js: an empty
   value never replaces a filled one; objects merge field by field; date lists join; tick lists
   keep every tick; otherwise the most recent change wins. */
(function () {
  var me = document.currentScript || (function () { var a = document.getElementsByTagName('script'); return a[a.length - 1]; })();
  var RITUAL = me.getAttribute('data-ritual'); if (!RITUAL) return;
  var API = 'https://www.marmaroph.com/_functions';
  var KEYS = new RegExp(me.getAttribute('data-keys') || '^$');
  var list = function (a) { var o = {}; String(me.getAttribute(a) || '').split(',').forEach(function (k) { k = k.trim(); if (k) o[k] = 1; }); return o; };
  var SKIP = list('data-skip'), NORELOAD = me.hasAttribute('data-noreload');
  var P = 'rbk_' + RITUAL.replace(/-/g, '_'), META = P + '_meta', OWNER = P + '_owner';
  function tracked(k) { return typeof k === 'string' && !SKIP[k] && /^[a-z0-9_]{1,37}$/.test(k) && KEYS.test(k); }

  var rawSet = Storage.prototype.setItem, rawGet = Storage.prototype.getItem;
  function lget(k) { try { return rawGet.call(localStorage, k); } catch (e) { return null; } }
  function lset(k, v) { try { rawSet.call(localStorage, k, v); } catch (e) {} }
  function meta() { try { return JSON.parse(lget(META) || '{}') || {}; } catch (e) { return {}; } }
  function member() { try { return JSON.parse(lget('marmaroph_member') || 'null') || {}; } catch (e) { return {}; } }
  function memberId() {
    try { var q = new URLSearchParams(location.search).get('memberId'); if (q) return q; } catch (e) {}
    var m = member(); return m.memberId || m.id || '';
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


  /* remember when each value last changed on this device */
  var prevSet = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    if (this === localStorage && tracked(k)) {
      var old = lget(k);
      if (old !== String(v)) { var m = meta(); m[k] = Date.now(); lset(META, JSON.stringify(m)); schedule(); }
    }
    return prevSet.apply(this, arguments);
  };

  function snapshot() {
    var out = {}, m = meta();
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (!tracked(k)) continue;
      var v = lget(k); if (v === null || v.length > 120000) continue;
      out['sc_' + k] = { v: v, t: m[k] || 0 };
    }
    return out;
  }

  var ready = false, timer = null, pushing = false, again = false;
  function schedule() { if (!ready) return; clearTimeout(timer); timer = setTimeout(push, 2500); }
  function push() {
    var mid = memberId(); if (!mid || !ready) return Promise.resolve();
    if (pushing) { again = true; return Promise.resolve(); }
    var data = snapshot(); if (!Object.keys(data).length) return Promise.resolve();
    pushing = true;
    return fetch(API + '/ritualBackup', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ memberId: mid, ritual: RITUAL, data: data }), keepalive: true })
      .catch(function () {}).then(function () { pushing = false; if (again) { again = false; schedule(); } });
  }

  function restore() {
    var mid = memberId(); if (!mid) { ready = true; return Promise.resolve(false); }
    /* Someone else used this device before: their answers live in their own account, start clean */
    var owner = lget(OWNER);
    if (owner && owner !== mid) {
      var drop = []; for (var i = 0; i < localStorage.length; i++) { var k0 = localStorage.key(i); if (tracked(k0)) drop.push(k0); }
      drop.forEach(function (k1) { try { localStorage.removeItem(k1); } catch (e) {} }); try { localStorage.removeItem(META); } catch (e) {}
    }
    lset(OWNER, mid);
    return fetch(API + '/ritualBackup?memberId=' + encodeURIComponent(mid) + '&ritual=' + RITUAL, { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var changed = false, m = meta(), raw = (j && j.found && j.data) || {}, srv = {};
        Object.keys(raw).forEach(function (k) { srv[k.replace(/^sc_/, '')] = raw[k]; });
        Object.keys(srv).forEach(function (k) {
          if (!tracked(k) || !srv[k] || typeof srv[k].v !== 'string') return;
          var local = lget(k), tl = m[k] || 0, ts = srv[k].t || 0;
          var mv = local === null ? parse(srv[k].v) : merge(parse(local), parse(srv[k].v), tl, ts);
          var out = typeof mv === 'string' ? mv : JSON.stringify(mv);
          if (out !== local) { lset(k, out); m[k] = Math.max(tl, ts); changed = true; }
        });
        lset(META, JSON.stringify(m));
        ready = true; push();
        var key = P + '_reload';
        if (!changed) { try { sessionStorage.removeItem(key); } catch (e) {} }
        else if (!NORELOAD) { try { if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, '1'); location.reload(); return new Promise(function () {}); } } catch (e) {} }
        return changed;
      })
      .catch(function () { ready = true; return false; });
  }

  var p = restore();
  window.RBK = { ready: p, push: push };
  (window.RBKS = window.RBKS || []).push(p);
  document.addEventListener('visibilitychange', function () { if (document.hidden && ready) push(); });
  window.addEventListener('pagehide', function () { if (ready) push(); });
})();
