/* Marmaroph · "Something not working?" button
   A small glass help button on the app and ritual pages. It opens a sheet to email the team,
   with the page, ritual, device and member already filled in so problems are easy to fix.
   Position: <script src="support.js" data-bottom="100px" data-side="left"></script> */
(function () {
  var EMAIL = 'hello@marmaroph.com';
  var WA = '17865998908';
  var me = document.currentScript;
  var BOTTOM = (me && me.getAttribute('data-bottom')) || '18px';
  var SIDE = (me && me.getAttribute('data-side')) || 'left';
  var Z = (me && me.getAttribute('data-z')) || '2147482000';
  function T(s) { return window.mmT ? window.mmT(s) : s; }
  function dev() {
    var u = navigator.userAgent, d = /iPhone|iPad/.test(u) ? 'iPhone' : /Android/.test(u) ? 'Android' : 'Computer';
    var b = /Instagram/.test(u) ? 'Instagram' : /FBAN|FBAV/.test(u) ? 'Facebook' : /WhatsApp/.test(u) ? 'WhatsApp' : /SamsungBrowser/.test(u) ? 'Samsung Internet' : /EdgA|EdgiOS|Edg\//.test(u) ? 'Edge' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /CriOS|Chrome/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'Browser';
    var v = (u.match(/OS (\d+[_.]\d+)/) || u.match(/Android (\d+)/) || [])[1];
    return d + (v ? ' ' + v.replace('_', '.') : '') + ' · ' + b;
  }
  function info() {
    var m = {}; try { m = JSON.parse(localStorage.getItem('marmaroph_member') || '{}') || {}; } catch (e) {}
    var page = document.title || location.pathname;
    var lines = [
      '', '', '— — —',
      'Page: ' + page + ' (' + location.pathname.replace(/^\//, '') + ')',
      'Screen: ' + ((document.querySelector('.screen.active') || {}).id || '-'),
      'Member: ' + (m.memberId || (new URLSearchParams(location.search)).get('memberId') || '-') + (m.loginEmail ? ' · ' + m.loginEmail : ''),
      'Device: ' + dev(),
      'App installed: ' + ((window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) ? 'yes' : 'no'),
      'Language: ' + (document.documentElement.lang || navigator.language),
      'Time: ' + new Date().toISOString()
    ];
    return { page: page, text: lines.join('\n') };
  }
  function css() {
    var s = document.createElement('style');
    s.textContent = [
      '.mms-fab{position:fixed;' + SIDE + ':14px;bottom:calc(' + BOTTOM + ' + env(safe-area-inset-bottom));z-index:' + Z + ';width:34px;height:34px;border-radius:50%;cursor:pointer;',
      'display:flex;align-items:center;justify-content:center;border:1px solid rgba(232,206,160,.38);color:#f1dcb4;font:600 15px/1 Georgia,serif;',
      'background:rgba(3,41,45,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 6px 18px rgba(0,0,0,.25);opacity:.82;transition:transform .2s,opacity .2s}',
      '.mms-fab:active{transform:scale(.92);opacity:1}',
      '.mms{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(1,20,23,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .3s;font-family:Montserrat,system-ui,sans-serif}',
      '.mms.on{opacity:1}',
      '.mms-card{position:relative;width:min(430px,100%);margin:0 12px calc(18px + env(safe-area-inset-bottom));padding:24px 22px 18px;border-radius:26px;color:#fdf8ef;overflow:hidden;',
      'background:linear-gradient(155deg,rgba(10,92,96,.94),rgba(3,41,45,.97));border:1px solid rgba(232,206,160,.28);box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(30px);transition:transform .4s cubic-bezier(.2,.8,.2,1)}',
      '.mms.on .mms-card{transform:none}',
      '.mms-card:before{content:"";position:absolute;width:200px;height:200px;right:-70px;top:-90px;border-radius:50%;background:radial-gradient(circle,rgba(232,206,160,.22),transparent 65%)}',
      '.mms-x{position:absolute;top:12px;right:14px;background:none;border:0;color:rgba(253,248,239,.5);font-size:20px;cursor:pointer}',
      '.mms-k{font-size:9px;letter-spacing:2.4px;text-transform:uppercase;color:#e8cea0;margin-bottom:6px;position:relative}',
      '.mms h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:25px;line-height:1.15;margin:0 0 6px;position:relative}',
      '.mms p{font-size:12px;line-height:1.55;color:rgba(253,248,239,.7);margin:0 0 14px;position:relative}',
      '.mms textarea{width:100%;box-sizing:border-box;min-height:84px;padding:12px 14px;border-radius:16px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#fdf8ef;font:13px/1.45 Montserrat,system-ui,sans-serif;resize:none;outline:none;position:relative}',
      '.mms textarea::placeholder{color:rgba(253,248,239,.45)}',
      '.mms-btn{display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:30px;font:700 12px Montserrat,system-ui,sans-serif;letter-spacing:1.8px;text-transform:uppercase;cursor:pointer;color:#033039;background:linear-gradient(135deg,#f6e4c3,#c9925f);box-shadow:0 10px 24px rgba(201,146,95,.3);position:relative}',
      '.mms-alt{display:block;text-align:center;margin-top:10px;font-size:11px;color:rgba(253,248,239,.6);position:relative}',
      '.mms-alt a{color:#9fd6eb;text-decoration:none}'
    ].join('');
    document.head.appendChild(s);
  }
  function open() {
    if (document.getElementById('mms')) return;
    var o = document.createElement('div'); o.id = 'mms'; o.className = 'mms';
    o.onclick = function (e) { if (e.target === o) close(); };
    o.innerHTML = '<div class="mms-card"><button class="mms-x" aria-label="Close">&#10005;</button>'
      + '<div class="mms-k">' + T('We are here for you') + '</div>'
      + '<h3>' + T('Something not working?') + '</h3>'
      + '<p>' + T('Tell us what happened. We reply on WhatsApp.') + '</p>'
      + '<textarea id="mmsMsg" placeholder="' + T('What happened? What were you trying to do?') + '"></textarea>'
      + '<button class="mms-btn" id="mmsSend">' + T('Send on WhatsApp') + '</button>'
      + '<div class="mms-alt">' + T('Or write to') + ' <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></div></div>';
    document.body.appendChild(o);
    o.querySelector('.mms-x').onclick = close;
    o.querySelector('#mmsSend').onclick = function () {
      var i = info(), msg = document.getElementById('mmsMsg').value.trim();
      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent((msg || T('Hi Marmaroph, something is not working.')) + i.text);
      var w = null; try { w = window.open(url, '_blank'); } catch (e) {} if (!w) { try { window.top.location.href = url; } catch (e) { location.href = url; } }
      setTimeout(close, 600);
    };
    requestAnimationFrame(function () { o.classList.add('on'); });
  }
  function close() { var o = document.getElementById('mms'); if (o) { o.classList.remove('on'); setTimeout(function () { o.remove(); }, 300); } }
  window.mmSupport = open;
  function init() {
    css();
    var b = document.createElement('button'); b.className = 'mms-fab'; b.setAttribute('aria-label', 'Help'); b.title = 'Something not working?';
    b.textContent = '?'; b.onclick = open; b.setAttribute('data-noi18n', '');
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
