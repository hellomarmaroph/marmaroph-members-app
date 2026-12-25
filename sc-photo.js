/* Sacred Connection · profile pictures for both partners.
   Mine: a picture I chose here, else my account's picture (Google etc.).
   My partner's: synced from their phone. Stored in localStorage "sc_photos". */
(function () {
  function load() { try { return JSON.parse(localStorage.getItem('sc_photos') || 'null') || {}; } catch (e) { return {}; } }
  function store(o) { try { localStorage.setItem('sc_photos', JSON.stringify(o)); } catch (e) {} }
  function member() { try { return JSON.parse(localStorage.getItem('marmaroph_member') || 'null') || {}; } catch (e) { return {}; } }
  function okUrl(u) { u = String(u || ''); return /^https:\/\/[^"'<>\s]+$/.test(u) && u.length < 600 || /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(u) && u.length < 60000; }
  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var SCP = {
    me: function () { var o = load(); if (okUrl(o.me)) return o.me; var m = member(); return okUrl(m.photo) ? m.photo : ''; },
    partner: function () { var o = load(); return okUrl(o.partner) ? o.partner : ''; },
    of: function (w) { return w === 'a' ? SCP.me() : SCP.partner(); },
    setPartner: function (u) { var o = load(); if (u && okUrl(u)) { if (o.partner === u) return false; o.partner = u; store(o); return true; } return false; },
    couple: function () { var o = load(); return okUrl(o.couple) ? o.couple : ''; },
    coupleAt: function () { return load().coupleAt || 0; },
    setCouple: function (u, at) { var o = load(); if (!u || !okUrl(u) || (at || 0) <= (o.coupleAt || 0)) return false; o.couple = u; o.coupleAt = at; store(o); return true; },
    clearMine: function () { var o = load(); delete o.me; store(o); },
    /* Open the camera or gallery, crop to a circle-friendly square, keep it small */
    pick: function (cb, kind) {
      var i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.style.display = 'none';
      i.onchange = function () {
        var f = i.files && i.files[0]; if (!f) return;
        var u = URL.createObjectURL(f), img = new Image();
        img.onload = function () {
          var big = kind === 'couple', W0 = big ? 480 : 160, H0 = big ? 400 : 160;
          var sw = img.naturalWidth, sh = img.naturalHeight, r = W0 / H0, cw = sw, ch = sw / r; if (ch > sh) { ch = sh; cw = sh * r; }
          var c = document.createElement('canvas'); c.width = W0; c.height = H0;
          var x = c.getContext('2d'); x.drawImage(img, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, W0, H0);
          URL.revokeObjectURL(u);
          var d = c.toDataURL('image/jpeg', big ? 0.72 : 0.82), o = load();
          [0.6, 0.5, 0.4].forEach(function (q) { if (d.length > 59000) d = c.toDataURL('image/jpeg', q); });
          if (big) { o.couple = d; o.coupleAt = Date.now(); } else o.me = d;
          store(o);
          try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
          if (cb) cb(d);
        };
        img.src = u; i.remove();
      };
      document.body.appendChild(i); i.click();
    },
    /* Round picture, or the first letter on a warm gradient */
    avatar: function (w, size, name, extra) {
      var p = SCP.of(w), s = size || 40, st = 'width:' + s + 'px;height:' + s + 'px;border-radius:50%;flex:none;' + (extra || '');
      if (p) return '<img src="' + esc(p) + '" alt="" style="' + st + 'object-fit:cover;border:2px solid ' + (w === 'a' ? '#e6b98f' : '#e89ab8') + ';box-shadow:0 4px 14px rgba(0,0,0,.35)">';
      return '<span style="' + st + 'display:inline-flex;align-items:center;justify-content:center;font-family:Cormorant Garamond,serif;font-size:' + Math.round(s * .5) + 'px;color:#2a0717;background:linear-gradient(135deg,' + (w === 'a' ? '#f3d9a4,#e6b98f' : '#ffc2d6,#e89ab8') + ');box-shadow:0 4px 14px rgba(0,0,0,.35)">' + esc(String(name || '?').charAt(0).toUpperCase()) + '</span>';
    }
  };
  window.SCP = SCP;
})();
