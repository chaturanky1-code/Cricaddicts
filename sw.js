/* CRIC ADDICTS – service worker.
Deliberately caches NOTHING. Every request goes straight to the network, so every phone always sees the live shared data
(Google Apps Script) and the latest app file. It only exists so the site can be installed as an app.
If the phone is offline when a page is opened, a short message is shown instead of a blank screen. /
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
if (e.request.method !== 'GET') return; // saves, logins etc. are never touched
if (e.request.mode === 'navigate') {
e.respondWith(fetch(e.request).catch(() => new Response(
'<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#0a0a0a;color:#fff;text-align:center;padding:48px 20px"><h2 style="color:#f5b301">CRIC ADDICTS</h2><p>You are offline.<br>Connect to the internet and open the app again.</p></body>',
{ headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
}
/* everything else: no respondWith → the browser handles it normally, straight from the network /
});
