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
    clearMine: function () { var o = load(); delete o.me; store(o); },
    /* Open the camera or gallery, crop to a circle-friendly square, keep it small */
    pick: function (cb) {
      var i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.style.display = 'none';
      i.onchange = function () {
        var f = i.files && i.files[0]; if (!f) return;
        var u = URL.createObjectURL(f), img = new Image();
        img.onload = function () {
          var s = Math.min(img.naturalWidth, img.naturalHeight), c = document.createElement('canvas'); c.width = c.height = 160;
          var x = c.getContext('2d'); x.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 160, 160);
          URL.revokeObjectURL(u);
          var d = c.toDataURL('image/jpeg', 0.82), o = load(); o.me = d; store(o);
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
