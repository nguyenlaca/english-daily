/* English Daily – service worker: giúp web mở được khi không có mạng.
   - File của web: lấy bản mới trên mạng trước (để luôn cập nhật), mất mạng hoặc mạng quá chậm thì dùng bản đã lưu.
   - Font chữ Google: dùng bản đã lưu nếu có.
   - Đăng nhập / đồng bộ (Firebase, googleapis): không can thiệp. */
const CACHE = 'english-daily-v24';
const CORE = [
  './', 'index.html', 'css/style.css', 'js/data.js', 'js/glossary.js', 'js/grammar.js', 'js/vocab4.js', 'js/more.js', 'js/more2.js', 'js/more3.js', 'js/more4.js', 'js/journal.js', 'js/app.js', 'js/firebase-config.js', 'js/sync.js',
  'js/vendor/firebase.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  // cache: 'reload' = bỏ qua bộ nhớ đệm của trình duyệt, luôn lấy file mới nhất từ máy chủ
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('english-daily-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (FONT_HOSTS.includes(url.hostname)) { e.respondWith(cacheFirst(req)); return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return; // kiểm tra cập nhật: luôn hỏi thẳng máy chủ
  e.respondWith(networkFirst(req));
});

async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === 'opaque') (await caches.open(CACHE)).put(req, res.clone());
    return res;
  } catch (err) {
    return new Response('', { status: 504 });
  }
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  // no-cache: hỏi lại máy chủ xem file có đổi không (nhanh, nhưng không bao giờ dùng bản cũ khi có mạng)
  const net = (req.mode === 'navigate' ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req, { cache: 'no-cache' })).then(res => {
    if (res.ok) cache.put(req, res.clone());
    return res;
  });
  try {
    // Mạng chậm quá 4 giây thì dùng tạm bản đã lưu (bản mới vẫn được lưu cho lần sau)
    return await Promise.race([net, new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
  } catch (err) {
    const hit = await cache.match(req) || await cache.match(req, { ignoreSearch: true }) ||
      (req.mode === 'navigate' ? await cache.match('./') || await cache.match('index.html') : null);
    if (hit) { net.catch(() => {}); return hit; }
    return net.catch(() => new Response('Không có mạng', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
  }
}
