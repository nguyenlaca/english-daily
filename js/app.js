/* English Daily – logic chính. Không cần cài đặt gì, chạy thẳng trên GitHub Pages. */
(function () {
  'use strict';

  const TOPICS = window.TOPICS || [];
  const byId = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  // 🗺️ Lộ trình theo cấp: học lần lượt, đạt hết chủ đề của cấp thì mở cấp sau
  const STAGES = [
    { n: 1, icon: '🌱', name: 'Làm quen', desc: 'Chào hỏi, số & giờ, gia đình, sinh hoạt hằng ngày', topics: ['greetings', 'numbers', 'family', 'daily'] },
    { n: 2, icon: '🧳', name: 'Lên đường', desc: 'Đồ ăn uống, nhờ nói lại, sân bay, khách sạn', topics: ['fooddrink', 'clarify', 'airport', 'hotel'] },
    { n: 3, icon: '🚕', name: 'Đi lại & ăn uống', desc: 'Hỏi đường, phương tiện, nhà hàng, quần áo', topics: ['directions', 'transport', 'restaurant', 'clothes'] },
    { n: 4, icon: '🛍️', name: 'Mua sắm & sự cố', desc: 'Mua sắm, tiền, điện thoại & SIM, tham quan, khẩn cấp', topics: ['shopping', 'money', 'phone', 'sightseeing', 'emergency'] },
    { n: 5, icon: '💬', name: 'Trò chuyện tự tin', desc: 'Nhà cửa, công việc, sở thích, trò chuyện, thời tiết', topics: ['home', 'work', 'hobbies', 'smalltalk', 'weather'] }
  ].map(s => Object.assign(s, { topics: s.topics.filter(id => byId[id]) }));
  TOPICS.forEach(t => { if (!STAGES.some(s => s.topics.includes(t.id))) STAGES[STAGES.length - 1].topics.push(t.id); });
  const PATH = STAGES.flatMap(s => s.topics);
  const SKILLS = [
    { id: 'vocab', icon: '📚', name: 'Từ vựng', short: 'Từ' },
    { id: 'listen', icon: '🎧', name: 'Nghe', short: 'Nghe' },
    { id: 'speak', icon: '🗣️', name: 'Nói', short: 'Nói' },
    { id: 'read', icon: '📖', name: 'Đọc', short: 'Đọc' },
    { id: 'write', icon: '✍️', name: 'Viết', short: 'Viết' }
  ];

  // ---------------- Helpers ----------------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $('#app');
  // Phần mở rộng (js/more.js) đăng ký trang, thẻ trang chủ… vào đây
  const EXT = { routes: {}, home: [], practice: [], practiceMore: [], me: [], afterHome: [], merge: [], xp: [], topicLinks: [], answer: [], tools: [], tip: [], preXP: [], stats: [] };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  // Chỗ trống trong câu: mỗi TỪ của đáp án là 1 ô trống dài cố định (không gợi ý số chữ cái),
  // khi hiển thị đổi "_____" thành ô gạch chân.
  const wordCount = s => String(s).trim().split(/\s+/).length;
  const blankFor = s => String(s).trim().split(/\s+/).map(() => '_____').join(' ');
  const qTextHTML = t => esc(t).replace(/_{3,}/g, '<span class="q-blank" role="img" aria-label="chỗ trống"></span>');
  // Phương án nhiễu: ưu tiên cùng số từ với đáp án để số ô trống không làm lộ đáp án
  function sameShape(ans, list, n = 3, bad = () => false) {
    const k0 = wordCount(ans), seen = new Set([String(ans).toLowerCase()]), out = [];
    for (const strict of [true, false]) {
      for (const x of list) {
        if (out.length >= n) return out;
        const k = String(x).toLowerCase();
        if (seen.has(k) || bad(x) || (strict && wordCount(x) !== k0)) continue;
        seen.add(k); out.push(x);
      }
    }
    return out;
  }
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const sim = (a, b) => { const L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 1; };

  const NUMS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50 };
  const CONTR = {
    "i'm": 'i am', "you're": 'you are', "it's": 'it is', "that's": 'that is', "what's": 'what is', "where's": 'where is',
    "there's": 'there is', "here's": 'here is', "he's": 'he is', "she's": 'she is', "we're": 'we are', "they're": 'they are',
    "i'd": 'i would', "we'd": 'we would', "you'd": 'you would', "i'll": 'i will', "we'll": 'we will', "you'll": 'you will',
    "i've": 'i have', "we've": 'we have', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'cannot',
    "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "let's": 'let us', "o'clock": ''
  };
  // Chuẩn hóa câu để so sánh: chữ thường, bỏ dấu câu, mở rộng viết tắt, số -> chữ số, bỏ "please"
  function norm(s) {
    s = String(s).toLowerCase().replace(/[’‘`]/g, "'");
    s = s.replace(/[a-z]+'[a-z]+/g, w => (w in CONTR ? CONTR[w] : w.replace(/'/g, '')));
    s = s.replace(/\bcan not\b/g, 'cannot').replace(/\bwifi\b/g, 'wi fi').replace(/\bok\b/g, 'okay');
    s = s.replace(/[^a-z0-9\s]/g, ' ');
    return s.split(/\s+/).filter(Boolean)
      .map(w => (w in NUMS ? String(NUMS[w]) : w))
      .filter(w => w !== 'please')
      .join(' ');
  }

  // ---------------- Lưu tiến độ ----------------
  const KEY = 'englishDaily.v1';
  const fresh = () => ({ xp: 0, streak: 0, lastStudy: null, today: { date: null, xp: 0 }, goal: 50, topics: {}, known: {}, journal: {}, srs: {}, half: {}, gram: {}, settings: { rate: 0.9, voice: '' } });
  let S = (() => {
    try { const d = JSON.parse(localStorage.getItem(KEY)); return d ? Object.assign(fresh(), d) : fresh(); } catch (e) { return fresh(); }
  })();
  S.settings = Object.assign({ rate: 0.9, voice: '' }, S.settings);
  const saveHooks = []; // phần đồng bộ (js/sync.js) đăng ký vào đây để biết khi tiến độ thay đổi
  let quietSave = false;
  const save = () => {
    S.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
    if (!quietSave) saveHooks.forEach(f => { try { f(); } catch (e) { /* ignore */ } });
  };
  // Chuẩn hóa dữ liệu tiến độ (từ file/mã sao lưu hoặc từ máy chủ)
  function normalizeState(data) {
    const n = fresh();
    const out = Object.assign(n, data);
    out.settings = Object.assign(fresh().settings, data.settings || {});
    out.today = Object.assign({ date: null, xp: 0 }, data.today || {});
    ['topics', 'known', 'journal', 'srs', 'half', 'gram'].forEach(k => { if (!out[k] || typeof out[k] !== 'object') out[k] = {}; });
    return out;
  }
  // Gộp tiến độ của 2 máy: không mất phần đã học ở máy nào.
  // - "epoch" đổi khi bạn chủ động khôi phục hoặc xóa tiến độ: bên có epoch mới hơn được giữ nguyên, không gộp.
  // - Từ đã thuộc, kỹ năng đã xong: máy nào có cũng giữ. XP, cấp từ vựng: lấy bên cao hơn.
  // - Chuỗi ngày: lấy theo máy học gần nhất. Nhật ký: giữ bài dài hơn. Cài đặt: lấy bên sửa gần nhất.
  function mergeStates(a, b) {
    if (!b) return a;
    if (!a) return b;
    if ((a.epoch || 0) !== (b.epoch || 0)) return (a.epoch || 0) > (b.epoch || 0) ? a : b;
    const newer = (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b, older = newer === a ? b : a;
    const m = Object.assign({}, older, newer);
    m.xp = Math.max(a.xp || 0, b.xp || 0);
    const la = a.lastStudy || '', lb = b.lastStudy || '';
    if (la === lb) m.streak = Math.max(a.streak || 0, b.streak || 0);
    else { const w = la > lb ? a : b; m.lastStudy = w.lastStudy; m.streak = w.streak || 0; }
    const ta = a.today || {}, tb = b.today || {};
    m.today = ta.date === tb.date ? { date: ta.date || null, xp: Math.max(ta.xp || 0, tb.xp || 0) }
      : Object.assign({}, (ta.date || '') > (tb.date || '') ? ta : tb);
    m.known = Object.assign({}, older.known, newer.known);
    [a.known || {}, b.known || {}].forEach(k => Object.keys(k).forEach(w => { if (k[w]) m.known[w] = true; }));
    m.topics = {};
    new Set([...Object.keys(a.topics || {}), ...Object.keys(b.topics || {})]).forEach(id => {
      const pa = (a.topics || {})[id] || {}, pb = (b.topics || {})[id] || {};
      const pn = newer === a ? pa : pb, po = newer === a ? pb : pa;
      const p = Object.assign({}, po, pn);
      new Set([...Object.keys(pa), ...Object.keys(pb)]).forEach(k => {
        const x = pa[k], y = pb[k];
        if (typeof x === 'boolean' || typeof y === 'boolean') p[k] = !!(x || y);
        else if (Array.isArray(x) || Array.isArray(y)) p[k] = [...new Set([...(x || []), ...(y || [])])];
        else if (k === 'vocabLevel') p[k] = Math.max(x || 1, y || 1);
      });
      m.topics[id] = p;
    });
    m.journal = Object.assign({}, older.journal, newer.journal);
    [a.journal || {}, b.journal || {}].forEach(j => Object.keys(j).forEach(id => {
      if (String(j[id] || '').length > String(m.journal[id] || '').length) m.journal[id] = j[id];
    }));
    // Lịch ôn tập: mỗi từ lấy bản được ôn gần nhất (t lớn hơn)
    m.srs = {};
    [a.srs || {}, b.srs || {}].forEach(r => Object.keys(r).forEach(w => {
      if (r[w] && (!m.srs[w] || (r[w].t || 0) > (m.srs[w].t || 0))) m.srs[w] = r[w];
    }));
    // Từ "mang máng": giữ nếu máy nào có, trừ khi đã thuộc hẳn
    m.half = {};
    [a.half || {}, b.half || {}].forEach(h => Object.keys(h).forEach(w => { if (h[w] && !m.known[w]) m.half[w] = true; }));
    m.stageOpen = Math.max(a.stageOpen || 0, b.stageOpen || 0) || undefined;
    m.gram = Object.assign({}, a.gram, b.gram); // bài ngữ pháp đã làm: máy nào xong cũng giữ
    m.lastBackup = [a.lastBackup, b.lastBackup].filter(Boolean).sort().pop() || null;
    m.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    EXT.merge.forEach(f => { try { f(a, b, m, newer); } catch (e) { /* ignore */ } });
    return normalizeState(m);
  }
  const tp = id => (S.topics[id] = S.topics[id] || {});

  function todayXP() { return S.today.date === ymd(new Date()) ? S.today.xp : 0; }
  function shownStreak() {
    const y = new Date(); y.setDate(y.getDate() - 1);
    return (S.lastStudy === ymd(new Date()) || S.lastStudy === ymd(y)) ? S.streak : 0;
  }
  function addXP(n, msg) {
    EXT.preXP.forEach(f => { try { f(); } catch (e) { /* ignore */ } }); // ví dụ: dùng ❄️ giữ chuỗi trước khi tính chuỗi ngày
    const t = ymd(new Date());
    if (S.today.date !== t) S.today = { date: t, xp: 0 };
    const before = S.today.xp;
    if (S.lastStudy !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      S.streak = S.lastStudy === ymd(y) ? S.streak + 1 : 1;
      S.lastStudy = t;
    }
    S.xp += n; S.today.xp += n;
    EXT.xp.forEach(f => { try { f(t, n); } catch (e) { /* ignore */ } });
    save(); updateHeader();
    if (before < S.goal && S.today.xp >= S.goal) toast('🎯 Hoàn thành mục tiêu hôm nay! Giỏi lắm!', 3000);
    else toast(msg ? `${msg} +${n} XP` : `+${n} XP`);
  }
  const skillDone = (id, sk) => !!(S.topics[id] && S.topics[id][sk + 'Done']);
  const topicPct = id => SKILLS.filter(s => skillDone(id, s.id)).length / SKILLS.length;
  function markDone(t, sk) {
    const p = tp(t.id);
    if (!p[sk + 'Done']) { p[sk + 'Done'] = true; save(); addXP(20, '✅ Hoàn thành kỹ năng!'); refreshTabs(t); }
  }

  // ---------------- Cấp độ từ vựng ----------------
  const LEVELS = [
    { n: 1, name: 'Cơ bản' },
    { n: 2, name: 'Mở rộng' },
    { n: 3, name: 'Nâng cao' },
    { n: 4, name: 'Chuyên sâu' }
  ];
  const UNLOCK = 0.8; // thuộc ≥ 80% (8/10 từ) của cấp trước thì mở khóa cấp sau
  const lvOf = w => w.level || 1; // từ không có "level" được coi là cấp 1 (tương thích dữ liệu cũ)
  const lvName = n => (LEVELS.find(L => L.n === n) || LEVELS[0]).name;
  const wordsAt = (t, n) => t.vocab.filter(w => lvOf(w) === n);
  const knownAt = (t, n) => wordsAt(t, n).filter(w => S.known[w.en]).length;
  const needAt = (t, n) => Math.ceil(wordsAt(t, n).length * UNLOCK); // số từ cần thuộc ở cấp n để mở cấp n+1
  function levelOpen(t, n) {
    if (n <= 1) return true;
    return wordsAt(t, n - 1).length > 0 && levelOpen(t, n - 1) && knownAt(t, n - 1) >= needAt(t, n - 1);
  }
  const topicLevels = t => LEVELS.filter(L => wordsAt(t, L.n).length > 0);
  const openWords = t => t.vocab.filter(w => levelOpen(t, lvOf(w))); // từ thuộc các cấp đã mở khóa

  function updateHeader() {
    $('#streak').textContent = shownStreak();
    $('#xp').textContent = S.xp;
  }
  let toastTimer;
  function toast(msg, ms = 1600) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  // ---------------- Âm thanh: đọc (TTS) & nhận giọng nói ----------------
  const hasTTS = 'speechSynthesis' in window;
  let voices = [];
  function loadVoices() { if (hasTTS) voices = speechSynthesis.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang)); }
  if (hasTTS) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice() {
    return voices.find(v => v.voiceURI === S.settings.voice) ||
      voices.find(v => /en[-_]US/i.test(v.lang) && /Google|Samantha|Natural|Aria|Jenny|Ava/i.test(v.name)) ||
      voices.find(v => /en[-_]US/i.test(v.lang)) || voices[0];
  }
  function speak(text, opts = {}) {
    return new Promise(resolve => {
      if (!hasTTS) { toast('Trình duyệt không hỗ trợ đọc. Hãy dùng Chrome.'); return resolve(); }
      if (!opts.keep) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice(); if (v) u.voice = v;
      u.lang = v ? v.lang : 'en-US';
      u.rate = opts.slow ? 0.6 : (S.settings.rate || 0.9);
      if (opts.pitch) u.pitch = opts.pitch;
      let done = false; const fin = () => { if (!done) { done = true; resolve(); } };
      u.onend = fin; u.onerror = fin;
      setTimeout(fin, 2500 + text.length * 130 / u.rate); // phòng khi trình duyệt không báo kết thúc
      setTimeout(() => speechSynthesis.speak(u), opts.keep ? 0 : 60);
    });
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let currentRec = null;
  function recognize() {
    return new Promise((resolve, reject) => {
      if (hasTTS) speechSynthesis.cancel();
      const r = new SR(); currentRec = r;
      r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      let got = false;
      r.onresult = e => { got = true; resolve(Array.from(e.results[0]).map(a => a.transcript)); };
      r.onerror = e => reject(e.error || 'error');
      r.onend = () => { currentRec = null; if (!got) reject('no-speech'); };
      try { r.start(); } catch (e) { reject('busy'); }
    });
  }
  const recErr = e => ({
    'not-allowed': '🎙️ Bạn chưa cho phép dùng micro. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép.',
    'service-not-allowed': '🎙️ Trình duyệt chặn nhận giọng nói. Hãy thử Chrome và mở trang bằng https.',
    'no-speech': '🤔 Không nghe thấy gì. Bấm mic và nói to, rõ hơn nhé.',
    'audio-capture': '🎙️ Không tìm thấy micro.',
    'network': '📶 Lỗi mạng – nhận giọng nói cần có internet.'
  }[e] || '⚠️ Có lỗi, hãy thử lại.');

  // Chấm điểm phát âm: so sánh từ bạn nói với câu mẫu
  function scoreSpeech(alts, target) {
    const tw = norm(target).split(' ');
    let best = { s: 0, said: alts[0] || '' };
    alts.forEach(a => { const s = sim(norm(a).split(' '), tw); if (s > best.s) best = { s, said: a }; });
    const saidSet = new Set(norm(best.said).split(' '));
    const marked = target.split(/\s+/).map(w => {
      const n = norm(w);
      if (!n) return esc(w);
      const hit = n.split(' ').every(x => saidSet.has(x));
      return `<span class="wd tw ${hit ? 'hit' : 'miss'}" data-w="${esc(cleanWord(w))}">${esc(w)}</span>`;
    }).join(' ');
    return { score: Math.round(best.s * 100), said: best.said, marked };
  }
  function scoreHTML(r) {
    const cls = r.score >= 80 ? 'hi' : r.score >= 60 ? 'mid' : 'lo';
    const msg = r.score >= 90 ? 'Xuất sắc! 🌟' : r.score >= 80 ? 'Rất tốt! 👏' : r.score >= 60 ? 'Khá ổn, thử lại cho chuẩn hơn nhé!' : 'Nghe mẫu lại rồi thử lần nữa 💪';
    return `<div class="score ${cls}">${r.score}%</div><div>${msg}</div>
      <p class="small muted">Máy nghe được: “${esc(r.said)}”</p><p>${r.marked}</p>
      ${r.marked.includes('miss') ? '<div class="tap-hint">👆 Chạm vào từ màu đỏ để nghe riêng từ đó rồi nói lại</div>' : ''}`;
  }

  let runToken = 0; // dùng để dừng các vòng lặp (phát hội thoại, nhập vai) khi chuyển trang
  function stopAll() {
    runToken++;
    if (hasTTS) speechSynthesis.cancel();
    if (currentRec) { try { currentRec.abort(); } catch (e) { /* ignore */ } currentRec = null; }
  }

  // Bấm bất kỳ nút nào có data-say để nghe
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); speak(b.dataset.say, { slow: b.dataset.slow === '1' }); }
  });
  // ---- Chạm vào từng từ để nghe riêng (dùng ở phần 🗣️ Nói) ----
  const cleanWord = w => w.replace(/’/g, "'").replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '');
  const tapWords = text => String(text).split(/(\s+)/).map(tok => {
    const c = cleanWord(tok);
    return !c ? esc(tok) : `<span class="tw" data-w="${esc(c)}">${esc(tok)}</span>`;
  }).join('');
  function wordTip(el) {
    const w = el.dataset.w;
    $$('.tw.on').forEach(x => x.classList.remove('on')); el.classList.add('on');
    let tip = $('#wordTip');
    if (!tip) { tip = document.createElement('div'); tip.id = 'wordTip'; tip.className = 'word-tip'; document.body.appendChild(tip); }
    const g = glossOf(w);
    const lw = w.toLowerCase(), v = WORDS[lw] && WORDS[lw].w;
    const ipa = (v && v.ipa) || (g && g.base && WORDS[g.base] ? WORDS[g.base].w.ipa : '');
    const mean = g ? `${posChip(g.pos)} ${esc(g.vi)}` : v ? esc(v.vi) : '';
    tip.innerHTML = `<div class="wt-top"><b>${esc(w)}</b>${ipa ? ` <span class="ipa">${esc(ipa)}</span>` : ''}
      <button class="mini" data-say="${esc(w)}" title="Nghe lại">🔊</button><button class="mini" data-say="${esc(w)}" data-slow="1" title="Nghe chậm">🐢</button></div>
      ${mean ? `<div class="wt-mean">${mean}</div>` : ''}${g && g.base && g.base !== lw ? `<div class="wt-note">↩️ Dạng gốc: ${esc(g.base)}</div>` : ''}
      ${EXT.tip.map(f => { try { return f(w, lw, g, el, v) || ''; } catch (e) { return ''; } }).join('')}`;
    const r = el.getBoundingClientRect();
    tip.style.display = 'block';
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 8);
    let top = r.bottom + 8;
    if (top + th > window.innerHeight - 8) top = r.top - th - 8;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
    speak(w);
  }
  const hideTip = () => { const t = $('#wordTip'); if (t) t.style.display = 'none'; $$('.tw.on').forEach(x => x.classList.remove('on')); };
  document.addEventListener('click', e => {
    const el = e.target.closest('.tw');
    if (el) { e.preventDefault(); e.stopPropagation(); wordTip(el); return; }
    if (!e.target.closest('#wordTip')) hideTip();
  }, true);
  window.addEventListener('scroll', hideTip, { passive: true });
  window.addEventListener('hashchange', hideTip);
  const sayBtns = text => `<button class="btn round big" data-say="${esc(text)}" title="Nghe">🔊</button><button class="btn round" data-say="${esc(text)}" data-slow="1" title="Nghe chậm">🐢</button>`;

  // ---------------- Router ----------------
  const MAIN_TABS = { '': 'Hôm nay', path: 'Lộ trình', practice: 'Luyện tập', me: 'Tôi' };
  let lastTab = (() => { try { const v = sessionStorage.getItem('ed.tab') || ''; return v in MAIN_TABS ? v : ''; } catch (e) { return ''; } })();
  function route() {
    stopAll();
    $$('.big-view').forEach(e => e.remove());
    stageCheck();
    const h = location.hash.replace(/^#\/?/, '').split('/');
    const known = EXT.routes[h[0]] || ['topic', 'review', 'alphabet', 'srs', 'phrasebook', 'grammar'].includes(h[0]) && (h[0] !== 'topic' || byId[h[1]]);
    const tab = h[0] in MAIN_TABS && !EXT.routes[h[0]] ? h[0] : known ? null : '';
    if (tab !== null) { lastTab = tab; try { sessionStorage.setItem('ed.tab', tab); } catch (e) { /* ignore */ } }
    document.body.classList.toggle('tabbed', tab !== null);
    $$('#tabbar a').forEach(x => x.classList.toggle('on', tab !== null && x.dataset.tab === tab));
    if (tab === 'path') renderPath();
    else if (tab === 'practice') renderPractice();
    else if (tab === 'me') renderMe();
    else if (EXT.routes[h[0]]) EXT.routes[h[0]](h);
    else if (h[0] === 'topic' && byId[h[1]]) renderTopic(byId[h[1]], h[2] || 'vocab');
    else if (h[0] === 'review') renderReview();
    else if (h[0] === 'alphabet') renderAlphabet();
    else if (h[0] === 'srs') renderSrs();
    else if (h[0] === 'phrasebook') renderPhrasebook();
    else if (h[0] === 'grammar' && gById[h[1]]) renderGrammar(gById[h[1]], h[2]);
    else if (h[0] === 'grammar') renderGrammarList();
    else renderHome();
    if (tab === null) fixBack();
    else if (tab) EXT.afterHome.forEach(f => { try { f(); } catch (e) { /* ignore */ } });
    window.scrollTo(0, 0);
  }
  // "← Trang chủ" ở các trang con → quay về đúng tab vừa mở (Lộ trình, Luyện tập, Tôi…)
  function fixBack() {
    $$('a.back', app).forEach(x => { if (x.getAttribute('href') === '#/' && lastTab) { x.setAttribute('href', '#/' + lastTab); x.textContent = '← ' + MAIN_TABS[lastTab]; } });
  }
  window.addEventListener('hashchange', route);


  // ---------------- 📅 Hôm nay học gì? Kế hoạch riêng theo dữ liệu đã học ----------------
  // Lập 1 lần mỗi ngày (lưu ở S.plan) rồi tự đánh dấu ✅ khi làm xong.
  // Thứ tự: ôn trước (từ đến hạn, câu sai, nghỉ lâu thì ôn nhanh) → học tiếp chủ đề đang dở → củng cố chỗ yếu
  // (bài kiểm tra điểm thấp, kỹ năng ít luyện, ngữ pháp của chủ đề đã học, nhật ký) – phần củng cố xoay vòng theo ngày.
  const PLAN_MIN = { vocab: 7, listen: 6, speak: 5, read: 6, write: 7 };
  const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const daysSince = d => (d ? Math.round((new Date(ymd(new Date())) - new Date(d)) / 86400000) : 999);
  const skillsDone = id => SKILLS.filter(s => skillDone(id, s.id)).length;
  const knownIn = t => t.vocab.filter(w => S.known[w.en]).length;
  const speakN = id => ((S.topics[id] || {}).speakOk || []).length;
  const testOf = id => (S.tests || {})['topic:' + id] || null;
  const mistN = () => { try { return ED.mistakes ? ED.mistakes.load().length : 0; } catch (e) { return 0; } };
  const jWords = id => (String((S.journal || {})[id] || '').match(/[A-Za-z']+/g) || []).length;
  // Chủ đề đang học: chủ đề mở gần nhất nếu chưa xong, rồi tới chủ đề đã bắt đầu, rồi chủ đề tiếp theo trong lộ trình

  // ---------------- 🗺️ Cấp độ & mở khóa ----------------
  const PASS_SKILLS = 4; // chủ đề "đạt": xong 4/5 kỹ năng, hoặc bài kiểm tra chủ đề ≥ 80%
  const stageOf = id => STAGES.find(s => s.topics.includes(id)) || STAGES[0];
  const topicPassed = id => SKILLS.filter(s => skillDone(id, s.id)).length >= PASS_SKILLS || ((((S.tests || {})['topic:' + id]) || {}).best || 0) >= 80;
  const stagePassedN = s => s.topics.filter(topicPassed).length;
  const stageDone = s => stagePassedN(s) === s.topics.length;
  const placementStage = () => { const lv = (S.placement && S.placement.level) || ''; return /^Khá/.test(lv) ? 3 : /^Sơ cấp/.test(lv) ? 2 : 1; };
  // Số cấp đã mở: cấp đã mở thì giữ (S.stageOpen); bài kiểm tra trình độ có thể mở sẵn cấp 2–3
  function stagesOpen() {
    let n = Math.max(1, S.stageOpen || 1, placementStage());
    while (n < STAGES.length && stageDone(STAGES[n - 1])) n++;
    return Math.min(n, STAGES.length);
  }
  const stageIsOpen = s => s.n <= stagesOpen();
  const topicOpen = id => stageIsOpen(stageOf(id)) || topicPct(id) > 0 || knownIn(byId[id]) >= 5; // chủ đề đã học dở (xong kỹ năng hoặc thuộc ≥ 5 từ) thì không khóa lại
  const curStage = () => STAGES.find(s => stageIsOpen(s) && !stageDone(s)) || null;
  function stageCheck() {
    const n = stagesOpen();
    if (!S.stageOpen) { S.stageOpen = n; save(); return; }
    if (n > S.stageOpen) {
      S.stageOpen = n; save();
      const st = STAGES[n - 1];
      setTimeout(() => addXP(30, `🔓 Mở khóa Cấp ${n}: ${st.name}!`), 500);
    }
  }

  // Chủ đề đang học: chủ đề mở gần nhất (nếu đã mở khóa, chưa đạt) → chủ đề chưa đạt của cấp đang học → chủ đề còn thiếu kỹ năng
  function curTopicFor() {
    const last = byId[S.lastTopic], cs = curStage();
    if (last && stageIsOpen(stageOf(last.id)) && !topicPassed(last.id)) return last;
    if (cs) {
      const pool = cs.topics.map(id => byId[id]).filter(t => !topicPassed(t.id));
      return pool.find(t => topicPct(t.id) > 0) || pool[0];
    }
    if (last && topicPct(last.id) < 1) return last;
    return PATH.map(id => byId[id]).find(t => topicPct(t.id) < 1) || null;
  }
  const planKey = () => {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    if (h[0] === 'topic' && h[1]) return `t:${h[1]}:${h[2] || 'vocab'}`;
    if (h[0] === 'grammar' && h[1]) return 'g:' + h[1];
    return { srs: 'srs', mistakes: 'mist', review: 'review' }[h[0]] || null;
  };
  function planTick(k, n = 1) {
    const P = S.plan;
    if (!k || !P || P.date !== ymd(new Date())) return;
    P.c = P.c || {}; P.c[k] = (P.c[k] || 0) + n;
  }
  EXT.answer.push(() => { const k = planKey(); if (k && S.plan && S.plan.date === ymd(new Date())) { planTick(k); save(); } });

  function skillItem(t, sk, grp, why) {
    return { k: 'skill', grp, t: t.id, s: sk.id, href: `#/topic/${t.id}/${sk.id}`, icon: sk.icon, title: `${sk.name}: ${t.icon} ${t.name}`, why, min: PLAN_MIN[sk.id] || 6,
      base: sk.id === 'speak' ? speakN(t.id) : knownIn(t) };
  }
  function planCands() {
    const today = ymd(new Date()), C = [];
    const due = srsDue().length, mist = mistN(), gap = daysSince(S.lastStudy);
    // 1) Ôn trước
    if (due) C.push({ k: 'srs', grp: 0, href: '#/srs', icon: '🧠', title: `Ôn ${Math.min(due, SRS_MAX)} từ sắp quên`,
      why: `${due} từ đến hạn ôn hôm nay – ôn đúng lúc sắp quên thì nhớ rất lâu.`, min: Math.max(2, Math.round(Math.min(due, SRS_MAX) * 8 / 60)), base: due });
    if (mist >= 3) C.push({ k: 'mist', grp: 0, href: '#/mistakes', icon: '📕', title: `Làm lại ${Math.min(mist, 8)} câu từng làm sai`,
      why: `Sổ câu sai đang có ${mist} câu. Làm đúng 2 lần thì câu đó được gạch khỏi sổ.`, min: 3, n: Math.min(mist, 8) });
    if (gap >= 3 && gap < 999 && !due && TOPICS.some(t => topicPct(t.id) > 0)) C.push({ k: 'review', grp: 0, href: '#/review', icon: '⚡', title: 'Ôn nhanh các chủ đề đã học',
      why: `Bạn nghỉ ${gap} ngày rồi – khởi động vài câu ôn trước khi học bài mới.`, min: 4, n: 8 });
    // 2) Học tiếp
    if (!S.placement && S.xp < 60) C.push({ k: 'place', grp: 1, href: '#/test', icon: '🧪', title: 'Kiểm tra trình độ (5 phút)',
      why: 'Mới bắt đầu: làm bài kiểm tra ngắn để web gợi ý đúng chỗ bắt đầu cho bạn.', min: 5 });
    const cur = curTopicFor();
    if (cur) {
      const sk = SKILLS.find(x => !skillDone(cur.id, x.id)), n = skillsDone(cur.id);
      C.push(skillItem(cur, sk, 1, n ? `Bạn đang học dở chủ đề này (xong ${n}/${SKILLS.length} kỹ năng) – làm tiếp phần ${sk.name}.`
        : (S.topics[cur.id] || {}).visited ? `Bạn đã mở chủ đề này – bắt đầu với phần ${sk.name}.` : 'Chủ đề tiếp theo trong lộ trình học của bạn.'));
    }
    // 3) Củng cố chỗ yếu
    const inOpen = t => stageIsOpen(stageOf(t.id)); // chỉ gợi ý chủ đề trong các cấp đã mở
    const weak = TOPICS.filter(inOpen).map(t => ({ t, r: testOf(t.id) })).filter(x => x.r && x.r.best < 80 && x.r.date !== today).sort((a, b) => a.r.best - b.r.best)[0];
    if (weak) C.push({ k: 'test', grp: 2, t: weak.t.id, href: `#/test/${weak.t.id}`, icon: '📝', title: `Làm lại bài kiểm tra: ${weak.t.icon} ${weak.t.name}`,
      why: `Lần trước bạn đạt ${weak.r.last != null ? weak.r.last : weak.r.best}%${weak.r.last !== weak.r.best ? ` (cao nhất ${weak.r.best}%)` : ''} – cố đạt 80% để nhận 🏅.`, min: 5 });
    const untested = PATH.map(id => byId[id]).find(t => inOpen(t) && topicPct(t.id) === 1 && !testOf(t.id));
    if (untested) C.push({ k: 'test', grp: 2, t: untested.id, href: `#/test/${untested.id}`, icon: '📝', title: `Kiểm tra chủ đề: ${untested.icon} ${untested.name}`,
      why: `Bạn đã xong cả ${SKILLS.length} kỹ năng nhưng chưa làm bài kiểm tra – kiểm tra để chắc là còn nhớ.`, min: 5 });
    const studied = TOPICS.filter(t => topicPct(t.id) > 0 && inOpen(t));
    if (studied.length) {
      const cnt = SKILLS.map(x => ({ s: x, n: studied.filter(t => skillDone(t.id, x.id)).length }));
      const mx = cnt.reduce((a, b) => (b.n > a.n ? b : a)), mn = cnt.reduce((a, b) => (b.n < a.n ? b : a));
      if (mx.n - mn.n >= 2) {
        const tt = [byId[S.lastTopic], ...studied.slice().sort((a, b) => skillsDone(b.id) - skillsDone(a.id))]
          .find(t => t && inOpen(t) && !skillDone(t.id, mn.s.id) && !(cur && cur.id === t.id && SKILLS.find(x => !skillDone(cur.id, x.id)).id === mn.s.id));
        if (tt) C.push(skillItem(tt, mn.s, 2, `${mn.s.name} là kỹ năng bạn ít luyện nhất (xong ở ${mn.n} chủ đề, còn ${mx.s.name}: ${mx.n} chủ đề).`));
      }
    }
    const solid = new Set(studied.filter(t => skillsDone(t.id) >= 2).map(t => t.id));
    const g = GRAMMAR.filter(x => !S.gram[x.id] && (x.topics || []).some(id => solid.has(id)))
      .sort((a, b) => ((a.topics || []).includes(S.lastTopic) ? 0 : 1) - ((b.topics || []).includes(S.lastTopic) ? 0 : 1) || (a.level || 1) - (b.level || 1))[0];
    if (g) {
      const tid = (g.topics || []).includes(S.lastTopic) && solid.has(S.lastTopic) ? S.lastTopic : g.topics.find(id => solid.has(id)), gt = byId[tid];
      C.push({ k: 'gram', grp: 2, g: g.id, href: `#/grammar/${g.id}`, icon: '📐', title: `Ngữ pháp: ${g.title}`,
        why: `Cấu trúc này có trong bài của chủ đề ${gt.icon} ${gt.name} bạn đã học – học xong đọc và viết sẽ dễ hơn.`, min: 6 });
    }
    const jt = [byId[S.lastTopic], ...PATH.map(id => byId[id])].find(t => t && inOpen(t) && skillsDone(t.id) >= 2 && jWords(t.id) < 15);
    if (jt) C.push({ k: 'jr', grp: 2, t: jt.id, href: `#/topic/${jt.id}/write`, icon: '📔', title: `Viết nhật ký: ${jt.icon} ${jt.name}`,
      why: 'Viết 3–5 câu về chính bạn rồi bấm ✅ Chấm bài – tự viết giúp nhớ từ lâu hơn hẳn.', min: 6 });
    // 4) Thêm nếu còn chỗ
    if ((S.daily || {})[today] == null) C.push({ k: 'daily', grp: 3, href: '#/daily', icon: '🎯', title: 'Thử thách hôm nay – 10 câu', why: 'Trộn nhiều dạng bài để giữ phản xạ.', min: 4 });
    if (studied.length && !C.some(c => c.k === 'review')) C.push({ k: 'review', grp: 3, href: '#/review', icon: '⚡', title: 'Ôn nhanh các chủ đề đã học', why: 'Vài câu ôn trộn từ những chủ đề bạn đã học.', min: 4, n: 8 });
    const seen = new Set();
    return C.filter(c => !seen.has(c.href) && seen.add(c.href));
  }
  function makePlan() {
    const C = planCands(), N = S.goal >= 100 ? 5 : S.goal >= 50 ? 4 : 3, d = dayNo();
    const g = n => C.filter(c => c.grp === n);
    const g2 = g(2), r = g2.length ? d % g2.length : 0, main = g(1).slice(0, 2), rev = g(0);
    const nRev = Math.min(rev.length, Math.max(1, N - main.length - (g2.length ? 1 : 0)));
    let items = [...rev.slice(0, nRev), ...main, ...g2.slice(r), ...g2.slice(0, r)].slice(0, N);
    if (items.length < N) items = items.concat(g(3)).slice(0, N);
    if (!items.length) items = C.slice(0, N);
    return { date: ymd(new Date()), gap: daysSince(S.lastStudy), items, c: {}, got: false };
  }
  function planDone(it) {
    const today = ymd(new Date()), c = (S.plan && S.plan.c) || {};
    switch (it.k) {
      case 'srs': return srsDue().length <= Math.max(0, (it.base || 0) - SRS_MAX);
      case 'mist': return (c.mist || 0) >= (it.n || 5) || mistN() === 0;
      case 'review': return (c.review || 0) >= (it.n || 8);
      case 'skill': {
        const t = byId[it.t];
        if (!t || skillDone(it.t, it.s) || (c[`t:${it.t}:${it.s}`] || 0) >= 5) return true;
        if (it.s === 'speak') return speakN(it.t) >= (it.base || 0) + 3;
        if (it.s === 'vocab') return knownIn(t) >= (it.base || 0) + 3;
        return false;
      }
      case 'test': return (testOf(it.t) || {}).date === today;
      case 'gram': return !!S.gram[it.g] || (c['g:' + it.g] || 0) >= 4;
      case 'jr': return (c['jr:' + it.t] || 0) >= 1;
      case 'daily': return (S.daily || {})[today] != null;
      case 'place': return !!(S.placement && S.placement.date === today);
      default: return false;
    }
  }
  function planData() {
    const studied = TOPICS.filter(t => topicPct(t.id) > 0), doneT = TOPICS.filter(t => topicPct(t.id) === 1).length;
    const inSrs = Object.keys(S.srs).filter(en => WORDS[en]).length;
    const forget = Object.keys(S.srs).filter(en => WORDS[en] && (S.srs[en].lapses || 0) >= 2).sort((a, b) => (S.srs[b].lapses || 0) - (S.srs[a].lapses || 0)).slice(0, 5);
    const tests = TOPICS.map(t => [t, testOf(t.id)]).filter(x => x[1]);
    const gap = daysSince(S.lastStudy);
    const li = (ic, h) => `<li><span>${ic}</span><span>${h}</span></li>`;
    return `<ul class="plan-data">
      ${li('📚', `Đã thuộc <b>${Object.values(S.known).filter(Boolean).length}</b> từ · <b>${inSrs}</b> từ trong lịch ôn (${srsDue().length} từ đến hạn hôm nay)`)}
      ${li('🗺️', `Xong <b>${doneT}</b>/${TOPICS.length} chủ đề, đang học dở ${studied.length - doneT}${curTopicFor() ? ` · gần nhất: ${curTopicFor().icon} ${esc(curTopicFor().name)}` : ''}`)}
      ${studied.length ? li('⚖️', 'Kỹ năng đã xong: ' + SKILLS.map(x => `${x.icon} ${studied.filter(t => skillDone(t.id, x.id)).length}`).join(' · ')) : ''}
      ${li('📕', `Sổ câu sai: <b>${mistN()}</b> câu`)}
      ${tests.length ? li('📝', 'Bài kiểm tra: ' + tests.map(([t, r]) => `${t.icon} ${r.best}%`).join(' · ')) : ''}
      ${li('📐', `Ngữ pháp: ${GRAMMAR.filter(x => S.gram[x.id]).length}/${GRAMMAR.length} bài`)}
      ${forget.length ? li('🔁', `Từ hay quên: ${forget.map(esc).join(', ')}`) : ''}
      ${li('📆', gap === 0 ? 'Hôm nay bạn đã học rồi 👍' : gap === 1 ? 'Lần học gần nhất: hôm qua' : gap < 999 ? `Lần học gần nhất: ${gap} ngày trước` : 'Bạn mới bắt đầu học')}
    </ul>`;
  }
  function planCard() {
    const today = ymd(new Date());
    if (!S.plan || S.plan.date !== today || !Array.isArray(S.plan.items) || !S.plan.items.length) { S.plan = makePlan(); save(); }
    const P = S.plan, st = P.items.map(planDone), nd = st.filter(Boolean).length, all = nd === P.items.length;
    const mins = P.items.reduce((a, it, i) => a + (st[i] ? 0 : it.min || 5), 0);
    if (all && !P.got) { P.got = true; save(); setTimeout(() => addXP(15, '📅 Xong kế hoạch hôm nay!'), 700); }
    const row = (it, ok, cls = '') => `<a class="plan-row${ok ? ' done' : ''}${cls}" href="${it.href}">
        <span class="plan-ic">${ok ? '✅' : it.icon}</span>
        <span class="plan-txt"><b>${esc(it.title)}</b><span class="muted small">${esc(it.why)}</span></span>
        <span class="plan-min">${ok ? 'Xong' : `~${it.min} phút`}</span></a>`;
    const extra = all ? planCands().filter(c => !P.items.some(x => x.href === c.href) && !planDone(c)).slice(0, 2) : [];
    return `<section class="card plan-card${all ? ' done' : ''}" id="planCard">
      <div class="card-head"><h3>📅 Hôm nay học gì?</h3><span class="plan-prog">${nd}/${P.items.length} xong</span></div>
      <p class="muted small plan-sub">${all ? '🎉 Xong kế hoạch hôm nay! Mai có gợi ý mới.' : `Gợi ý riêng cho bạn, dựa trên những gì bạn đã học. Còn khoảng <b>${mins} phút</b>.`}${!all && P.gap >= 3 && P.gap < 999 ? ` Bạn nghỉ ${P.gap} ngày nên ôn lại trước nhé.` : ''}</p>
      <div class="plan-rows">${P.items.map((it, i) => row(it, st[i])).join('')}</div>
      ${extra.length ? `<div class="muted small plan-more">➕ Còn sức thì học thêm:</div><div class="plan-rows">${extra.map(it => row(it, false, ' extra')).join('')}</div>` : ''}
      <details class="plan-why"><summary>📊 Gợi ý dựa trên dữ liệu học của bạn</summary>${planData()}
        <p class="muted small">Thứ tự gợi ý: ôn từ sắp quên và câu từng sai trước → học tiếp chủ đề đang dở → củng cố chỗ còn yếu. Mỗi ngày đổi một phần để không nhàm.</p></details>
    </section>`;
  }

  // ---------------- Trang chủ ----------------
  function dailyPhrase() {
    const all = TOPICS.filter(t => t.group === 'travel').flatMap(t => t.phrases);
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    return all[day % all.length];
  }
  function topicCard(t) {
    const pct = Math.round(topicPct(t.id) * 100);
    return `<a class="topic-card ${t.group}" href="#/topic/${t.id}">
      <div class="ic">${t.icon}</div><div class="t">${esc(t.name)}</div><div class="s">${esc(t.en)}</div>
      <div class="dots">${SKILLS.map(s => `<span class="dot ${skillDone(t.id, s.id) ? 'on' : ''}" title="${s.name}">${s.short}</span>`).join('')}</div>
      <div class="bar thin"><i style="width:${pct}%"></i></div>${hasNewWords(t) ? '<span class="new-badge">🆕 Từ mới</span>' : ''}</a>`;
  }
  // Chủ đề đã mở cấp "Chuyên sâu" (thuộc ≥ 8/10 từ Nâng cao) mà chưa thuộc hết từ mới
  const hasNewWords = t => wordsAt(t, 4).length > 0 && levelOpen(t, 4) && knownAt(t, 4) < wordsAt(t, 4).length;
  function newWordsCard() {
    const open = TOPICS.filter(hasNewWords);
    const near = TOPICS.filter(t => wordsAt(t, 4).length && !levelOpen(t, 4) && levelOpen(t, 3) && knownAt(t, 3) > 0);
    if (!open.length && !near.length) return '';
    return `<section class="card nw-card">
      <div class="nw-head"><span class="srs-ic">🆕</span><div><b>${open.length ? `Từ vựng mới cho ${open.length} chủ đề bạn đã học xong` : 'Sắp mở từ vựng mới'}</b>
        <div class="muted small">${open.length ? 'Cấp “Chuyên sâu” – 10 từ mới mỗi chủ đề. Chạm để học ngay:' : 'Thuộc ≥ 8/10 từ cấp “Nâng cao” để mở 10 từ mới “Chuyên sâu”:'}</div></div></div>
      <div class="nw-list">${open.map(t => `<a class="chip nw-chip" data-lv4="${t.id}" href="#/topic/${t.id}/vocab">${t.icon} ${esc(t.name)} <span class="muted">${knownAt(t, 4)}/${wordsAt(t, 4).length}</span></a>`).join('')}
        ${near.map(t => `<a class="chip nw-chip locked" href="#/topic/${t.id}/vocab">🔒 ${t.icon} ${esc(t.name)} <span class="muted">${knownAt(t, 3)}/${needAt(t, 3)}</span></a>`).join('')}</div>
    </section>`;
  }
  // Đã đăng nhập tài khoản (tiến độ tự lưu lên máy chủ)? sync.js báo qua EnglishDailyApp.setAccount
  const ACC_KEY = 'englishDaily.account';
  const signedIn = () => { try { return localStorage.getItem(ACC_KEY) === '1'; } catch (e) { return false; } };
  function needBackup() {
    if (signedIn()) return false; // đã đồng bộ lên tài khoản thì không cần nhắc tải file sao lưu
    if (S.xp < 30) return false; // mới học chút thì chưa cần nhắc
    const days = iso => iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity;
    return days(S.lastBackup) > 7 && days(S.backupSnooze) > 3;
  }
  const runParts = list => list.map(f => { try { return f() || ''; } catch (e) { return ''; } }).join('');
  // 🏠 Hôm nay: chỉ những việc cần làm hôm nay
  function renderHome() {
    const plan = planCard();
    const cur = curTopicFor(), cs = curStage(), tip = dailyPhrase();
    const nextSk = cur ? (SKILLS.find(s => !skillDone(cur.id, s.id)) || SKILLS[0]) : null;
    const goalPct = Math.min(100, todayXP() / S.goal * 100);
    const learned = Object.values(S.known).filter(Boolean).length;
    app.innerHTML = `
    <section class="card hero">
      <h1>${todayXP() >= S.goal ? 'Hôm nay bạn làm rất tốt! 🎉' : 'Chào bạn, học chút nhé! 👋'}</h1>
      <p class="muted">🔥 Chuỗi ${shownStreak()} ngày · 📚 Đã thuộc ${learned} từ</p>
      <div class="goal">
        <div class="goal-top"><span>Mục tiêu hôm nay</span><b>${todayXP()}/${S.goal} XP</b></div>
        <div class="bar"><i style="width:${goalPct}%"></i></div>
      </div>
      <a class="hero-stage" href="#/path"><span>${cs ? `${cs.icon} <b>Cấp ${cs.n}/${STAGES.length} · ${esc(cs.name)}</b> · đạt ${stagePassedN(cs)}/${cs.topics.length} chủ đề` : '🏆 <b>Bạn đã đạt hết các cấp!</b>'}</span><span>Lộ trình ›</span></a>
      <div class="hero-actions">
        ${cur ? `<a class="btn primary" href="#/topic/${cur.id}/${nextSk.id}">▶️ Học tiếp: ${cur.icon} ${esc(cur.name)}</a>` : '<a class="btn primary" href="#/practice">🎯 Luyện tập thêm</a>'}
      </div>
    </section>
    ${plan}
    ${runParts(EXT.home)}
    <section class="card tip">
      <div>
        <div class="label">💬 Câu du lịch của ngày</div>
        <div class="en">${esc(tip.en)}</div>
        <div class="muted">${esc(tip.vi)}</div>
      </div>
      <button class="btn round" data-say="${esc(tip.en)}">🔊</button>
    </section>
    ${needBackup() ? `<section class="card backup-reminder">
      <div><b>💾 Đã ${S.lastBackup ? 'hơn 7 ngày' : 'lâu rồi'} bạn chưa sao lưu tiến độ</b>
      <div class="muted small">Sao lưu để không mất dữ liệu khi đổi máy, xóa lịch sử trình duyệt hoặc cập nhật web.</div></div>
      <div class="row" style="margin:0"><button class="btn small primary" id="bkNow">⬇️ Sao lưu ngay</button><button class="btn small" id="bkLater">Để sau</button></div>
    </section>` : ''}`;
    EXT.afterHome.forEach(f => { try { f(); } catch (e) { /* ignore */ } });
    const bn = $('#bkNow');
    if (bn) {
      bn.onclick = () => { window.EnglishDailyBackup.exportFile(); renderHome(); };
      $('#bkLater').onclick = () => { S.backupSnooze = new Date().toISOString(); save(); renderHome(); };
    }
  }

  // 🗺️ Lộ trình: 5 cấp, mở khóa dần
  function topicRow(t, cur) {
    const ok = topicOpen(t.id), pass = topicPassed(t.id), pct = topicPct(t.id), now = cur && cur.id === t.id;
    const badge = pass ? '<span class="tr-b pass">✅ Đạt</span>' : !ok ? '<span class="tr-b lock">🔒</span>'
      : now ? '<span class="tr-b now">▶ Học tiếp</span>' : pct > 0 ? `<span class="tr-b">${Math.round(pct * 100)}%</span>` : '<span class="tr-b new">Chưa học</span>';
    const dots = SKILLS.map(s => `<span class="dot ${skillDone(t.id, s.id) ? 'on' : ''}" title="${s.name}">${s.short}</span>`).join('');
    const inner = `<span class="tr-ic">${t.icon}</span><span class="tr-t"><b>${esc(t.name)}${ok && hasNewWords(t) ? ' <span class="new-badge">🆕 Từ mới</span>' : ''}</b><span class="dots">${dots}</span></span>${badge}`;
    return ok ? `<a class="path-topic${pass ? ' pass' : ''}${now ? ' now' : ''}" href="#/topic/${t.id}">${inner}</a>`
      : `<button type="button" class="path-topic locked" data-lock="${t.id}">${inner}</button>`;
  }
  function renderPath() {
    const on = stagesOpen(), cs = curStage(), cur = curTopicFor();
    const gDone = GRAMMAR.filter(g => S.gram[g.id]).length;
    app.innerHTML = `
      <div class="page-head"><h1>🗺️ Lộ trình học</h1>
        <p class="muted small">Học lần lượt từng cấp cho khỏi rối. Một chủ đề <b>đạt</b> khi xong ${PASS_SKILLS}/5 kỹ năng hoặc làm bài kiểm tra chủ đề từ 80%. Đạt hết chủ đề trong cấp thì <b>mở khóa cấp sau</b>.</p></div>
      ${STAGES.map(s => {
        const open = s.n <= on, done = stageDone(s), n = stagePassedN(s), isCur = cs && cs.n === s.n, prev = STAGES[s.n - 2];
        const st = done ? '✅ Đã đạt' : open ? `${n}/${s.topics.length} đạt` : '🔒 Chưa mở';
        return `<details class="card stage ${done ? 'done' : open ? 'open' : 'locked'}${isCur ? ' cur' : ''}" data-stage="${s.n}"${isCur || (!cs && s.n === STAGES.length) ? ' open' : ''}>
          <summary><span class="stage-ic">${open ? s.icon : '🔒'}</span>
            <span class="stage-t"><b>Cấp ${s.n} · ${esc(s.name)}</b><span class="muted small">${esc(s.desc)}</span></span>
            <span class="stage-st">${st}</span>
            <span class="bar thin"><i style="width:${n / s.topics.length * 100}%"></i></span></summary>
          ${!open && prev ? `<p class="muted small stage-need">🔒 Mở khi đạt hết ${prev.topics.length} chủ đề của Cấp ${prev.n} · ${esc(prev.name)} (đang đạt ${stagePassedN(prev)}/${prev.topics.length}).</p>` : ''}
          <div class="stage-topics">${s.topics.map(id => topicRow(byId[id], cur)).join('')}</div>
          ${isCur ? '<p class="muted small stage-tip">💡 Chủ đề nào bạn biết rồi: mở chủ đề đó, bấm <b>📝 Kiểm tra chủ đề</b> – đạt từ 80% là tính “đạt” luôn.</p>' : ''}
        </details>`;
      }).join('')}
      ${newWordsCard()}
      <h2 class="section-title">🧰 Nền tảng hỗ trợ</h2>
      <div class="path-extra">
        <a class="card path-x" href="#/alphabet"><span class="px-ic">🔤</span><span><b>Bảng chữ cái</b><span class="muted small">Đánh vần tên, số phòng, mã đặt chỗ</span></span></a>
        <a class="card path-x" href="#/grammar"><span class="px-ic">📐</span><span><b>Ngữ pháp dễ hiểu</b><span class="muted small">Đã làm ${gDone}/${GRAMMAR.length} bài</span></span></a>
      </div>
      <dialog class="lock-dlg" id="lockDlg"></dialog>`;
    $$('[data-lv4]').forEach(x => x.addEventListener('click', () => { tp(x.dataset.lv4).vocabLevel = 4; save(); }));
    $$('[data-lock]', app).forEach(b => b.onclick = () => {
      const t = byId[b.dataset.lock], s = stageOf(t.id), prev = STAGES[s.n - 2], d = $('#lockDlg');
      const curOpen = STAGES.slice(0, stagesOpen()).filter(x => !stageDone(x)).pop() || prev;
      d.innerHTML = `<div class="sheet-body">
        <h3>🔒 ${t.icon} ${esc(t.name)}</h3>
        <p>Chủ đề này thuộc <b>Cấp ${s.n} · ${esc(s.name)}</b>, chưa mở khóa.</p>
        <p class="muted small">Học xong <b>Cấp ${curOpen.n} · ${esc(curOpen.name)}</b> trước (còn ${curOpen.topics.length - stagePassedN(curOpen)} chủ đề chưa đạt) để học có thứ tự, không bị rối.</p>
        <div class="row">${cur ? `<a class="btn primary" href="#/topic/${cur.id}">▶️ Học tiếp: ${cur.icon} ${esc(cur.name)}</a>` : ''}
          <a class="btn" href="#/topic/${t.id}" id="lockPeek">👀 Vẫn xem thử</a><button class="btn" id="lockClose">Đóng</button></div></div>`;
      d.showModal();
      $('#lockClose', d).onclick = () => d.close();
      $$('a', d).forEach(x => x.addEventListener('click', () => d.close()));
    });
  }

  // 🎯 Luyện tập: ôn & luyện kỹ năng riêng
  function renderPractice() {
    app.innerHTML = `
      <div class="page-head"><h1>🎯 Luyện tập thêm</h1>
        <p class="muted small">Ôn lại và luyện riêng từng kỹ năng – làm khi đã xong việc hôm nay hoặc khi muốn luyện thêm.</p></div>
      ${runParts(EXT.practice)}
      ${srsHomeCard()}
      <a class="card srs-card" href="#/review"><div class="srs-ic">⚡</div><div class="srs-txt"><b>Ôn tập nhanh</b><div class="muted small">Trộn câu hỏi từ các chủ đề đã học, nhiều dạng bài.</div></div><span class="btn small">Bắt đầu →</span></a>
      <a class="card pb-entry" href="#/phrasebook">
        <span class="pb-entry-ic">🔎</span>
        <div><b>Sổ tay du lịch</b><div class="muted small">Gõ “đau bụng”, “hết pin”, “nói chậm”… ra ngay câu tiếng Anh để nói hoặc giơ màn hình cho người nước ngoài xem. Dùng được cả khi không có mạng.</div></div>
      </a>
      ${runParts(EXT.practiceMore)}`;
  }

  // 👤 Tôi: tiến độ, sổ, cài đặt
  function renderMe() {
    const learned = Object.values(S.known).filter(Boolean).length, passN = TOPICS.filter(t => topicPassed(t.id)).length, cs = curStage();
    app.innerHTML = `
      <div class="page-head"><h1>👤 Của tôi</h1></div>
      <section class="card me-sum">
        <div class="me-grid">
          <div><b>${S.xp}</b><span>⭐ điểm XP</span></div>
          <div><b>${shownStreak()}</b><span>🔥 ngày liên tiếp</span></div>
          <div><b>${learned}</b><span>📚 từ đã thuộc</span></div>
          <div><b>${passN}/${TOPICS.length}</b><span>✅ chủ đề đạt</span></div>
        </div>
        <a class="hero-stage me-stage" href="#/path"><span>${cs ? `${cs.icon} Đang ở <b>Cấp ${cs.n} · ${esc(cs.name)}</b>` : '🏆 Đã đạt hết các cấp'}</span><span>Lộ trình ›</span></a>
      </section>
      ${runParts(EXT.me)}
      <button class="card me-set" id="meSettings"><span class="px-ic">⚙️</span><span><b>Cài đặt, sao lưu & tài khoản</b><span class="muted small">Giao diện, cỡ chữ, giọng đọc, mục tiêu mỗi ngày, đồng bộ</span></span></button>
      <details class="card howto">
        <summary>🧭 Cách học mỗi ngày (15 phút)</summary>
        <ol>
          <li>Mở tab <b>🏠 Hôm nay</b>, làm lần lượt các việc trong <b>📅 Hôm nay học gì?</b> – web tự chọn theo những gì bạn đã học.</li>
          <li>Mỗi chủ đề có 5 kỹ năng: <b>📚 Từ vựng → 🎧 Nghe → 🗣️ Nói → 📖 Đọc → ✍️ Viết</b>. Xong 4/5 kỹ năng là chủ đề “đạt”.</li>
          <li>Tab <b>🗺️ Lộ trình</b>: học hết cấp này mới mở cấp sau, nên không bị học lung tung.</li>
          <li>Còn thời gian thì vào <b>🎯 Luyện tập</b>: thử thách 10 câu, nghe số, phát âm, truyện, trò chơi…</li>
        </ol>
        <p class="muted small">🔎 Đi du lịch: bấm 🔎 trên cùng để tra nhanh câu cần nói, kể cả khi không có mạng.</p>
      </details>`;
    $('#meSettings').onclick = () => $('#openSettings').click();
  }

  // ---------------- Trang chủ đề ----------------
  let curTopic = null;
  function tabsHTML(t, tab) {
    return SKILLS.map(s => `<a class="tab ${s.id === tab ? 'active' : ''}" href="#/topic/${t.id}/${s.id}"><span>${s.icon}</span>${s.name}${skillDone(t.id, s.id) ? ' <b class="ok">✓</b>' : ''}</a>`).join('');
  }
  function refreshTabs(t) {
    const nav = $('#tabs'); if (!nav || !curTopic || curTopic.t !== t) return;
    nav.innerHTML = tabsHTML(t, curTopic.tab);
  }
  function renderTopic(t, tab) {
    if (!SKILLS.some(s => s.id === tab)) tab = 'vocab';
    curTopic = { t, tab };
    const peek = !topicOpen(t.id), st = stageOf(t.id);
    if (!peek) { tp(t.id).visited = true; S.lastTopic = t.id; save(); }
    app.innerHTML = `
      <a class="back" href="#/">← Trang chủ</a>
      ${peek ? `<div class="peek-note">🔒 Chủ đề này thuộc <b>Cấp ${st.n} · ${esc(st.name)}</b> – bạn đang xem thử. Nên học xong Cấp ${st.n - 1} trước cho khỏi rối. <a href="#/path">🗺️ Xem lộ trình</a></div>` : `<div class="topic-stage muted small">${st.icon} Cấp ${st.n} · ${esc(st.name)}${topicPassed(t.id) ? ' · ✅ Đã đạt' : ''}</div>`}
      <div class="topic-title"><span class="big-icon">${t.icon}</span><div><h1>${esc(t.name)}</h1><div class="muted">${esc(t.en)}</div></div></div>
      ${EXT.topicLinks.length ? `<div class="topic-links">${EXT.topicLinks.map(f => f(t)).join('')}</div>` : ''}
      <nav class="tabs" id="tabs">${tabsHTML(t, tab)}</nav>
      <div id="pane"></div>`;
    const pane = $('#pane');
    ({ vocab: paneVocab, listen: paneListen, speak: paneSpeak, read: paneRead, write: paneWrite })[tab](t, pane);
  }
  const nextSkillLink = (t, sk) => {
    const i = SKILLS.findIndex(s => s.id === sk);
    const n = SKILLS[i + 1];
    return n ? `<a class="btn primary" href="#/topic/${t.id}/${n.id}">Tiếp: ${n.icon} ${n.name} →</a>` : `<a class="btn primary" href="#/">🏠 Về trang chủ</a>`;
  };

  // ----- 📚 Từ vựng -----
  function paneVocab(t, pane) {
    let i = 0, flipped = false;
    const again = new Set(); // thẻ "mang máng" đã được cho xem lại trong lượt này
    const levels = topicLevels(t);
    let lv = tp(t.id).vocabLevel;
    if (!levels.some(L => L.n === lv) || !levelOpen(t, lv)) lv = levels.length ? levels[0].n : 1;
    let words = wordsAt(t, lv);
    const levelBar = () => levels.length < 2 ? '' : `<div class="seg lv-seg">${levels.map(L => {
      const open = levelOpen(t, L.n);
      const tip = open ? '' : `Thuộc ít nhất ${needAt(t, L.n - 1)}/${wordsAt(t, L.n - 1).length} từ cấp ${lvName(L.n - 1)} để mở khóa`;
      return `<button class="seg-btn ${L.n === lv ? 'active' : ''} ${open ? '' : 'locked'}" data-lv="${L.n}" title="${esc(tip)}">${open ? '' : '🔒 '}${L.name}<span class="cnt">${knownAt(t, L.n)}/${wordsAt(t, L.n).length}</span></button>`;
    }).join('')}</div>`;
    const setLevel = n => { lv = n; tp(t.id).vocabLevel = n; save(); words = wordsAt(t, lv); again.clear(); i = 0; flipped = false; draw(); };
    function bindLevels() {
      $$('.lv-seg .seg-btn', pane).forEach(b => b.onclick = () => {
        const n = +b.dataset.lv;
        if (!levelOpen(t, n)) { toast(`🔒 Thuộc ít nhất ${needAt(t, n - 1)}/${wordsAt(t, n - 1).length} từ cấp “${lvName(n - 1)}” để mở khóa`, 2600); return; }
        if (n !== lv) setLevel(n);
      });
    }
    const nextLevel = () => levels.find(L => L.n === lv + 1);
    const list = () => `<div class="card"><h3>📋 Danh sách từ</h3><table class="vlist">${words.map(w => `
      <tr><td>${esc(w.en)} ${S.known[w.en] ? '<span class="known-mark" title="Đã thuộc">✓</span>' : S.half[w.en] ? '<span class="half-mark" title="Nhớ mang máng – sẽ ôn lại">🤔</span>' : ''}<div class="ipa">${esc(w.ipa || '')}</div></td>
      <td>${esc(w.vi)}</td><td style="text-align:right"><button class="mini" data-say="${esc(w.en)}">🔊</button></td></tr>`).join('')}</table></div>`;
    function draw() {
      if (i >= words.length) {
        markDone(t, 'vocab');
        words = wordsAt(t, lv); // bỏ các thẻ "mang máng" được xem lại thêm
        const k = words.filter(w => S.known[w.en]).length;
        const hf = words.filter(w => !S.known[w.en] && S.half[w.en]).length;
        const nx = nextLevel();
        const nxOpen = !!nx && levelOpen(t, nx.n);
        const lvNote = !nx ? '' : nxOpen
          ? `<p>🔓 Cấp <b>${nx.name}</b> đã mở khóa!</p>`
          : `<p class="muted small">🔒 Thuộc ít nhất ${needAt(t, lv)}/${words.length} từ để mở khóa cấp <b>${nx.name}</b>.</p>`;
        pane.innerHTML = `${levelBar()}<div class="card center done-card"><div class="emoji">🎉</div><h2>Bạn đã học xong ${words.length} từ${levels.length > 1 ? ` cấp ${lvName(lv)}` : ''}!</h2>
          <p class="muted">Đã thuộc ${k}/${words.length} từ${hf ? ` · 🤔 Mang máng ${hf} từ (sẽ có trong “Ôn tập hôm nay” ngày mai)` : ''}. ${k < words.length ? 'Học lại để nhớ những từ còn lại nhé.' : 'Tuyệt vời!'}</p>${lvNote}
          <div class="row center"><button class="btn" id="again">🔁 Học lại</button>${nxOpen ? `<button class="btn" id="nextLv">Học cấp ${nx.name} →</button>` : ''}${nextSkillLink(t, 'vocab')}</div></div>${list()}`;
        $('#again').onclick = () => { again.clear(); i = 0; flipped = false; draw(); };
        if (nxOpen) $('#nextLv').onclick = () => setLevel(nx.n);
        bindLevels();
        return;
      }
      const w = words[i];
      pane.innerHTML = `${levelBar()}
        <div class="card">
          <div class="q-top"><span class="muted small">${i + 1}/${words.length}</span><div class="bar thin"><i style="width:${i / words.length * 100}%"></i></div></div>
          <p class="muted small center">👆 Chạm vào thẻ để xem nghĩa</p>
          <div class="flash ${flipped ? 'flipped' : ''}" id="card">
            <div class="face front"><div class="word">${esc(w.en)}</div><div class="ipa">${esc(w.ipa || '')}</div></div>
            <div class="face back"><div class="word vi">${esc(w.vi)}</div><div class="ipa">${esc(w.en)} ${esc(w.ipa || '')}</div></div>
          </div>
          <div class="row center">${sayBtns(w.en)}</div>
          <div class="srs-grade vocab-grade">
            <button class="btn warn" id="no">😕 Chưa thuộc<small>học lại sau</small></button>
            <button class="btn half" id="half">🤔 Mang máng<small>ôn lại ngày mai</small></button>
            <button class="btn good" id="yes">✅ Đã thuộc<small>nhớ rồi</small></button>
          </div>
        </div>${list()}`;
      $('#card').onclick = () => { flipped = !flipped; $('#card').classList.toggle('flipped', flipped); };
      $('#no').onclick = () => { S.known[w.en] = false; delete S.half[w.en]; srsForgot(w.en); save(); i++; flipped = false; draw(); };
      // Nửa thuộc nửa chưa: chưa tính là "đã thuộc", xem lại thẻ này một lần ở cuối lượt và đưa vào "Ôn tập hôm nay" ngày mai.
      // Ngày mai ôn mà nhớ được thì tự chuyển thành "Đã thuộc".
      $('#half').onclick = () => {
        S.known[w.en] = false; S.half[w.en] = true; srsHalf(w.en); save();
        if (!again.has(w.en)) { again.add(w.en); words = words.concat([w]); toast('🤔 Thẻ này sẽ hiện lại một lần cuối lượt', 1800); }
        i++; flipped = false; draw();
      };
      $('#yes').onclick = () => {
        const nx = nextLevel(), wasOpen = !!nx && levelOpen(t, nx.n);
        srsAdd(w.en); delete S.half[w.en];
        if (!S.known[w.en]) { S.known[w.en] = true; addXP(1); } else save();
        if (nx && !wasOpen && levelOpen(t, nx.n)) toast(`🔓 Đã mở khóa cấp “${nx.name}”!`, 2600);
        i++; flipped = false; draw();
      };
      bindLevels();
      speak(w.en);
    }
    draw();
  }

  // ----- Bộ chạy bài tập dùng chung -----
  // build() trả về danh sách câu hỏi: {type:'mcq'|'type'|'order', prompt, audio?, text?, ...}
  function runQuiz(box, build, onDone, title) {
    let qs = build(), i = 0, score = 0;
    function finish() {
      const pct = score / qs.length;
      box.innerHTML = `<div class="center">
        <div class="emoji">${pct >= 0.8 ? '🏆' : pct >= 0.6 ? '👍' : '💪'}</div>
        <h3>Kết quả: ${score}/${qs.length}</h3>
        <p class="muted">${pct >= 0.8 ? 'Tuyệt vời!' : pct >= 0.6 ? 'Khá tốt! Tiếp tục nhé.' : 'Không sao, làm lại lần nữa sẽ tốt hơn!'}</p>
        <div class="row center"><button class="btn" id="qAgain">🔁 Làm lại</button><span id="qAfter"></span></div></div>`;
      $('#qAgain', box).onclick = () => { qs = build(); i = 0; score = 0; draw(); };
      if (onDone) onDone(pct, $('#qAfter', box));
    }
    function draw() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      box.innerHTML = `
        ${title ? `<h3>${title}</h3>` : ''}
        <div class="q-top"><span class="muted small">Câu ${i + 1}/${qs.length}</span><div class="bar thin"><i style="width:${i / qs.length * 100}%"></i></div><span class="small">✅ ${score}</span></div>
        <p class="q-prompt">${q.prompt}</p>
        ${q.html ? `<div class="q-html">${q.html}</div>` : ''}
        ${q.audio ? `<div class="row center">${sayBtns(q.audio)}</div>` : ''}
        ${q.text ? `<div class="q-text">${qTextHTML(q.text)}</div>` : ''}
        <div id="qBody"></div>
        <div id="fb" class="feedback"></div>
        <div class="row end"><button class="btn primary hidden" id="qNext">${i + 1 < qs.length ? 'Câu tiếp →' : 'Xem kết quả'}</button></div>`;
      const body = $('#qBody', box), fb = $('#fb', box), nextBtn = $('#qNext', box);
      const answered = (ok, html, cls) => {
        if (ok) { score++; addXP(2); }
        fb.className = 'feedback ' + (cls || (ok ? 'ok' : 'bad'));
        fb.innerHTML = html;
        nextBtn.classList.remove('hidden'); nextBtn.focus();
      };
      nextBtn.onclick = () => { i++; draw(); };
      if (q.audio) speak(q.audio);

      qWidget(q, body, fb, answered, nextBtn);
    }
    draw();
  }
  // ----- Nghe rồi viết lại cả câu: 2 cách làm -----
  // 'tap' (mặc định, dễ): nghe rồi chạm các từ theo đúng thứ tự · 'type' (khó): tự gõ cả câu
  const dictMode = () => ((S.settings || {}).dictMode === 'type' ? 'type' : 'tap');
  const isSentDict = q => q.type === 'type' && !!q.audio && !q.digits && q.audio === q.answers[0] && /\s/.test(String(q.answers[0]).trim());
  function setPrompt(body, html) {
    const pr = body.parentElement && body.parentElement.querySelector('.q-prompt');
    if (pr && html != null) pr.innerHTML = html;
  }
  function dictTap(q, body, fb, answered, nextBtn, toType) {
    const ans = String(q.answers[0]).trim(), words = ans.split(/\s+/);
    let pool = shuffle(words.map((w, k) => ({ w, k }))), picked = [], tries = 0;
    for (let n = 0; n < 10 && words.length > 1 && pool.map(o => o.w).join(' ') === ans; n++) pool = shuffle(pool);
    setPrompt(body, q.tapPrompt || '🎧 Nghe rồi <b>chạm các từ theo đúng thứ tự</b> bạn nghe được');
    body.innerHTML = `<div class="chips answer" id="ans"></div><div class="chips" id="pool"></div>
      <div class="row"><button class="btn primary" id="chk">Kiểm tra</button><button class="btn" id="clr">↺ Làm lại</button>
        ${q.reveal ? '<button class="btn" id="viB">🇻🇳 Xem nghĩa</button>' : ''}</div>
      <div class="dict-vi" id="viT"></div>
      <div class="dict-sw"><button class="btn small" id="toType">✍️ Muốn khó hơn? Tự gõ cả câu</button></div>`;
    const ansEl = $('#ans', body), poolEl = $('#pool', body), chk = $('#chk', body), clr = $('#clr', body);
    const paint = () => {
      ansEl.innerHTML = picked.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join('') || '<span class="muted small">Chạm vào các từ bên dưới theo thứ tự bạn nghe được…</span>';
      poolEl.innerHTML = pool.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join('');
      $$('.chip', ansEl).forEach(c => c.onclick = () => { if (chk.disabled) return; pool.push(picked.splice(+c.dataset.j, 1)[0]); paint(); });
      $$('.chip', poolEl).forEach(c => c.onclick = () => {
        if (chk.disabled) return;
        const o = pool.splice(+c.dataset.j, 1)[0]; picked.push(o); paint();
        speak(o.w.replace(/[^A-Za-z0-9'’ -]/g, '')); // chạm từ nào nghe từ đó: nối âm với chữ
      });
    };
    paint();
    clr.onclick = () => { pool = pool.concat(picked); picked = []; fb.className = 'feedback'; fb.innerHTML = ''; paint(); };
    const vb = $('#viB', body);
    if (vb) vb.onclick = () => { $('#viT', body).textContent = '🇻🇳 ' + q.reveal; vb.disabled = true; };
    $('#toType', body).onclick = () => { S.settings.dictMode = 'type'; save(); fb.className = 'feedback'; fb.innerHTML = ''; toType(); };
    chk.onclick = () => {
      if (pool.length) { fb.className = 'feedback near'; fb.innerHTML = 'Hãy dùng hết tất cả các từ nhé.'; return; }
      const ok = picked.map(o => o.w).join(' ') === ans;
      const tail = `<div>Câu đúng: <b>${esc(ans)}</b> <button class="mini" data-say="${esc(ans)}">🔊</button></div>${q.reveal ? `<div class="small">${esc(q.reveal)}</div>` : ''}`;
      if (!ok && tries === 0) {
        // lần sai đầu: giữ phần đầu đã đúng, trả các từ sau về hàng chờ để sửa
        tries++;
        let k = 0; while (k < picked.length && picked[k].w === words[k]) k++;
        pool = pool.concat(picked.splice(k));
        fb.className = 'feedback bad';
        fb.innerHTML = k ? `❌ Đúng ${k} từ đầu rồi. Nghe lại 🔊 rồi chọn tiếp nhé.` : '❌ Chưa đúng ngay từ đầu. Nghe lại 🔊 (hoặc 🐢 nghe chậm) rồi thử lần nữa nhé.';
        paint(); speak(ans, { slow: true });
        return;
      }
      chk.disabled = true; clr.disabled = true;
      $$('.chip', body).forEach(c => { c.disabled = true; });
      answered(ok, (ok ? (tries ? '👍 Đúng rồi! ' : '🎉 Chính xác! ') : '❌ Chưa đúng. ') + tail, ok && tries ? 'near' : undefined);
      if (ok) speak(ans);
    };
  }
  // Vẽ phần trả lời của 1 câu hỏi (dùng chung cho bài tập, Ôn tập nhanh, Ôn tập hôm nay)
  // answered(ok, html, cls) được gọi đúng 1 lần khi người học trả lời xong.
  function qWidget(q, body, fb, answered0, nextBtn) {
    // báo cho phần mở rộng (âm báo đúng/sai…) rồi mới xử lý như cũ
    const answered = (ok, html, cls) => { EXT.answer.forEach(f => { try { f(ok, cls, q); } catch (e) { /* ignore */ } }); answered0(ok, html, cls); };
    if (q.type === 'mcq') {
      const help = q.qVi || q.optVi || q.hint;
      body.innerHTML = (help ? `<div class="q-help-row">${q.qVi || q.optVi ? '<button class="btn small" id="hViB">🇻🇳 Xem nghĩa</button>' : ''}${q.hint ? '<button class="btn small" id="hHintB">💡 Gợi ý</button>' : ''}</div>
        <div class="q-help" id="hVi" hidden></div><div class="q-help hint-box" id="hHint" hidden></div>` : '')
        + `<div class="opts">${q.options.map((o, k) => `<button class="btn opt" data-k="${k}">${q.optVi ? `<span class="opt-en">${esc(o)}</span>${q.optVi[o] && q.optVi[o] !== o ? `<span class="opt-vi" hidden>${esc(q.optVi[o])}</span>` : ''}` : esc(o)}</button>`).join('')}</div>`;
      if (help) {
        const vb = $('#hViB', body), hb = $('#hHintB', body);
        if (vb) vb.onclick = () => {
          const box = $('#hVi', body);
          if (q.qVi) { box.innerHTML = `🇻🇳 ${esc(q.qVi)}`; box.hidden = false; }
          $$('.opt-vi', body).forEach(x => { x.hidden = false; });
          vb.disabled = true;
        };
        if (hb) hb.onclick = () => {
          const box = $('#hHint', body);
          box.innerHTML = q.hint; box.hidden = false; hb.disabled = true;
          if (q.onHint) q.onHint();
        };
      }
      $$('.opt', body).forEach(b => b.onclick = () => {
        const pick = q.options[+b.dataset.k], ok = pick === q.correct;
        $$('.opt', body).forEach(x => { x.disabled = true; if (q.options[+x.dataset.k] === q.correct) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        answered(ok, (ok ? '🎉 Chính xác!' : '❌ Chưa đúng.') + (q.reveal ? ` <span>${q.reveal}</span>` : ''));
      });
    } else if (q.type === 'type') {
      const ans0 = q.answers[0];
      const sentDict = isSentDict(q);
      // Nghe rồi gõ lại cả câu: mặc định cho chạm chọn từ (dễ hơn); ai muốn khó thì chuyển sang tự gõ
      if (sentDict && dictMode() === 'tap') return dictTap(q, body, fb, answered, nextBtn, () => qWidget(q, body, fb, answered0, nextBtn));
      if (sentDict) setPrompt(body, q.prompt);
      body.innerHTML = `<input class="text-in" id="tin" autocomplete="off" autocapitalize="off" spellcheck="false"${q.inputmode ? ` inputmode="${q.inputmode}"` : ''} placeholder="${q.ph || 'Gõ câu tiếng Anh…'}">
        <div class="row"><button class="btn primary" id="chk">Kiểm tra</button><button class="btn" id="hintB"${q.digits ? ' hidden' : ''}>💡 Gợi ý</button><span class="hint" id="hintT"></span></div>
        ${sentDict ? `<div class="dict-sw"><button class="btn small" id="toTap">🧩 Dễ hơn: chạm chọn từ</button>${q.reveal ? '<button class="btn small" id="viB">🇻🇳 Xem nghĩa</button><span class="dict-vi" id="viT"></span>' : ''}</div>` : ''}`;
      if (sentDict) {
        $('#toTap', body).onclick = () => { S.settings.dictMode = 'tap'; save(); fb.className = 'feedback'; fb.innerHTML = ''; qWidget(q, body, fb, answered0, nextBtn); };
        const vb = $('#viB', body);
        if (vb) vb.onclick = () => { $('#viT', body).textContent = q.reveal; vb.disabled = true; $('#tin', body).focus(); };
      }
      const inp = $('#tin', body); setTimeout(() => inp.focus(), 50);
      let tries = 0, hintLv = 0;
      // Gợi ý 2 mức: lần 1 chỉ hiện chữ đầu mỗi từ; lần 2 hiện thêm nửa đầu mỗi từ
      // (trong câu, từ ngắn ≤ 3 chữ hiện đủ; nếu đáp án chỉ có 1 từ thì vẫn che nửa sau)
      const hintWord = (w, lv) => {
        const n = (w.match(/[A-Za-z]/g) || []).length;
        const show = lv === 1 ? 1 : (n <= 3 && ans0.includes(' ')) ? n : Math.ceil(n / 2);
        let seen = 0;
        return w.replace(/[A-Za-z]/g, c => (seen++ < show ? c : '_'));
      };
      $('#hintB', body).onclick = () => {
        if (hintLv >= 2) return;
        hintLv++;
        $('#hintT', body).textContent = ans0.split(' ').map(w => hintWord(w, hintLv)).join(' ');
        const hb = $('#hintB', body);
        if (hintLv === 1) hb.textContent = '💡 Gợi ý thêm';
        else hb.disabled = true;
        inp.focus();
      };
      const check = () => {
        const v = inp.value.trim(); if (!v) return inp.focus();
        const nf = x => q.digits ? String(x).replace(/\D/g, '') : norm(x); // bài nghe số: chỉ so các chữ số
        const nv = nf(v);
        let best = 0; q.answers.forEach(a => { best = Math.max(best, sim(nv, nf(a))); });
        const tail = `<div>Đáp án: <b>${q.show || esc(ans0)}</b> <button class="mini" data-say="${esc(q.digits && q.audio ? q.audio : ans0)}">🔊</button></div>${q.reveal ? `<div class="small">${esc(q.reveal)}</div>` : ''}`;
        if (best === 1) { lock(); answered(true, '🎉 Chính xác! ' + tail); }
        else if (best >= 0.85 && !q.exact) { lock(); answered(true, '👌 Gần đúng – chú ý chính tả nhé. ' + tail, 'near'); }
        else if (tries === 0) { tries++; fb.className = 'feedback bad'; fb.innerHTML = '❌ Chưa đúng, thử lại một lần nữa (có thể bấm 💡 Gợi ý).'; inp.select(); }
        else { lock(); answered(false, '❌ Chưa đúng. ' + tail); }
      };
      const lock = () => { inp.disabled = true; $('#chk', body).disabled = true; $('#hintB', body).disabled = true; };
      $('#chk', body).onclick = check;
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (inp.disabled) nextBtn.click(); else check(); } };
    } else if (q.type === 'order') {
      let pool = q.words.map((w, k) => ({ w, k })), picked = [];
      body.innerHTML = `<div class="chips answer" id="ans"></div><div class="chips" id="pool"></div>
        <div class="row"><button class="btn primary" id="chk">Kiểm tra</button><button class="btn" id="clr">↺ Làm lại</button></div>`;
      const ansEl = $('#ans', body), poolEl = $('#pool', body);
      const paint = () => {
        ansEl.innerHTML = picked.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join('') || '<span class="muted small">Chạm vào các từ bên dưới theo đúng thứ tự…</span>';
        poolEl.innerHTML = pool.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join('');
        $$('.chip', ansEl).forEach(c => c.onclick = () => { pool.push(picked.splice(+c.dataset.j, 1)[0]); paint(); });
        $$('.chip', poolEl).forEach(c => c.onclick = () => { picked.push(pool.splice(+c.dataset.j, 1)[0]); paint(); });
      };
      paint();
      $('#clr', body).onclick = () => { pool = pool.concat(picked); picked = []; paint(); };
      $('#chk', body).onclick = () => {
        if (pool.length) { fb.className = 'feedback near'; fb.innerHTML = 'Hãy dùng hết tất cả các từ nhé.'; return; }
        const ok = norm(picked.map(o => o.w).join(' ')) === norm(q.answer);
        $('#chk', body).disabled = true; $('#clr', body).disabled = true;
        $$('.chip', body).forEach(c => c.disabled = true);
        answered(ok, (ok ? '🎉 Chính xác! ' : '❌ Chưa đúng. Đáp án: ') + `<b>${esc(q.answer)}</b> <button class="mini" data-say="${esc(q.answer)}">🔊</button>`);
        if (ok) speak(q.answer);
      };
    } else if (q.type === 'match') {
      // Nối từ với nghĩa: chạm 1 từ tiếng Anh rồi chạm nghĩa của nó
      const L = shuffle(q.pairs.map((p, k) => ({ p, k }))), R = shuffle(q.pairs.map((p, k) => ({ p, k })));
      body.innerHTML = `<div class="match" style="grid-template-rows:repeat(${q.pairs.length},auto)">${L.map(o => `<button class="btn m-it" data-side="l" data-k="${o.k}">${esc(o.p.en)}</button>`).join('')}${R.map(o => `<button class="btn m-it" data-side="r" data-k="${o.k}">${esc(o.p.vi)}</button>`).join('')}</div>`;
      let sel = { l: null, r: null }, miss = 0, done = 0;
      const its = $$('.m-it', body);
      its.forEach(b => b.onclick = () => {
        const side = b.dataset.side;
        if (side === 'l') speak(q.pairs[+b.dataset.k].en);
        its.filter(x => x.dataset.side === side).forEach(x => x.classList.remove('sel'));
        sel[side] = b; b.classList.add('sel');
        if (!sel.l || !sel.r) return;
        const a = sel.l, c = sel.r; sel = { l: null, r: null };
        a.classList.remove('sel'); c.classList.remove('sel');
        if (a.dataset.k === c.dataset.k) {
          a.disabled = c.disabled = true; a.classList.add('right'); c.classList.add('right');
          if (++done === q.pairs.length) {
            const ok = miss <= 1;
            answered(ok, (miss === 0 ? '🎉 Nối đúng hết, không sai lần nào!' : ok ? `👍 Nối xong – sai ${miss} lần.` : `💪 Nối xong nhưng sai ${miss} lần. Xem lại các cặp nhé:`)
              + (ok ? '' : `<div class="small">${q.pairs.map(p => `<b>${esc(p.en)}</b> = ${esc(p.vi)}`).join(' · ')}</div>`), ok ? (miss ? 'near' : 'ok') : 'bad');
          }
        } else {
          miss++; a.classList.add('wrong'); c.classList.add('wrong');
          setTimeout(() => { a.classList.remove('wrong'); c.classList.remove('wrong'); }, 600);
        }
      });
    }
  }
  function orderQ(p) {
    const words = p.en.split(' ');
    let sh = shuffle(words), n = 0;
    while (sh.join(' ') === words.join(' ') && n++ < 10) sh = shuffle(words);
    return { type: 'order', prompt: 'Sắp xếp các từ thành câu đúng', text: p.vi, words: sh, answer: p.en };
  }

  // ----- 🎧 Nghe -----
  function paneListen(t, pane) {
    const first = t.dialogue[0].s;
    pane.innerHTML = `
      <div class="card">
        <div class="card-head"><h3>💬 Hội thoại</h3>
          <div class="row" style="margin:0">
            <button class="btn small primary" id="playAll">▶ Nghe cả đoạn</button>
            <label class="switch"><input type="checkbox" id="hideEn"> Ẩn chữ</label>
            <label class="switch"><input type="checkbox" id="showVi"> Dịch</label>
          </div></div>
        <p class="muted small">Mẹo: bật “Ẩn chữ” để luyện nghe thật sự, sau đó tắt đi để kiểm tra.</p>
        <div class="dialogue" id="dlg">${t.dialogue.map((l, k) => `
          <div class="line ${l.s === first ? 'left' : 'right'}" data-k="${k}">
            <div class="who">${esc(l.s)}</div>
            <div class="bubble"><button class="mini" data-say="${esc(l.en)}">🔊</button><span class="en">${esc(l.en)}</span><span class="vi">${esc(l.vi)}</span></div>
          </div>`).join('')}</div>
      </div>
      <div class="card" id="quizBox">
        <h3>🎧 Bài nghe về đoạn hội thoại (8 câu)</h3>
        <p class="muted">Tất cả câu hỏi đều lấy từ đoạn hội thoại ở trên: 2 câu nghe từ, 3 câu hiểu nghĩa, 3 câu nghe rồi ${dictMode() === 'tap' ? 'chạm chọn từ để ghép lại câu' : 'gõ lại câu (chính tả)'}.</p>
        <p class="muted small">💡 Nghe hội thoại 1–2 lần trước khi làm. Muốn luyện tai thật sự thì bật “Ẩn chữ tiếng Anh”.</p>
        <button class="btn primary" id="startQ">▶ Bắt đầu</button>
      </div>`;
    const dlg = $('#dlg');
    $('#hideEn').onchange = e => dlg.classList.toggle('hide-en', e.target.checked);
    $('#showVi').onchange = e => dlg.classList.toggle('show-vi', e.target.checked);
    $('#playAll').onclick = async () => {
      const my = ++runToken;
      const lines = $$('.line', dlg);
      for (let k = 0; k < t.dialogue.length; k++) {
        if (my !== runToken) return;
        lines.forEach(x => x.classList.remove('playing'));
        lines[k].classList.add('playing');
        lines[k].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await speak(t.dialogue[k].en, { pitch: t.dialogue[k].s === first ? 1 : 1.25 });
        await sleep(350);
      }
      lines.forEach(x => x.classList.remove('playing'));
    };
    $('#startQ').onclick = () => {
      stopAll();
      runQuiz($('#quizBox'), () => {
        return dialogueQuiz(t);
      }, (pct, after) => {
        if (pct >= 0.6) markDone(t, 'listen');
        after.innerHTML = nextSkillLink(t, 'listen');
      });
    };
  }

  // Bài nghe của chủ đề: mọi câu hỏi đều lấy từ đoạn hội thoại vừa nghe
  function dialogueQuiz(t) {
    const D = t.dialogue, nw = l => l.en.trim().split(/\s+/).length;
    const who = l => (l.s === 'You' ? 'bạn' : l.s), Who = l => (l.s === 'You' ? 'Bạn' : l.s);
    const reveal = l => `<b>${esc(l.en)}</b> <button class="mini" data-say="${esc(l.en)}">🔊</button> = ${esc(l.vi)}`;
    const distinct = (arr, key) => arr.filter((x, k) => arr.findIndex(y => key(y) === key(x)) === k);
    // 1) 2 từ vựng có xuất hiện trong hội thoại
    const text = D.map(l => l.en).join(' ');
    const reOf = w => new RegExp('\\b' + w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    const inDlg = t.vocab.filter(w => reOf(w).test(text));
    const vw = openWords(t), pool = distinct(vw.concat(t.vocab), w => w.vi);
    const picks = sample(inDlg, 2).concat(sample(vw.filter(w => !inDlg.includes(w)), 2)).slice(0, 2);
    const wq = picks.map(w => {
      const line = D.find(l => reOf(w).test(l.en));
      return {
        type: 'mcq', prompt: line ? '🎧 Nghe từ có trong hội thoại và chọn nghĩa đúng' : '🎧 Nghe từ và chọn nghĩa đúng', audio: w.en,
        options: shuffle([w.vi, ...sample(pool.filter(x => x.vi !== w.vi), 3).map(x => x.vi)]), correct: w.vi,
        reveal: `<b>${esc(w.en)}</b> = ${esc(w.vi)}` + (line ? `<div class="small">💬 ${esc(Who(line))}: “${esc(line.en)}”</div>` : '')
      };
    });
    // 2) 3 câu nghe hiểu: 2 câu chọn nghĩa + 1 câu chọn lời đáp tiếp theo
    const lines = D.map((l, k) => ({ l, k }));
    const dict = shuffle(lines.filter(o => nw(o.l) >= 3 && nw(o.l) <= 10)).slice(0, 3);
    const dictK = dict.map(o => o.k);
    const rest = shuffle(lines.filter(o => !dictK.includes(o.k))).concat(shuffle(lines.filter(o => dictK.includes(o.k))));
    const viOpts = l => shuffle([l.vi, ...sample(distinct(D.filter(x => x.vi !== l.vi), x => x.vi), 3).map(x => x.vi)]);
    const mq = rest.slice(0, 2).map(({ l }) => ({
      type: 'mcq', prompt: `🎧 Nghe câu <b>${esc(who(l))}</b> nói trong hội thoại. Câu đó nghĩa là gì?`, audio: l.en,
      options: viOpts(l), correct: l.vi, reveal: reveal(l)
    }));
    const used = rest.slice(0, 2).map(o => o.k);
    const nxPool = lines.filter(o => o.k < D.length - 1 && D[o.k + 1].s !== o.l.s);
    const nx = shuffle(nxPool.filter(o => !used.includes(o.k) && !dictK.includes(o.k + 1))).concat(shuffle(nxPool.filter(o => !used.includes(o.k))), shuffle(nxPool))[0];
    const rq = nx ? (() => {
      const a = D[nx.k + 1];
      const others = distinct(D.filter((x, k) => k !== nx.k && k !== nx.k + 1 && x.en !== a.en), x => x.en);
      return {
        type: 'mcq', prompt: `🎧 Nghe câu <b>${esc(who(nx.l))}</b> nói. Trong hội thoại, ${esc(who(a))} đáp lại thế nào?`, audio: nx.l.en,
        options: shuffle([a.en, ...sample(others, 3).map(x => x.en)]), correct: a.en,
        reveal: `<div>${esc(Who(nx.l))}: ${reveal(nx.l)}</div><div>${esc(Who(a))}: ${reveal(a)}</div>`
      };
    })() : null;
    // 3) 3 câu nghe rồi ghép/gõ lại – lấy đúng câu trong hội thoại
    const dq = dict.map(({ l }) => ({
      type: 'type', prompt: `Nghe và gõ lại câu ${esc(who(l))} nói trong hội thoại`, audio: l.en, answers: [l.en], reveal: l.vi,
      tapPrompt: `🎧 Nghe câu <b>${esc(who(l))}</b> nói trong hội thoại rồi <b>chạm các từ theo đúng thứ tự</b>`
    }));
    return [...wq, ...mq, ...(rq ? [rq] : []), ...dq];
  }

  // ----- 🗣️ Nói -----
  const noSRNote = `<div class="notice">⚠️ Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy mở bằng <b>Chrome</b> hoặc <b>Edge</b> (máy tính hoặc Android) để được chấm điểm tự động. Bạn vẫn có thể luyện “nghe – nhại theo” và tự đánh giá.</div>`;
  function paneSpeak(t, pane) {
    pane.innerHTML = `${SR ? '' : noSRNote}
      <div class="seg"><button class="seg-btn active" data-m="drill">🎯 Luyện từng câu</button><button class="seg-btn" data-m="role">🎭 Nhập vai hội thoại</button></div>
      <div id="spk"></div>`;
    const box = $('#spk');
    $$('.seg-btn', pane).forEach(b => b.onclick = () => {
      stopAll();
      $$('.seg-btn', pane).forEach(x => x.classList.toggle('active', x === b));
      (b.dataset.m === 'drill' ? speakDrill : rolePlay)(t, box);
    });
    speakDrill(t, box);
  }
  function speakSuccess(t, en) {
    const p = tp(t.id); p.speakOk = p.speakOk || [];
    if (!p.speakOk.includes(en)) {
      p.speakOk.push(en); save(); addXP(3);
      if (p.speakOk.length >= Math.ceil(t.phrases.length * 0.6)) markDone(t, 'speak');
    }
  }
  function speakDrill(t, box) {
    let i = 0;
    const items = t.phrases;
    function draw() {
      const p = items[i];
      const okList = (S.topics[t.id] && S.topics[t.id].speakOk) || [];
      box.innerHTML = `
        <div class="card speak-card">
          <div class="q-top"><span class="muted small">Câu ${i + 1}/${items.length}</span><div class="bar thin"><i style="width:${okList.length / items.length * 100}%"></i></div><span class="small">✅ ${okList.length}</span></div>
          <div class="say-en">${tapWords(p.en)} ${okList.includes(p.en) ? '✅' : ''}</div>
          <div class="say-vi">${esc(p.vi)}</div>
          <div class="tap-hint">👆 Chạm vào từng từ để nghe riêng từ đó</div>
          <div class="row center">${sayBtns(p.en)}</div>
          ${SR ? `<button class="mic" id="mic" title="Bấm để nói">🎙️</button><div class="muted small">Nghe mẫu → bấm mic → đọc to câu trên</div>`
               : `<div class="row center"><button class="btn good" id="selfOk">👍 Tôi nói tốt rồi</button><button class="btn warn" id="selfNo">🔁 Cần luyện thêm</button></div>`}
          <div id="res" style="margin-top:10px"></div>
          <div class="row between"><button class="btn" id="prev" ${i === 0 ? 'disabled' : ''}>← Câu trước</button><button class="btn" id="next">${i + 1 < items.length ? 'Câu sau →' : 'Về câu đầu ↺'}</button></div>
        </div>`;
      $('#prev').onclick = () => { i--; draw(); };
      $('#next').onclick = () => { i = (i + 1) % items.length; draw(); };
      if (SR) {
        const mic = $('#mic');
        mic.onclick = async () => {
          if (mic.classList.contains('rec')) { if (currentRec) currentRec.stop(); return; }
          mic.classList.add('rec'); $('#res').innerHTML = '<span class="muted">🎧 Đang nghe… hãy nói</span>';
          try {
            const alts = await recognize();
            const r = scoreSpeech(alts, p.en);
            $('#res').innerHTML = scoreHTML(r);
            if (r.score >= 70) speakSuccess(t, p.en);
          } catch (e) { $('#res').innerHTML = `<div class="notice">${recErr(e)}</div>`; }
          mic.classList.remove('rec');
        };
      } else {
        $('#selfOk').onclick = () => { speakSuccess(t, p.en); i = (i + 1) % items.length; draw(); };
        $('#selfNo').onclick = () => speak(p.en, { slow: true });
      }
    }
    draw();
  }
  function rolePlay(t, box) {
    const speakers = [...new Set(t.dialogue.map(l => l.s))];
    let role = speakers.includes('You') ? 'You' : speakers[1];
    function setup() {
      box.innerHTML = `
        <div class="card">
          <h3>🎭 Nhập vai</h3>
          <p class="muted">Máy sẽ đọc lời nhân vật kia. Đến lượt bạn thì bấm mic và nói câu của mình. 👆 Chạm vào từ nào chưa rõ để nghe riêng từ đó.</p>
          <div class="row"><span>Bạn đóng vai:</span>${speakers.map(s => `<button class="btn small ${s === role ? 'primary' : ''}" data-role="${esc(s)}">${esc(s)}</button>`).join('')}</div>
          <label class="switch"><input type="checkbox" id="hideMine"> Ẩn câu mẫu của tôi (khó hơn – chỉ xem nghĩa tiếng Việt)</label>
          <div class="row"><button class="btn primary" id="go">▶ Bắt đầu</button></div>
          <div class="role-log" id="log"></div>
        </div>`;
      $$('[data-role]', box).forEach(b => b.onclick = () => { role = b.dataset.role; setup(); });
      $('#go').onclick = () => play($('#hideMine').checked);
    }
    async function play(hideMine) {
      const my = ++runToken;
      const log = $('#log'); log.innerHTML = '';
      $('#go').disabled = true;
      const first = t.dialogue[0].s;
      for (const l of t.dialogue) {
        if (my !== runToken) return;
        if (l.s !== role) {
          const d = document.createElement('div');
          d.className = 'line ' + (l.s === first ? 'left' : 'right');
          d.innerHTML = `<div class="who">${esc(l.s)}</div><div class="bubble"><button class="mini" data-say="${esc(l.en)}">🔊</button><span class="en">${tapWords(l.en)}</span><span class="vi" style="display:block">${esc(l.vi)}</span></div>`;
          log.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          await speak(l.en, { pitch: 1.15 });
          await sleep(300);
        } else {
          await userTurn(l, log, hideMine, my);
        }
      }
      if (my !== runToken) return;
      const end = document.createElement('div');
      end.className = 'center';
      end.innerHTML = `<div class="emoji">🎉</div><b>Hoàn thành vai diễn!</b><div class="row center"><button class="btn" id="again2">🔁 Chơi lại</button></div>`;
      log.appendChild(end); end.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      addXP(10, '🎭 Nhập vai xong!');
      $('#again2').onclick = () => play(hideMine);
      $('#go').disabled = false;
    }
    function userTurn(l, log, hideMine, my) {
      return new Promise(resolve => {
        const d = document.createElement('div');
        d.className = 'turn';
        d.innerHTML = `<div class="small muted">🙋 Lượt của bạn (${esc(l.s)})</div>
          <div class="say-vi">${esc(l.vi)}</div>
          <div class="say-en en ${hideMine ? 'hide' : ''}" style="font-size:1.15rem">${tapWords(l.en)}</div>
          <div class="row center"><button class="btn small" data-say="${esc(l.en)}">🔊 Nghe mẫu</button>${hideMine ? '<button class="btn small" data-show>👁️ Hiện câu</button>' : ''}</div>
          ${SR ? '<button class="mic small-mic">🎙️</button>' : '<button class="btn good" data-said>✅ Tôi đã nói</button>'}
          <div class="res"></div>
          <div class="row center"><button class="btn small" data-skip>Bỏ qua →</button><button class="btn small primary hidden" data-next>Tiếp →</button></div>`;
        log.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const finish = () => { d.querySelectorAll('button').forEach(b => { if (!b.hasAttribute('data-say')) b.disabled = true; }); resolve(); };
        const show = d.querySelector('[data-show]'); if (show) show.onclick = () => d.querySelector('.en').classList.remove('hide');
        d.querySelector('[data-skip]').onclick = finish;
        d.querySelector('[data-next]').onclick = finish;
        const said = d.querySelector('[data-said]'); if (said) said.onclick = finish;
        const mic = d.querySelector('.mic');
        if (mic) mic.onclick = async () => {
          if (mic.classList.contains('rec')) { if (currentRec) currentRec.stop(); return; }
          mic.classList.add('rec'); d.querySelector('.res').innerHTML = '<span class="muted">🎧 Đang nghe…</span>';
          try {
            const r = scoreSpeech(await recognize(), l.en);
            if (my !== runToken) return;
            d.querySelector('.res').innerHTML = scoreHTML(r);
            d.querySelector('.en').classList.remove('hide');
            if (r.score >= 50) d.querySelector('[data-next]').classList.remove('hidden');
          } catch (e) { d.querySelector('.res').innerHTML = `<div class="notice">${recErr(e)}</div>`; }
          mic.classList.remove('rec');
        };
      });
    }
    setup();
  }

  // ----- 📖 Đọc -----
  function paneRead(t, pane) {
    const r = t.reading;
    const splitS = txt => txt.match(/[^.!?]+[.!?]+["”']?\s*/g) || [txt];
    const sentences = splitS(r.text);
    // bản dịch vẫn là 1 đoạn liền ở dưới; nếu số câu khớp thì chạm/đọc câu nào sẽ tô sáng câu dịch tương ứng
    const viS = r.vi ? splitS(r.vi).map(x => x.trim()) : [];
    const aligned = viS.length === sentences.length;
    const passageHTML = sentences.map((s, k) => `<span class="sent" data-s="${k}">${s.split(/(\s+)/).map(tok => /^\s+$/.test(tok) || !tok ? tok : `<span class="w">${esc(tok)}</span>`).join('')}</span>`).join('');
    const trHTML = aligned ? viS.map((v, k) => `<span class="sent-vi" data-s="${k}">${esc(v)}</span>`).join(' ') : esc(r.vi);
    const trOn = !!(S.settings || {}).readTr;
    pane.innerHTML = `
      <div class="card">
        <div class="card-head"><h3>📖 ${esc(r.title)}</h3>
          <div class="row" style="margin:0">
            <button class="btn small primary" id="readAll">🔊 Đọc cả bài</button>
            <button class="btn small" id="stopR">⏹ Dừng</button>
            <label class="switch"><input type="checkbox" id="showTr"${trOn ? ' checked' : ''}> Bản dịch</label>
          </div></div>
        <div class="passage" id="passage">${passageHTML}</div>
        <div class="word-info" id="winfo"><span class="muted">👆 Chạm vào một từ để nghe phát âm, xem <b>nghĩa</b>, <b>loại từ</b> (danh từ, động từ, tính từ…) và <b>họ từ</b>.</span></div>
        <div class="translation${trOn ? ' show' : ''}" id="tr">${trHTML}</div>
      </div>
      ${keysHTML(t)}
      <div class="card" id="rq">
        <h3>❓ Câu hỏi đọc hiểu</h3>
        <p class="muted">Đọc kỹ bài rồi trả lời ${r.questions.length} câu hỏi.</p>
        <button class="btn primary" id="startR">▶ Làm bài</button>
      </div>
      ${gramCardsHTML(t)}`;
    $('#showTr').onchange = e => {
      const on = e.target.checked;
      S.settings.readTr = on; save();
      $('#tr').classList.toggle('show', on);
    };
    // tô sáng cặp câu Anh – Việt cùng số thứ tự
    const mark = (k, cls) => { const ks = [].concat(k == null ? [] : k).map(String); $$('.sent, .sent-vi', pane).forEach(x => x.classList.toggle(cls, ks.includes(x.dataset.s))); };
    let pinned = null; // câu vừa chạm: giữ tô sáng; rê chuột qua câu khác chỉ tô tạm
    const pin = k => { pinned = k; mark(k, 'link'); };
    if (aligned) {
      $('#passage').addEventListener('mouseover', e => { const st = e.target.closest('.sent'); if (st) mark(st.dataset.s, 'link'); });
      $('#passage').addEventListener('mouseleave', () => mark(pinned, 'link'));
      $('#tr').onmouseover = e => { const v = e.target.closest('.sent-vi'); if (v) mark(v.dataset.s, 'link'); };
      $('#tr').onmouseleave = () => mark(pinned, 'link');
      $('#tr').onclick = e => {
        const v = e.target.closest('.sent-vi'); if (!v) return;
        pin(v.dataset.s); speak(sentences[+v.dataset.s].trim());
      };
    }
    $('#passage').onclick = e => {
      const w = e.target.closest('.w'); if (!w) return;
      const clean = w.textContent.replace(/[^A-Za-z'’-]/g, '').replace(/’/g, "'");
      if (!clean) return;
      speak(clean);
      $$('.w.on', pane).forEach(x => x.classList.remove('on')); w.classList.add('on');
      const sent = w.closest('.sent');
      if (sent && aligned) pin(sent.dataset.s);
      $('#winfo').innerHTML = wordInfoHTML(clean, sent ? sent.textContent : '');
    };
    $('#readAll').onclick = async () => {
      const my = ++runToken;
      for (let k = 0; k < sentences.length; k++) {
        if (my !== runToken) break;
        mark(k, 'reading');
        await speak(sentences[k].trim());
      }
      mark(null, 'reading');
    };
    $('#stopR').onclick = () => { stopAll(); mark(null, 'reading'); };
    // gợi ý: trích đúng câu trong bài có chứa đáp án (kèm nghĩa) và tô sáng câu đó trong bài
    const hintHTML = q => {
      const hs = (q.h || []).filter(i => sentences[i]);
      if (!hs.length) return '💡 Tìm trong bài những từ giống với từ trong câu hỏi, đáp án nằm quanh đó.';
      return `💡 Đáp án nằm ở ${hs.length > 1 ? 'hai câu' : 'câu'} này trong bài (đã tô sáng ở bài đọc):`
        + hs.map(i => `<div class="hint-sent"><b>${esc(sentences[i].trim())}</b> <button class="mini" data-say="${esc(sentences[i].trim())}">🔊</button>${aligned ? `<div class="small">${esc(viS[i])}</div>` : ''}</div>`).join('');
    };
    $('#startR').onclick = () => runQuiz($('#rq'), () => r.questions.map(q => ({
      type: 'mcq', prompt: esc(q.q), options: shuffle(q.options), correct: q.options[q.a],
      qVi: q.qv, optVi: q.ov ? Object.fromEntries(q.options.map((o, k) => [o, q.ov[k]])) : null,
      hint: hintHTML(q), onHint: () => { if (q.h) pin(q.h); }
    })), (pct, after) => {
      if (pct >= 0.66) markDone(t, 'read');
      after.innerHTML = nextSkillLink(t, 'read');
    });
  }

  // ----- ✍️ Viết -----
  function paneWrite(t, pane) {
    const saved = (S.journal && S.journal[t.id]) || '';
    const J = window.JOURNAL, jh = J && J.HELP[t.id];
    pane.innerHTML = `
      <div class="card" id="wq">
        <h3>✍️ Luyện viết câu</h3>
        <p class="muted">Dịch câu tiếng Việt sang tiếng Anh và sắp xếp từ thành câu (${t.writing.length + 3} câu). Viết tắt như <i>I'm</i> hay <i>I am</i> đều được chấp nhận.</p>
        <button class="btn primary" id="startW">▶ Bắt đầu</button>
      </div>
      <div class="card">
        <h3>📔 Nhật ký tiếng Anh</h3>
        <p><b>Đề bài:</b> ${esc(t.journal || 'Viết vài câu về chủ đề này.')}</p>
        ${jh ? `<div class="jr-frames"><div class="muted small">✏️ Chưa biết viết sao? Chạm vào khung câu để chèn, rồi điền vào chỗ ___:</div>
          <div class="chips">${jh.items.map(x => `<button class="chip jr-frame" data-f="${esc(x.frame)}">${esc(x.frame)}</button>`).join('')}</div></div>` : ''}
        <textarea class="text-in" id="jr" placeholder="Viết bằng tiếng Anh, đừng sợ sai nhé…">${esc(saved)}</textarea>
        <div class="row between">
          <span class="muted small" id="wc"></span>
          <div class="row" style="margin:0">
            <button class="btn" id="jrListen">🔊 Nghe lại</button>
            <button class="btn" id="jrSave">💾 Lưu</button>
            ${J ? '<button class="btn primary" id="jrCheck">✅ Chấm bài</button>' : ''}
          </div>
        </div>
        <div class="jr-res" id="jrRes" hidden></div>
        <div class="row" style="margin-top:10px">
          ${jh ? '<button class="btn small" id="jrModelB">📖 Xem bài mẫu</button>' : ''}
          <button class="btn small" id="jrCopy">📋 Chép bài để hỏi AI</button>
        </div>
        ${jh ? `<div class="jr-model" id="jrModel" hidden>
          <div class="jr-model-en">${esc(jh.model.en)} <button class="mini" data-say="${esc(jh.model.en)}">🔊</button></div>
          <div class="jr-model-vi">${esc(jh.model.vi)}</div>
          <div class="muted small">Bài mẫu chỉ để tham khảo – hãy viết về chính bạn nhé.</div></div>` : ''}
        <p class="muted small">✅ <b>Chấm bài</b> bắt được các lỗi hay gặp (giờ giấc, I'm/I, thêm -s, a/an, viết hoa, chính tả…) và xem bài đã đủ ý đề bài chưa. Muốn sửa kỹ hơn: bấm 📋 rồi dán vào Claude hoặc ChatGPT.</p>
      </div>`;
    const jr = $('#jr'), wc = $('#wc');
    const count = () => { const n = (jr.value.match(/[A-Za-z']+/g) || []).length; wc.textContent = `${n} từ`; return n; };
    count(); jr.oninput = count;
    $('#jrListen').onclick = () => jr.value.trim() && speak(jr.value.trim());
    // ✏️ chèn khung câu, chọn sẵn chỗ ___ để gõ đè
    const insertFrame = f => {
      const v = jr.value, sep = !v.trim() ? '' : /\s$/.test(v) ? '' : (/[.!?]$/.test(v.trim()) ? ' ' : '. ');
      jr.value = v + sep + f; count();
      const k = jr.value.lastIndexOf('___');
      jr.focus();
      if (k >= 0) jr.setSelectionRange(k, k + 3);
      if (!$('#jrRes').hidden) runCheck();
    };
    $$('.jr-frame', pane).forEach(c => c.onclick = () => insertFrame(c.dataset.f));
    // ✅ chấm bài
    const resBox = $('#jrRes');
    const LEVEL = {
      empty: '✏️ Hãy viết vài câu rồi bấm Chấm bài nhé.',
      good: '🟢 Rất tốt! Máy không thấy lỗi hay gặp và bài đã đủ ý đề bài.',
      ok: '🟢 Đúng rồi! Không thấy lỗi chắc chắn.',
      near: '🟡 Gần đúng! Sửa vài chỗ bên dưới là ổn.',
      bad: '🟠 Bài đã có ý, nhưng còn khá nhiều lỗi – sửa từng chỗ bên dưới (bấm ✨ Sửa) hoặc xem bài mẫu.'
    };
    const KIND = { err: '❌', warn: '⚠️ Có thể', spell: '❓ Chính tả' };
    function runCheck() {
      if (!J) return;
      const text = jr.value.replace(/[’‘]/g, "'");
      const r = J.check(text, t.id);
      let marked = '', at = 0;
      r.issues.forEach((x, k) => {
        marked += esc(text.slice(at, x.i));
        marked += x.len ? `<mark class="${x.kind}" data-k="${k}">${esc(text.slice(x.i, x.i + x.len))}</mark>` : `<mark class="${x.kind} ins" data-k="${k}">&nbsp;</mark>`;
        at = x.i + x.len;
      });
      marked += esc(text.slice(at));
      const verdict = LEVEL[r.level]
        + (r.level === 'ok' && r.soft ? ` Xem thêm ${r.soft} gợi ý bên dưới.` : '')
        + ((r.level === 'near' || r.level === 'bad') && r.errs ? ` <span class="small">(${r.errs} lỗi${r.soft ? `, ${r.soft} gợi ý` : ''})</span>` : '')
        + (r.words && r.cover < 1 ? '<div class="small">📋 Đề bài còn thiếu ý – xem danh sách bên dưới.</div>' : '')
        + (r.words && r.words < 15 ? `<div class="small">✏️ Bài có ${r.words} từ – viết thêm (từ 15 từ trở lên) để luyện nhiều hơn.</div>` : '');
      resBox.innerHTML = `<div class="jr-verdict">${verdict}</div>
        ${r.words && r.issues.length ? `<div class="jr-text">${marked}</div>` : ''}
        ${r.items.length && r.words ? `<div class="jr-items"><b class="small">📋 Đề bài cần:</b>${r.items.map(x => `<div class="jr-item ${x.ok ? 'ok' : ''}">${x.ok ? '✅' : '⬜'} ${esc(x.vi)}${x.ok ? '' : ` <button class="mini jr-add" data-f="${esc(x.frame)}">➕ ${esc(x.frame)}</button>`}</div>`).join('')}</div>` : ''}
        ${r.issues.length ? `<div class="jr-issues">${r.issues.map((x, k) => `<div class="jr-issue ${x.kind}" data-k="${k}">
            <div><span class="jr-kind">${KIND[x.kind]}</span> ${x.len ? `<s>${esc(x.bad)}</s>` : '<span class="muted">(cuối bài)</span>'}${x.fix != null ? ` → <b>${esc(x.fix)}</b> <button class="mini jr-fix" data-k="${k}">✨ Sửa</button>` : ''}</div>
            <div class="small">${x.msg}</div></div>`).join('')}</div>` : ''}
        ${r.errs >= 2 ? `<div class="row"><button class="btn small" id="jrFixAll">✨ Sửa hết ${r.errs} lỗi ❌</button></div>` : ''}`;
      resBox.hidden = false;
      $$('.jr-fix', resBox).forEach(bt => bt.onclick = () => { jr.value = J.apply(jr.value, [r.issues[+bt.dataset.k]]); count(); runCheck(); });
      $$('.jr-add', resBox).forEach(bt => bt.onclick = () => insertFrame(bt.dataset.f));
      $$('mark[data-k]', resBox).forEach(mk => mk.onclick = () => {
        const it = $(`.jr-issue[data-k="${mk.dataset.k}"]`, resBox);
        if (it) { it.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); it.classList.add('flash'); setTimeout(() => it.classList.remove('flash'), 900); }
      });
      const fa = $('#jrFixAll', resBox);
      if (fa) fa.onclick = () => { jr.value = J.apply(jr.value, r.issues.filter(x => x.kind === 'err')); count(); runCheck(); toast('✨ Đã sửa – đọc lại từng câu để nhớ nhé', 2200); };
      return r;
    }
    const ck = $('#jrCheck');
    if (ck) ck.onclick = () => { const r = runCheck(); if (r && r.words >= 10) { planTick('jr:' + t.id); save(); } if (r && r.level === 'good') toast('🎉 Bài viết rất tốt!', 1800); resBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    const mb = $('#jrModelB');
    if (mb) mb.onclick = () => { const m = $('#jrModel'); m.hidden = !m.hidden; mb.textContent = m.hidden ? '📖 Xem bài mẫu' : '📖 Ẩn bài mẫu'; };
    $('#jrCopy').onclick = async () => {
      const text = jr.value.trim();
      if (!text) { toast('✏️ Hãy viết bài trước nhé', 1600); return; }
      const msg = `Hãy sửa lỗi ngữ pháp và chính tả trong đoạn tiếng Anh sau. Giải thích ngắn gọn từng lỗi bằng tiếng Việt, rồi viết lại bản đúng.\n\nĐề bài: ${t.journal || ''}\n\nBài của tôi:\n${text}`;
      try { await navigator.clipboard.writeText(msg); }
      catch (e) { const ta = document.createElement('textarea'); ta.value = msg; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) { /* ignore */ } ta.remove(); }
      toast('📋 Đã chép bài kèm lời nhờ sửa – mở Claude hoặc ChatGPT rồi dán vào.', 2800);
    };
    $('#jrSave').onclick = () => {
      const n = count();
      const first = !S.journal[t.id] && n >= 15;
      S.journal[t.id] = jr.value; if (n >= 15) planTick('jr:' + t.id); save();
      if (first) addXP(10, '📔 Đã lưu nhật ký!'); else toast('💾 Đã lưu' + (n < 15 ? ' (viết từ 15 từ trở lên để nhận XP)' : ''), 2200);
    };
    $('#startW').onclick = () => runQuiz($('#wq'), () => [
      ...shuffle(t.writing).map(w => ({ type: 'type', prompt: 'Dịch sang tiếng Anh', text: w.vi, answers: w.en })),
      ...sample(t.phrases, 3).map(orderQ)
    ], (pct, after) => {
      if (pct >= 0.6) markDone(t, 'write');
      after.innerHTML = nextSkillLink(t, 'write');
    });
  }

  // ---------------- Ôn tập nhanh ----------------
  const REVIEW_MODES = [
    { id: 'mix', icon: '🎲', name: 'Trộn tất cả', desc: 'Mỗi lượt một ít đủ kiểu' },
    { id: 'choose', icon: '🎯', name: 'Chọn nghĩa', desc: '4 đáp án, chọn nghĩa đúng' },
    { id: 'game', icon: '🎮', name: 'Trò chơi từ', desc: 'Nối từ, Đúng/Sai, điền chữ thiếu' },
    { id: 'listen', icon: '🎧', name: 'Nghe hiểu', desc: 'Nghe từ, nghe câu, chọn câu đáp' },
    { id: 'spell', icon: '✍️', name: 'Chính tả', desc: 'Tự gõ từ và câu tiếng Anh' },
    { id: 'build', icon: '🧩', name: 'Điền từ & ghép câu', desc: 'Điền chỗ trống, sắp xếp câu, loại từ' },
    { id: 'talk', icon: '💬', name: 'Giao tiếp', desc: 'Người ta nói vậy, bạn đáp sao?' },
    { id: 'grammar', icon: '📐', name: 'Ngữ pháp', desc: 'Chọn đáp án, tìm câu viết đúng' }
  ];
  function renderReview() {
    let pool = TOPICS.filter(t => S.topics[t.id] && S.topics[t.id].visited);
    if (pool.length < 2) pool = PATH.slice(0, 3).map(id => byId[id]).concat(pool);
    pool = [...new Set(pool)];
    let mode = sessionStorage.getItem('rvMode') || 'mix';
    if (!REVIEW_MODES.some(m => m.id === mode)) mode = 'mix';
    app.innerHTML = `
      <a class="back" href="#/">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">⚡</span><div><h1>Ôn tập nhanh</h1><div class="muted">10 câu trộn từ các chủ đề bạn đã học: ${pool.map(t => t.icon).join(' ')}</div></div></div>
      <div class="rv-modes">${REVIEW_MODES.map(m => `<button class="rv-mode ${m.id === mode ? 'on' : ''}" data-m="${m.id}"><span class="rv-ic">${m.icon}</span><b>${m.name}</b><small>${m.desc}</small></button>`).join('')}</div>
      <div class="card" id="rv"></div>`;
    const start = () => {
      stopAll();
      $$('.rv-mode').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const m = REVIEW_MODES.find(x => x.id === mode);
      runQuiz($('#rv'), () => buildReview(pool, mode), (pct, after) => {
        if (pct >= 0.5) addXP(10, '⚡ Ôn tập xong!');
        const others = REVIEW_MODES.filter(x => x.id !== mode);
        const nx = others[Math.floor(Math.random() * others.length)];
        after.innerHTML = `<button class="btn" data-next-mode="${nx.id}">${nx.icon} Thử: ${nx.name}</button> <a class="btn primary" href="#/">🏠 Trang chủ</a>`;
        $('[data-next-mode]', after).onclick = () => { mode = nx.id; sessionStorage.setItem('rvMode', mode); start(); };
      }, `${m.icon} ${m.name}`);
    };
    $$('.rv-mode').forEach(b => b.onclick = () => { mode = b.dataset.m; sessionStorage.setItem('rvMode', mode); start(); });
    start();
  }

  // Tạo 10 câu hỏi ôn tập theo chế độ
  function buildReview(pool, mode) {
    const words = pool.flatMap(openWords);
    const allWords = TOPICS.flatMap(t => t.vocab);
    // ưu tiên từ chưa thuộc / mang máng
    const rank = w => (S.known[w.en] ? 2 : S.half[w.en] ? 0 : 1) + Math.random();
    const wq = words.slice().sort((a, b) => rank(a) - rank(b));
    let wi = 0;
    const nextWord = () => wq[wi++ % wq.length];
    const phrases = shuffle(pool.flatMap(t => t.phrases));
    let pi = 0;
    const nextPhrase = () => phrases[pi++ % phrases.length];
    const others = (w, key, n = 3, from = words) => {
      const seen = new Set([w[key]]), out = [];
      for (const x of shuffle(from.length > 6 ? from : allWords)) { if (!seen.has(x[key])) { seen.add(x[key]); out.push(x); } if (out.length >= n) break; }
      return out;
    };
    const strip = h => String(h).replace(/<[^>]+>/g, '');
    // Ngữ pháp: ưu tiên bài liên quan tới các chủ đề đã học
    const pids = new Set(pool.map(t => t.id));
    const gRel = GRAMMAR.filter(g => (g.topics || []).some(id => pids.has(id)));
    const gSrc = gRel.length >= 3 ? gRel : GRAMMAR;
    const gQuiz = shuffle(gSrc.flatMap(g => g.quiz.map(q => ({ g, q }))));
    const gMist = shuffle(gSrc.flatMap(g => (g.mistakes || []).map(m => ({ g, m }))));
    let gi = 0, mi = 0;
    const QB = {
      // Nhìn từ → chọn 1 trong 4 nghĩa
      enToVi() {
        const w = nextWord();
        return { type: 'mcq', prompt: '🎯 Từ này nghĩa là gì? Chọn 1 trong 4 đáp án', text: w.en, audio: w.en, options: shuffle([w.vi, ...others(w, 'vi').map(x => x.vi)]), correct: w.vi, reveal: `<b>${esc(w.en)}</b> ${esc(w.ipa || '')} = ${esc(w.vi)}` };
      },
      // Nối 5 từ với nghĩa
      match() {
        const ps = [], seen = new Set();
        for (let n = 0; n < 40 && ps.length < 5; n++) { const w = nextWord(); if (!seen.has(w.en) && !seen.has(w.vi)) { seen.add(w.en); seen.add(w.vi); ps.push({ en: w.en, vi: w.vi }); } }
        return { type: 'match', prompt: '🔗 Nối từ tiếng Anh với nghĩa đúng <span class="muted small">(chạm 1 từ bên trái rồi chạm nghĩa bên phải)</span>', pairs: ps };
      },
      // Đúng hay sai?
      tf() {
        const w = nextWord(), truth = Math.random() < 0.5;
        const shown = truth ? w.vi : others(w, 'vi', 1)[0].vi;
        return { type: 'mcq', prompt: '✅❌ Đúng hay sai?', audio: w.en, text: `${w.en} = ${shown}`, options: ['✅ Đúng', '❌ Sai'], correct: truth ? '✅ Đúng' : '❌ Sai',
          reveal: `<b>${esc(w.en)}</b> = ${esc(w.vi)}` };
      },
      // Điền chữ cái còn thiếu
      missing() {
        let w = nextWord(), n = 0;
        while ((w.en.includes(' ') || w.en.replace(/[^a-z]/gi, '').length < 4) && n++ < 30) w = nextWord();
        if (w.en.includes(' ') || w.en.length < 4) return QB.spellFromVi();
        const idx = [...w.en].map((c, k) => k).filter(k => k > 0 && /[a-z]/i.test(w.en[k]));
        const hide = new Set(shuffle(idx).slice(0, Math.max(1, Math.round(idx.length * 0.4))));
        const pat = [...w.en].map((c, k) => hide.has(k) ? '_' : c).join(' ');
        return { type: 'type', prompt: `🔡 Điền chữ còn thiếu để được từ có nghĩa “${esc(w.vi)}”`, text: pat, answers: [w.en], ph: 'Gõ cả từ…', reveal: w.ipa || '' };
      },
      // Câu tiếng Việt → chọn câu tiếng Anh đúng
      phraseViToEn() {
        const p = nextPhrase();
        const opts = [p.en, ...shuffle(phrases.filter(x => x.en !== p.en)).slice(0, 3).map(x => x.en)];
        return { type: 'mcq', prompt: '🎯 Câu tiếng Anh nào có nghĩa là:', text: p.vi, options: shuffle(opts), correct: p.en, reveal: `<button class="mini" data-say="${esc(p.en)}">🔊</button>` };
      },
      // Ngữ pháp: câu hỏi trắc nghiệm từ các bài ngữ pháp
      grammar() {
        if (!gQuiz.length) return QB.cloze();
        const { g, q } = gQuiz[gi++ % gQuiz.length];
        return { type: 'mcq', prompt: `📐 ${g.icon} ${esc(g.title)}`, text: q.q, options: q.options, correct: q.options[q.a],
          reveal: `${esc(q.why || '')} <a class="small rv-glink" href="#/grammar/${g.id}">📐 Xem bài →</a>` };
      },
      // Tìm câu viết đúng
      fixMistake() {
        if (!gMist.length) return QB.grammar();
        const { g, m } = gMist[mi++ % gMist.length];
        const right = strip(m[1]), wrong = strip(m[0]);
        return { type: 'mcq', prompt: `🔍 Câu nào viết <b>đúng</b>? <span class="muted small">(${g.icon} ${esc(g.title)})</span>`, options: shuffle([right, wrong]), correct: right,
          reveal: `<span class="small">✗ ${esc(wrong)} → ✓ ${m[1]}<br>${esc(m[2] || '')}</span>` };
      },
      // Nghe từ → chọn nghĩa
      listenMeaning() {
        const w = nextWord();
        return { type: 'mcq', prompt: '🎧 Nghe và chọn nghĩa đúng', audio: w.en, options: shuffle([w.vi, ...others(w, 'vi').map(x => x.vi)]), correct: w.vi, reveal: `<b>${esc(w.en)}</b> = ${esc(w.vi)}` };
      },
      // Nghĩa tiếng Việt → chọn từ tiếng Anh
      viToEn() {
        const w = nextWord();
        return { type: 'mcq', prompt: 'Từ tiếng Anh nào có nghĩa là:', text: w.vi, options: shuffle([w.en, ...others(w, 'en').map(x => x.en)]), correct: w.en };
      },
      // Nhìn nghĩa → tự gõ từ
      spellFromVi() {
        const w = nextWord();
        return { type: 'type', prompt: '✍️ Gõ từ tiếng Anh có nghĩa là:', text: w.vi, answers: [w.en], ph: 'Gõ từ tiếng Anh…', reveal: w.ipa || '' };
      },
      // Nghe → gõ lại từ
      spellFromAudio() {
        const w = nextWord();
        return { type: 'type', prompt: '🎧✍️ Nghe và gõ lại từ bạn nghe được', audio: w.en, answers: [w.en], ph: 'Gõ từ bạn nghe…', reveal: w.vi };
      },
      // Nghe → gõ lại cả câu
      dictation() {
        const p = nextPhrase();
        return { type: 'type', prompt: '🎧✍️ Nghe và gõ lại cả câu', audio: p.en, answers: [p.en], reveal: p.vi };
      },
      // Nghe câu → chọn nghĩa câu
      phraseMeaning() {
        const p = nextPhrase();
        const opts = [p.vi, ...shuffle(phrases.filter(x => x.vi !== p.vi)).slice(0, 3).map(x => x.vi)];
        return { type: 'mcq', prompt: '🎧 Nghe câu và chọn nghĩa đúng', audio: p.en, options: shuffle(opts), correct: p.vi, reveal: `<b>${esc(p.en)}</b>` };
      },
      // Điền từ vào chỗ trống (câu mẫu có chứa từ vựng)
      cloze() {
        const cands = [];
        phrases.forEach(p => words.forEach(w => {
          const re = new RegExp('\\b' + w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
          if (re.test(p.en)) cands.push({ p, w, re });
        }));
        if (!cands.length) return QB.viToEn();
        const { p, w, re } = cands[Math.floor(Math.random() * cands.length)];
        const blank = p.en.replace(re, m => blankFor(m));
        const inSent = x => re.test(x) || p.en.toLowerCase().includes(String(x).toLowerCase());
        const opts = [w.en, ...sameShape(w.en, shuffle(words).concat(shuffle(allWords)).map(x => x.en), 3, inSent)];
        return { type: 'mcq', prompt: `🧩 Chọn ${wordCount(w.en) > 1 ? 'cụm từ' : 'từ'} đúng điền vào chỗ trống <span class="muted small">(nghĩa: ${esc(p.vi)})</span>`, text: blank, options: shuffle(opts), correct: w.en, reveal: `<b>${esc(p.en)}</b> – ${esc(p.vi)} <button class="mini" data-say="${esc(p.en)}">🔊</button>` };
      },
      // Sắp xếp câu
      order() {
        let p = nextPhrase(), n = 0;
        while (p.en.split(' ').length > 9 && n++ < 8) p = nextPhrase();
        return Object.assign(orderQ(p), { prompt: '🧩 Sắp xếp các từ thành câu đúng' });
      },
      // Loại từ (danh từ / động từ / tính từ / trạng từ)
      pos() {
        const names = { n: 'Danh từ', v: 'Động từ', adj: 'Tính từ', adv: 'Trạng từ' };
        const cands = words.filter(w => !w.en.includes(' ')).map(w => ({ w, g: glossOf(w.en) })).filter(x => x.g && names[x.g.pos]);
        if (!cands.length) return QB.listenMeaning();
        const { w, g } = cands[Math.floor(Math.random() * cands.length)];
        return { type: 'mcq', prompt: `🏷️ Từ <b>${esc(w.en)}</b> (${esc(w.vi)}) là loại từ gì?`, audio: w.en, options: Object.values(names), correct: names[g.pos],
          reveal: `${posChip(g.pos)} ${esc(w.en)} = ${esc(g.vi)}${FAMILY[w.en] ? ' · Họ từ: ' + FAMILY[w.en].map(f => `${esc(f[0])} (${esc(f[1])})`).join(', ') : ''}` };
      },
      // Hội thoại: chọn câu đáp lại phù hợp
      reply(audioOnly) {
        const pairs = [];
        pool.forEach(t => t.dialogue.forEach((l, k) => { const nx = t.dialogue[k + 1]; if (nx && nx.s !== l.s) pairs.push({ a: l, b: nx, t }); }));
        if (!pairs.length) return QB.phraseMeaning();
        const { a, b, t } = pairs[Math.floor(Math.random() * pairs.length)];
        const wrong = shuffle(TOPICS.flatMap(x => x.dialogue).filter(l => l.en !== b.en && l.en !== a.en)).slice(0, 3).map(l => l.en);
        return { type: 'mcq', prompt: `💬 ${t.icon} Người đối diện ${audioOnly ? 'nói (nghe kỹ nhé)' : 'nói câu này'}. Bạn đáp lại thế nào cho hợp?`, audio: a.en, text: audioOnly ? '' : a.en,
          options: shuffle([b.en, ...wrong]), correct: b.en, reveal: `<span class="small">“${esc(a.en)}” – ${esc(a.vi)}<br>→ “${esc(b.en)}” – ${esc(b.vi)}</span>` };
      }
    };
    const plans = {
      mix: ['enToVi', 'listenMeaning', 'match', 'tf', 'viToEn', 'cloze', 'reply', 'grammar', 'missing', 'spellFromAudio'],
      choose: ['enToVi', 'enToVi', 'enToVi', 'enToVi', 'listenMeaning', 'listenMeaning', 'viToEn', 'viToEn', 'phraseMeaning', 'phraseViToEn'],
      game: ['match', 'tf', 'tf', 'missing', 'match', 'tf', 'missing', 'pos', 'missing', 'match'],
      grammar: ['grammar', 'grammar', 'grammar', 'fixMistake', 'grammar', 'fixMistake', 'grammar', 'fixMistake', 'grammar', 'fixMistake'],
      listen: ['listenMeaning', 'listenMeaning', 'listenMeaning', 'phraseMeaning', 'phraseMeaning', 'phraseMeaning', 'replyAudio', 'replyAudio', 'spellFromAudio', 'dictation'],
      spell: ['spellFromVi', 'spellFromVi', 'spellFromVi', 'spellFromAudio', 'spellFromAudio', 'spellFromAudio', 'cloze', 'dictation', 'dictation', 'order'],
      build: ['cloze', 'cloze', 'cloze', 'cloze', 'order', 'order', 'order', 'pos', 'pos', 'pos'],
      talk: ['reply', 'reply', 'reply', 'reply', 'replyAudio', 'replyAudio', 'phraseMeaning', 'phraseMeaning', 'dictation', 'order']
    };
    const qs = (plans[mode] || plans.mix).map(k => k === 'replyAudio' ? QB.reply(true) : QB[k]());
    // không xáo trộn hoàn toàn ở chế độ trộn: đi từ dễ (chọn) tới khó (gõ) cho đỡ nản
    return mode === 'mix' ? shuffle(qs.slice(0, 5)).concat(shuffle(qs.slice(5))) : mode === 'grammar' ? qs : shuffle(qs);
  }


  // ---------------- 🧠 Ôn tập ngắt quãng (kiểu Anki) ----------------
  // Mỗi từ đã học có lịch ôn riêng: S.srs[en] = { due: 'YYYY-MM-DD', step, t, lapses }.
  // Nhớ → khoảng cách tăng dần 1 → 3 → 7 → 21 → 60 → 120 ngày. Quên → ôn lại từ đầu (ngày mai).
  const SRS_DAYS = [1, 3, 7, 21, 60, 120];
  const SRS_MAX = 20; // tối đa số từ mỗi lượt ôn
  const WORDS = {};
  TOPICS.forEach(t => t.vocab.forEach(w => { if (!WORDS[w.en]) WORDS[w.en] = { w, t }; }));
  const dayAfter = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
  const fmtDay = iso => { const [y, m, d] = iso.split('-'); return `${d}/${m}`; };
  const inDays = n => n <= 0 ? 'hôm nay' : n === 1 ? 'ngày mai' : n < 30 ? `${n} ngày` : n < 365 ? `${Math.round(n / 30)} tháng` : 'hơn 1 năm';

  // Từ đã thuộc từ trước khi có tính năng này: tự xếp lịch, rải đều trong 7 ngày để không bị dồn một lúc.
  // (t = 0 để lịch ôn thật trên máy khác luôn được ưu tiên khi đồng bộ)
  function srsMigrate() {
    let i = 0;
    Object.keys(S.known).forEach(en => {
      if (S.known[en] && WORDS[en] && !S.srs[en]) { S.srs[en] = { due: dayAfter(i % 7), step: 0, t: 0, lapses: 0 }; i++; }
    });
    return i;
  }
  function srsAdd(en) {
    if (!S.srs[en]) S.srs[en] = { due: dayAfter(1), step: 0, t: Date.now(), lapses: 0 };
  }
  function srsForgot(en) {
    const r = S.srs[en];
    S.srs[en] = { due: dayAfter(1), step: 0, t: Date.now(), lapses: (r ? r.lapses || 0 : 0) + (r ? 1 : 0) };
  }
  function srsHalf(en) {
    const r = S.srs[en];
    S.srs[en] = { due: dayAfter(1), step: 0, t: Date.now(), lapses: r ? r.lapses || 0 : 0 };
  }
  // Khoảng cách (ngày) nếu chấm điểm: 0 = Quên, 1 = Nhớ, 2 = Dễ, 3 = Siêu dễ (ít nhất 15 ngày)
  function srsNextStep(r, grade) { return grade === 0 ? 0 : Math.min(SRS_DAYS.length - 1, (r.step || 0) + grade); }
  const SUPER_DAYS = 15;
  // Từ đã từng chấm "Siêu dễ" (easy > 0): trả lời đúng thì tự lên 1 bậc (Nhớ → Dễ, Dễ → Siêu dễ) để hẹn xa hơn,
  // và luôn xếp cuối lượt ôn để ưu tiên các từ khác. Quên thì mất dấu "siêu dễ".
  const srsBoost = (r, g) => (g > 0 && (r.easy || 0) > 0 ? Math.min(3, g + 1) : g);
  function srsPlan(r, grade) {
    const g = srsBoost(r, grade);
    if (g === 0) return { g, step: 0, days: 1 };
    if (g === 3) return { g, step: Math.min(SRS_DAYS.length - 1, (r.step || 0) + 3), days: Math.max(SUPER_DAYS, SRS_DAYS[srsNextStep(r, 2)] * 2) };
    const step = srsNextStep(r, g);
    return { g, step, days: SRS_DAYS[step] };
  }
  function srsRate(en, grade) {
    const r = S.srs[en] || { step: 0, lapses: 0 };
    const p = srsPlan(r, grade);
    const out = { due: dayAfter(p.days), step: p.step, t: Date.now(), lapses: (r.lapses || 0) + (p.g === 0 ? 1 : 0) };
    if (grade === 3) out.easy = (r.easy || 0) + 1;
    else if (p.g > 0 && r.easy) out.easy = r.easy;
    S.srs[en] = out;
  }
  function srsDue() {
    const today = ymd(new Date());
    const easy = en => ((S.srs[en].easy || 0) > 0 ? 1 : 0);
    return Object.keys(S.srs).filter(en => WORDS[en] && S.srs[en].due <= today)
      .sort((a, b) => easy(a) - easy(b) || S.srs[a].due.localeCompare(S.srs[b].due) || (S.srs[b].lapses || 0) - (S.srs[a].lapses || 0));
  }
  function srsNextDate() {
    const today = ymd(new Date());
    return Object.keys(S.srs).filter(en => WORDS[en]).map(en => S.srs[en].due).filter(d => d > today).sort()[0] || null;
  }
  function srsHomeCard() {
    if (srsMigrate()) save();
    const total = Object.keys(S.srs).filter(en => WORDS[en]).length;
    if (!total) return '';
    const due = srsDue().length;
    if (!due) {
      const nx = srsNextDate();
      return `<section class="card srs-card done"><div class="srs-ic">🧠</div>
        <div><b>Hôm nay đã ôn xong! 🎉</b><div class="muted small">${total} từ đang trong lịch ôn${nx ? ` · Lần ôn tới: ${fmtDay(nx)}` : ''}</div></div></section>`;
    }
    return `<a class="card srs-card" href="#/srs"><div class="srs-ic">🧠</div>
      <div class="srs-txt"><b>Hôm nay cần ôn: ${due} từ</b><div class="muted small">Ôn đúng lúc sắp quên giúp nhớ lâu hơn. Mất khoảng ${Math.max(1, Math.round(Math.min(due, SRS_MAX) * 8 / 60))} phút.</div></div>
      <span class="btn primary small">Ôn ngay →</span></a>`;
  }

  const SRS_MODES = [
    { id: 'choice', icon: '🎯', name: 'Chọn nghĩa' },
    { id: 'mix', icon: '🔀', name: 'Nhiều dạng' },
    { id: 'card', icon: '🃏', name: 'Lật thẻ' }
  ];
  // Tạo 1 câu hỏi cho từ cần ôn. "Chọn nghĩa": nhìn + nghe từ, chọn 1 trong 4 nghĩa.
  // "Nhiều dạng": xoay vòng chọn nghĩa / chọn từ / nghe chọn từ / điền chữ thiếu / điền vào câu / tự gõ.
  const SRS_KINDS = ['enToVi', 'viToEn', 'listenEn', 'missing', 'cloze', 'spell'];
  function srsQuestion(w, t, mode, n) {
    const pick = (key, k = 3) => {
      const seen = new Set([w[key]]), out = [];
      for (const x of shuffle(t.vocab).concat(shuffle(TOPICS.flatMap(x => x.vocab)))) {
        if (!seen.has(x[key])) { seen.add(x[key]); out.push(x[key]); }
        if (out.length >= k) break;
      }
      return out;
    };
    let kind = mode === 'choice' ? 'enToVi' : SRS_KINDS[(n + Math.floor(Math.random() * 2)) % SRS_KINDS.length];
    const single = !w.en.includes(' ') && w.en.replace(/[^a-z]/gi, '').length >= 4;
    let cl = null;
    if (kind === 'cloze') {
      const re = new RegExp('\\b' + w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      const ps = shuffle(t.phrases.concat(t.dialogue)).filter(p => re.test(p.en) && p.en.trim().toLowerCase() !== w.en.toLowerCase());
      if (ps.length) cl = { p: ps[0], re }; else kind = 'viToEn';
    }
    if (kind === 'missing' && !single) kind = 'listenEn';
    const tail = `<b>${esc(w.en)}</b> ${esc(w.ipa || '')} = ${esc(w.vi)}`;
    switch (kind) {
      case 'viToEn':
        return { type: 'mcq', prompt: '🎯 Chọn từ tiếng Anh có nghĩa là:', text: w.vi, options: shuffle([w.en, ...pick('en')]), correct: w.en, reveal: tail };
      case 'listenEn':
        return { type: 'mcq', prompt: '🎧 Nghe và chọn từ bạn nghe được', audio: w.en, options: shuffle([w.en, ...pick('en')]), correct: w.en, reveal: tail };
      case 'missing': {
        const idx = [...w.en].map((c, k) => k).filter(k => k > 0 && /[a-z]/i.test(w.en[k]));
        const hide = new Set(shuffle(idx).slice(0, Math.max(1, Math.round(idx.length * 0.4))));
        return { type: 'type', prompt: `🔡 Điền chữ còn thiếu – từ có nghĩa “${esc(w.vi)}”`, text: [...w.en].map((c, k) => hide.has(k) ? '_' : c).join(' '), answers: [w.en], ph: 'Gõ cả từ…', reveal: w.ipa || '' };
      }
      case 'cloze':
        return { type: 'mcq', prompt: `🧩 Chọn ${wordCount(w.en) > 1 ? 'cụm từ' : 'từ'} điền vào chỗ trống <span class="muted small">(nghĩa: ${esc(cl.p.vi)})</span>`, text: cl.p.en.replace(cl.re, m => blankFor(m)),
          options: shuffle([w.en, ...sameShape(w.en, shuffle(t.vocab).concat(shuffle(TOPICS.flatMap(x => x.vocab))).map(x => x.en), 3, x => cl.re.test(x) || cl.p.en.toLowerCase().includes(String(x).toLowerCase()))]), correct: w.en, reveal: `${tail}<br><span class="small">${esc(cl.p.en)}</span>` };
      case 'spell':
        return { type: 'type', prompt: '✍️ Gõ từ tiếng Anh có nghĩa là:', text: w.vi, answers: [w.en], ph: 'Gõ từ tiếng Anh…', reveal: w.ipa || '' };
      default:
        return { type: 'mcq', prompt: '🎯 Từ này nghĩa là gì?', big: w.en, ipa: w.ipa, audio: w.en, options: shuffle([w.vi, ...pick('vi')]), correct: w.vi, reveal: tail };
    }
  }

  function renderSrs() {
    if (srsMigrate()) save();
    const head = `<a class="back" href="#/">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🧠</span><div><h1>Ôn tập hôm nay</h1><div class="muted">Trả lời đúng = nhớ, từ sẽ hẹn ôn xa hơn. Sai thì hỏi lại cuối lượt và ôn lại ngày mai.</div></div></div>`;
    const queue = srsDue().slice(0, SRS_MAX);
    if (!queue.length) {
      const nx = srsNextDate();
      app.innerHTML = head + `<div class="card center">
        <div class="big-emoji">🎉</div><h2>Hôm nay không còn từ nào cần ôn</h2>
        <p class="muted">${nx ? `Lần ôn tới: <b>${fmtDay(nx)}</b>.` : 'Hãy học thêm từ mới: bấm “✅ Đã thuộc” ở phần 📚 Từ vựng, từ đó sẽ tự vào lịch ôn.'}</p>
        <div class="row center"><a class="btn primary" href="#/">🏠 Trang chủ</a></div></div>`;
      return;
    }
    const firstTry = new Set(queue), requeued = new Set();
    let i = 0, shown = false, good = 0, again = 0;
    const left = srsDue().length - queue.length;
    let mode = S.settings.srsMode || 'choice';
    if (!SRS_MODES.some(m => m.id === mode)) mode = 'choice';
    const modeBar = () => `<div class="seg srs-modes">${SRS_MODES.map(m => `<button class="seg-btn ${m.id === mode ? 'active' : ''}" data-sm="${m.id}">${m.icon} ${m.name}</button>`).join('')}</div>`;
    function bindModes() {
      $$('[data-sm]').forEach(b => b.onclick = () => { if (b.dataset.sm === mode) return; mode = S.settings.srsMode = b.dataset.sm; save(); shown = false; draw(); });
    }
    // Chấm điểm 1 từ: 0 = Quên, 1 = Nhớ, 2 = Dễ
    function grade(en, g, retry) {
      if (g === 0 || !retry) srsRate(en, g);
      if (g > 0 && !retry && !S.known[en]) { S.known[en] = true; delete S.half[en]; } // nhớ được khi ôn → tính là đã thuộc
      if (g === 0) {
        again++;
        if (!requeued.has(en)) { requeued.add(en); queue.push(en); } // ôn lại thêm 1 lần cuối lượt
        save();
      } else if (firstTry.has(en)) { good++; firstTry.delete(en); addXP(1); }
      else save();
      firstTry.delete(en);
      i++; shown = false; draw();
    }
    function draw() {
      if (i >= queue.length) return finish();
      const en = queue[i], { w, t } = WORDS[en], r = S.srs[en] || { step: 0 };
      const retry = requeued.has(en); // lần ôn lại trong cùng lượt sau khi đã quên: nhớ ra thì vẫn hẹn ngày mai
      const lbl = g => inDays(g === 0 || retry ? 1 : srsPlan(r, g).days);
      const isEasy = (r.easy || 0) > 0; // từ đã đánh dấu siêu dễ: "Nhớ" đã tự hẹn xa như "Dễ" nên ẩn nút "Dễ"
      const superTip = 'Từ quá dễ: hẹn ôn sau ít nhất 15 ngày. Lần sau trả lời đúng sẽ hẹn xa hơn nữa và từ này luôn xếp cuối lượt ôn.';
      const superToast = () => toast(`🚀 “${w.en}”: hẹn ôn sau ${lbl(3)}, xếp cuối lượt ôn`, 2200);
      const info = `<div class="muted small center">${t.icon} ${esc(t.name)}${S.half[en] ? ' · 🤔 đang nhớ mang máng' : (r.lapses || 0) >= 2 ? ' · <span class="srs-hard">từ hay quên</span>' : isEasy ? ' · 🚀 từ siêu dễ' : ''}</div>`;
      const top = `<div class="q-top"><span class="muted small">${i + 1}/${queue.length}</span><div class="bar thin"><i style="width:${i / queue.length * 100}%"></i></div></div>`;
      if (mode !== 'card') {
        const q = srsQuestion(w, t, mode, i);
        app.innerHTML = head + modeBar() + `<div class="card srs-box">${top}${info}
          <p class="q-prompt">${q.prompt}</p>
          ${q.big ? `<div class="srs-word">${esc(q.big)}</div><div class="ipa center">${esc(q.ipa || '')}</div>` : ''}
          ${q.audio ? `<div class="row center">${sayBtns(q.audio)}</div>` : ''}
          ${q.text ? `<div class="q-text">${qTextHTML(q.text)}</div>` : ''}
          <div id="qBody"></div><div id="fb" class="feedback"></div>
          <div class="srs-after hidden" id="srsAfter">
            <button class="btn primary" id="qNext"></button>
            <button class="btn" id="srsEasy">😎 Dễ quá<small>ôn lại sau ${lbl(2)}</small></button>
            <button class="btn super" id="srsSuper" title="${superTip}">🚀 Siêu dễ<small>ôn lại sau ${lbl(3)}</small></button>
          </div></div>`;
        const nextBtn = $('#qNext'), after = $('#srsAfter');
        let res = null;
        nextBtn.onclick = () => { if (res !== null) grade(en, res ? 1 : 0, retry); };
        $('#srsEasy').onclick = () => grade(en, 2, retry);
        $('#srsSuper').onclick = () => { grade(en, 3, retry); superToast(); }; // báo sau khi chấm để không bị thông báo +XP che mất
        qWidget(q, $('#qBody'), $('#fb'), (ok, html, cls) => {
          res = ok;
          const fb = $('#fb'); fb.className = 'feedback ' + (cls || (ok ? 'ok' : 'bad')); fb.innerHTML = html;
          nextBtn.innerHTML = ok ? `🙂 Nhớ rồi – tiếp →<small>ôn lại sau ${lbl(1)}</small>` : `Tiếp →<small>sẽ hỏi lại từ này</small>`;
          $('#srsEasy').classList.toggle('hidden', !ok || retry || isEasy);
          $('#srsSuper').classList.toggle('hidden', !ok || retry);
          after.dataset.n = 1 + (ok && !retry ? (isEasy ? 1 : 2) : 0);
          after.classList.remove('hidden'); nextBtn.focus();
          if (!q.audio || !ok) speak(w.en);
        }, nextBtn);
        if (q.audio) speak(q.audio);
        bindModes();
        return;
      }
      app.innerHTML = head + modeBar() + `<div class="card srs-box">${top}
        <div class="srs-word">${esc(w.en)}</div>
        <div class="ipa center">${esc(w.ipa || '')}</div>
        ${info}
        <div class="row center">${sayBtns(w.en)}</div>
        ${shown ? `<div class="srs-mean">${esc(w.vi)}</div>
          <p class="muted small center">Bạn nhớ từ này thế nào?</p>
          <div class="srs-grade g${2 + (isEasy ? 0 : 1) + (retry ? 0 : 1)}">
            <button class="btn warn" data-g="0">😕 Quên<small>${lbl(0)}</small></button>
            <button class="btn good" data-g="1">🙂 Nhớ<small>${lbl(1)}</small></button>
            ${isEasy ? '' : `<button class="btn" data-g="2">😎 Dễ<small>${lbl(2)}</small></button>`}
            ${retry ? '' : `<button class="btn super" data-g="3" title="${superTip}">🚀 Siêu dễ<small>${lbl(3)}</small></button>`}
          </div>`
        : `<div class="row center"><button class="btn primary" id="srsShow">👀 Hiện nghĩa</button></div>`}
      </div>`;
      bindModes();
      if (!shown) { $('#srsShow').onclick = () => { shown = true; draw(); }; speak(w.en); return; }
      $$('[data-g]').forEach(b => b.onclick = () => { grade(en, +b.dataset.g, retry); if (b.dataset.g === '3') superToast(); });
    }
    function finish() {
      addXP(5, '🧠 Ôn tập xong!');
      const nx = srsNextDate();
      app.innerHTML = head + `<div class="card center">
        <div class="big-emoji">🧠✨</div><h2>Xong lượt ôn hôm nay!</h2>
        <p>Nhớ ngay: <b>${good}</b> từ · Cần ôn lại: <b>${again}</b> lần</p>
        <p class="muted small">${left > 0 ? `Còn ${left} từ đến hạn — bấm “Ôn tiếp” nếu bạn còn sức.` : nx ? `Lần ôn tới: ${fmtDay(nx)}. Những từ bạn quên sẽ quay lại vào ngày mai.` : ''}</p>
        <div class="row center">${left > 0 ? '<button class="btn" id="srsMore">🔁 Ôn tiếp</button>' : ''}<a class="btn primary" href="#/">🏠 Trang chủ</a></div></div>`;
      const m = $('#srsMore'); if (m) m.onclick = renderSrs;
    }
    draw();
  }

  // ---------------- 🔎 Sổ tay du lịch (tra nhanh) ----------------
  // Bỏ dấu để gõ "dau bung" hay "đau bụng" đều ra; "Wi-Fi" = "wifi".
  const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
    .replace(/[-'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  let PB = null;
  function pbIndex() {
    if (PB) return PB;
    const seen = new Set(); PB = [];
    const add = (kind, t, en, vi, ipa) => {
      const k = en.toLowerCase(); if (seen.has(k)) return; seen.add(k);
      PB.push({ kind, t, en, vi, ipa, f: fold(en + ' ' + vi), fv: fold(vi), fe: fold(en) });
    };
    TOPICS.forEach(t => t.phrases.forEach(p => add('phrase', t, p.en, p.vi)));
    (window.PHRASEBOOK || []).forEach(p => add('phrase', byId[p.tag] || null, p.en, p.vi));
    TOPICS.forEach(t => t.dialogue.forEach(d => add('line', t, d.en, d.vi)));
    TOPICS.forEach(t => t.vocab.forEach(w => add('word', t, w.en, w.vi, w.ipa)));
    return PB;
  }
  const PB_SUGGEST = ['nói chậm', 'không hiểu', 'đau bụng', 'bác sĩ', 'hết pin', 'wifi', 'nhà vệ sinh', 'bao nhiêu tiền', 'lạc đường', 'tính tiền', 'dị ứng', 'mất hộ chiếu'];
  function pbSearch(q, topic) {
    const all = pbIndex();
    const words = fold(q).split(' ').filter(Boolean);
    let res = all.filter(x => (!topic || (x.t && x.t.id === topic)) && words.every(w => x.f.includes(w)));
    if (!words.length && !topic) return [];
    const fq = fold(q);
    // Gõ có dấu ("đau") thì câu đúng dấu xếp trước câu chỉ giống khi bỏ dấu ("đâu")
    const raw = q.toLowerCase().normalize('NFC').split(/\s+/).filter(Boolean);
    const exact = x => { const t = (x.en + ' ' + x.vi).toLowerCase().normalize('NFC'); return raw.every(w => t.includes(w)); };
    const kindRank = { phrase: 0, line: 1, word: 2 };
    const score = x => (exact(x) ? 0 : 20) + (fq && (x.fv.includes(fq) || x.fe.includes(fq)) ? 0 : 10) + kindRank[x.kind] * 3 + x.en.length / 200;
    return res.map(x => [score(x), x]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
  }
  function renderPhrasebook() {
    const topics = TOPICS.filter(t => t.group === 'travel');
    let q = sessionStorage.getItem('pbQ') || '', topic = sessionStorage.getItem('pbT') || '';
    app.innerHTML = `
      <a class="back" href="#/">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🔎</span><div><h1>Sổ tay du lịch</h1><div class="muted">Gõ tiếng Việt (có dấu hay không dấu đều được) hoặc tiếng Anh.</div></div></div>
      <div class="pb-search card">
        <input id="pbQ" type="search" placeholder="Ví dụ: đau bụng, hết pin, nói chậm…" autocomplete="off" enterkeyhint="search" value="${esc(q)}">
        <button class="pb-clear" id="pbClear" aria-label="Xóa" title="Xóa"${q ? '' : ' hidden'}>✕</button>
      </div>
      <div class="pb-topics">${topics.map(t => `<button class="chip pb-topic${topic === t.id ? ' on' : ''}" data-t="${t.id}">${t.icon} ${esc(t.name)}</button>`).join('')}</div>
      <div id="pbRes"></div>
      <p class="muted small center pb-off">📴 Trang này dùng được cả khi không có mạng (sau khi đã mở web một lần). Mẹo: cài web lên màn hình chính trong ⚙️ Cài đặt.</p>`;
    const inp = $('#pbQ');
    function show() {
      sessionStorage.setItem('pbQ', q); sessionStorage.setItem('pbT', topic);
      $('#pbClear').hidden = !q;
      $$('.pb-topic').forEach(b => b.classList.toggle('on', b.dataset.t === topic));
      const box = $('#pbRes');
      if (!q.trim() && !topic) {
        box.innerHTML = `<div class="card"><div class="label">💡 Thử tìm</div><div class="pb-sug">${PB_SUGGEST.map(s => `<button class="chip" data-q="${esc(s)}">${esc(s)}</button>`).join('')}</div>
          <p class="muted small">Hoặc chọn một tình huống ở trên để xem tất cả câu hay dùng.</p></div>`;
        $$('[data-q]', box).forEach(b => b.onclick = () => { q = b.dataset.q; inp.value = q; show(); });
        return;
      }
      const res = pbSearch(q, topic).slice(0, 80);
      if (!res.length) {
        box.innerHTML = `<div class="card center"><p>Chưa có câu nào khớp với “${esc(q)}”.</p><p class="muted small">Thử từ khóa ngắn hơn, ví dụ “đau”, “tiền”, “phòng”, “xe”.</p></div>`;
        return;
      }
      const kindName = { phrase: 'Câu', line: 'Hội thoại', word: 'Từ' };
      box.innerHTML = `<p class="muted small">${res.length} kết quả</p>` + res.map((x, k) => `
        <div class="pb-item ${x.kind}">
          <div class="pb-en">${esc(x.en)}${x.ipa ? ` <span class="ipa">${esc(x.ipa)}</span>` : ''}</div>
          <div class="pb-vi">${esc(x.vi)}</div>
          <div class="pb-foot">
          <div class="pb-meta">${kindName[x.kind]}${x.t ? ` · ${x.t.icon} ${esc(x.t.name)}` : ''}</div>
          <div class="pb-act">
            <button class="btn round" data-say="${esc(x.en)}" title="Nghe">🔊</button>
            <button class="btn round" data-say="${esc(x.en)}" data-slow="1" title="Nghe chậm">🐢</button>
            <button class="btn round" data-big="${k}" title="Phóng to cho người nước ngoài xem">🔍</button>
          </div>
          </div>
        </div>`).join('');
      $$('[data-big]', box).forEach(b => b.onclick = () => showBig(res[+b.dataset.big]));
    }
    let tm;
    inp.oninput = () => { q = inp.value; clearTimeout(tm); tm = setTimeout(show, 120); };
    $('#pbClear').onclick = () => { q = ''; inp.value = ''; show(); inp.focus(); };
    $$('.pb-topic').forEach(b => b.onclick = () => { topic = topic === b.dataset.t ? '' : b.dataset.t; show(); });
    show();
    if (!q && matchMedia('(hover: hover)').matches) inp.focus();
  }
  // Màn hình chữ to để giơ cho người nước ngoài đọc
  function showBig(x) {
    const ov = document.createElement('div');
    ov.className = 'big-view';
    ov.innerHTML = `<button class="sheet-x big-x" aria-label="Đóng">✕</button>
      <div class="big-en">${esc(x.en)}</div>
      <div class="big-vi">${esc(x.vi)}</div>
      <div class="row center"><button class="btn round big" data-say="${esc(x.en)}">🔊</button><button class="btn round" data-say="${esc(x.en)}" data-slow="1">🐢</button></div>
      <p class="muted small">Chạm ra ngoài hoặc ✕ để đóng</p>`;
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    ov.onclick = e => { if (!e.target.closest('[data-say]')) close(); };
    document.addEventListener('keydown', onKey);
    document.body.appendChild(ov);
  }

  // ---------------- 📝 Từ điển nhỏ cho bài đọc ----------------
  const GLOSS = window.GLOSS || {}, GPHRASES = window.GLOSS_PHRASES || [], FAMILY = window.WORD_FAMILY || {};
  const POS = {
    n: ['danh từ', 'n'], v: ['động từ', 'v'], adj: ['tính từ', 'adj'], adv: ['trạng từ', 'adv'], prep: ['giới từ', 'prep'],
    pron: ['đại từ', 'pron'], conj: ['liên từ', 'conj'], det: ['từ hạn định', 'det'], num: ['số từ', 'num'], aux: ['trợ động từ', 'aux'],
    int: ['thán từ', 'int'], name: ['tên riêng', 'name'], 'adj/n': ['tính từ / danh từ', 'adj']
  };
  const posChip = p => { const x = POS[p] || [p, p]; return `<span class="pos pos-${x[1]}" title="${esc(x[0])}">${esc(x[0])}</span>`; };
  const ipaOf = en => (WORDS[en] && WORDS[en].w.ipa) || '';
  function glossOf(word) {
    const k = word.toLowerCase().replace(/’/g, "'");
    let raw = GLOSS[k];
    if (raw == null && /'s$/.test(k)) raw = GLOSS[k.slice(0, -2)];
    if (raw == null) return null;
    const [pos, vi, note, base] = raw.split('|');
    return { pos, vi, note: note || '', base: base || '' };
  }
  // Cụm từ trong câu có chứa từ được chạm
  function phrasesIn(sentence, word) {
    const s = sentence.toLowerCase().replace(/’/g, "'"), w = word.toLowerCase();
    return GPHRASES.filter(p => {
      const m = s.match(new RegExp('\\b(?:' + p.m + ')\\b', 'g'));
      return m && m.some(x => new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z])').test(x));
    });
  }
  const familyHTML = key => {
    const f = FAMILY[key]; if (!f) return '';
    return `<div class="fam"><span class="fam-l">👪 Họ từ:</span> ${f.map(([w, p, vi]) => `<span class="fam-i"><button class="mini" data-say="${esc(w)}">🔊</button><b>${esc(w)}</b> ${posChip(p)} ${esc(vi)}</span>`).join('')}</div>`;
  };
  function wordInfoHTML(word, sentence) {
    const g = glossOf(word);
    const ipa = ipaOf(word.toLowerCase()) || (g && g.base ? ipaOf(g.base) : '');
    const ph = phrasesIn(sentence || '', word);
    let h = `<div class="wi-top"><b class="wi-w">${esc(word)}</b> ${ipa ? `<span class="ipa">${esc(ipa)}</span>` : ''}
      <button class="mini" data-say="${esc(word)}">🔊</button><button class="mini" data-say="${esc(word)}" data-slow="1">🐢</button></div>`;
    if (g) {
      h += `<div class="wi-mean">${posChip(g.pos)} ${esc(g.vi)}</div>`;
      if (g.base && g.base !== word.toLowerCase()) {
        const bg = glossOf(g.base);
        h += `<div class="wi-note">↩️ Dạng gốc: <b>${esc(g.base)}</b>${bg && bg.pos !== 'name' ? ` (${esc(bg.vi)})` : ''} <button class="mini" data-say="${esc(g.base)}">🔊</button></div>`;
      }
      if (g.note) h += `<div class="wi-note">💡 ${esc(g.note)}</div>`;
    } else h += '<div class="muted small">Chưa có nghĩa của từ này trong từ điển nhỏ. Bấm 🔊 để nghe lại.</div>';
    if (ph.length) h += ph.map(p => `<div class="wi-ph">📌 Cụm từ: <b>${esc(p.base)}</b> = ${esc(p.vi)}</div>`).join('');
    h += familyHTML(g && g.base && FAMILY[g.base] ? g.base : word.toLowerCase());
    return h;
  }
  // Danh sách từ & cụm từ đáng học trong một bài đọc
  function readingKeys(t) {
    const r = t.reading, text = r.text.toLowerCase().replace(/’/g, "'");
    const phrases = GPHRASES.filter(p => new RegExp('\\b(?:' + p.m + ')\\b').test(text));
    const seen = new Set(), fams = [];
    (r.text.match(/[A-Za-z'’-]+/g) || []).forEach(tok => {
      const g = glossOf(tok); if (!g) return;
      const w0 = tok.toLowerCase().replace(/’/g, "'"), key = g.base && FAMILY[g.base] ? g.base : w0;
      if (FAMILY[key] && !seen.has(key)) { seen.add(key); fams.push({ tok, g, key }); }
    });
    return { phrases, fams };
  }
  function keysHTML(t) {
    const { phrases, fams } = readingKeys(t);
    if (!phrases.length && !fams.length) return '';
    return `<details class="card keys">
      <summary><h3>📝 Từ & cụm từ trong bài <span class="muted small">(${phrases.length + fams.length})</span></h3><span class="muted small">Loại từ, nghĩa và họ từ (danh từ, động từ, tính từ… cùng gốc)</span></summary>
      ${phrases.length ? `<h4>📌 Cụm từ hay</h4><div class="ph-list">${phrases.map(p => `<div class="ph-i"><button class="mini" data-say="${esc(p.base.replace(/…/g, ''))}">🔊</button><b>${esc(p.base)}</b> <span>${esc(p.vi)}</span></div>`).join('')}</div>` : ''}
      ${fams.length ? `<h4>👪 Họ từ</h4>${fams.map(({ tok, g, key }) => `<div class="fam-row"><div class="fam-h"><b>${esc(tok.replace(/’/g, "'"))}</b> ${posChip(g.pos)} <span>${esc(g.vi)}</span></div>${familyHTML(key)}</div>`).join('')}` : ''}
    </details>`;
  }

  // ---------------- 📐 Ngữ pháp ----------------
  const GRAMMAR = window.GRAMMAR || [];
  const gById = Object.fromEntries(GRAMMAR.map(g => [g.id, g]));
  const grammarFor = t => GRAMMAR.filter(g => g.topics.includes(t.id));
  const sentencesOf = t => [...(t.reading.text.match(/[^.!?]+[.!?]+["”']?/g) || [t.reading.text]).map(s => s.trim())];
  // Bôi đậm phần khớp cấu trúc ngữ pháp trong câu (an toàn với HTML)
  function markGrammar(sentence, find) {
    const re = new RegExp(find, 'gi');
    let out = '', last = 0, m;
    while ((m = re.exec(sentence))) {
      if (!m[0]) { re.lastIndex++; continue; }
      // bỏ phần dấu câu ở đầu (cho các mẫu bắt đầu bằng ^ hoặc dấu chấm)
      const lead = (m[0].match(/^[^A-Za-z']*/) || [''])[0].length;
      out += esc(sentence.slice(last, m.index + lead)) + '<mark>' + esc(m[0].slice(lead)) + '</mark>';
      last = m.index + m[0].length;
    }
    return out + esc(sentence.slice(last));
  }
  function grammarHits(g, t, max = 2) {
    const re = new RegExp(g.find, 'i');
    return sentencesOf(t).filter(s => re.test(s)).slice(0, max);
  }
  const ex = s => s.replace(/<[^>]+>/g, ''); // câu ví dụ không có thẻ (để đọc)
  function gramCardsHTML(t) {
    const list = grammarFor(t); if (!list.length) return '';
    return `<div class="card gram-box"><h3>📐 Ngữ pháp trong bài</h3>
      <p class="muted small">Các cấu trúc được dùng trong bài đọc này. Phần <mark>tô vàng</mark> là chỗ dùng cấu trúc.</p>
      ${list.map(g => `<a class="gram-link" href="#/grammar/${g.id}/${t.id}">
        <div class="gl-top"><span class="gl-ic">${g.icon}</span><div><b>${esc(g.title)}</b>${S.gram[g.id] ? ' <span class="known-mark" title="Đã làm bài tập">✓</span>' : ''}<div class="muted small">${g.use}</div></div></div>
        ${grammarHits(g, t).map(s => `<div class="gl-ex">“${markGrammar(s, g.find)}”</div>`).join('')}
        <span class="gl-go">Học cấu trúc này →</span></a>`).join('')}
    </div>`;
  }
  function renderGrammarList() {
    const done = GRAMMAR.filter(g => S.gram[g.id]).length;
    const lvName = { 1: '🌱 Cơ bản', 2: '🌿 Tiếp theo' };
    app.innerHTML = `<a class="back" href="#/">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">📐</span><div><h1>Ngữ pháp dễ hiểu</h1><div class="muted">${GRAMMAR.length} bài ngắn · công thức, ví dụ, lỗi hay gặp và bài tập nhỏ · Đã làm ${done}/${GRAMMAR.length}</div></div></div>
      ${[1, 2].map(lv => `<h2 class="section-title">${lvName[lv]}</h2><div class="gram-grid">${GRAMMAR.filter(g => g.level === lv).map(g => `
        <a class="card gram-item" href="#/grammar/${g.id}"><span class="gl-ic">${g.icon}</span><div><b>${esc(g.title)}</b>${S.gram[g.id] ? ' <span class="known-mark">✓</span>' : ''}<div class="muted small">${esc(g.en)}</div></div></a>`).join('')}</div>`).join('')}`;
  }
  function renderGrammar(g, fromTopic) {
    const back = fromTopic && byId[fromTopic] ? `<a class="back" href="#/topic/${fromTopic}/read">← ${byId[fromTopic].icon} Quay lại bài đọc</a>` : '<a class="back" href="#/grammar">← Tất cả bài ngữ pháp</a>';
    const inText = TOPICS.filter(t => g.topics.includes(t.id)).flatMap(t => grammarHits(g, t, 2).map(s => ({ s, t }))).slice(0, 6);
    app.innerHTML = `${back}
      <div class="topic-title"><span class="big-icon">${g.icon}</span><div><h1>${esc(g.title)}</h1><div class="muted">${esc(g.en)}</div></div></div>
      <div class="card"><h3>🎯 Dùng khi nào?</h3><p>${g.use}</p>
        <h3>🧩 Công thức</h3><table class="g-forms">${g.forms.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</table>
        <h3>📌 Ghi nhớ</h3><ul class="g-points">${g.points.map(p => `<li>${p}</li>`).join('')}</ul></div>
      <div class="card"><h3>💬 Ví dụ</h3>${g.examples.map(([en, vi]) => `<div class="g-ex"><button class="mini" data-say="${esc(ex(en))}">🔊</button><div><div class="g-en">${en}</div><div class="muted small">${esc(vi)}</div></div></div>`).join('')}</div>
      ${inText.length ? `<div class="card"><h3>📖 Trong các bài đọc của bạn</h3>${inText.map(({ s, t }) => `<div class="g-ex"><button class="mini" data-say="${esc(s)}">🔊</button><div><div>${markGrammar(s, g.find)}</div><a class="muted small" href="#/topic/${t.id}/read">${t.icon} ${esc(t.reading.title)}</a></div></div>`).join('')}</div>` : ''}
      <div class="card"><h3>⚠️ Lỗi người Việt hay mắc</h3>${g.mistakes.map(([bad, good, why]) => `<div class="g-mis"><div class="bad">❌ ${esc(bad)}</div><div class="good">✅ ${good}</div><div class="muted small">${esc(why)}</div></div>`).join('')}</div>
      <div class="card" id="gq"><h3>✏️ Luyện tập</h3><p class="muted">${g.quiz.length} câu ngắn để kiểm tra bạn đã hiểu chưa.</p><button class="btn primary" id="startG">▶ Làm bài</button></div>`;
    $('#startG').onclick = () => runQuiz($('#gq'), () => g.quiz.map(q => ({
      type: 'mcq', prompt: esc(q.q), options: shuffle(q.options), correct: q.options[q.a], reveal: esc(q.why || '')
    })), (pct, after) => {
      if (pct >= 0.6 && !S.gram[g.id]) { S.gram[g.id] = true; addXP(10, '📐 Hoàn thành bài ngữ pháp!'); }
      const i = GRAMMAR.indexOf(g), nx = GRAMMAR[i + 1];
      after.innerHTML = `<div class="row center">${fromTopic && byId[fromTopic] ? `<a class="btn" href="#/topic/${fromTopic}/read">← Về bài đọc</a>` : ''}${nx ? `<a class="btn primary" href="#/grammar/${nx.id}">Bài tiếp: ${nx.icon} ${esc(nx.title)} →</a>` : '<a class="btn primary" href="#/grammar">📐 Tất cả bài</a>'}</div>`;
    }, '✏️ Luyện tập');
  }

  // ---------------- 🔤 Bảng chữ cái ----------------
  const ABC = (window.ALPHABET || []).map(([L, ipa, word, icon, vi]) => ({ L, ipa, word, icon, vi }));
  // Đọc tên chữ cái: dùng chữ thường để máy không đọc thành "capital B";
  // riêng "a" viết thành "ay" để máy không đọc nhầm thành mạo từ "a"
  const letterSay = L => (L.toUpperCase() === 'A' ? 'ay' : L.toLowerCase());
  const spellSay = word => word.toUpperCase().replace(/[^A-Z]/g, '').split('').map(letterSay).join(', ');
  // Những nhóm chữ người Việt hay nhầm khi nghe
  const ABC_CONFUSE = [['A', 'E', 'I'], ['E', 'I', 'Y'], ['G', 'J'], ['B', 'P', 'V'], ['K', 'Q', 'C'], ['M', 'N'], ['S', 'X', 'F'], ['R', 'A', 'O'], ['U', 'W', 'Q'], ['T', 'D', 'Z']];
  const SPELL_WORDS = [['bus', 'xe buýt'], ['map', 'bản đồ'], ['taxi', 'xe taxi'], ['hotel', 'khách sạn'], ['bag', 'cái túi'], ['key', 'chìa khóa'], ['tea', 'trà'], ['cup', 'cái cốc'], ['zoo', 'sở thú'], ['beach', 'bãi biển'], ['menu', 'thực đơn'], ['gate', 'cổng'], ['visa', 'thị thực'], ['jacket', 'áo khoác'], ['wifi', 'Wi-Fi']];

  function renderAlphabet() {
    app.innerHTML = `
      <a class="back" href="#/">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🔤</span><div><h1>Bảng chữ cái</h1><div class="muted">The English Alphabet · 26 chữ cái</div></div></div>
      <div class="seg" id="abcSeg"><button class="seg-btn active" data-m="learn">📖 Học</button><button class="seg-btn" data-m="spell">🗣️ Đánh vần</button><button class="seg-btn" data-m="quiz">🎧 Nghe</button></div>
      <div id="abcBox"></div>`;
    const box = $('#abcBox');
    const modes = { learn: abcLearn, spell: abcSpell, quiz: abcQuiz };
    $$('#abcSeg .seg-btn').forEach(b => b.onclick = () => {
      stopAll();
      $$('#abcSeg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
      modes[b.dataset.m](box);
    });
    abcLearn(box);
  }

  function abcLearn(box) {
    box.innerHTML = `
      <div class="card">
        <div class="card-head"><h3>📖 Chạm vào chữ để nghe</h3><button class="btn small" id="abcAll">▶️ Nghe cả bảng</button></div>
        <p class="muted small">Mỗi chữ có tên đọc (phiên âm) và một từ ví dụ. Chạm lần nữa để nghe lại.</p>
        <div class="abc-grid">${ABC.map((a, k) => `
          <button class="abc-tile" data-k="${k}" title="${esc(a.word)} – ${esc(a.vi)}">
            <span class="abc-L">${a.L}<small>${a.L.toLowerCase()}</small></span>
            <span class="abc-ipa">${esc(a.ipa)}</span>
            <span class="abc-ex">${a.icon} ${esc(a.word)}</span>
          </button>`).join('')}</div>
      </div>
      <div class="card">
        <h3>⚠️ Những chữ người Việt hay đọc nhầm</h3>
        <table class="vlist">
          <tr><td><b>A · E · I</b></td><td>A đọc <b>/eɪ/</b> (“ây”), E đọc <b>/iː/</b> (“i”), I đọc <b>/aɪ/</b> (“ai”) – khác hẳn tiếng Việt.</td><td style="text-align:right"><button class="mini" data-say="${spellSay('AEI')}">🔊</button></td></tr>
          <tr><td><b>G · J</b></td><td>G là <b>/dʒiː/</b> (“chi”), J là <b>/dʒeɪ/</b> (“chây”).</td><td style="text-align:right"><button class="mini" data-say="${spellSay('GJ')}">🔊</button></td></tr>
          <tr><td><b>H</b></td><td>Đọc <b>/eɪtʃ/</b> (“ây-ch”), không phải “hát”.</td><td style="text-align:right"><button class="mini" data-say="${letterSay('H')}">🔊</button></td></tr>
          <tr><td><b>R</b></td><td>Đọc <b>/ɑːr/</b> (“a-r”), không phải “rờ”.</td><td style="text-align:right"><button class="mini" data-say="${letterSay('R')}">🔊</button></td></tr>
          <tr><td><b>W</b></td><td>Đọc <b>/ˈdʌbəl juː/</b> (“đáp-bồ-diu”).</td><td style="text-align:right"><button class="mini" data-say="${letterSay('W')}">🔊</button></td></tr>
          <tr><td><b>Y · Z</b></td><td>Y là <b>/waɪ/</b> (“oai”); Z giọng Mỹ là <b>/ziː/</b> (“zi”).</td><td style="text-align:right"><button class="mini" data-say="${spellSay('YZ')}">🔊</button></td></tr>
        </table>
        <p class="muted small">💡 Khi đánh vần qua điện thoại, người bản xứ hay nói “B as in boy”, “D as in dog” để khỏi nhầm.</p>
      </div>`;
    const tiles = $$('.abc-tile', box);
    tiles.forEach(b => b.onclick = async () => {
      const a = ABC[+b.dataset.k], my = ++runToken;
      tiles.forEach(x => x.classList.toggle('playing', x === b));
      await speak(letterSay(a.L));
      if (my !== runToken) return;
      await sleep(200);
      if (my === runToken) await speak(a.word, { keep: true });
      if (my === runToken) b.classList.remove('playing');
    });
    $('#abcAll', box).onclick = async () => {
      const my = ++runToken;
      for (let k = 0; k < tiles.length; k++) {
        if (my !== runToken) return;
        tiles.forEach(x => x.classList.toggle('playing', x === tiles[k]));
        tiles[k].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await speak(letterSay(ABC[k].L), { keep: k > 0 });
        await sleep(250);
      }
      tiles.forEach(x => x.classList.remove('playing'));
    };
  }

  function abcSpell(box) {
    box.innerHTML = `
      <div class="card">
        <h3>🗣️ Đánh vần tên của bạn</h3>
        <p class="muted small">Ở khách sạn, sân bay… bạn hay được hỏi <b>“How do you spell your name?”</b>. Gõ tên hoặc một từ, máy sẽ đánh vần từng chữ cho bạn nghe và đọc theo.</p>
        <div class="row"><input class="text-in" id="spIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ví dụ: Nguyen Lan" value="Nguyen"></div>
        <div class="row"><button class="btn primary" id="spGo">🔊 Đánh vần</button><button class="btn" id="spSlow">🐢 Chậm</button></div>
        <div class="chips" id="spOut"></div>
        <div class="q-text small" id="spLine"></div>
      </div>
      <div class="card">
        <h3>💬 Mẫu câu hay dùng</h3>
        <table class="vlist">${[
          ['How do you spell your name?', 'Tên bạn đánh vần thế nào?'],
          ["It's N-G-U-Y-E-N.", 'Là N-G-U-Y-E-N.'],
          ['Could you spell that, please?', 'Bạn đánh vần giúp tôi được không?'],
          ['Is that B as in boy?', 'Là B như trong “boy” phải không?'],
          ['My last name is Nguyen. My first name is Lan.', 'Họ của tôi là Nguyễn. Tên của tôi là Lan.']
        ].map(([en, vi]) => `<tr><td>${esc(en)}<div class="ipa">${esc(vi)}</div></td><td style="text-align:right"><button class="mini" data-say="${esc(en.replace(/(\b[A-Z](?:-[A-Z])+\b)/g, m => spellSay(m)))}">🔊</button></td></tr>`).join('')}</table>
      </div>`;
    const inp = $('#spIn', box), out = $('#spOut', box), line = $('#spLine', box);
    function show() {
      let letters = inp.value.toUpperCase().replace(/[ÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴ]/g, 'A').replace(/[ÈÉẸẺẼÊỀẾỆỂỄ]/g, 'E').replace(/[ÌÍỊỈĨ]/g, 'I')
        .replace(/[ÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠ]/g, 'O').replace(/[ÙÚỤỦŨƯỪỨỰỬỮ]/g, 'U').replace(/[ỲÝỴỶỸ]/g, 'Y').replace(/Đ/g, 'D')
        .replace(/[^A-Z\s]/g, '').trim();
      const words = letters.split(/\s+/).filter(Boolean);
      letters = letters.replace(/\s+/g, '').split('');
      out.innerHTML = letters.map((L, k) => { const a = ABC.find(x => x.L === L); return `<span class="chip sp-chip" data-k="${k}">${L}<small>${a ? esc(a.ipa) : ''}</small></span>`; }).join('');
      line.textContent = letters.length ? words.map(w => w.split('').join('-')).join('   ') : 'Hãy gõ tên hoặc một từ (chữ không dấu).';
      return letters;
    }
    async function play(slow) {
      const letters = show(), my = ++runToken, chips = $$('.sp-chip', out);
      for (let k = 0; k < letters.length; k++) {
        if (my !== runToken) return;
        chips.forEach(c => c.classList.toggle('on', c === chips[k]));
        await speak(letterSay(letters[k]), { slow, keep: k > 0 });
        await sleep(slow ? 450 : 200);
      }
      chips.forEach(c => c.classList.remove('on'));
    }
    inp.oninput = show;
    inp.onkeydown = e => { if (e.key === 'Enter') play(false); };
    $('#spGo', box).onclick = () => play(false);
    $('#spSlow', box).onclick = () => play(true);
    show();
  }

  function abcQuiz(box) {
    box.innerHTML = '<div class="card" id="abcQ"></div>';
    runQuiz($('#abcQ', box), () => {
      const letters = ABC.map(a => a.L);
      const q1 = sample(ABC_CONFUSE, 7).map(group => {
        const L = sample(group, 1)[0];
        const others = shuffle([...group.filter(x => x !== L), ...sample(letters.filter(x => !group.includes(x)), 3)]).slice(0, 3);
        const a = ABC.find(x => x.L === L);
        return { type: 'mcq', prompt: 'Nghe và chọn chữ cái đúng', audio: letterSay(L), options: shuffle([L, ...others]), correct: L, reveal: `<b>${L}</b> đọc là ${esc(a.ipa)}` };
      });
      const q2 = sample(SPELL_WORDS, 3).map(([w, vi]) => ({
        type: 'type', prompt: 'Nghe đánh vần rồi gõ lại từ', audio: spellSay(w), answers: [w], reveal: `${w.toUpperCase().split('').join('-')} = <b>${esc(w)}</b> (${esc(vi)})`
      }));
      return [...q1, ...q2];
    }, (pct, after) => {
      if (pct >= 0.6) addXP(10, '🔤 Luyện chữ cái xong!');
      after.innerHTML = '<a class="btn primary" href="#/">🏠 Trang chủ</a>';
    }, '🎧 Luyện nghe chữ cái');
  }

  // ---------------- Cài đặt ----------------
  function openSettings() {
    loadVoices();
    const sel = $('#voiceSel'), cur = pickVoice();
    sel.innerHTML = voices.length
      ? voices.map(v => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')
      : '<option>Không tìm thấy giọng tiếng Anh</option>';
    $('#rate').value = S.settings.rate; $('#rateVal').textContent = S.settings.rate;
    $('#goalSel').value = String(S.goal);
    $('#codeIn').value = '';
    backupInfo();
    installInfo();
    $('#settings').showModal();
  }
  $('#openSettings').onclick = openSettings;
  $('#voiceSel').onchange = e => { S.settings.voice = e.target.value; save(); speak('Hello! Nice to meet you.'); };
  $('#rate').oninput = e => { S.settings.rate = +e.target.value; $('#rateVal').textContent = e.target.value; save(); };
  $('#goalSel').onchange = e => { S.goal = +e.target.value; save(); };
  $('#testVoice').onclick = () => speak('Welcome to Vietnam! Have a nice trip.');
  $('#resetAll').onclick = () => {
    const acc = signedIn() || (window.EnglishDailySync && window.EnglishDailySync.signedIn());
    if (!confirm('Xóa toàn bộ tiến độ học?' + (acc ? '\nTiến độ trên tài khoản (mọi máy) cũng sẽ bị xóa.' : '') +
      '\n\n💾 Trước khi xóa, web sẽ tự tải về một file sao lưu – lỡ bấm nhầm thì dùng file này để khôi phục.')) return;
    if (S.xp > 0 || Object.keys(S.known).length) exportFile(); // bản dự phòng phòng khi bấm nhầm
    setTimeout(() => {
      S = fresh(); S.epoch = Date.now(); save(); updateHeader(); $('#settings').close(); route();
      toast('🗑️ Đã xóa tiến độ. File sao lưu đã được tải về máy.', 3200);
    }, 700);
  };
  // Bấm ra vùng tối bên ngoài hộp Cài đặt cũng đóng hộp
  $('#settings').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
  $('#settings').addEventListener('close', () => { if (!location.hash || location.hash === '#/') renderHome(); });

  // ---------------- Sao lưu & khôi phục ----------------
  const fmtDate = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); };
  function backupInfo() {
    const el = $('#backupInfo'); if (!el) return;
    const acc = signedIn(), last = S.lastBackup ? `Lần tải file gần nhất: <b>${fmtDate(S.lastBackup)}</b>.` : '';
    el.innerHTML = acc
      ? `☁️ Tiến độ đã <b>tự động lưu vào tài khoản Google</b>, không cần tải file nữa. Phần này chỉ để giữ thêm một bản riêng phòng khi cần. ${last}`
      : `${last || 'Bạn <b>chưa sao lưu</b> lần nào.'} Nên tải file sao lưu mỗi tuần, cất vào Google Drive hoặc Zalo “Cloud của tôi”. Hoặc đăng nhập Google ở trên để tiến độ tự lưu.`;
    const box = $('#backupBox'), title = $('#backupTitle');
    if (title) title.textContent = acc ? '💾 Sao lưu thủ công (dự phòng)' : '💾 Sao lưu tiến độ học';
    if (box) { box.classList.toggle('collapsed-ok', acc); box.open = !acc; }
  }
  function backupPayload() {
    return { app: 'english-daily', version: 1, exportedAt: new Date().toISOString(), data: S };
  }
  function markBackedUp() { S.lastBackup = new Date().toISOString(); save(); backupInfo(); }
  function exportFile() {
    const blob = new Blob([JSON.stringify(backupPayload(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `english-daily-saoluu-${ymd(new Date())}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    markBackedUp(); toast('⬇️ Đã tải file sao lưu', 2200);
  }
  const toCode = obj => btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
  const fromCode = str => JSON.parse(decodeURIComponent(escape(atob(str.replace(/\s+/g, '')))));
  function restore(obj) {
    const data = obj && obj.app === 'english-daily' ? obj.data : obj;
    if (!data || typeof data !== 'object' || typeof data.xp !== 'number' || typeof data.topics !== 'object') {
      alert('❌ File/mã sao lưu không hợp lệ.'); return;
    }
    const when = obj.exportedAt ? ` (sao lưu lúc ${fmtDate(obj.exportedAt)})` : '';
    if (!confirm(`Khôi phục tiến độ${when}?\n⭐ ${data.xp} XP · 🔥 ${data.streak || 0} ngày\n\nTiến độ hiện tại trên máy này sẽ được thay thế.`)) return;
    S = normalizeState(data);
    S.epoch = Date.now(); // máy khác sẽ nhận bản khôi phục này thay vì gộp với tiến độ cũ
    save(); updateHeader(); backupInfo();
    toast('✅ Đã khôi phục tiến độ!', 2500);
    $('#settings').close(); route();
  }
  $('#exportFile').onclick = exportFile;
  $('#importFileBtn').onclick = () => $('#importFile').click();
  $('#importFile').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { try { restore(JSON.parse(rd.result)); } catch (err) { alert('❌ Không đọc được file sao lưu.'); } e.target.value = ''; };
    rd.readAsText(f);
  };
  $('#copyCode').onclick = async () => {
    const code = toCode(backupPayload());
    try { await navigator.clipboard.writeText(code); toast('📋 Đã sao chép mã. Dán vào Zalo/ghi chú để lưu.', 2800); }
    catch (e) { $('#codeIn').value = code; $('#codeIn').select(); toast('Hãy bấm giữ để sao chép mã trong ô bên dưới', 2800); }
    markBackedUp();
  };
  $('#importCode').onclick = () => {
    const v = $('#codeIn').value.trim(); if (!v) return toast('Hãy dán mã sao lưu vào ô trước');
    try { restore(fromCode(v)); } catch (e) { alert('❌ Mã sao lưu không hợp lệ hoặc bị thiếu ký tự.'); }
  };
  window.EnglishDailyBackup = { exportFile, open: openSettings };

  // ---------------- Cổng nối cho phần đồng bộ tài khoản (js/sync.js) ----------------
  // ---------------- 🆕 Tự cập nhật bản mới ----------------
  // Khi cài lên màn hình chính, iPhone giữ app trong bộ nhớ và không có nút tải lại.
  // Mỗi lần mở lại app (và 30 phút một lần), web hỏi máy chủ phiên bản mới nhất (version.json).
  // Nếu khác bản đang chạy: đang ở trang chủ thì tự tải lại, đang học dở thì hiện thanh "Cập nhật".
  const APP_VER = (document.querySelector('meta[name="app-version"]') || {}).content || 'dev';
  let newVer = null, lastCheck = 0;
  // Bỏ "?u=..." trên địa chỉ sau khi đã tải lại bản mới
  if (/[?&]u=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  function applyUpdate(hash) {
    sessionStorage.setItem('edUpdTo', newVer || '');
    if (typeof hash !== 'string') hash = location.hash;
    // thêm ?u= để chắc chắn trình duyệt lấy trang mới, không dùng bản đã lưu
    location.replace(location.pathname + '?u=' + encodeURIComponent(newVer || Date.now()) + hash);
  }
  const busy = () => !(!location.hash || location.hash === '#/' || location.hash === '#') || $('#settings').open || $('.big-view');
  function showUpdateBar() {
    if ($('#updBar')) return;
    const bar = document.createElement('div');
    bar.id = 'updBar'; bar.className = 'upd-bar';
    bar.innerHTML = '<span>🆕 Đã có bản cập nhật mới</span><button class="btn small primary" id="updNow">Cập nhật</button><button class="upd-x" aria-label="Để sau">✕</button>';
    document.body.appendChild(bar);
    $('#updNow').onclick = () => applyUpdate();
    $('.upd-x', bar).onclick = () => bar.remove();
  }
  async function checkUpdate(force) {
    if (APP_VER === 'dev' || !navigator.onLine) return null;
    if (!force && Date.now() - lastCheck < 60000) return null;
    lastCheck = Date.now();
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return null;
      const v = (await r.json()).v;
      if (!v || v === APP_VER) return v;
      newVer = v;
      // đã tải lại cho bản này mà vẫn chưa nhận (mạng chậm…) → không tự tải lại nữa, chỉ hiện thanh
      const tried = sessionStorage.getItem('edUpdTo') === v;
      if (!busy() && !tried) applyUpdate(); else showUpdateBar();
      return v;
    } catch (e) { return null; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(); });
  window.addEventListener('pageshow', e => { if (e.persisted) checkUpdate(true); });
  window.addEventListener('online', () => checkUpdate(true));
  setTimeout(() => checkUpdate(true), 2500);
  setInterval(() => { if (document.visibilityState === 'visible') checkUpdate(); }, 30 * 60000);
  // Bấm logo 🌏 khi đã có bản mới → tải lại luôn
  $('.brand').addEventListener('click', e => { if (newVer) { e.preventDefault(); applyUpdate('#/'); } });

  // ---------------- 📲 Cài lên màn hình chính + dùng khi không có mạng ----------------
  let installEvt = null;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function installInfo() {
    const box = $('#installInfo'), btn = $('#installBtn'); if (!box) return;
    let html;
    if (!('serviceWorker' in navigator)) html = 'Trình duyệt này chưa hỗ trợ dùng khi không có mạng.';
    else if (navigator.serviceWorker.controller) html = '✅ Web đã được lưu sẵn trên máy: mất mạng vẫn mở và học được.';
    else html = '⏳ Đang lưu web vào máy để dùng khi không có mạng (tải lại trang một lần là xong).';
    if (isStandalone()) html += '<br>📲 Bạn đang dùng bản đã cài trên màn hình chính.';
    else if (isIOS) html += '<br>📲 <b>Cài trên iPhone:</b> mở web bằng <b>Safari</b> → bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên ↑) → chọn <b>“Thêm vào MH chính”</b> → <b>Thêm</b>. Biểu tượng sẽ nằm trên màn hình như một ứng dụng.';
    else if (!installEvt) html += '<br>📲 Để cài: mở menu trình duyệt (⋮) → <b>“Cài đặt ứng dụng”</b> hoặc <b>“Thêm vào màn hình chính”</b>.';
    box.innerHTML = html;
    btn.hidden = !installEvt || isStandalone();
    const vi = $('#verInfo');
    if (vi) vi.textContent = APP_VER === 'dev' ? 'Phiên bản thử nghiệm' : `Phiên bản: ${APP_VER}`;
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; installInfo(); });
  window.addEventListener('appinstalled', () => { installEvt = null; installInfo(); toast('📲 Đã cài English Daily lên máy!', 2600); });
  $('#checkUpd').onclick = async () => {
    const b = $('#checkUpd'); b.disabled = true; b.textContent = '⏳ Đang kiểm tra…';
    const v = await checkUpdate(true);
    b.disabled = false; b.textContent = '🔄 Kiểm tra cập nhật';
    if (!navigator.onLine) toast('📴 Đang không có mạng');
    else if (v && v === APP_VER) toast('✅ Bạn đang dùng bản mới nhất', 2200);
    else if (!v) toast('Chưa kiểm tra được, thử lại sau nhé', 2200);
  };
  $('#installBtn').onclick = async () => {
    if (!installEvt) return;
    installEvt.prompt();
    try { await installEvt.userChoice; } catch (e) { /* ignore */ }
    installEvt = null; installInfo();
  };
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* ignore */ }));
  }
  window.addEventListener('offline', () => toast('📴 Mất mạng – bạn vẫn học tiếp được. Tiến độ sẽ đồng bộ khi có mạng lại.', 3200));

  window.EnglishDailyApp = {
    getState: () => JSON.parse(JSON.stringify(S)),
    // Thay tiến độ bằng bản đã gộp từ máy chủ, không làm gián đoạn bài đang làm
    replaceState(next) {
      S = normalizeState(next);
      quietSave = true; save(); quietSave = false;
      updateHeader();
      if (!location.hash || location.hash === '#/' || location.hash === '#') renderHome();
    },
    onSave: f => saveHooks.push(f),
    merge: mergeStates,
    // sync.js báo đã đăng nhập / đăng xuất → ẩn hoặc hiện lời nhắc sao lưu
    setAccount(on) {
      const was = signedIn();
      try { if (on) localStorage.setItem(ACC_KEY, '1'); else localStorage.removeItem(ACC_KEY); } catch (e) { /* ignore */ }
      if (was !== !!on) {
        backupInfo();
        if ((!location.hash || location.hash === '#/' || location.hash === '#') && !$('#settings').open) renderHome();
      }
    },
    toast
  };

  // ---------------- Phần mở rộng (js/more.js) ----------------
  const ED = {
    get S() { return S; }, save, addXP, toast, speak, stopAll, sayBtns, esc, $, $$, shuffle, ymd, app, norm, sim,
    runQuiz, qWidget, orderQ, buildReview, dialogueQuiz, srsQuestion, srsAdd, srsForgot, srsDue, WORDS, TOPICS, byId, PATH, GRAMMAR,
    topicPct, skillDone, wordsAt, knownAt, openWords, levelOpen, tp, recognize, recErr, scoreSpeech, scoreHTML, hasSR: !!SR,
    tapWords, route, renderHome, updateHeader, EXT, STAGES, stagesOpen, topicPassed, topicOpen, curStage, dayAfter, fmtDay, runTokenNow: () => runToken
  };
  (window.EDX || []).forEach(f => { try { f(ED); } catch (e) { console.error(e); } });

  // ---------------- Khởi động ----------------
  updateHeader();
  route();
})();
