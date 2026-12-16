/* Marmaroph · English / Español
   The pages are written in English. When the language is Spanish, this swaps every visible text for its
   translation from window.MM_ES (loaded from i18n/es-<page>.js), including text the page adds later.
   Language: ?lang=es|en, then the member's choice (localStorage mm_lang), then the phone's language. */
(function () {
  var qs = new URLSearchParams(location.search), lang = (qs.get('lang') || '').toLowerCase();
  try {
    if (lang === 'es' || lang === 'en') localStorage.setItem('mm_lang', lang);
    else lang = localStorage.getItem('mm_lang') || '';
  } catch (e) {}
  if (lang !== 'es' && lang !== 'en') lang = /^es\b/i.test(navigator.language || '') ? 'es' : 'en';
  window.MM_LANG = lang;
  window.mmSetLang = function (l) { try { localStorage.setItem('mm_lang', l); } catch (e) {} var u = new URL(location.href); u.searchParams.set('lang', l); location.replace(u.toString()); };
  window.mmT = function (s) { return lang === 'es' && window.MM_ES && MM_ES.t[s] != null ? MM_ES.t[s] : s; };
  document.documentElement.lang = lang;
  if (lang !== 'es') return;

  ['toLocaleDateString', 'toLocaleString', 'toLocaleTimeString'].forEach(function (f) {
    var o = Date.prototype[f];
    Date.prototype[f] = function (loc, opt) { if (!loc || /^en/i.test(loc)) loc = 'es'; return o.call(this, loc, opt); };
  });
  document.documentElement.classList.add('mm-i18n-wait');
  var st = document.createElement('style');
  st.textContent = '.mm-i18n-wait body{visibility:hidden}';
  (document.head || document.documentElement).appendChild(st);
  setTimeout(function(){ document.documentElement.classList.remove('mm-i18n-wait'); }, 1500);

  var INLINE = { B:1, STRONG:1, EM:1, I:1, U:1, SMALL:1, BR:1, SPAN:1, A:1, SUP:1, SUB:1, MARK:1, S:1 };
  var SKIP = { SCRIPT:1, STYLE:1, NOSCRIPT:1, TEXTAREA:1, CODE:1, PRE:1, TEMPLATE:1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var T = null, RE = [], done = new WeakMap(), ESV = new Set();
  function ready() {
    if (T) return true;
    if (!window.MM_ES) return false;
    T = MM_ES.t || {};
    (MM_ES.re || []).forEach(function (r) { RE.push([new RegExp('^' + r[0] + '$'), r[1]]); });
    Object.keys(T).forEach(function (k) { ESV.add(T[k]); });
    return true;
  }
  function norm(s) { return s.replace(/\s+/g, ' '); }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function canon(el) {
    var out = '';
    for (var c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 3) out += esc(norm(c.nodeValue));
      else if (c.nodeType === 1) {
        var n = c.tagName.toLowerCase();
        out += n === 'br' ? '<br>' : '<' + n + '>' + canon(c) + '</' + n + '>';
      }
    }
    return out;
  }
  function isLeaf(el) {
    var all = el.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) if (!INLINE[all[i].tagName]) return false;
    return true;
  }
  function look(k) {
    if (!k) return null;
    if (T[k] != null) return T[k];
    for (var i = 0; i < RE.length; i++) { if (RE[i][0].test(k)) return k.replace(RE[i][0], RE[i][1]).replace(/⟦([^⟧]*)⟧/g, function (_, x) { return T[x] != null ? T[x] : x; }); }
    // Dynamic slots: the dictionary holds the sentence with empty inline tags where names or numbers go
    var vals = [], sk = k.replace(/<([a-z]+)>([^<]*)<\/\1>/g, function (_, t, v) { vals.push(v); return '<' + t + '></' + t + '>'; });
    if (sk !== k && T[sk] != null) {
      var j = 0;
      return T[sk].replace(/<([a-z]+)><\/\1>/g, function (_, t) { var v = vals[j++] || '', tv = T[v.trim()]; return '<' + t + '>' + (tv != null ? tv : v) + '</' + t + '>'; });
    }
    return null;
  }
  // Rebuild an element's content from a translated canonical string, reusing its own inline elements (with their attributes) in order
  function rebuild(el, es) {
    var orig = [];
    (function grab(e) { for (var c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 1) { orig.push(c); grab(c); } })(el);
    var byTag = {}; orig.forEach(function (o) { var t = o.tagName.toLowerCase(); (byTag[t] = byTag[t] || []).push(o); });
    var frag = document.createDocumentFragment(), stack = [frag], re = /<(\/?)([a-z0-9]+)>|([^<]+)/g, m;
    while ((m = re.exec(es))) {
      var top = stack[stack.length - 1];
      if (m[3] != null) { var tx = document.createElement('textarea'); tx.innerHTML = m[3]; top.appendChild(document.createTextNode(tx.value)); }
      else if (m[2] === 'br') top.appendChild(document.createElement('br'));
      else if (!m[1]) { var src = (byTag[m[2]] || []).shift(); var n = src ? src.cloneNode(false) : document.createElement(m[2]); top.appendChild(n); stack.push(n); }
      else if (stack.length > 1) stack.pop();
    }
    var lead = /^\s/.test(el.textContent) ? ' ' : '', trail = /\s$/.test(el.textContent) ? ' ' : '';
    while (el.firstChild) el.removeChild(el.firstChild);
    if (lead) el.appendChild(document.createTextNode(lead));
    el.appendChild(frag);
    if (trail) el.appendChild(document.createTextNode(trail));
  }
  function textNode(n) {
    var v = n.nodeValue, k = norm(v).trim();
    if (!k || ESV.has(k)) return;
    var es = look(esc(k));
    if (es != null) { var tx = document.createElement('textarea'); tx.innerHTML = es; var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0]; n.nodeValue = lead + tx.value + trail; ESV.add(tx.value.trim()); }
  }
  function attrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v && /[A-Za-z]{2}/.test(v)) { var es = T[norm(v).trim()]; if (es != null) el.setAttribute(ATTRS[i], es); }
    }
  }
  function unit(el) {
    var k = canon(el).trim();
    if (!k) return true;
    if (ESV.has(k) || done.get(el) === k) return true;
    var es = look(k);
    if (es != null) { rebuild(el, es); done.set(el, canon(el).trim()); return true; }
    return false;
  }
  function walk(el) {
    if (el.nodeType === 3) { textNode(el); return; }
    if (el.nodeType !== 1 || SKIP[el.tagName] || el.hasAttribute('data-noi18n')) return;
    if (el.tagName === 'text' || el.tagName === 'tspan') { for (var t = el.firstChild; t; t = t.nextSibling) if (t.nodeType === 3) textNode(t); return; }
    if (el.attributes.length) attrs(el);
    if (el.tagName === 'INPUT' && /^(button|submit)$/i.test(el.type) && el.value) { var ev = T[norm(el.value).trim()]; if (ev != null) el.value = ev; }
    if (el.namespaceURI === 'http://www.w3.org/2000/svg') { for (var s = el.firstChild; s; s = s.nextSibling) walk(s); return; }
    if (isLeaf(el) && el.firstChild && unit(el)) return;
    for (var c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 1 && INLINE[c.tagName] && c.tagName !== 'BR' && isLeaf(c)) { if (!unit(c)) for (var d = c.firstChild; d; d = d.nextSibling) walk(d); }
      else walk(c);
    }
  }
  var queued = [], scheduled = false;
  function flush() {
    scheduled = false;
    if (!ready()) return;
    var list = queued; queued = [];
    obs.disconnect();
    for (var i = 0; i < list.length; i++) { var n = list[i]; if (n.isConnected !== false) walk(n.nodeType === 3 && n.parentNode && n.parentNode.nodeType === 1 && isLeaf(n.parentNode) ? n.parentNode : n); }
    if (document.title) { var tt = T[norm(document.title).trim()]; if (tt) document.title = tt; }
    obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function q(n) { queued.push(n); if (!scheduled) { scheduled = true; (window.requestAnimationFrame || setTimeout)(flush); } }
  var obs = new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'childList') m.addedNodes.forEach(function (n) { q(n.nodeType === 3 && m.target ? m.target : n); });
      else if (m.type === 'characterData') q(m.target.parentNode || m.target);
      else q(m.target);
    });
  });
  function first() {
    if (!ready()) { setTimeout(first, 30); return; }
    q(document.body || document.documentElement);
    flush();
    document.documentElement.classList.remove('mm-i18n-wait');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', first); else first();
  // Native dialogs
  ['alert', 'confirm', 'prompt'].forEach(function (f) { var o = window[f]; if (o) window[f] = function (msg) { var a = [].slice.call(arguments); if (typeof msg === 'string' && ready()) a[0] = look(esc(norm(msg).trim())) || msg; return o.apply(window, a); }; });
})();
