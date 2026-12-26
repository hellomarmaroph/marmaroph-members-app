var CACHE = 'marmaroph-v245';

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.keys().then(function(names) {
      return Promise.all(
        names.map(function(n) { return caches.delete(n); })
      );
    }).then(function() { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(names) {
      return Promise.all(
        names.filter(function(n) { return n !== CACHE; })
             .map(function(n) { return caches.delete(n); })
      );
    }).then(function() { return self.clients.claim(); })
  );
});

// A Ritual Sister invite pushed from the server while the app is closed
self.addEventListener('push', function(e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Your Ritual Sister is starting', {
    body: d.body || 'Practise together now?',
    icon: 'https://app.marmaroph.com/icon-192.png',
    tag: d.tag || 'qa-invite',
    renotify: true,
    data: { url: d.url || './marmaroph-ritual-quiet-abundance.html?join=1' }
  }));
});

self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  var target = e.notification.data && e.notification.data.url;
  if (target) {
    e.waitUntil(clients.matchAll({type: 'window'}).then(function(list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf('quiet-abundance') !== -1 && 'navigate' in list[i]) {
          return list[i].navigate(target).then(function(c) { return c && c.focus(); });
        }
      }
      return clients.openWindow(target);
    }));
    return;
  }
  e.waitUntil(
    clients.matchAll({type: 'window'}).then(function(list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf('marmaroph-members-app') !== -1 && 'focus' in list[i]) {
          return list[i].focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('./index.html');
      }
    })
  );
});

self.addEventListener('fetch', function(e) {
  var url = e.request.url;
  if (url.indexOf('googleapis.com') !== -1 || url.indexOf('marmaroph.com/_functions') !== -1) {
    return;
  }
  // Our own files: always check the server for a newer copy (skip the 10-minute browser cache)
  var own = e.request.method === 'GET' && url.indexOf(self.location.origin) === 0;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      (own ? fetch(url, {cache: 'no-cache', credentials: 'same-origin'}) : fetch(e.request)).catch(function() {
        return caches.match(e.request);
      })
    );
    return;
  }
  e.respondWith(
    (own ? fetch(e.request, {cache: 'no-cache'}) : fetch(e.request)).then(function(res) {
      if (res.ok) {
        var clone = res.clone();
        caches.open(CACHE).then(function(c) { c.put(e.request, clone); });
      }
      return res;
    }).catch(function() {
      return caches.match(e.request);
    })
  );
});
