/* Notificaciones push de El Capitolio (se carga dentro del service worker de la app) */
self.addEventListener('push', function (e) {
  var d = {}
  try { d = e.data ? e.data.json() : {} } catch (err) { d = { title: 'El Capitolio', body: e.data ? e.data.text() : '' } }
  e.waitUntil(self.registration.showNotification(d.title || 'El Capitolio', {
    body: d.body || '',
    icon: '/icon-192.png',
    badge: '/badge-96.png',
    tag: d.tag || undefined,
    data: { url: d.url || '/' }
  }))
})
self.addEventListener('notificationclick', function (e) {
  e.notification.close()
  var url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ws) {
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i]
      if ('focus' in w) { if ('navigate' in w) w.navigate(url); return w.focus() }
    }
    return self.clients.openWindow(url)
  }))
})
