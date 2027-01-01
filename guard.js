/* Marmaroph guard: loads first on every page.
   1. Only our own pages may send the app instructions.
   2. Every chosen file is checked for type, real content and size before the app reads it.
   3. mmEsc() makes text from other people safe to show. */
(function () {
  'use strict';
  var TYPES = ['memberData', 'setRitual', 'mmChapterUpdate', 'mmRitualComplete', 'scNeedProfile', 'scLangDone', 'scRoundDone', 'scStage', 'planSaved', 'levelUp', 'memberName', 'sanctuaryResult'];
  var OK = /^https:\/\/((www|app|link)\.)?marmaroph\.com$|^https:\/\/www-marmaroph-com\.filesusr\.com$/;
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || typeof d !== 'object' || e.origin === location.origin || OK.test(e.origin)) return;
    if (TYPES.indexOf(d.type) > -1 || 'memberName' in d || 'firstName' in d || 'name' in d) e.stopImmediatePropagation();
  }, true);

  var MB = 1048576, es = function () { return /^es/i.test(document.documentElement.lang || ''); };
  var KIND = {
    image: { max: 15 * MB, ext: /\.(jpe?g|png|webp|heic|heif)$/i, en: 'Please choose a JPG, PNG, WebP or HEIC photo.', es: 'Elige una foto JPG, PNG, WebP o HEIC.' },
    pdf: { max: 15 * MB, ext: /\.pdf$/i, en: 'Please choose a PDF or CSV file.', es: 'Elige un archivo PDF o CSV.' },
    text: { max: 5 * MB, ext: /\.(csv|txt)$/i, en: 'Please choose a CSV or TXT file.', es: 'Elige un archivo CSV o TXT.' }
  };
  function looksLike(b, kind) {
    var s = String.fromCharCode.apply(null, b.subarray(0, 1024));
    if (kind === 'pdf') return s.indexOf('%PDF-') > -1;
    if (kind === 'text') return s.indexOf('\u0000') < 0 || (b[0] === 255 && b[1] === 254) || (b[0] === 254 && b[1] === 255);
    return (b[0] === 255 && b[1] === 216 && b[2] === 255) || s.slice(0, 8) === '\u0089PNG\r\n\u001a\n' || (s.slice(0, 4) === 'RIFF' && s.slice(8, 12) === 'WEBP') || (s.slice(4, 8) === 'ftyp' && /^(hei|hev|mif1|msf1)/.test(s.slice(8, 12)));
  }
  /* resolves '' when the file is fine, or a message to show her */
  window.mmCheckFile = function (file, kinds) {
    return new Promise(function (done) {
      var kind = kinds.filter(function (k) { return KIND[k].ext.test(file.name) || (k === 'image' && !/\.\w+$/.test(file.name)); })[0], t = es() ? 'es' : 'en';
      if (!kind) return done(KIND[kinds[0]][t]);
      if (!file.size) return done(es() ? 'Ese archivo está vacío.' : 'That file is empty.');
      if (file.size > KIND[kind].max) return done((es() ? 'Ese archivo es muy grande. El máximo es ' : 'That file is too big. The limit is ') + KIND[kind].max / MB + ' MB.');
      var r = new FileReader();
      r.onerror = function () { done(es() ? 'No pudimos leer ese archivo.' : 'We couldn’t read that file.'); };
      r.onload = function () { done(looksLike(new Uint8Array(r.result), kind) ? '' : KIND[kind][t]); };
      r.readAsArrayBuffer(file.slice(0, 1024));
    });
  };
  function say(m) {
    var n = document.getElementById('mmGuardNote') || document.body.appendChild(document.createElement('div'));
    n.id = 'mmGuardNote'; n.setAttribute('role', 'alert'); n.textContent = m;
    n.style.cssText = 'position:fixed;left:16px;right:16px;bottom:24px;max-width:420px;margin:auto;z-index:2147483000;background:#fff;color:#044147;border:2px solid #b8612a;border-radius:16px;padding:14px 18px;font:600 15px/1.45 Montserrat,Arial,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)';
    clearTimeout(say.t); say.t = setTimeout(function () { n.remove(); }, 6000);
  }
  window.mmGuardSay = say;
  window.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.type !== 'file' || !el.files || !el.files.length) return;
    if (el._mmOk) { el._mmOk = false; return; }
    e.stopImmediatePropagation();
    var a = (el.accept || '').toLowerCase(), kinds = [];
    if (/image/.test(a) || !a) kinds.push('image');
    if (/pdf/.test(a)) kinds.push('pdf');
    if (/csv|txt|text/.test(a)) kinds.push('text');
    var files = [].slice.call(el.files), bad = files.length > 12 ? (es() ? 'Elige hasta 12 archivos a la vez.' : 'Please choose up to 12 files at a time.') : '';
    Promise.all(files.map(function (f) { return window.mmCheckFile(f, kinds); })).then(function (r) {
      bad = bad || r.filter(Boolean)[0];
      if (bad) { el.value = ''; say(bad); return; }
      el._mmOk = true; el.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }, true);

  window.mmEsc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
})();
