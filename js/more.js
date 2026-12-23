/* English Daily – Phần mở rộng:
   🔢 Nghe số & giá tiền · 🗣️ Phát âm cho người Việt · ✈️ Sắp đi du lịch · 📒 Sổ từ của tôi
   📊 Thống kê · 📝 Kiểm tra (chủ đề & trình độ) · 🏅 Thành tích · 🌙 Giao diện tối · ⏰ Nhắc học
   File này nạp TRƯỚC app.js; app.js gọi hàm bên dưới với đối tượng ED (các hàm dùng chung). */
(window.EDX = window.EDX || []).push(function (ED) {
  const { $, $$, esc, shuffle, ymd, app, speak, sayBtns, toast } = ED;
  const S = () => ED.S;
  const save = () => ED.save();
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const today = () => ymd(new Date());
  const head = (icon, title, sub, back = '#/') => `<a class="back" href="${back}">← ${back === '#/' ? 'Trang chủ' : 'Quay lại'}</a>
    <div class="topic-title"><span class="big-icon">${icon}</span><div><h1>${title}</h1>${sub ? `<div class="muted">${sub}</div>` : ''}</div></div>`;

  // ---------------- Dữ liệu mới trong tiến độ ----------------
  function ensure() {
    const s = S();
    ['days', 'kh', 'mine', 'tests'].forEach(k => { if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}; });
    if (!Array.isArray(s.badges)) s.badges = [];
    if (s.today && s.today.date && s.days[s.today.date] == null) s.days[s.today.date] = s.today.xp || 0;
    return s;
  }
  const knownCount = () => Object.values(S().known).filter(Boolean).length;
  ED.EXT.xp.push((day, n) => {
    const s = ensure();
    s.days[day] = (s.days[day] || 0) + n;
    s.kh[day] = knownCount();
    s.bestStreak = Math.max(s.bestStreak || 0, s.streak || 0);
    setTimeout(checkBadges, 1900);
  });
  // Gộp khi đồng bộ 2 máy: lấy phần nhiều hơn / mới hơn, không mất gì
  ED.EXT.merge.push((a, b, m, newer) => {
    const maxMap = (x = {}, y = {}) => { const o = Object.assign({}, x); Object.keys(y).forEach(k => { o[k] = Math.max(o[k] || 0, y[k] || 0); }); return o; };
    m.days = maxMap(a.days, b.days);
    m.kh = maxMap(a.kh, b.kh);
    m.mine = {};
    [a.mine || {}, b.mine || {}].forEach(x => Object.keys(x).forEach(k => { if (!m.mine[k] || (x[k].t || 0) > (m.mine[k].t || 0)) m.mine[k] = x[k]; }));
    m.tests = {};
    [a.tests || {}, b.tests || {}].forEach(x => Object.keys(x).forEach(k => {
      const cur = m.tests[k], v = x[k];
      m.tests[k] = !cur ? v : Object.assign({}, (v.date || '') > (cur.date || '') ? v : cur, { best: Math.max(v.best || 0, cur.best || 0) });
    }));
    m.badges = [...new Set([...(a.badges || []), ...(b.badges || [])])];
    m.bestStreak = Math.max(a.bestStreak || 0, b.bestStreak || 0);
    const ta = a.trip, tb = b.trip;
    m.trip = !ta ? tb || null : !tb ? ta : Object.assign({}, (ta.t || 0) >= (tb.t || 0) ? ta : tb, { done: Object.assign({}, ta.done, tb.done) });
    const pa = a.placement, pb = b.placement;
    m.placement = !pa ? pb || null : !pb ? pa : ((pa.date || '') >= (pb.date || '') ? pa : pb);
  });

  // ======================================================================
  // 📒 SỔ TỪ CỦA TÔI
  // ======================================================================
  const MY = { id: 'mine', icon: '📒', name: 'Sổ từ của tôi', en: 'My words', group: 'mine', vocab: [], phrases: [], dialogue: [] };
  function syncMine() {
    const s = ensure();
    MY.vocab = Object.values(s.mine).filter(x => !x.del).sort((x, y) => (y.t || 0) - (x.t || 0)).map(x => ({ en: x.en, vi: x.vi, ipa: '', ex: x.ex || '', level: 1 }));
    MY.vocab.forEach(w => { const cur = ED.WORDS[w.en]; if (!cur || cur.t === MY) ED.WORDS[w.en] = { w, t: MY }; });
    Object.keys(ED.WORDS).forEach(en => { if (ED.WORDS[en].t === MY && !MY.vocab.some(w => w.en === en)) delete ED.WORDS[en]; });
  }
  function renderMyWords() {
    syncMine();
    const s = S();
    app.innerHTML = head('📒', 'Sổ từ của tôi', 'Gặp từ mới ngoài đời (xem phim, đọc biển báo, đi chơi…)? Ghi vào đây – từ sẽ tự vào “🧠 Ôn tập hôm nay”.') + `
      <form class="card my-form" id="myForm" autocomplete="off">
        <div class="my-grid">
          <label>Tiếng Anh<input class="text-in" id="myEn" required maxlength="60" autocapitalize="off" spellcheck="false" placeholder="ví dụ: boarding gate"></label>
          <label>Nghĩa tiếng Việt<input class="text-in" id="myVi" required maxlength="80" placeholder="ví dụ: cửa lên máy bay"></label>
        </div>
        <label>Ví dụ / ghi chú <span class="muted small">(không bắt buộc)</span><input class="text-in" id="myEx" maxlength="160" placeholder="ví dụ: Please go to boarding gate 12."></label>
        <div class="row"><button class="btn primary" type="submit">➕ Thêm vào sổ</button><button class="btn" type="button" id="myHear">🔊 Nghe thử</button></div>
      </form>
      <div id="myList"></div>`;
    const list = () => {
      const ws = MY.vocab;
      $('#myList').innerHTML = !ws.length ? `<div class="card center muted">Sổ đang trống. Thêm từ đầu tiên ở trên nhé 👆</div>` : `
        <div class="card"><div class="card-head"><h3>📋 ${ws.length} từ đã ghi</h3>
          ${ws.length >= 4 ? '<button class="btn small primary" id="myQuiz">⚡ Ôn nhanh sổ từ</button>' : '<span class="muted small">Thêm từ 4 từ để ôn nhanh</span>'}</div>
          <table class="vlist">${ws.map(w => {
            const r = s.srs[w.en];
            return `<tr><td><b>${esc(w.en)}</b> ${s.known[w.en] ? '<span class="known-mark">✓</span>' : ''}${w.ex ? `<div class="small muted">${esc(w.ex)}</div>` : ''}</td>
            <td>${esc(w.vi)}${r ? `<div class="small muted">Ôn: ${ED.fmtDay(r.due)}</div>` : ''}</td>
            <td style="text-align:right;white-space:nowrap"><button class="mini" data-say="${esc(w.en)}">🔊</button><button class="mini" data-del="${esc(w.en)}" title="Xóa">🗑️</button></td></tr>`;
          }).join('')}</table></div><div class="card hidden" id="myQBox"></div>`;
      $$('[data-del]').forEach(b => b.onclick = () => {
        const en = b.dataset.del;
        if (!confirm(`Xóa “${en}” khỏi sổ?`)) return;
        s.mine[en] = Object.assign({}, s.mine[en], { del: true, t: Date.now() });
        if (ED.WORDS[en] && ED.WORDS[en].t === MY) delete s.srs[en];
        save(); syncMine(); list();
      });
      const qb = $('#myQuiz');
      if (qb) qb.onclick = () => {
        const box = $('#myQBox'); box.classList.remove('hidden');
        ED.runQuiz(box, () => shuffle(MY.vocab).slice(0, 10).map((w, i) => ED.srsQuestion(w, MY, 'mix', i)), (pct, after) => {
          if (pct >= 0.5) ED.addXP(5, '📒 Ôn sổ từ xong!');
          after.innerHTML = '';
        }, '⚡ Ôn nhanh sổ từ');
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    };
    $('#myHear').onclick = () => { const v = $('#myEn').value.trim(); if (v) speak(v); };
    $('#myForm').onsubmit = e => {
      e.preventDefault();
      const en = $('#myEn').value.trim().replace(/\s+/g, ' '), vi = $('#myVi').value.trim(), ex = $('#myEx').value.trim();
      if (!en || !vi) return;
      const builtIn = ED.WORDS[en] && ED.WORDS[en].t !== MY;
      s.mine[en] = { en, vi, ex, t: Date.now() };
      syncMine();
      ED.srsAdd(en);
      save();
      toast(builtIn ? `“${en}” đã có trong bài học – đã đưa vào lịch ôn` : `📒 Đã thêm “${en}” – sẽ ôn từ ngày mai`, 2400);
      $('#myForm').reset(); $('#myEn').focus();
      list();
      setTimeout(checkBadges, 600);
    };
    list();
  }

  // ======================================================================
  // 🔢 NGHE SỐ, GIÁ TIỀN, GIỜ GIẤC
  // ======================================================================
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const w2 = n => n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  const pad2 = n => String(n).padStart(2, '0');
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const numQ = (prompt, say, answers, show, extra) => Object.assign({ type: 'type', prompt, audio: say, answers, digits: true, exact: true, inputmode: 'decimal', ph: 'Gõ số bạn nghe được…', show, reveal: `Câu nghe: “${say}”` }, extra || {});
  const NQ = {
    price() {
      const d = rnd(1, 99), c = pick([0, 0, 25, 50, 75, 99, 45, 20, 15, 60]);
      const cc = pad2(c), say = pick(['That’s', 'It’s', 'The total is', 'That comes to']) + ` $${d}${c ? '.' + cc : ''}.`;
      const ans = [`${d}${cc}`]; if (!c) ans.push(String(d)); if (c % 10 === 0) ans.push(`${d}${c / 10}`);
      return numQ('💲 Nghe giá tiền và gõ số (ví dụ 12.50)', say, ans, `$${d}.${cc}`, { ph: 'Ví dụ: 12.50' });
    },
    vnd() {
      const v = pick([rnd(2, 99) * 1000, rnd(1, 9) * 100000 + pick([0, 50000]), rnd(10, 99) * 10000, rnd(1, 5) * 1000000]);
      const say = `It’s ${v.toLocaleString('en-US')} dong.`;
      return numQ('💴 Nghe giá tiền Việt và gõ số', say, [String(v)], `${v.toLocaleString('vi-VN')} đồng`, { ph: 'Ví dụ: 150000' });
    },
    time() {
      const h = rnd(1, 12), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, rnd(1, 59)]);
      const mw = m === 0 ? 'o’clock' : m < 10 ? 'oh ' + ONES[m] : w2(m);
      const say = pick(['The train leaves at', 'Boarding starts at', 'Check-out is at', 'The tour starts at', 'We open at']) + ` ${w2(h)} ${mw}.`;
      return numQ('🕐 Nghe giờ và gõ lại (ví dụ 7:40)', say, [`${h}${pad2(m)}`, ...(m === 0 ? [String(h)] : [])], `${h}:${pad2(m)}`, { ph: 'Ví dụ: 7:40' });
    },
    timeWords() {
      const h = rnd(1, 12), kind = pick(['half', 'qpast', 'qto', 'past', 'to']);
      let say, hh = h, mm;
      const nx = h % 12 + 1;
      if (kind === 'half') { say = `half past ${ONES[h]}`; mm = 30; }
      else if (kind === 'qpast') { say = `a quarter past ${ONES[h]}`; mm = 15; }
      else if (kind === 'qto') { say = `a quarter to ${ONES[nx]}`; hh = h; mm = 45; }
      else if (kind === 'past') { mm = pick([5, 10, 20, 25]); say = `${ONES[mm] || w2(mm)} past ${ONES[h]}`; }
      else { const k = pick([5, 10, 20, 25]); say = `${w2(k)} to ${ONES[nx]}`; mm = 60 - k; hh = h; }
      const right = `${hh}:${pad2(mm)}`;
      const cands = new Set([right, `${nx}:${pad2(mm)}`, `${hh}:${pad2(60 - mm === 60 ? 0 : 60 - mm)}`, `${nx}:${pad2((mm + 30) % 60)}`, `${hh}:${pad2((mm + 30) % 60)}`]);
      cands.delete(right);
      const opts = shuffle([right, ...shuffle([...cands]).slice(0, 3)]);
      return { type: 'mcq', prompt: '🕐 Người Anh nói giờ kiểu này là mấy giờ?', audio: `It’s ${say}.`, text: `It’s ${say}.`, options: opts, correct: right,
        reveal: `<b>${esc(say)}</b> = ${right}. <span class="small">Mẹo: <i>past</i> = hơn, <i>to</i> = kém, <i>half</i> = rưỡi, <i>a quarter</i> = 15 phút.</span>` };
    },
    teens() {
      const k = rnd(3, 9), teen = 10 + k, ten = k * 10, n = Math.random() < 0.5 ? teen : ten;
      const say = pick([`Gate ${n}, please.`, `It costs ${n} dollars.`, `Your bus is number ${n}.`, `I’m in room ${n}.`, `It takes ${n} minutes.`]);
      return { type: 'mcq', prompt: '🔢 Nghe kỹ: số nào? (mẹo: -teen nhấn ở cuối, -ty nhấn ở đầu)', audio: say, options: [String(teen), String(ten)], correct: String(n),
        reveal: `“${esc(say)}” – <b>${w2(teen)}</b> /ˌ…ˈtiːn/ (nhấn sau) ≠ <b>${w2(ten)}</b> /ˈ…ti/ (nhấn trước)` };
    },
    room() {
      const fl = rnd(2, 15), r = rnd(1, 30), num = fl * 100 + r;
      const say = `Your room number is ${fl >= 10 ? w2(fl) : ONES[fl]} ${r < 10 ? 'oh ' + ONES[r] : w2(r)}.`;
      return numQ('🏨 Nghe số phòng và gõ lại', say, [String(num)], `${num}</b> <span class="small">(người Anh hay đọc tách đôi: ${fl} – ${pad2(r)})</span><b>`, { inputmode: 'numeric' });
    },
    phone() {
      const p = '09' + Array.from({ length: 8 }, () => rnd(0, 9)).join('');
      const spoken = [p.slice(0, 4), p.slice(4, 7), p.slice(7)].map(g => g.split('').map(d => d === '0' ? 'oh' : ONES[+d]).join(' ')).join(', ');
      return numQ('📞 Nghe số điện thoại và gõ lại', `My number is ${spoken}.`, [p], `${p.slice(0, 4)} ${p.slice(4, 7)} ${p.slice(7)}</b> <span class="small">(số 0 hay được đọc là “oh”)</span><b>`, { inputmode: 'numeric', ph: 'Gõ 10 chữ số…' });
    },
    date() {
      const m = rnd(0, 11), d = pick([1, 2, 3, 4, 5, 12, 13, 14, 15, 20, 21, 22, 23, 30, 31].filter(x => x <= 28 || m !== 1));
      const say = pick(['My flight is on', 'We arrive on', 'The hotel is booked from', 'The festival is on']) + ` ${MONTHS[m]} ${ord(d)}.`;
      const vi = (dd, mo) => `Ngày ${dd} tháng ${mo + 1}`;
      const alts = new Set([vi(d, m), vi(d + 10 <= 31 ? d + 10 : d - 10, m), vi(d, (m + 2) % 12), vi(d < 10 ? d * 10 > 31 ? d + 20 : d * 10 : d % 10 || 3, m), vi(d, (m + 11) % 12)]);
      alts.delete(vi(d, m));
      return { type: 'mcq', prompt: '📅 Nghe ngày tháng và chọn đúng', audio: say, options: shuffle([vi(d, m), ...shuffle([...alts]).slice(0, 3)]), correct: vi(d, m),
        reveal: `<b>${MONTHS[m]} ${ord(d)}</b> = ${vi(d, m).toLowerCase()}` };
    }
  };
  const NUM_MODES = [
    { id: 'mix', icon: '🎲', name: 'Trộn', plan: ['price', 'time', 'teens', 'room', 'date', 'vnd', 'timeWords', 'phone', 'teens', 'price'] },
    { id: 'money', icon: '💲', name: 'Giá tiền', plan: ['price', 'price', 'price', 'vnd', 'vnd', 'price', 'vnd', 'teens', 'price', 'vnd'] },
    { id: 'time', icon: '🕐', name: 'Giờ giấc', plan: ['time', 'time', 'timeWords', 'timeWords', 'time', 'timeWords', 'time', 'timeWords', 'time', 'timeWords'] },
    { id: 'teens', icon: '🔢', name: '13 hay 30?', plan: Array(10).fill('teens') },
    { id: 'phone', icon: '📞', name: 'Phòng & điện thoại', plan: ['room', 'phone', 'room', 'phone', 'room', 'phone', 'room', 'phone', 'room', 'phone'] },
    { id: 'date', icon: '📅', name: 'Ngày tháng', plan: Array(10).fill('date') }
  ];
  function renderNums() {
    let mode = sessionStorage.getItem('numMode') || 'mix';
    if (!NUM_MODES.some(m => m.id === mode)) mode = 'mix';
    app.innerHTML = head('🔢', 'Nghe số, giá tiền & giờ giấc', 'Khi đi du lịch, nghe nhầm số là dễ “đứng hình” nhất. Mỗi lượt 10 câu, câu hỏi luôn mới.') + `
      <div class="rv-modes num-modes">${NUM_MODES.map(m => `<button class="rv-mode" data-m="${m.id}"><span class="rv-ic">${m.icon}</span><b>${m.name}</b></button>`).join('')}</div>
      <div class="card" id="numBox"></div>
      <p class="muted small center">💡 Bấm 🐢 để nghe chậm. Gõ số theo cách bạn quen (12.50 hay 12,50, 7:40 hay 7h40 đều được).</p>`;
    const start = () => {
      ED.stopAll();
      $$('.num-modes .rv-mode').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const m = NUM_MODES.find(x => x.id === mode);
      ED.runQuiz($('#numBox'), () => shuffle(m.plan).map(k => NQ[k]()), (pct, after) => {
        if (pct >= 0.5) ED.addXP(10, '🔢 Luyện nghe số xong!');
        const t = ensure().tests; t['num'] = { best: Math.max((t.num || {}).best || 0, Math.round(pct * 100)), last: Math.round(pct * 100), date: today() }; save();
        after.innerHTML = '';
      }, `${m.icon} ${m.name}`);
    };
    $$('.num-modes .rv-mode').forEach(b => b.onclick = () => { mode = b.dataset.m; sessionStorage.setItem('numMode', mode); start(); });
    start();
  }

  // ======================================================================
  // 🗣️ PHÁT ÂM CHO NGƯỜI VIỆT (cặp từ dễ nhầm)
  // ======================================================================
  const PRON = [
    { id: 'end-t', icon: '✋', title: 'Âm cuối /t/', sub: 'white ≠ why', tip: 'Người Việt hay “nuốt” âm cuối nên <b>white</b> nghe thành <b>why</b>. Cuối từ, chạm đầu lưỡi lên chân răng trên và bật nhẹ hơi <b>/t/</b>.',
      pairs: [['white', 'màu trắng', 'why', 'tại sao'], ['wait', 'chờ', 'way', 'con đường'], ['seat', 'chỗ ngồi', 'sea', 'biển'], ['late', 'muộn', 'lay', 'đặt xuống'], ['bite', 'cắn', 'buy', 'mua'], ['meet', 'gặp', 'me', 'tôi'], ['light', 'đèn', 'lie', 'nói dối']] },
    { id: 'end-s', icon: '🐍', title: 'Âm cuối /s/', sub: 'bus ≠ but', tip: 'Âm <b>/s/</b> cuối phải có tiếng “xì” nhẹ kéo ra. Thiếu /s/ là người nghe hiểu sang từ khác: <b>rice</b> (cơm) thành <b>right</b>.',
      pairs: [['bus', 'xe buýt', 'but', 'nhưng'], ['rice', 'cơm, gạo', 'right', 'đúng; bên phải'], ['place', 'nơi chốn', 'plate', 'cái đĩa'], ['face', 'khuôn mặt', 'fate', 'số phận'], ['nice', 'đẹp, tốt', 'night', 'ban đêm'], ['kiss', 'hôn', 'kit', 'bộ dụng cụ']] },
    { id: 'end-kg', icon: '🎒', title: 'Âm cuối /k/ và /g/', sub: 'back ≠ bag', tip: 'Trước <b>/g/</b> nguyên âm kéo dài hơn và cổ họng rung nhẹ: <b>bag</b> dài hơn <b>back</b>. /k/ thì dứt khoát, ngắn gọn.',
      pairs: [['back', 'phía sau', 'bag', 'cái túi'], ['pick', 'chọn, nhặt', 'pig', 'con heo'], ['lock', 'khóa', 'log', 'khúc gỗ'], ['dock', 'bến tàu', 'dog', 'con chó'], ['duck', 'con vịt', 'dug', 'đã đào']] },
    { id: 'end-dt', icon: '🛏️', title: 'Âm cuối /d/ và /t/', sub: 'bed ≠ bet', tip: 'Trước <b>/d/</b> nguyên âm dài hơn và có rung nhẹ; trước <b>/t/</b> ngắn, dứt khoát. Đừng bỏ âm cuối!',
      pairs: [['bed', 'cái giường', 'bet', 'cá cược'], ['card', 'thẻ', 'cart', 'xe đẩy'], ['ride', 'đi (xe)', 'write', 'viết'], ['need', 'cần', 'neat', 'gọn gàng'], ['mad', 'tức giận', 'mat', 'tấm thảm']] },
    { id: 'sh-s', icon: '🤫', title: '/ʃ/ (sh) và /s/', sub: 'she ≠ see', tip: '<b>/ʃ/ (sh)</b>: tròn môi đưa ra trước, thổi hơi như khi nói “suỵt”. <b>/s/</b>: môi bẹt như đang cười, xì hơi qua kẽ răng.',
      pairs: [['she', 'cô ấy', 'see', 'nhìn thấy'], ['ship', 'tàu thủy', 'sip', 'nhấp (đồ uống)'], ['sheet', 'tờ giấy, ga giường', 'seat', 'chỗ ngồi'], ['shell', 'vỏ sò', 'sell', 'bán'], ['shine', 'chiếu sáng', 'sign', 'biển báo; ký'], ['shave', 'cạo râu', 'save', 'tiết kiệm']] },
    { id: 'ch-sh', icon: '🪑', title: '/tʃ/ (ch) và /ʃ/ (sh)', sub: 'chip ≠ ship', tip: '<b>/tʃ/ (ch)</b>: chặn hơi bằng lưỡi rồi bật mạnh ra, như “ch” rất mạnh. <b>/ʃ/ (sh)</b>: hơi chảy liên tục, không chặn.',
      pairs: [['chip', 'khoai tây chiên', 'ship', 'tàu thủy'], ['cheap', 'rẻ', 'sheep', 'con cừu'], ['chair', 'cái ghế', 'share', 'chia sẻ'], ['watch', 'đồng hồ; xem', 'wash', 'rửa'], ['catch', 'bắt (xe)', 'cash', 'tiền mặt'], ['chop', 'chặt', 'shop', 'cửa hàng']] },
    { id: 'th', icon: '👅', title: 'Âm /θ/ (th)', sub: 'three ≠ tree', tip: 'Đặt <b>đầu lưỡi giữa hai hàm răng</b> rồi thổi hơi ra. Đừng đọc “th” thành “t” hay “x”: <b>thank you</b> chứ không phải “tank you”.',
      pairs: [['three', 'số ba', 'tree', 'cái cây'], ['think', 'nghĩ', 'sink', 'bồn rửa'], ['thank', 'cảm ơn', 'tank', 'bình chứa'], ['thin', 'gầy, mỏng', 'tin', 'hộp thiếc'], ['bath', 'bồn tắm', 'bat', 'con dơi'], ['mouth', 'cái miệng', 'mouse', 'con chuột']] },
    { id: 'i-ee', icon: '🐑', title: '/ɪ/ ngắn và /iː/ dài', sub: 'ship ≠ sheep', tip: '<b>/iː/</b> (ee, ea): miệng cười căng, kéo dài “iii”. <b>/ɪ/</b>: ngắn, thả lỏng miệng. <b>ship</b> (tàu) ≠ <b>sheep</b> (cừu).',
      pairs: [['ship', 'tàu thủy', 'sheep', 'con cừu'], ['live', 'sống', 'leave', 'rời đi'], ['sit', 'ngồi', 'seat', 'chỗ ngồi'], ['fill', 'đổ đầy', 'feel', 'cảm thấy'], ['hit', 'đánh', 'heat', 'hơi nóng'], ['still', 'vẫn', 'steal', 'ăn trộm']] },
    { id: 'a-e', icon: '🛍️', title: '/æ/ và /e/', sub: 'bad ≠ bed', tip: '<b>/æ/</b>: há miệng rộng, âm nằm giữa “a” và “e” (bad, bag, man). <b>/e/</b>: miệng hẹp hơn, giống “e” tiếng Việt (bed, men).',
      pairs: [['bad', 'tệ', 'bed', 'cái giường'], ['man', 'người đàn ông', 'men', 'những người đàn ông'], ['pan', 'cái chảo', 'pen', 'cây bút'], ['sad', 'buồn', 'said', 'đã nói'], ['bag', 'cái túi', 'beg', 'van xin'], ['land', 'đất; hạ cánh', 'lend', 'cho mượn']] },
    { id: 'l-n', icon: '👃', title: '/l/ và /n/', sub: 'light ≠ night', tip: '<b>/n/</b>: hơi đi ra mũi (bịt mũi lại sẽ khó nói). <b>/l/</b>: hơi đi hai bên lưỡi, không ra mũi. Nhiều người miền Bắc hay nhầm hai âm này.',
      pairs: [['light', 'đèn; ánh sáng', 'night', 'ban đêm'], ['low', 'thấp', 'no', 'không'], ['line', 'hàng, dòng', 'nine', 'số chín'], ['lap', 'đùi; vòng', 'nap', 'giấc ngủ ngắn'], ['lock', 'khóa', 'knock', 'gõ cửa'], ['lot', 'nhiều', 'not', 'không']] },
    { id: 'r-l', icon: '🌀', title: '/r/ và /l/', sub: 'rice ≠ lice', tip: '<b>/r/</b>: cong lưỡi về phía sau, <b>không chạm</b> vòm miệng, môi hơi tròn. <b>/l/</b>: đầu lưỡi chạm chân răng trên.',
      pairs: [['rice', 'cơm, gạo', 'lice', 'chấy, rận'], ['road', 'con đường', 'load', 'chất hàng'], ['right', 'bên phải', 'light', 'đèn'], ['grass', 'cỏ', 'glass', 'cái ly'], ['fry', 'chiên', 'fly', 'bay'], ['pray', 'cầu nguyện', 'play', 'chơi']] }
  ];
  const pronById = Object.fromEntries(PRON.map(g => [g.id, g]));
  function renderPronList() {
    const t = ensure().tests;
    app.innerHTML = head('🗣️', 'Phát âm chuẩn cho người Việt', 'Các cặp từ người Việt hay đọc nhầm. Nghe – chọn đúng từ – rồi nói thử cho máy chấm.') + `
      <div class="grid pron-grid">${PRON.map(g => {
        const b = (t['pron:' + g.id] || {}).best;
        return `<a class="topic-card pron-card" href="#/pron/${g.id}"><div class="ic">${g.icon}</div><div class="t">${g.title}</div><div class="s">${esc(g.sub)}</div>
          <div class="dots"><span class="dot ${b >= 80 ? 'on' : ''}">${b != null ? `Nghe: ${b}%` : 'Chưa luyện'}</span></div></a>`;
      }).join('')}</div>`;
  }
  function renderPron(g) {
    app.innerHTML = head(g.icon, g.title, esc(g.sub), '#/pron') + `
      <div class="card tip-card"><b>💡 Mẹo khẩu hình</b><p>${g.tip}</p></div>
      <div class="card"><h3>👂 Nghe từng cặp</h3>
        <div class="pairs">${g.pairs.map(([a, va, b, vb]) => `<div class="pair">
          <button class="btn pair-w" data-say="${esc(a)}">🔊 <b>${esc(a)}</b><small>${esc(va)}</small></button>
          <span class="vs">≠</span>
          <button class="btn pair-w" data-say="${esc(b)}">🔊 <b>${esc(b)}</b><small>${esc(vb)}</small></button></div>`).join('')}</div></div>
      <div class="seg pron-seg"><button class="seg-btn active" data-pm="hear">🎧 Nghe & chọn</button><button class="seg-btn" data-pm="say">🎤 Nói thử</button></div>
      <div class="card" id="prBox"></div>`;
    const box = $('#prBox');
    const hear = () => ED.runQuiz(box, () => Array.from({ length: 10 }, () => {
      const [a, va, b, vb] = pick(g.pairs), first = Math.random() < 0.5, w = first ? a : b;
      return { type: 'mcq', prompt: '🎧 Bạn nghe thấy từ nào?', audio: w, options: [a, b], correct: w, reveal: `<b>${esc(w)}</b> = ${esc(first ? va : vb)} <button class="mini" data-say="${esc(a)}">🔊 ${esc(a)}</button> <button class="mini" data-say="${esc(b)}">🔊 ${esc(b)}</button>` };
    }), (pct, after) => {
      const t = ensure().tests, k = 'pron:' + g.id;
      t[k] = { best: Math.max((t[k] || {}).best || 0, Math.round(pct * 100)), last: Math.round(pct * 100), date: today() }; save();
      if (pct >= 0.5) ED.addXP(8, '🗣️ Luyện phát âm xong!');
      after.innerHTML = '';
    }, '🎧 Nghe & chọn');
    const sayMode = () => {
      if (!ED.hasSR) {
        box.innerHTML = `<p>🎤 Trình duyệt này chưa hỗ trợ nhận giọng nói. Trên máy tính hãy dùng <b>Chrome</b>; trên iPhone hãy mở bằng <b>Safari</b> (iOS 14.5 trở lên).</p>`;
        return;
      }
      let n = 0, ok = 0;
      const next = () => {
        if (n >= 8) {
          box.innerHTML = `<div class="center"><div class="emoji">${ok >= 6 ? '🏆' : '💪'}</div><h3>Nói đúng ${ok}/8 từ</h3><p class="muted">${ok >= 6 ? 'Phát âm rất rõ!' : 'Nghe mẫu (🐢 chậm) rồi thử lại nhé – chú ý mẹo khẩu hình ở trên.'}</p><button class="btn" id="prAgain">🔁 Làm lại</button></div>`;
          if (ok >= 4) ED.addXP(8, '🎤 Luyện nói xong!');
          $('#prAgain').onclick = sayMode; return;
        }
        const pr = pick(g.pairs), first = Math.random() < 0.5, w = first ? pr[0] : pr[2], other = first ? pr[2] : pr[0], vi = first ? pr[1] : pr[3];
        box.innerHTML = `<div class="q-top"><span class="muted small">Từ ${n + 1}/8</span><div class="bar thin"><i style="width:${n / 8 * 100}%"></i></div><span class="small">✅ ${ok}</span></div>
          <p class="q-prompt center">🎤 Hãy nói từ này (đừng nhầm với “${esc(other)}”)</p>
          <div class="srs-word">${esc(w)}</div><div class="muted center">${esc(vi)}</div>
          <div class="row center">${sayBtns(w)}<button class="btn primary" id="prMic">🎤 Nói</button></div>
          <div id="prRes" class="feedback"></div>
          <div class="row end"><button class="btn hidden" id="prNext">Từ tiếp →</button></div>`;
        const res = $('#prRes'), nb = $('#prNext');
        nb.onclick = () => { n++; next(); };
        $('#prMic').onclick = async () => {
          const mic = $('#prMic'); mic.disabled = true; mic.textContent = '👂 Đang nghe…';
          try {
            const alts = await ED.recognize();
            const words = alts.map(a => ED.norm(a).split(' '));
            const hit = words.some(ws => ws.includes(w.toLowerCase()));
            const conf = !hit && words.some(ws => ws.includes(other.toLowerCase()));
            if (hit) { ok++; res.className = 'feedback ok'; res.innerHTML = `🎉 Chuẩn rồi! Máy nghe được “<b>${esc(alts[0])}</b>”.`; }
            else { res.className = 'feedback bad'; res.innerHTML = conf ? `😅 Máy nghe thành “<b>${esc(other)}</b>”. Xem lại mẹo khẩu hình rồi thử lại nhé.` : `🤔 Máy nghe được “<b>${esc(alts[0] || '…')}</b>”. Thử nói chậm và rõ hơn.`; }
            nb.classList.remove('hidden');
          } catch (e) { res.className = 'feedback near'; res.textContent = ED.recErr(e); }
          mic.disabled = false; mic.textContent = '🎤 Nói lại';
        };
        speak(w);
      };
      next();
    };
    $$('.pron-seg .seg-btn').forEach(b => b.onclick = () => {
      ED.stopAll();
      $$('.pron-seg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
      (b.dataset.pm === 'say' ? sayMode : hear)();
    });
    hear();
  }

  // ======================================================================
  // ✈️ SẮP ĐI DU LỊCH
  // ======================================================================
  const TRIP_DEFAULT = ['airport', 'hotel', 'directions', 'transport', 'restaurant', 'money', 'clarify', 'emergency'];
  const daysLeft = d => Math.round((new Date(d + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 86400000);
  const tripTopics = tr => tr.topics.map(id => ED.byId[id]).filter(Boolean);
  const mustKnow = tr => tripTopics(tr).flatMap(t => t.phrases.slice(0, 4).map(p => ({ p, t })));
  const firstUndone = t => ['vocab', 'listen', 'speak', 'read', 'write'].find(sk => !ED.skillDone(t.id, sk));
  const SK_NAME = { vocab: '📚 Từ vựng', listen: '🎧 Nghe', speak: '🗣️ Nói', read: '📖 Đọc', write: '✍️ Viết' };
  function tripToday(tr) {
    const left = daysLeft(tr.date), ts = tripTopics(tr);
    const undone = ts.filter(t => ED.topicPct(t.id) < 1);
    const mk = mustKnow(tr), mkLeft = mk.filter(x => !(tr.done || {})[x.p.en]).length;
    if (left <= 1 || !undone.length) return { text: mkLeft ? `Ôn ${Math.min(mkLeft, 8)} câu phải thuộc & làm bài kiểm tra` : 'Làm bài kiểm tra trước chuyến đi', href: '#/trip' };
    const t = undone[0], sk = firstUndone(t);
    return { text: `${t.icon} ${t.name}: ${SK_NAME[sk]}`, href: `#/topic/${t.id}/${sk}` };
  }
  function tripCard() {
    const tr = S().trip;
    if (!tr || !tr.date) return '';
    const left = daysLeft(tr.date);
    if (left < -3) return '';
    const td = tripToday(tr);
    return `<a class="card trip-card" href="#/trip"><div class="srs-ic">✈️</div>
      <div class="srs-txt"><b>${left > 0 ? `Còn ${left} ngày nữa là đi${tr.dest ? ' ' + esc(tr.dest) : ''}!` : left === 0 ? 'Hôm nay lên đường! Chúc chuyến đi vui 🎉' : 'Chuyến đi thế nào? ✈️'}</b>
      <div class="muted small">${left >= 0 ? `Hôm nay: ${esc(td.text)}` : 'Bấm để xem lại câu phải thuộc hoặc tạo chuyến mới.'}</div></div>
      <span class="btn primary small">Xem lộ trình →</span></a>`;
  }
  function renderTripSetup() {
    const tr = S().trip || {};
    const sel = new Set(tr.topics || TRIP_DEFAULT);
    const travel = ED.TOPICS.filter(t => t.group === 'travel');
    const d0 = new Date(); d0.setDate(d0.getDate() + 30);
    app.innerHTML = head('✈️', tr.date ? 'Sửa chuyến đi' : 'Sắp đi du lịch', 'Nhập ngày đi và các tình huống bạn sẽ gặp – web sẽ chia lộ trình học mỗi ngày tới ngày bay.') + `
      <form class="card trip-form" id="tripForm">
        <div class="my-grid">
          <label class="time-lbl">📅 Ngày đi<input class="text-in" type="date" id="tDate" required min="${today()}" value="${tr.date || ymd(d0)}"></label>
          <label>📍 Đi đâu? <span class="muted small">(không bắt buộc)</span><input class="text-in" id="tDest" maxlength="40" placeholder="ví dụ: Singapore, Nhật Bản…" value="${esc(tr.dest || '')}"></label>
        </div>
        <p><b>Bạn sẽ gặp những tình huống nào?</b> <span class="muted small">(chạm để chọn / bỏ chọn)</span></p>
        <div class="trip-topics">${travel.map(t => `<label class="chip tchk"><input type="checkbox" value="${t.id}" ${sel.has(t.id) ? 'checked' : ''}> ${t.icon} ${esc(t.name)}</label>`).join('')}</div>
        <div class="row"><button class="btn primary" type="submit">💾 Lưu & xem lộ trình</button>${tr.date ? '<button class="btn danger small" type="button" id="tDel">🗑️ Xóa chuyến đi</button>' : ''}</div>
      </form>`;
    $('#tripForm').onsubmit = e => {
      e.preventDefault();
      const topics = $$('.tchk input:checked').map(x => x.value);
      if (!topics.length) { toast('Hãy chọn ít nhất 1 tình huống'); return; }
      S().trip = { date: $('#tDate').value, dest: $('#tDest').value.trim(), topics, done: tr.done || {}, best: tr.best || 0, t: Date.now() };
      save(); setTimeout(checkBadges, 600);
      location.hash = '#/trip';
      if (location.hash === '#/trip') renderTrip();
    };
    const del = $('#tDel');
    if (del) del.onclick = () => { if (confirm('Xóa chuyến đi này?')) { S().trip = null; save(); location.hash = '#/'; } };
  }
  function renderTrip(h) {
    const tr = S().trip;
    if (!tr || !tr.date || (h && h[1] === 'edit')) return renderTripSetup();
    tr.done = tr.done || {};
    const left = daysLeft(tr.date), ts = tripTopics(tr), mk = mustKnow(tr);
    const doneMk = mk.filter(x => tr.done[x.p.en]).length;
    const topicAvg = ts.reduce((a, t) => a + ED.topicPct(t.id), 0) / (ts.length || 1);
    const ready = Math.round((topicAvg * 0.6 + (doneMk / (mk.length || 1)) * 0.25 + Math.min(1, (tr.best || 0) / 80) * 0.15) * 100);
    const undone = ts.filter(t => ED.topicPct(t.id) < 1);
    const perDay = left > 1 ? Math.max(1, Math.ceil(undone.length / Math.max(1, left - 1))) : undone.length;
    const td = tripToday(tr);
    app.innerHTML = head('✈️', left > 0 ? `Còn ${left} ngày${tr.dest ? ' – ' + esc(tr.dest) : ''}` : left === 0 ? 'Hôm nay lên đường!' : `Chuyến đi${tr.dest ? ' ' + esc(tr.dest) : ''}`,
      `Ngày đi: ${ED.fmtDay(tr.date)}/${tr.date.slice(0, 4)} · <a href="#/trip/edit">✏️ Sửa</a>`) + `
      <section class="card trip-ready">
        <div class="goal-top"><span>🧳 Mức sẵn sàng</span><b>${ready}%</b></div>
        <div class="bar"><i style="width:${ready}%"></i></div>
        <p class="muted small">${ready >= 80 ? 'Bạn đã sẵn sàng! Trước ngày đi chỉ cần ôn lại câu phải thuộc.' : left > 1 ? `Để kịp, mỗi ngày nên học xong khoảng <b>${perDay}</b> chủ đề (mỗi chủ đề 5 kỹ năng) và ôn vài câu phải thuộc.` : 'Ưu tiên ôn câu phải thuộc và mở Sổ tay du lịch khi cần.'}</p>
        ${left >= 0 ? `<a class="btn primary" href="${td.href}">📌 Hôm nay: ${esc(td.text)} →</a>` : ''}
      </section>
      <div class="card"><h3>🗺️ Lộ trình theo chủ đề</h3>
        <div class="trip-list">${ts.map(t => {
          const sk = firstUndone(t), pct = Math.round(ED.topicPct(t.id) * 100);
          return `<a class="trip-row" href="#/topic/${t.id}/${sk || 'vocab'}"><span class="ic">${t.icon}</span><span class="nm">${esc(t.name)}<small>${sk ? 'Tiếp: ' + SK_NAME[sk] : '✅ Đã xong 5 kỹ năng'}</small></span>
            <span class="bar thin"><i style="width:${pct}%"></i></span><span class="pc">${pct}%</span></a>`;
        }).join('')}</div></div>
      <div class="card"><div class="card-head"><h3>⭐ Câu phải thuộc (${doneMk}/${mk.length})</h3><span class="muted small">${ED.hasSR ? 'Bấm 🎤 nói đạt ≥ 80% sẽ tự đánh dấu' : 'Chạm ☐ để đánh dấu đã thuộc'}</span></div>
        <div class="mk-list">${mk.map(({ p, t }, i) => `<div class="mk-row ${tr.done[p.en] ? 'done' : ''}" data-i="${i}">
          <button class="mk-chk" data-chk="${i}" aria-label="Đánh dấu đã thuộc">${tr.done[p.en] ? '✅' : '☐'}</button>
          <div class="mk-txt"><b>${esc(p.en)}</b><small>${t.icon} ${esc(p.vi)}</small><div class="mk-res" id="mkr${i}"></div></div>
          <button class="mini" data-say="${esc(p.en)}">🔊</button>${ED.hasSR ? `<button class="mini" data-mic="${i}">🎤</button>` : ''}</div>`).join('')}</div></div>
      <div class="card"><h3>📝 Kiểm tra trước chuyến đi</h3>
        <p class="muted small">15 câu trộn từ các tình huống bạn chọn: nghe, chọn câu đáp, điền từ… ${tr.best ? `Điểm cao nhất: <b>${tr.best}%</b>.` : ''} Đạt ≥ 80% là yên tâm!</p>
        <div id="tripQ"><button class="btn primary" id="tripTest">▶️ Bắt đầu kiểm tra</button></div></div>
      <div class="row center"><a class="btn" href="#/phrasebook">🔎 Mở Sổ tay du lịch</a><a class="btn" href="#/nums">🔢 Luyện nghe số & giá tiền</a></div>`;
    const mark = (i, v) => { const k = mk[i].p.en; if (v) tr.done[k] = true; else delete tr.done[k]; tr.t = Date.now(); save(); };
    $$('[data-chk]').forEach(b => b.onclick = () => { const i = +b.dataset.chk; mark(i, !tr.done[mk[i].p.en]); renderTrip(); });
    $$('[data-mic]').forEach(b => b.onclick = async () => {
      const i = +b.dataset.mic, p = mk[i].p, out = $('#mkr' + i);
      b.disabled = true; b.textContent = '👂';
      try {
        const r = ED.scoreSpeech(await ED.recognize(), p.en);
        out.innerHTML = `<span class="${r.score >= 80 ? 'ok-t' : 'bad-t'}">${r.score}%</span> · ${r.marked}`;
        if (r.score >= 80 && !tr.done[p.en]) { mark(i, true); ED.addXP(2); b.closest('.mk-row').classList.add('done'); $(`[data-chk="${i}"]`).textContent = '✅'; }
      } catch (e) { out.textContent = ED.recErr(e); }
      b.disabled = false; b.textContent = '🎤';
    });
    $('#tripTest').onclick = () => {
      const box = $('#tripQ'); box.classList.add('quiz-in');
      ED.runQuiz(box, () => ED.buildReview(ts, 'mix').concat(ED.buildReview(ts, 'talk').slice(0, 5)), (pct, after) => {
        const sc = Math.round(pct * 100);
        tr.best = Math.max(tr.best || 0, sc); tr.t = Date.now(); save();
        if (pct >= 0.5) ED.addXP(15, '✈️ Kiểm tra xong!');
        after.innerHTML = '<button class="btn" id="tripBack">↩️ Xem lộ trình</button>';
        $('#tripBack').onclick = () => renderTrip();
        setTimeout(checkBadges, 600);
      }, '📝 Kiểm tra trước chuyến đi');
    };
  }

  // ======================================================================
  // 📝 KIỂM TRA: theo chủ đề & trình độ đầu vào
  // ======================================================================
  function saveTest(key, pct) {
    const t = ensure().tests, sc = Math.round(pct * 100);
    t[key] = { best: Math.max((t[key] || {}).best || 0, sc), last: sc, date: today() }; save();
    setTimeout(checkBadges, 600);
  }
  ED.EXT.topicLinks.push(t => {
    const b = (ensure().tests['topic:' + t.id] || {}).best;
    return `<a class="chip tl-chip" href="#/test/${t.id}">📝 Kiểm tra chủ đề${b != null ? ` · ${b >= 80 ? '🏅' : ''}${b}%` : ''}</a>`;
  });
  function renderTopicTest(t) {
    app.innerHTML = head(t.icon, `Kiểm tra: ${esc(t.name)}`, '15 câu tổng hợp từ vựng, nghe, hội thoại, điền từ. Đạt ≥ 80% để nhận 🏅.', `#/topic/${t.id}`) + `<div class="card" id="tBox"></div>`;
    ED.runQuiz($('#tBox'), () => ED.buildReview([t], 'mix').concat(ED.buildReview([t], 'talk').slice(0, 5)), (pct, after) => {
      saveTest('topic:' + t.id, pct);
      if (pct >= 0.8) ED.addXP(20, '🏅 Đạt bài kiểm tra!'); else if (pct >= 0.5) ED.addXP(8);
      after.innerHTML = pct >= 0.8 ? `<a class="btn primary" href="#/">🏠 Trang chủ</a>` : `<a class="btn primary" href="#/topic/${t.id}/vocab">📚 Học lại chủ đề</a>`;
    }, `📝 ${esc(t.name)}`);
  }
  // Bài kiểm tra trình độ: 20 câu, dễ → khó
  function placementQs() {
    const all = ED.TOPICS.filter(t => t.vocab);
    const lv = n => all.flatMap(t => t.vocab.filter(w => (w.level || 1) === n).map(w => ({ w, t })));
    const vq = ({ w }, dir) => {
      const pool = shuffle(all.flatMap(t => t.vocab)).filter(x => x.vi !== w.vi && x.en !== w.en);
      return dir ? { type: 'mcq', prompt: '🎯 Từ này nghĩa là gì?', text: w.en, audio: w.en, options: shuffle([w.vi, ...pool.slice(0, 3).map(x => x.vi)]), correct: w.vi }
        : { type: 'mcq', prompt: 'Từ tiếng Anh nào có nghĩa là:', text: w.vi, options: shuffle([w.en, ...pool.slice(0, 3).map(x => x.en)]), correct: w.en };
    };
    const g = shuffle(ED.GRAMMAR.flatMap(x => x.quiz.map(q => ({ x, q }))));
    const gq = lvl => { const it = g.find(o => (o.x.level || 1) === lvl && !o.used) || g.find(o => !o.used); it.used = true; return { type: 'mcq', prompt: `📐 Ngữ pháp`, text: it.q.q, options: it.q.options, correct: it.q.options[it.q.a] }; };
    const travel = all.filter(t => t.group === 'travel');
    const talk = ED.buildReview(travel, 'talk').filter(q => q.type === 'mcq').slice(0, 3);
    const listen = ED.buildReview(travel, 'listen').filter(q => q.type === 'mcq').slice(0, 2);
    return [
      ...shuffle(lv(1)).slice(0, 4).map((x, i) => vq(x, i % 2 === 0)),
      gq(1), gq(1),
      ...shuffle(lv(2)).slice(0, 3).map((x, i) => vq(x, i % 2 === 1)),
      ...listen, gq(2),
      ...shuffle(lv(3)).slice(0, 3).map((x, i) => vq(x, i % 2 === 0)),
      ...talk, gq(2),
      ...shuffle(lv(4)).slice(0, 1).map(x => vq(x, true))
    ].slice(0, 20);
  }
  const LEVEL_RESULT = pct => pct < 0.4
    ? { lv: 'Mới bắt đầu (A0–A1)', icon: '🌱', advice: 'Bắt đầu từ 🔤 Bảng chữ cái → 👋 Chào hỏi → 🔢 Số & giờ. Mỗi ngày 1 kỹ năng là đủ. Nút “Học tiếp” trên trang chủ sẽ dẫn đường cho bạn.', href: '#/alphabet', go: '🔤 Bắt đầu với Bảng chữ cái' }
    : pct < 0.7
      ? { lv: 'Sơ cấp (A1–A2)', icon: '🌿', advice: 'Bạn đã có nền tảng. Học nhanh các chủ đề 🌱 Nền tảng (từ vựng cấp Cơ bản có thể lướt qua), rồi chuyển sang ✈️ Tiếng Anh du lịch. Xem thêm 📐 Ngữ pháp dễ hiểu.', href: '#/grammar', go: '📐 Xem Ngữ pháp dễ hiểu' }
      : { lv: 'Khá (A2–B1)', icon: '🌳', advice: 'Bạn có thể vào thẳng ✈️ Tiếng Anh du lịch, học cấp Nâng cao & Chuyên sâu, luyện 🗣️ Phát âm và 🔢 Nghe số để phản xạ nhanh hơn.', href: '#/topic/airport', go: '✈️ Vào chủ đề Sân bay' };
  function renderPlacement() {
    const pl = S().placement;
    app.innerHTML = head('📝', 'Kiểm tra trình độ', '20 câu, từ dễ đến khó (từ vựng, ngữ pháp, nghe, hội thoại). Khoảng 5 phút. Không biết thì cứ chọn đại – đừng lo!') + `
      ${pl ? `<div class="card"><b>Lần trước (${ED.fmtDay(pl.date)}):</b> ${pl.pct}% – ${esc(pl.level)}</div>` : ''}
      <div class="card" id="plBox"><div class="center"><button class="btn primary" id="plGo">▶️ Bắt đầu kiểm tra</button></div></div>
      <div class="card"><h3>📚 Kiểm tra theo chủ đề</h3><p class="muted small">Mỗi chủ đề có bài kiểm tra 15 câu. Đạt ≥ 80% nhận 🏅.</p>
        <div class="test-list">${ED.TOPICS.map(t => { const b = (ensure().tests['topic:' + t.id] || {}).best; return `<a class="chip" href="#/test/${t.id}">${t.icon} ${esc(t.name)}${b != null ? ` · ${b >= 80 ? '🏅 ' : ''}${b}%` : ''}</a>`; }).join('')}</div></div>`;
    $('#plGo').onclick = () => ED.runQuiz($('#plBox'), placementQs, (pct, after) => {
      const r = LEVEL_RESULT(pct);
      S().placement = { date: today(), pct: Math.round(pct * 100), level: r.lv }; save();
      ED.addXP(10, '📝 Đã kiểm tra trình độ!');
      after.innerHTML = '';
      $('#plBox').insertAdjacentHTML('beforeend', `<div class="level-res"><div class="emoji">${r.icon}</div><h3>Trình độ ước tính: ${r.lv}</h3><p>${r.advice}</p><a class="btn primary" href="${r.href}">${r.go}</a></div>`);
    }, '📝 Kiểm tra trình độ');
  }

  // ======================================================================
  // 🏅 THÀNH TÍCH
  // ======================================================================
  const BADGES = [
    { id: 'streak3', icon: '🔥', name: 'Khởi động', desc: 'Học 3 ngày liên tiếp', v: s => [Math.max(s.bestStreak || 0, s.streak || 0), 3] },
    { id: 'streak7', icon: '🔥', name: 'Một tuần chăm chỉ', desc: 'Học 7 ngày liên tiếp', v: s => [Math.max(s.bestStreak || 0, s.streak || 0), 7] },
    { id: 'streak30', icon: '🌋', name: 'Bền bỉ', desc: 'Học 30 ngày liên tiếp', v: s => [Math.max(s.bestStreak || 0, s.streak || 0), 30] },
    { id: 'words50', icon: '📗', name: '50 từ', desc: 'Thuộc 50 từ', v: () => [knownCount(), 50] },
    { id: 'words150', icon: '📘', name: '150 từ', desc: 'Thuộc 150 từ', v: () => [knownCount(), 150] },
    { id: 'words300', icon: '📙', name: '300 từ', desc: 'Thuộc 300 từ', v: () => [knownCount(), 300] },
    { id: 'words600', icon: '📚', name: 'Kho từ vựng', desc: 'Thuộc 600 từ', v: () => [knownCount(), 600] },
    { id: 'topic1', icon: '🗺️', name: 'Chủ đề đầu tiên', desc: 'Xong cả 5 kỹ năng của 1 chủ đề', v: () => [ED.TOPICS.filter(t => ED.topicPct(t.id) === 1).length, 1] },
    { id: 'topic5', icon: '🧭', name: 'Nhà thám hiểm', desc: 'Xong 5 chủ đề', v: () => [ED.TOPICS.filter(t => ED.topicPct(t.id) === 1).length, 5] },
    { id: 'topicAll', icon: '🌏', name: 'Đi khắp thế giới', desc: 'Xong tất cả chủ đề', v: () => [ED.TOPICS.filter(t => ED.topicPct(t.id) === 1).length, ED.TOPICS.length] },
    { id: 'gram5', icon: '📐', name: 'Hiểu ngữ pháp', desc: 'Làm 5 bài ngữ pháp', v: s => [Object.keys(s.gram || {}).length, 5] },
    { id: 'gramAll', icon: '🎓', name: 'Ngữ pháp vững', desc: 'Làm hết các bài ngữ pháp', v: s => [Object.keys(s.gram || {}).length, ED.GRAMMAR.length] },
    { id: 'srs100', icon: '🧠', name: 'Trí nhớ dài lâu', desc: '100 từ trong lịch ôn tập', v: s => [Object.keys(s.srs || {}).length, 100] },
    { id: 'test1', icon: '🏅', name: 'Qua bài đầu tiên', desc: 'Đạt ≥ 80% một bài kiểm tra chủ đề', v: s => [Object.keys(s.tests || {}).filter(k => k.startsWith('topic:') && s.tests[k].best >= 80).length, 1] },
    { id: 'test5', icon: '🥇', name: 'Học trò giỏi', desc: 'Đạt ≥ 80% năm bài kiểm tra chủ đề', v: s => [Object.keys(s.tests || {}).filter(k => k.startsWith('topic:') && s.tests[k].best >= 80).length, 5] },
    { id: 'pron3', icon: '🗣️', name: 'Tai thính', desc: 'Đạt ≥ 80% bài nghe của 3 nhóm phát âm', v: s => [Object.keys(s.tests || {}).filter(k => k.startsWith('pron:') && s.tests[k].best >= 80).length, 3] },
    { id: 'num', icon: '🔢', name: 'Nghe số siêu', desc: 'Đạt ≥ 80% bài nghe số', v: s => [((s.tests || {}).num || {}).best >= 80 ? 1 : 0, 1] },
    { id: 'goal7', icon: '🎯', name: 'Giữ lời hứa', desc: 'Đạt mục tiêu ngày 7 lần', v: s => [Object.values(s.days || {}).filter(x => x >= (s.goal || 50)).length, 7] },
    { id: 'xp1000', icon: '⭐', name: '1000 XP', desc: 'Đạt 1000 điểm kinh nghiệm', v: s => [s.xp || 0, 1000] },
    { id: 'xp5000', icon: '🌟', name: '5000 XP', desc: 'Đạt 5000 điểm kinh nghiệm', v: s => [s.xp || 0, 5000] },
    { id: 'trip', icon: '✈️', name: 'Sẵn sàng lên đường', desc: 'Đạt ≥ 80% bài kiểm tra trước chuyến đi', v: s => [s.trip && s.trip.best >= 80 ? 1 : 0, 1] },
    { id: 'mine10', icon: '📒', name: 'Sổ tay chăm chỉ', desc: 'Tự ghi 10 từ vào sổ', v: s => [Object.values(s.mine || {}).filter(x => !x.del).length, 10] }
  ];
  const earned = b => { const [c, n] = b.v(ensure()); return c >= n; };
  function checkBadges() {
    const s = ensure(), got = new Set(s.badges);
    const fresh = BADGES.filter(b => !got.has(b.id) && earned(b));
    if (!fresh.length) return;
    fresh.forEach(b => s.badges.push(b.id)); save();
    toast(`🏅 Thành tích mới: ${fresh[0].icon} ${fresh[0].name}${fresh.length > 1 ? ` (+${fresh.length - 1})` : ''}`, 3200);
  }
  function renderBadges() {
    const s = ensure();
    const n = BADGES.filter(earned).length;
    app.innerHTML = head('🏅', 'Thành tích', `Đã đạt ${n}/${BADGES.length} huy hiệu`) + `
      <div class="badge-grid">${BADGES.map(b => {
        const [c, t] = b.v(s), ok = c >= t;
        return `<div class="badge ${ok ? 'on' : ''}"><div class="b-ic">${b.icon}</div><b>${b.name}</b><small>${b.desc}</small>
          ${ok ? '<span class="b-ok">✓ Đã đạt</span>' : `<div class="bar thin"><i style="width:${Math.min(100, c / t * 100)}%"></i></div><small class="b-prog">${Math.min(c, t)}/${t}</small>`}</div>`;
      }).join('')}</div>`;
  }

  // ======================================================================
  // 📊 THỐNG KÊ
  // ======================================================================
  function renderStats() {
    const s = ensure();
    const days = [];
    for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(ymd(d)); }
    const xs = days.map(d => s.days[d] || 0), max = Math.max(s.goal || 50, ...xs);
    const studied = Object.values(s.days).filter(x => x > 0).length;
    const week = xs.slice(7).reduce((a, b) => a + b, 0), prevWeek = xs.slice(0, 7).reduce((a, b) => a + b, 0);
    const hard = Object.keys(s.srs).filter(en => ED.WORDS[en] && ((s.srs[en].lapses || 0) >= 1 || s.half[en]))
      .sort((a, b) => (s.srs[b].lapses || 0) - (s.srs[a].lapses || 0)).slice(0, 40);
    const wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const tile = (v, l) => `<div class="st-tile"><b>${v}</b><span>${l}</span></div>`;
    app.innerHTML = head('📊', 'Thống kê học tập', '') + `
      <div class="st-tiles">${tile(s.xp, '⭐ Tổng XP')}${tile(ED.S.streak || 0, '🔥 Chuỗi hiện tại')}${tile(Math.max(s.bestStreak || 0, s.streak || 0), '🏆 Chuỗi dài nhất')}
        ${tile(knownCount(), '📚 Từ đã thuộc')}${tile(Object.keys(s.srs).length, '🧠 Từ trong lịch ôn')}${tile(studied, '📅 Số ngày đã học')}</div>
      <div class="card"><div class="card-head"><h3>XP 14 ngày gần đây</h3><span class="muted small">Tuần này: <b>${week}</b> XP${prevWeek ? ` · tuần trước: ${prevWeek}` : ''}</span></div>
        <div class="chart" role="img" aria-label="Biểu đồ cột XP mỗi ngày trong 14 ngày gần đây">
          <div class="ch-goal" style="bottom:${(s.goal || 50) / max * 100}%"><span>Mục tiêu ${s.goal || 50}</span></div>
          ${days.map((d, i) => { const dt = new Date(d + 'T00:00:00'); return `<div class="ch-col" tabindex="0" data-tip="${wd[dt.getDay()]} ${ED.fmtDay(d)}: ${xs[i]} XP">
            <div class="ch-bar${xs[i] >= (s.goal || 50) ? ' hit' : ''}" style="height:${xs[i] / max * 100}%"></div></div>`; }).join('')}
        </div>
        <div class="ch-x">${days.map((d, i) => `<span>${i % 2 === 1 || i === 13 ? (i === 13 ? 'Nay' : ED.fmtDay(d).slice(0, 2)) : ''}</span>`).join('')}</div>
        <details class="small"><summary>Xem dạng bảng</summary><table class="vlist">${days.slice().reverse().map((d, i) => `<tr><td>${ED.fmtDay(d)}</td><td style="text-align:right">${xs[13 - i]} XP</td></tr>`).join('')}</table></details>
        <p class="muted small">Ghi nhận từ khi có tính năng này; những ngày trước đó chưa có số liệu.</p>
      </div>
      ${(ED.EXT.stats || []).map(f => { try { return f(s) || ''; } catch (e) { return ''; } }).join('')}
      <div class="card"><h3>🗺️ Tiến độ từng chủ đề</h3><div class="trip-list">${ED.TOPICS.map(t => {
        const k = t.vocab.filter(w => s.known[w.en]).length, pct = Math.round(ED.topicPct(t.id) * 100);
        return `<a class="trip-row" href="#/topic/${t.id}"><span class="ic">${t.icon}</span><span class="nm">${esc(t.name)}<small>📚 ${k}/${t.vocab.length} từ · ${pct}% kỹ năng</small></span><span class="bar thin"><i style="width:${pct}%"></i></span><span class="pc">${pct}%</span></a>`;
      }).join('')}</div></div>
      <div class="card"><div class="card-head"><h3>😵 Từ hay quên (${hard.length})</h3>${hard.length >= 4 ? '<button class="btn small primary" id="hardQ">⚡ Ôn riêng các từ này</button>' : ''}</div>
        ${hard.length ? `<div id="hardBox"></div><table class="vlist">${hard.map(en => { const { w } = ED.WORDS[en]; return `<tr><td><b>${esc(en)}</b><div class="ipa">${esc(w.ipa || '')}</div></td><td>${esc(w.vi)}</td><td class="small muted">${s.half[en] ? '🤔 mang máng' : `quên ${s.srs[en].lapses} lần`}</td><td><button class="mini" data-say="${esc(en)}">🔊</button></td></tr>`; }).join('')}</table>`
          : '<p class="muted">Chưa có từ nào bị quên. Tuyệt vời! 🎉</p>'}</div>`;
    // chú thích khi rê chuột / chạm vào cột
    const chart = $('.chart');
    let tip = null;
    const show = el => {
      if (!tip) { tip = document.createElement('div'); tip.className = 'ch-tip'; chart.appendChild(tip); }
      tip.textContent = el.dataset.tip; tip.style.left = (el.offsetLeft + el.offsetWidth / 2) + 'px'; tip.style.display = 'block';
      $$('.ch-col', chart).forEach(c => c.classList.toggle('on', c === el));
    };
    $$('.ch-col', chart).forEach(c => { c.addEventListener('mouseenter', () => show(c)); c.addEventListener('focus', () => show(c)); c.addEventListener('click', () => show(c)); });
    chart.addEventListener('mouseleave', () => { if (tip) tip.style.display = 'none'; $$('.ch-col', chart).forEach(c => c.classList.remove('on')); });
    const hq = $('#hardQ');
    if (hq) hq.onclick = () => {
      const box = $('#hardBox'); box.className = 'card inner-quiz';
      ED.runQuiz(box, () => shuffle(hard).slice(0, 10).map((en, i) => ED.srsQuestion(ED.WORDS[en].w, ED.WORDS[en].t, 'mix', i)), (pct, after) => {
        if (pct >= 0.5) ED.addXP(8, '😵 Ôn từ khó xong!'); after.innerHTML = '';
      }, '⚡ Ôn từ hay quên');
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  // ======================================================================
  // 🌙 GIAO DIỆN TỐI · ⏰ NHẮC HỌC MỖI NGÀY (trong ⚙️ Cài đặt)
  // ======================================================================
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    const t = (S().settings || {}).theme || 'light';
    const dark = t === 'dark' || (t === 'auto' && mq && mq.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = dark ? '#211a15' : '#8b5a2b';
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', applyTheme);
  ED.EXT.afterHome.push(applyTheme);
  function setupSettings() {
    const th = $('#themeSel');
    if (th) {
      const sync = () => { th.value = (S().settings || {}).theme || 'light'; };
      $('#openSettings').addEventListener('click', sync); sync();
      th.onchange = () => { S().settings.theme = th.value; save(); applyTheme(); };
    }
    const rt = $('#remTime');
    if (rt) {
      rt.value = (S().settings || {}).remind || '20:00';
      rt.onchange = () => { S().settings.remind = rt.value; save(); };
      const url = location.origin + location.pathname;
      const when = () => {
        const [h, m] = (rt.value || '20:00').split(':').map(Number);
        const d = new Date(); d.setHours(h, m, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
        const f = x => x.getFullYear() + pad2(x.getMonth() + 1) + pad2(x.getDate()) + 'T' + pad2(x.getHours()) + pad2(x.getMinutes()) + '00';
        const e = new Date(d.getTime() + 15 * 60000);
        return { s: f(d), e: f(e) };
      };
      $('#remIcs').onclick = () => {
        const w = when(), now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
        const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//English Daily//VI', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
          'UID:english-daily-reminder-' + Date.now() + '@english-daily', 'DTSTAMP:' + now, 'DTSTART:' + w.s, 'DTEND:' + w.e, 'RRULE:FREQ=DAILY',
          'SUMMARY:📚 Học tiếng Anh 15 phút – English Daily', 'DESCRIPTION:Mở English Daily: ' + url, 'URL:' + url,
          'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Đến giờ học tiếng Anh rồi!', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
        a.download = 'nhac-hoc-tieng-anh.ics'; document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
        toast('📅 Mở file vừa tải để thêm lịch nhắc mỗi ngày', 3000);
      };
      $('#remGcal').onclick = () => {
        const w = when();
        const q = new URLSearchParams({ action: 'TEMPLATE', text: '📚 Học tiếng Anh 15 phút – English Daily', dates: w.s + '/' + w.e, recur: 'RRULE:FREQ=DAILY', details: 'Mở English Daily: ' + url });
        window.open('https://calendar.google.com/calendar/render?' + q.toString(), '_blank', 'noopener');
      };
    }
  }

  // ======================================================================
  // 🧰 Trang chủ: thẻ chuyến đi + ô "Luyện thêm"
  // ======================================================================
  function toolParts() {
    ensure(); syncMine();
    const s = S(), n = BADGES.filter(earned).length;
    const mineN = MY.vocab.length;
    const practice = [
      ['#/nums', '🔢', 'Nghe số & giá tiền', 'Giá, giờ, số phòng, 13 hay 30', 'ear'],
      ...(ED.EXT.tools || []).map(f => { try { return f(); } catch (e) { return null; } }).filter(Boolean),
      ['#/pron', '🗣️', 'Phát âm chuẩn', 'Cặp âm người Việt hay nhầm', 'ear']
    ];
    // Chia ô luyện tập theo nhóm: nghe – phát âm, giao tiếp đời thực, đọc – chơi – sửa lỗi; nhóm 'prog' vào phần tiến độ
    const grp = g => practice.filter(x => (x[4] || 'life') === g);
    const tiles = [
      ['#/trip', '✈️', 'Sắp đi du lịch', s.trip && s.trip.date && daysLeft(s.trip.date) >= 0 ? `Còn ${daysLeft(s.trip.date)} ngày` : 'Lộ trình đếm ngược'],
      ['#/mywords', '📒', 'Sổ từ của tôi', mineN ? `${mineN} từ` : 'Tự ghi từ mới'],
      ['#/test', '📝', 'Kiểm tra', s.placement ? `Trình độ: ${s.placement.level.split(' (')[0]}` : 'Trình độ & chủ đề'],
      ['#/stats', '📊', 'Thống kê', `${knownCount()} từ đã thuộc`],
      ['#/badges', '🏅', 'Thành tích', `${n}/${BADGES.length} huy hiệu`],
      ...grp('prog')
    ];
    const grid = ts => `<div class="tool-grid">${ts.map(([h, i, t, d]) => `<a class="tool" href="${h}"><span class="tool-ic">${i}</span><b>${t}</b><small>${esc(d)}</small></a>`).join('')}</div>`;
    const sec = (t, ts) => ts.length ? `<h2 class="section-title">${t}</h2>${grid(ts)}` : '';
    return { sec, grp, tiles };
  }
  // 🏠 Hôm nay: thẻ chuyến đi (khi đã đặt ngày đi) · 🎯 Luyện tập: các ô luyện kỹ năng · 👤 Tôi: tiến độ & công cụ
  ED.EXT.home.push(() => tripCard());
  (ED.EXT.practiceMore || ED.EXT.home).push(() => { const p = toolParts(); return p.sec('🎧 Luyện nghe & phát âm', p.grp('ear')) + p.sec('💬 Giao tiếp & đời thực', p.grp('life')) + p.sec('📖 Đọc, chơi & sửa lỗi', p.grp('fun')); });
  (ED.EXT.me || ED.EXT.home).push(() => { const p = toolParts(); return p.sec('📈 Tiến độ & công cụ', p.tiles); });
  ED.EXT.afterHome.push(() => setTimeout(checkBadges, 800));

  // ---------------- Đăng ký trang ----------------
  Object.assign(ED.EXT.routes, {
    mywords: renderMyWords,
    nums: renderNums,
    pron: h => (pronById[h[1]] ? renderPron(pronById[h[1]]) : renderPronList()),
    trip: renderTrip,
    test: h => (h[1] && ED.byId[h[1]] ? renderTopicTest(ED.byId[h[1]]) : renderPlacement()),
    stats: renderStats,
    badges: renderBadges
  });
  // Cho js/more2.js dùng lại: câu hỏi nghe số, danh sách thành tích
  ED.numQ = () => NQ[pick(Object.keys(NQ))]();
  ED.BADGES = BADGES;
  // Lưu nhanh 1 từ vào sổ (dùng ở bảng chạm-từ): từ có sẵn trong bài thì chỉ đưa vào lịch ôn
  ED.addMine = (en, vi, ex) => {
    const s = ensure(); en = String(en || '').trim().replace(/\s+/g, ' ');
    if (!en) return false;
    const builtIn = ED.WORDS[en] && ED.WORDS[en].t !== MY;
    if (!builtIn) { if (!vi) return false; s.mine[en] = { en, vi, ex: ex || '', t: Date.now() }; syncMine(); }
    ED.srsAdd(en); save();
    setTimeout(checkBadges, 600);
    return builtIn ? 'lesson' : 'mine';
  };
  ensure(); syncMine(); applyTheme(); setupSettings();
});
