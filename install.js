/* Marmaroph · Download the app
   One entry point for every "Download app" button: mmInstall().
   Android, Chrome-family browsers: the system Install prompt opens straight away.
   Android, Instagram / WhatsApp / Facebook / TikTok / Firefox: the page jumps into Chrome, where one more tap installs.
   iPhone: a guide with an arrow pointing at the exact Share button. */
(function () {
  var evt = null, URL_APP = 'https://app.marmaroph.com/';
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); evt = e; window.deferredInstallPrompt = e;
    var b = document.getElementById('mmiGo'); if (b) b.classList.add('ready');
  });
  window.addEventListener('appinstalled', function () { evt = null; done(); });

  function ua() { return navigator.userAgent || ''; }
  var IOS = /iPhone|iPad|iPod/.test(ua()) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var ANDROID = /Android/.test(ua());
  var IN_APP = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Line\/|WhatsApp|TikTok|musical_ly|BytedanceWebview|Snapchat|Twitter|LinkedInApp|Pinterest|GSA\/|; wv\)/.test(ua());
  var FIREFOX = /Firefox|FxiOS/.test(ua());
  var SAMSUNG = /SamsungBrowser/.test(ua());
  var EDGE = /EdgA|EdgiOS/.test(ua());
  var OPERA = /OPR\/|OPT\//.test(ua());
  var CHROMEISH = /Chrome\//.test(ua()) && !IN_APP && !FIREFOX;
  var IOS_SAFARI = IOS && /Safari/.test(ua()) && !/CriOS|FxiOS|EdgiOS|OPT\//.test(ua()) && !IN_APP;
  var IOS_CHROME = IOS && /CriOS/.test(ua());
  var IN_FRAME = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

  function installed() { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
  function T(s) { return window.mmT ? window.mmT(s) : s; }
  function here() { var p = location.pathname.replace(/^\//, ''); return URL_APP + (p && p !== 'index.html' ? p : '') ; }

  function css() {
    if (document.getElementById('mmiCss')) return;
    var s = document.createElement('style'); s.id = 'mmiCss';
    s.textContent = [
      '.mmi{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(1,20,23,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .35s;font-family:Montserrat,system-ui,sans-serif}',
      '.mmi.on{opacity:1}.mmi.top{align-items:flex-start}',
      '.mmi-card{position:relative;width:min(430px,100%);margin:0 12px calc(18px + env(safe-area-inset-bottom));padding:26px 22px 20px;border-radius:26px;color:#fdf8ef;overflow:hidden;',
      'background:linear-gradient(155deg,rgba(10,92,96,.92),rgba(3,41,45,.96));border:1px solid rgba(232,206,160,.28);box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(30px);transition:transform .45s cubic-bezier(.2,.8,.2,1)}',
      '.mmi.top .mmi-card{margin:calc(80px + env(safe-area-inset-top)) 12px 0}',
      '.mmi.on .mmi-card{transform:none}',
      '.mmi-card:before{content:"";position:absolute;width:220px;height:220px;right:-70px;top:-90px;border-radius:50%;background:radial-gradient(circle,rgba(232,206,160,.25),transparent 65%);animation:mmiGlow 6s ease-in-out infinite alternate}',
      '@keyframes mmiGlow{to{transform:translate(-40px,30px) scale(1.2)}}',
      '.mmi-x{position:absolute;top:12px;right:14px;background:none;border:0;color:rgba(253,248,239,.5);font-size:20px;cursor:pointer;z-index:2}',
      '.mmi-logo{width:64px;height:64px;border-radius:18px;background:url(icon-192.png?v=4) center/cover;box-shadow:0 8px 22px rgba(0,0,0,.35);margin:0 auto 14px;position:relative;animation:mmiFloat 3.2s ease-in-out infinite}',
      '@keyframes mmiFloat{50%{transform:translateY(-5px)}}',
      '.mmi-k{text-align:center;font-size:9px;letter-spacing:2.4px;text-transform:uppercase;color:#e8cea0;margin-bottom:6px;position:relative}',
      '.mmi h3{text-align:center;font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:26px;line-height:1.15;margin:0 0 16px;position:relative}',
      '.mmi-step{display:flex;align-items:center;gap:13px;padding:11px 12px;margin:0 0 8px;border-radius:16px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);position:relative;font-size:13px;line-height:1.45}',
      '.mmi-step i{flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:12px;font-weight:600;color:#033039;background:linear-gradient(135deg,#f1dcb4,#c9925f)}',
      '.mmi-step b{color:#f1dcb4;font-weight:600}',
      '.mmi-btn{display:block;width:100%;margin-top:14px;padding:15px;border:0;border-radius:30px;font-family:inherit;font-size:12px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;cursor:pointer;color:#033039;background:linear-gradient(135deg,#f6e4c3,#c9925f);box-shadow:0 10px 24px rgba(201,146,95,.35);position:relative}',
      '.mmi-btn.wait{opacity:.55}.mmi-btn.ready{opacity:1;animation:mmiPulse 1.8s ease-in-out infinite}',
      '@keyframes mmiPulse{50%{box-shadow:0 10px 34px rgba(241,220,180,.7)}}',
      '.mmi-ghost{display:block;width:100%;margin-top:8px;padding:11px;border:0;background:none;color:rgba(253,248,239,.6);font-family:inherit;font-size:11px;letter-spacing:1px;cursor:pointer;position:relative}',
      '.mmi-note{font-size:11px;line-height:1.5;color:rgba(253,248,239,.6);text-align:center;margin:10px 0 0;position:relative}',
      '.mmi-arrow{position:fixed;z-index:2147483001;width:46px;height:46px;pointer-events:none;color:#f1dcb4;filter:drop-shadow(0 4px 10px rgba(0,0,0,.5))}',
      '.mmi-arrow.down{bottom:calc(6px + env(safe-area-inset-bottom));left:50%;margin-left:-23px;animation:mmiDown 1.1s ease-in-out infinite}',
      '.mmi-arrow.up{top:calc(4px + env(safe-area-inset-top));right:10px;animation:mmiUp 1.1s ease-in-out infinite}',
      '@keyframes mmiDown{50%{transform:translateY(10px)}}@keyframes mmiUp{50%{transform:translateY(-10px)}}',
      '.mmi-share{display:inline-flex;vertical-align:-4px;width:18px;height:18px}'
    ].join('');
    document.head.appendChild(s);
  }
  var SHARE = '<svg class="mmi-share" viewBox="0 0 24 24" fill="none" stroke="#f1dcb4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M6 11H5v10h14V11h-1"/></svg>';
  var ARROW_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V5"/><path d="m6 11 6-6 6 6"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></svg>';

  function close() {
    var o = document.getElementById('mmi'); if (o) { o.classList.remove('on'); setTimeout(function () { o.remove(); }, 350); }
    var a = document.getElementById('mmiArrow'); if (a) a.remove();
  }
  function sheet(opts) {
    css(); close();
    var o = document.createElement('div'); o.id = 'mmi'; o.className = 'mmi' + (opts.top ? ' top' : '');
    o.onclick = function (e) { if (e.target === o) close(); };
    o.innerHTML = '<div class="mmi-card"><button class="mmi-x" aria-label="Close">&#10005;</button><div class="mmi-logo"></div>'
      + '<div class="mmi-k">' + T('Download Marmaroph') + '</div><h3>' + T(opts.title) + '</h3>'
      + (opts.steps || []).map(function (t, i) { return '<div class="mmi-step"><i>' + (i + 1) + '</i><span>' + T(t) + '</span></div>'; }).join('')
      + (opts.btn ? '<button class="mmi-btn' + (opts.btnWait ? ' wait' : '') + '" id="mmiGo">' + T(opts.btn) + '</button>' : '')
      + (opts.note ? '<p class="mmi-note">' + T(opts.note) + '</p>' : '')
      + '<button class="mmi-ghost">' + T(opts.ghost || 'Got it') + '</button></div>';
    document.body.appendChild(o);
    o.querySelector('.mmi-x').onclick = close;
    o.querySelector('.mmi-ghost').onclick = opts.onGhost || close;
    if (opts.btn) o.querySelector('#mmiGo').onclick = opts.onBtn;
    if (opts.arrow) {
      var a = document.createElement('div'); a.id = 'mmiArrow'; a.className = 'mmi-arrow ' + opts.arrow;
      a.innerHTML = opts.arrow === 'up' ? ARROW_UP : ARROW;
      document.body.appendChild(a);
    }
    requestAnimationFrame(function () { o.classList.add('on'); });
    return o;
  }
  function done() {
    close();
    try { if (window.showToast) showToast(T('Marmaroph is on your phone ✦')); } catch (e) {}
    ['dlBtn', 'wiInstall'].forEach(function (id) { var b = document.getElementById(id); if (b) b.style.display = 'none'; });
    var d = document.getElementById('dlDone'); if (d) d.style.display = 'block';
  }
  function prompt() {
    var e = evt; if (!e) return false;
    e.prompt();
    e.userChoice.then(function (c) { evt = null; window.deferredInstallPrompt = null; if (c && c.outcome === 'accepted') done(); });
    return true;
  }

  /* Android browsers that can't install: open the same page in Chrome */
  function toChrome() {
    var target = here() + '?install=1';
    var intent = 'intent://' + target.replace(/^https:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(target) + ';end';
    try { if (IN_FRAME) { window.top.location.href = intent; return; } } catch (e) {}
    location.href = intent;
  }
  function androidSteps() {
    var s;
    if (SAMSUNG) s = ['Tap the menu <b>&#9776;</b> at the bottom right', 'Tap <b>Add page to</b>, then <b>Home screen</b>', 'Tap <b>Add</b>. Marmaroph appears with your apps'];
    else if (EDGE) s = ['Tap the menu <b>&#8943;</b> at the bottom', 'Tap <b>Add to phone</b>', 'Tap <b>Install</b>. Marmaroph appears with your apps'];
    else if (OPERA) s = ['Tap the menu <b>&#8942;</b>', 'Tap <b>Add to</b>, then <b>Home screen</b>', 'Tap <b>Add</b>. Marmaroph appears with your apps'];
    else if (FIREFOX) s = ['Tap the menu <b>&#8942;</b>', 'Tap <b>Add app to Home screen</b>', 'Tap <b>Add</b>. Marmaroph appears with your apps'];
    else s = ['Tap the menu <b>&#8942;</b> at the top right', 'Tap <b>Install app</b> or <b>Add to Home screen</b>', 'Tap <b>Install</b>. Marmaroph appears with your apps'];
    return s;
  }

  window.mmInstall = function () {
    if (installed()) { if (window.showToast) showToast(T('You are already using the app!')); else done(); return; }
    if (prompt()) return;
    if (ANDROID) {
      if (IN_APP || FIREFOX || IN_FRAME || !CHROMEISH) {
        sheet({ title: 'Download in Chrome', note: 'This browser can’t install apps. Chrome opens on the same page, then tap Download.',
          btn: 'Open in Chrome', onBtn: toChrome, ghost: 'Show me another way',
          onGhost: function () { sheet({ title: 'On your phone', steps: androidSteps() }); } });
        return;
      }
      /* Chrome, Edge, Samsung Internet, Opera: a single Download button, no steps */
      var o = sheet({ title: 'Download Marmaroph', btn: 'Download', btnWait: true,
        onBtn: function () { if (!prompt()) sheet({ title: 'On your phone', steps: androidSteps() }); } });
      var tries = 0, t = setInterval(function () {
        if (evt) { clearInterval(t); var b = document.getElementById('mmiGo'); if (b) b.classList.add('ready'); }
        else if (++tries > 12) { clearInterval(t); if (!evt && document.getElementById('mmi') === o) sheet({ title: 'On your phone', steps: androidSteps() }); }
      }, 250);
      return;
    }
    if (IOS) {
      if (IN_APP) {
        sheet({ top: true, title: 'Open in Safari first', steps: ['Tap <b>&#8943;</b> or the compass at the top or bottom of this screen', 'Tap <b>Open in Safari</b>', 'Tap <b>Download app</b> again'],
          btn: 'Copy link', onBtn: function () { try { navigator.clipboard.writeText(here()); this.textContent = T('Link copied ✓'); } catch (e) {} } });
        return;
      }
      if (IOS_SAFARI) { sheet({ top: true, arrow: 'down', title: 'Add Marmaroph to your iPhone', steps: ['Tap the Share button ' + SHARE + ' at the bottom of the screen', 'Scroll and tap <b>Add to Home Screen</b>', 'Tap <b>Add</b>. Marmaroph opens like any app'] }); return; }
      if (IOS_CHROME || EDGE) { sheet({ arrow: 'up', title: 'Add Marmaroph to your iPhone', steps: ['Tap the Share button ' + SHARE + ' at the top right', 'Tap <b>Add to Home Screen</b>', 'Tap <b>Add</b>. Marmaroph opens like any app'] }); return; }
      sheet({ title: 'Add Marmaroph to your iPhone', steps: ['Open this page in <b>Safari</b>', 'Tap the Share button ' + SHARE + ', then <b>Add to Home Screen</b>', 'Tap <b>Add</b>. Marmaroph opens like any app'],
        btn: 'Copy link', onBtn: function () { try { navigator.clipboard.writeText(here()); this.textContent = T('Link copied ✓'); } catch (e) {} } });
      return;
    }
    if (typeof window.mmDesktopInstall === 'function') { window.mmDesktopInstall(); return; }
    sheet({ title: 'Open it on your phone', steps: ['Open <b>app.marmaroph.com</b> on your phone', 'Tap <b>Download app</b>'] });
  };

  /* Arrived from another browser with ?install=1: one more tap installs */
  if (/[?&]install=1/.test(location.search) && !installed()) {
    var show = function () {
      sheet({ title: 'One more tap',
        btn: 'Download', btnWait: !evt,
        onBtn: function () { if (!prompt()) sheet({ title: 'On your phone', steps: androidSteps() }); } });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 900); }); else setTimeout(show, 900);
  }
})();
