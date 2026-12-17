/*
 * English Daily – Đăng nhập Google & đồng bộ tiến độ giữa các máy (Firebase).
 * Chỉ chạy khi js/firebase-config.js đã có cấu hình. Không có cấu hình thì web vẫn chạy như cũ,
 * tiến độ chỉ lưu trên trình duyệt.
 *
 * Tiến độ của mỗi tài khoản nằm ở Firestore: users/{uid} = { json: "<tiến độ dạng JSON>", updatedAt, email }
 */
const App = window.EnglishDailyApp;
const cfg = window.FIREBASE_CONFIG;
const $ = s => document.querySelector(s);

const box = $('#syncBox'), badge = $('#syncBadge');
const statusEl = $('#syncStatus'), loginBtn = $('#syncLogin'), logoutBtn = $('#syncLogout'), nowBtn = $('#syncNow');

if (App && cfg && cfg.apiKey && cfg.projectId && box) start();

async function start() {
  box.hidden = false; badge.hidden = false;
  setStatus('idle', 'Đang kết nối…');
  let fb;
  try {
    fb = await import('./vendor/firebase.js?v=8');
  } catch (e) {
    setStatus('error', 'Không tải được phần đồng bộ. Kiểm tra mạng rồi tải lại trang.');
    return;
  }
  const app = fb.initializeApp(cfg);
  const auth = fb.getAuth(app);
  const db = fb.getFirestore(app);
  const provider = new fb.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try { await fb.setPersistence(auth, fb.browserLocalPersistence); } catch (e) { /* dùng mặc định */ }

  let user = null, timer = null, busy = false, again = false, lastOk = null;
  const ref = () => fb.doc(db, 'users', user.uid);
  const strip = st => { const c = Object.assign({}, st); delete c.updatedAt; return JSON.stringify(c); };

  // Đọc tiến độ trên máy chủ → gộp với máy này → ghi lại nếu có khác biệt
  async function sync() {
    if (!user) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(timer); timer = null;
    setStatus('busy', 'Đang đồng bộ…');
    try {
      const snap = await fb.getDoc(ref());
      let remote = null;
      if (snap.exists()) { try { remote = JSON.parse(snap.data().json); } catch (e) { remote = null; } }
      const local = App.getState();
      const merged = App.merge(local, remote);
      if (strip(merged) !== strip(local)) App.replaceState(merged);
      if (!remote || strip(merged) !== strip(remote)) {
        await fb.setDoc(ref(), { json: JSON.stringify(App.getState()), updatedAt: Date.now(), email: user.email || '' });
      }
      lastOk = new Date();
      setStatus('ok', `Đã đồng bộ lúc ${lastOk.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`);
    } catch (e) {
      const code = (e && e.code) || '';
      if (/permission-denied/.test(code)) setStatus('error', 'Máy chủ từ chối ghi dữ liệu. Kiểm tra mục Rules của Firestore.');
      else if (/unavailable|network/.test(code) || !navigator.onLine) setStatus('error', 'Chưa có mạng – sẽ đồng bộ lại khi có mạng.');
      else setStatus('error', 'Đồng bộ lỗi: ' + (code || e.message || e));
    } finally {
      busy = false;
      if (again) { again = false; schedule(1500); }
    }
  }
  function schedule(ms = 4000) {
    if (!user) return;
    clearTimeout(timer);
    timer = setTimeout(sync, ms);
    if (!busy) setStatus('pending', 'Có thay đổi mới, sắp đồng bộ…');
  }

  App.onSave(() => schedule());
  document.addEventListener('visibilitychange', () => {
    if (!user) return;
    if (document.visibilityState === 'hidden') { if (timer) sync(); } // rời trang: gửi ngay phần vừa học
    else sync(); // quay lại trang: lấy tiến độ mới nhất từ máy khác
  });
  window.addEventListener('online', () => user && sync());

  onAuth(null);
  fb.getRedirectResult(auth).catch(e => showLoginError(e));
  fb.onAuthStateChanged(auth, u => { user = u; onAuth(u); if (App.setAccount) App.setAccount(!!u); if (u) sync(); });

  loginBtn.onclick = async () => {
    try { await fb.signInWithPopup(auth, provider); }
    catch (e) {
      const code = (e && e.code) || '';
      if (/popup-blocked|operation-not-supported/.test(code)) {
        try { await fb.signInWithRedirect(auth, provider); } catch (e2) { showLoginError(e2); }
      } else showLoginError(e);
    }
  };
  logoutBtn.onclick = async () => {
    if (!confirm('Đăng xuất? Tiến độ vẫn được giữ trên máy này và trên tài khoản.')) return;
    if (timer) await sync();
    await fb.signOut(auth);
    App.toast('👋 Đã đăng xuất');
  };
  nowBtn.onclick = () => sync();
  badge.onclick = () => window.EnglishDailyBackup && window.EnglishDailyBackup.open();

  window.EnglishDailySync = { signedIn: () => !!user, sync };

  function onAuth(u) {
    $('#syncUser').innerHTML = u
      ? `Đang đăng nhập: <b>${esc(u.displayName || u.email || 'tài khoản Google')}</b>${u.email && u.displayName ? ` <span class="muted">(${esc(u.email)})</span>` : ''}`
      : 'Đăng nhập bằng Google để học trên laptop và điện thoại mà tiến độ luôn khớp nhau.';
    loginBtn.hidden = !!u; logoutBtn.hidden = !u; nowBtn.hidden = !u;
    if (!u) setStatus('off', 'Chưa đăng nhập – tiến độ chỉ lưu trên máy này.');
  }
  function showLoginError(e) {
    const code = (e && e.code) || '';
    if (!code || /popup-closed-by-user|cancelled-popup-request/.test(code)) return;
    if (/unauthorized-domain/.test(code)) alert('❌ Tên miền web chưa được cho phép đăng nhập.\nVào Firebase → Authentication → Settings → Authorized domains và thêm: ' + location.hostname);
    else if (/operation-not-allowed|configuration-not-found/.test(code)) alert('❌ Chưa bật đăng nhập Google.\nVào Firebase → Authentication → Sign-in method → bật Google.');
    else alert('❌ Đăng nhập không thành công: ' + code);
  }
}

function setStatus(kind, text) {
  if (statusEl) statusEl.textContent = text;
  if (badge) {
    badge.dataset.state = kind;
    badge.title = 'Đồng bộ tài khoản: ' + text;
  }
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
