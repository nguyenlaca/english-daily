/* English Daily – Phần mở rộng (đợt 4): ý tưởng hay từ các web/app học tiếng Anh nổi tiếng
   🎙️ Nói đuổi – shadowing (ELSA, Speak Pro) · 🥁 Trọng âm từ (ELSA) · ✍️ Nghe chép chính tả (Daily Dictation, EnglishClub)
   💬 Chat tình huống (Duolingo Roleplay, MochiTalk) · 😎 Nói tự nhiên hơn · 🎁 Nhiệm vụ hằng ngày + ❄️ giữ chuỗi (Duolingo)
   ➕ Lưu từ / 🎬 xem từ trong video ở bảng chạm-từ (LingQ, YouGlish)
   Nạp sau more2.js, trước app.js. */
(window.EDX = window.EDX || []).push(function (ED) {
  const { $, $$, esc, shuffle, ymd, app, speak, toast } = ED;
  const S = () => ED.S;
  const save = () => ED.save();
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const today = () => ymd(new Date());
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const head = (icon, title, sub, back = '#/') => `<a class="back" href="${back}">← ${back === '#/' ? 'Trang chủ' : 'Quay lại'}</a>
    <div class="topic-title"><span class="big-icon">${icon}</span><div><h1>${title}</h1>${sub ? `<div class="muted">${sub}</div>` : ''}</div></div>`;
  function saveTest(k, pct) {
    const s = S(); if (!s.tests || typeof s.tests !== 'object') s.tests = {};
    const p = Math.round(pct * 100), cur = s.tests[k] || {};
    s.tests[k] = { best: Math.max(cur.best || 0, p), last: p, date: today() }; save();
  }
  const best = k => ((S().tests || {})[k] || {}).best;
  // báo cho âm báo đúng/sai & bộ đếm nhiệm vụ (giống khi trả lời câu hỏi thường)
  const hook = (ok, cls) => (ED.EXT.answer || []).forEach(f => { try { f(ok, cls); } catch (e) { /* ignore */ } });
  const alive = my => ED.runTokenNow() === my;

  // ---------------- Kho câu mẫu: lấy từ cụm câu & hội thoại của các chủ đề ----------------
  let _sents = null;
  function sents() {
    if (_sents) return _sents;
    const out = [], seen = new Set();
    const add = (en, vi, t) => {
      en = String(en || '').trim();
      if (!en || !vi || seen.has(en) || /\d/.test(en)) return; // bỏ câu có chữ số (khó chép, khó nói đuổi)
      seen.add(en);
      out.push({ en, vi, tid: t.id, n: en.split(/\s+/).length });
    };
    ED.TOPICS.forEach(t => {
      (t.phrases || []).forEach(p => add(p.en, p.vi, t));
      (t.dialogue || []).forEach(d => add(d.en, d.vi, t));
    });
    return (_sents = out);
  }
  const LENS = [
    { id: 'short', icon: '🌱', name: 'Câu ngắn', sub: 'tối đa 6 từ', f: s => s.n <= 6 },
    { id: 'mid', icon: '🌿', name: 'Câu vừa', sub: '7–10 từ', f: s => s.n >= 7 && s.n <= 10 },
    { id: 'long', icon: '🌳', name: 'Câu dài', sub: 'từ 11 từ', f: s => s.n >= 11 }
  ];
  function pool(tid, len) {
    const L = LENS.find(x => x.id === len) || LENS[0];
    const p = sents().filter(s => !tid || s.tid === tid);
    const q = p.filter(L.f);
    return q.length >= 4 ? q : p; // chủ đề có ít câu đúng độ dài thì lấy cả chủ đề
  }
  const topicSel = (id, cur) => `<select class="sel" id="${id}"><option value="">🎲 Tất cả chủ đề</option>${ED.TOPICS.filter(t => t.id !== 'mine')
    .map(t => `<option value="${t.id}"${t.id === cur ? ' selected' : ''}>${t.icon} ${esc(t.name)}</option>`).join('')}</select>`;
  const lenSel = (id, cur) => `<select class="sel" id="${id}">${LENS.map(L => `<option value="${L.id}"${L.id === cur ? ' selected' : ''}>${L.icon} ${L.name} (${L.sub})</option>`).join('')}</select>`;

  // ======================================================================
  // 🎙️ NÓI ĐUỔI (SHADOWING): nghe mẫu → nói theo ngay → ghi âm & so sánh
  // ======================================================================
  const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let micStream = null, recorder = null, recTimer = null, myUrl = null, player = null;
  function releaseMic() {
    clearTimeout(recTimer);
    try { if (recorder && recorder.state !== 'inactive') recorder.stop(); } catch (e) { /* ignore */ }
    if (micStream) micStream.getTracks().forEach(t => t.stop());
    micStream = null; recorder = null;
  }
  function stopPlayer() { if (player) { try { player.pause(); } catch (e) { /* ignore */ } player = null; } }
  window.addEventListener('hashchange', () => { releaseMic(); stopPlayer(); });
  const stopRec = () => { try { if (recorder && recorder.state !== 'inactive') recorder.stop(); } catch (e) { /* ignore */ } };
  async function record(maxMs) {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/aac'];
    const mt = MediaRecorder.isTypeSupported ? (types.find(t => MediaRecorder.isTypeSupported(t)) || '') : '';
    const r = new MediaRecorder(micStream, mt ? { mimeType: mt } : undefined); recorder = r;
    const chunks = [];
    r.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    return new Promise((resolve, reject) => {
      r.onstop = () => {
        clearTimeout(recTimer); recorder = null;
        // tắt micro ngay sau khi ghi để iPhone phát lại tiếng ở loa ngoài, to và rõ
        if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
        if (!chunks.length) return reject('empty');
        if (myUrl) URL.revokeObjectURL(myUrl);
        myUrl = URL.createObjectURL(new Blob(chunks, { type: r.mimeType || mt || 'audio/webm' }));
        resolve(myUrl);
      };
      r.onerror = e => reject((e && e.error) || 'rec');
      r.start();
      recTimer = setTimeout(stopRec, maxMs);
    });
  }
  function playUrl(url, el) {
    return new Promise(resolve => {
      if (player && player !== el) stopPlayer();
      const a = el || new Audio(url); player = a;
      a.muted = false; try { a.currentTime = 0; } catch (e) { /* ignore */ }
      a.onended = a.onerror = () => resolve();
      const p = a.play(); if (p && p.catch) p.catch(() => resolve());
    });
  }
  // iPhone chỉ cho phát âm thanh khi vừa bấm nút: “mồi” trình phát ngay trong lúc bấm (tắt tiếng), phát thật sau
  function primeAudio(url) {
    const a = new Audio(url); a.muted = true;
    const p = a.play();
    if (p && p.then) p.then(() => { if (a.muted) a.pause(); }).catch(() => { /* ignore */ });
    return a;
  }
  const recErr = e => {
    const n = (e && (e.name || e)) + '';
    if (/NotAllowed|Security|denied/i.test(n)) return '🎤 Bạn chưa cho phép dùng micro. Hãy bấm vào biểu tượng 🔒/ⓘ cạnh địa chỉ web → cho phép Micro rồi thử lại.';
    if (/NotFound/i.test(n)) return '🎤 Không tìm thấy micro trên thiết bị này.';
    return '🎤 Chưa ghi âm được, thử lại nhé.';
  };
  function shCount() {
    const s = S(); s.sh = s.sh || { n: 0 }; s.sh.n = (s.sh.n || 0) + 1;
    bump('shadow', 1);
  }
  const SH_MODES = [
    { id: 'rec', icon: '🎙️', name: 'Từng câu', sub: 'nghe → ghi âm → so sánh' },
    { id: 'auto', icon: '🔁', name: 'Nghe – nói liên tục', sub: 'rảnh tay, như đi bộ, nấu ăn' }
  ];
  function renderShadow() {
    let mode = sessionStorage.getItem('shMode') || 'rec';
    let tid = sessionStorage.getItem('shTid') || '', len = sessionStorage.getItem('shLen') || 'short';
    app.innerHTML = head('🎙️', 'Nói đuổi (Shadowing)', 'Nghe người bản xứ → nói theo ngay, bắt chước cả nhịp điệu và ngữ điệu → ghi âm giọng mình để so với giọng mẫu.') + `
      <details class="card how-card"><summary><b>📘 Nói đuổi là gì? Luyện thế nào cho hiệu quả?</b></summary>
        <ol class="how-list">
          <li><b>Nghe mẫu 1–2 lần</b>: để ý chỗ nhấn mạnh, chỗ lên/xuống giọng, chỗ các từ nối vào nhau.</li>
          <li><b>Nói theo ngay</b>, cố bắt chước y hệt – như diễn viên lồng tiếng, kể cả cảm xúc. Không cần hiểu hết từng từ.</li>
          <li><b>Ghi âm rồi bấm “🔁 Mẫu → tôi”</b> để nghe giọng mẫu và giọng mình liền nhau: chỗ nào khác sẽ lộ ra ngay.</li>
          <li>Mỗi ngày <b>5–10 phút</b> với vài câu quen thuộc hiệu quả hơn 1 tiếng với câu lạ. Quen rồi thì bấm <b>🙈 Ẩn chữ</b> để chỉ nghe mà nói.</li>
        </ol></details>
      <div class="rv-modes sh-modes">${SH_MODES.map(m => `<button class="rv-mode" data-m="${m.id}"><span class="rv-ic">${m.icon}</span><b>${m.name}</b><small>${m.sub}</small></button>`).join('')}</div>
      <div class="filter-row">${topicSel('shTid', tid)}${lenSel('shLen', len)}</div>
      <div class="card" id="shBox"></div>`;
    const start = () => {
      ED.stopAll(); releaseMic(); stopPlayer();
      $$('.sh-modes .rv-mode').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const list = shuffle(pool(tid, len)).slice(0, mode === 'auto' ? 10 : 6);
      (mode === 'auto' ? shadowAuto : shadowRec)($('#shBox'), list);
    };
    $$('.sh-modes .rv-mode').forEach(b => b.onclick = () => { mode = b.dataset.m; sessionStorage.setItem('shMode', mode); start(); });
    $('#shTid').onchange = e => { tid = e.target.value; sessionStorage.setItem('shTid', tid); start(); };
    $('#shLen').onchange = e => { len = e.target.value; sessionStorage.setItem('shLen', len); start(); };
    start();
  }
  function shadowRec(box, list) {
    let i = 0, done = 0, hide = false;
    const rates = [];
    const next = () => {
      if (i >= list.length) return finish();
      const s = list[i], words = s.en.split(/\s+/).length;
      let counted = false, recording = false;
      box.innerHTML = `
        <div class="q-top"><span class="muted small">Câu ${i + 1}/${list.length}</span><div class="bar thin"><i style="width:${i / list.length * 100}%"></i></div><span class="small">🎙️ ${done}</span></div>
        <div class="sh-sent${hide ? ' blur' : ''}" id="shSent">${ED.tapWords(s.en)}</div>
        <div class="sh-vi muted">${esc(s.vi)}</div>
        <div class="row center"><button class="btn" id="shPlay">🔊 Nghe mẫu</button><button class="btn" id="shSlow">🐢 Chậm</button><button class="btn" id="shHide">${hide ? '👀 Hiện chữ' : '🙈 Ẩn chữ'}</button></div>
        <div class="sh-rec">
          ${canRec ? `<button class="btn primary sh-mic" id="shRec">🔴 Nghe & ghi âm giọng tôi</button>
            <div class="sh-meter hidden" id="shMeter"><span class="rec-dot"></span><span id="shMtxt">Đang nghe mẫu…</span><div class="bar thin"><i id="shMbar"></i></div></div>
            <div class="row center hidden" id="shBack"><button class="btn" id="shMine">▶️ Giọng tôi</button><button class="btn" id="shCmp">🔁 Mẫu → tôi</button><button class="btn" id="shAgain">🔴 Ghi lại</button></div>`
          : `<p class="muted small center">Trình duyệt này chưa cho ghi âm. Hãy nghe rồi nói theo thật to${ED.hasSR ? ', sau đó bấm 🎤 để máy chấm' : ''}.</p>`}
          ${ED.hasSR ? '<div class="row center"><button class="btn" id="shScore">🎤 Máy chấm phát âm</button></div>' : ''}
        </div>
        <div id="shRes" class="feedback"></div>
        <div class="sh-self${canRec ? ' hidden' : ''}" id="shSelf"><span>Giọng bạn đã giống mẫu chưa?</span>
          <div class="row center"><button class="btn small" data-r="1">😕 Chưa giống</button><button class="btn small" data-r="2">🙂 Khá giống</button><button class="btn small" data-r="3">😎 Rất giống</button></div></div>
        <div class="row end"><button class="btn small" id="shSkip">Bỏ qua câu này</button></div>`;
      const mark = () => { if (!counted) { counted = true; done++; shCount(); ED.addXP(2); } };
      $('#shPlay').onclick = () => { stopPlayer(); speak(s.en); };
      $('#shSlow').onclick = () => { stopPlayer(); speak(s.en, { slow: true }); };
      $('#shHide').onclick = () => { hide = !hide; $('#shSent').classList.toggle('blur', hide); $('#shHide').textContent = hide ? '👀 Hiện chữ' : '🙈 Ẩn chữ'; };
      $('#shSkip').onclick = () => { ED.stopAll(); releaseMic(); stopPlayer(); i++; next(); };
      $$('#shSelf [data-r]').forEach(b => b.onclick = () => {
        const r = +b.dataset.r;
        if (r === 1) {
          const res = $('#shRes'); res.className = 'feedback near';
          res.innerHTML = '💪 Không sao! Bấm <b>🐢 Chậm</b> nghe kỹ từng chỗ nối âm, rồi ghi âm lại. Thường đến lần thứ 3–4 là giống hơn hẳn.';
          return;
        }
        rates.push(r); mark(); i++; next();
      });
      if (canRec) {
        const meter = $('#shMeter'), mtxt = $('#shMtxt'), mbar = $('#shMbar');
        const go = async () => {
          if (recording) { stopRec(); return; }
          ED.stopAll(); stopPlayer();
          const my = ED.runTokenNow();
          $('#shBack').classList.add('hidden'); meter.classList.remove('hidden'); meter.classList.remove('on');
          mtxt.textContent = '🎧 Nghe mẫu…'; mbar.style.transition = 'none'; mbar.style.width = '0%';
          $('#shRec').disabled = true;
          await speak(s.en);
          if (!alive(my)) return;
          const ms = Math.max(2600, words * 520 + 1600);
          recording = true;
          $('#shRec').disabled = false; $('#shRec').textContent = '⏹ Dừng ghi';
          meter.classList.add('on'); mtxt.textContent = '🗣️ Đến lượt bạn – nói theo ngay!';
          requestAnimationFrame(() => { mbar.style.transition = `width ${ms}ms linear`; mbar.style.width = '100%'; });
          try {
            const url = await record(ms);
            recording = false;
            if (!document.body.contains(meter)) return;
            meter.classList.add('hidden');
            $('#shRec').classList.add('hidden');
            $('#shBack').classList.remove('hidden'); $('#shSelf').classList.remove('hidden');
            mark();
            await playUrl(url);
          } catch (e) {
            recording = false;
            if (!document.body.contains(meter)) return;
            meter.classList.add('hidden');
            $('#shRec').disabled = false; $('#shRec').textContent = '🔴 Nghe & ghi âm giọng tôi';
            const res = $('#shRes'); res.className = 'feedback near'; res.textContent = recErr(e);
            $('#shSelf').classList.remove('hidden');
          }
        };
        $('#shRec').onclick = go;
        $('#shAgain').onclick = () => { $('#shBack').classList.add('hidden'); $('#shRec').classList.remove('hidden'); $('#shRec').textContent = '🔴 Nghe & ghi âm giọng tôi'; go(); };
        $('#shMine').onclick = () => { ED.stopAll(); if (myUrl) playUrl(myUrl); };
        $('#shCmp').onclick = async () => {
          ED.stopAll(); stopPlayer(); const my = ED.runTokenNow();
          const el = myUrl ? primeAudio(myUrl) : null;
          $('#shCmp').disabled = true;
          await speak(s.en); if (alive(my)) { await sleep(350); if (alive(my) && el) await playUrl(myUrl, el); }
          const b = $('#shCmp'); if (b) b.disabled = false;
        };
      }
      const sc = $('#shScore');
      if (sc) sc.onclick = async () => {
        if (recording) return;
        ED.stopAll(); stopPlayer(); releaseMic();
        sc.disabled = true; sc.textContent = '👂 Đang nghe…';
        const res = $('#shRes');
        try {
          const r = ED.scoreSpeech(await ED.recognize(), s.en);
          res.className = 'feedback'; res.innerHTML = ED.scoreHTML(r);
          hook(r.score >= 80, r.score >= 80 && r.score < 90 ? 'near' : '');
          mark(); $('#shSelf').classList.remove('hidden');
        } catch (e) { res.className = 'feedback near'; res.textContent = ED.recErr(e); }
        sc.disabled = false; sc.textContent = '🎤 Chấm lại';
      };
      setTimeout(() => { if (document.body.contains(box) && $('#shSent') && !recording) speak(s.en); }, 250);
    };
    const finish = () => {
      releaseMic(); stopPlayer();
      const good = rates.filter(r => r >= 2).length;
      box.innerHTML = `<div class="center"><div class="emoji">${done >= list.length * 0.7 ? '🏆' : '💪'}</div>
        <h3>Đã nói đuổi ${done}/${list.length} câu</h3>
        <p class="muted">${good ? `Bạn thấy ${good} câu đã giống mẫu. ` : ''}Tổng cộng bạn đã nói đuổi ${(S().sh || {}).n || 0} câu.</p>
        <div class="row center"><button class="btn" id="shRe">🔁 Luyện lại các câu này</button><button class="btn primary" id="shNew">🎲 Bộ câu mới</button></div></div>`;
      if (done >= Math.ceil(list.length / 2)) ED.addXP(5, '🎙️ Xong một lượt nói đuổi!');
      $('#shRe').onclick = () => shadowRec(box, list);
      $('#shNew').onclick = () => renderShadow();
    };
    next();
  }
  // Chế độ rảnh tay: máy đọc mỗi câu 2 lần, chừa khoảng lặng để nói theo
  function shadowAuto(box, list) {
    let hide = false, showVi = true;
    box.innerHTML = `
      <div class="q-top"><span class="muted small" id="saNum">Câu 1/${list.length}</span><div class="bar thin"><i id="saProg" style="width:0%"></i></div><span class="small" id="saDone">🎙️ 0</span></div>
      <div class="sh-sent" id="saSent">${ED.tapWords(list[0].en)}</div>
      <div class="sh-vi muted" id="saVi">${esc(list[0].vi)}</div>
      <div class="sh-phase" id="saPhase">Bấm ▶️ để bắt đầu. Máy đọc mỗi câu 2 lần; sau mỗi lần sẽ có khoảng lặng để bạn nói theo.</div>
      <div class="bar sh-gap"><i id="saBar"></i></div>
      <div class="row center"><button class="btn primary" id="saGo">▶️ Bắt đầu</button><button class="btn" id="saStop">⏸ Dừng</button>
        <button class="btn" id="saHide">🙈 Ẩn chữ</button><button class="btn" id="saVt">🇻🇳 Ẩn nghĩa</button></div>`;
    let at = 0, done = 0;
    const show = k => {
      const s = list[k];
      $('#saNum').textContent = `Câu ${k + 1}/${list.length}`; $('#saProg').style.width = (k / list.length * 100) + '%';
      $('#saSent').innerHTML = ED.tapWords(s.en); $('#saVi').textContent = s.vi;
    };
    const phase = t => { const p = $('#saPhase'); if (p) p.innerHTML = t; };
    const gapBar = async (ms, my) => {
      const b = $('#saBar'); if (!b) return;
      b.style.transition = 'none'; b.style.width = '100%';
      await sleep(30); b.style.transition = `width ${ms}ms linear`; b.style.width = '0%';
      const end = Date.now() + ms;
      while (Date.now() < end) { if (!alive(my)) return; await sleep(100); }
    };
    $('#saGo').onclick = async () => {
      ED.stopAll(); const my = ED.runTokenNow();
      $('#saGo').textContent = '▶️ Tiếp tục';
      for (let k = at; k < list.length; k++) {
        at = k; show(k);
        const s = list[k], gap = 900 + s.en.split(/\s+/).length * 480;
        for (let r = 0; r < 2; r++) {
          phase(`🎧 Nghe${r ? ' lại' : ''}…`); await speak(s.en); if (!alive(my)) return;
          phase('🗣️ <b>Nói theo!</b>'); await gapBar(gap, my); if (!alive(my)) return;
        }
        done++; $('#saDone').textContent = '🎙️ ' + done; shCount(); save();
      }
      at = 0;
      $('#saProg').style.width = '100%';
      phase(`🏆 Xong ${list.length} câu! Bấm ▶️ để nghe lại từ đầu hoặc đổi chủ đề ở trên.`);
      $('#saGo').textContent = '▶️ Nghe lại';
      ED.addXP(5, '🔁 Xong một lượt nghe – nói liên tục!');
    };
    $('#saStop').onclick = () => { ED.stopAll(); phase('⏸ Đã dừng. Bấm ▶️ Tiếp tục để nói tiếp từ câu này.'); };
    $('#saHide').onclick = () => { hide = !hide; $('#saSent').classList.toggle('blur', hide); $('#saHide').textContent = hide ? '👀 Hiện chữ' : '🙈 Ẩn chữ'; };
    $('#saVt').onclick = () => { showVi = !showVi; $('#saVi').classList.toggle('hidden', !showVi); $('#saVt').textContent = showVi ? '🇻🇳 Ẩn nghĩa' : '🇻🇳 Hiện nghĩa'; };
  }

  // ======================================================================
  // 🥁 TRỌNG ÂM TỪ: nghe và chọn âm tiết được nhấn mạnh
  // ======================================================================
  const STRESS_RULES = {
    n2: { t: 'Danh từ & tính từ 2 âm tiết thường nhấn âm ĐẦU.', ex: 'TICK-et, WA-ter, FA-mous' },
    comp: { t: 'Danh từ ghép (air + port, suit + case) thường nhấn phần ĐẦU.', ex: 'AIR-port, PASS-port, SUIT-case' },
    v2: { t: 'Động từ 2 âm tiết thường nhấn âm THỨ HAI.', ex: 'ar-RIVE, re-TURN, ex-PLAIN' },
    pre: { t: 'Tiền tố a-, be-, to-, de-, ex-, im-, in-, com-, con-, re- thường KHÔNG được nhấn – nhấn vào phần ngay sau.', ex: 'a-GAIN, to-DAY, ex-PEN-sive' },
    tion: { t: 'Đuôi -tion, -sion: nhấn âm ngay TRƯỚC đuôi.', ex: 'va-CA-tion, in-for-MA-tion' },
    ic: { t: 'Đuôi -ic: nhấn âm ngay TRƯỚC đuôi.', ex: 'fan-TAS-tic, al-LER-gic' },
    ian: { t: 'Đuôi -ian, -ean, -ious, -ity: nhấn âm ngay TRƯỚC đuôi.', ex: 'i-TAL-ian, de-LI-cious, se-CU-ri-ty' },
    teen: { t: 'Số đuôi -teen nhấn ĐUÔI, số đuôi -ty nhấn ĐẦU – nghe trọng âm là phân biệt được 13 với 30.', ex: 'thir-TEEN ↔ THIR-ty' },
    end: { t: 'Đuôi -ese, -eer, -oon, -oo tự nhận trọng âm.', ex: 'jap-a-NESE, en-gi-NEER, af-ter-NOON' },
    first: { t: 'Rất nhiều từ 3–4 âm tiết quen thuộc nhấn âm ĐẦU.', ex: 'HOS-pi-tal, RES-tau-rant, CAM-er-a' },
    memo: { t: 'Từ này không theo quy tắc chung – nên nhớ riêng.', ex: 'ho-TEL, po-LICE, mu-SE-um' }
  };
  // [âm tiết, vị trí âm được nhấn (từ 0), nghĩa, quy tắc]
  const STRESS = [
    ['tick|et', 0, 'vé', 'n2'], ['lug|gage', 0, 'hành lý', 'n2'], ['cus|toms', 0, 'hải quan', 'n2'], ['cof|fee', 0, 'cà phê', 'n2'],
    ['wa|ter', 0, 'nước', 'n2'], ['men|u', 0, 'thực đơn', 'n2'], ['wait|er', 0, 'người phục vụ bàn', 'n2'], ['toi|let', 0, 'nhà vệ sinh', 'n2'],
    ['is|land', 0, 'hòn đảo', 'n2'], ['moun|tain', 0, 'ngọn núi', 'n2'], ['tour|ist', 0, 'khách du lịch', 'n2'], ['fa|mous', 0, 'nổi tiếng', 'n2'],
    ['hap|py', 0, 'vui vẻ', 'n2'], ['tax|i', 0, 'tắc xi', 'n2'], ['des|ert', 0, 'sa mạc', 'n2'], ['sta|tion', 0, 'nhà ga', 'tion'],
    ['pass|port', 0, 'hộ chiếu', 'comp'], ['air|port', 0, 'sân bay', 'comp'], ['suit|case', 0, 'va li', 'comp'], ['break|fast', 0, 'bữa sáng', 'comp'],
    ['bed|room', 0, 'phòng ngủ', 'comp'], ['sea|food', 0, 'hải sản', 'comp'],
    ['ar|rive', 1, 'đến nơi', 'v2'], ['de|part', 1, 'khởi hành', 'v2'], ['re|serve', 1, 'đặt trước', 'v2'], ['re|turn', 1, 'quay lại, trả lại', 'v2'],
    ['re|peat', 1, 'nhắc lại', 'v2'], ['ex|plain', 1, 'giải thích', 'v2'], ['pre|fer', 1, 'thích hơn', 'v2'], ['re|lax', 1, 'thư giãn', 'v2'],
    ['for|get', 1, 'quên', 'v2'], ['de|cide', 1, 'quyết định', 'v2'], ['ex|cuse', 1, 'xin lỗi (Excuse me)', 'v2'],
    ['a|bout', 1, 'khoảng, về', 'pre'], ['a|gain', 1, 'lại, lần nữa', 'pre'], ['a|round', 1, 'xung quanh', 'pre'], ['be|hind', 1, 'phía sau', 'pre'],
    ['be|tween', 1, 'ở giữa', 'pre'], ['to|day', 1, 'hôm nay', 'pre'], ['to|night', 1, 'tối nay', 'pre'], ['to|mor|row', 1, 'ngày mai', 'pre'],
    ['a|part|ment', 1, 'căn hộ', 'pre'], ['de|par|ture', 1, 'sự khởi hành', 'pre'], ['ar|ri|val', 1, 'sự đến nơi', 'pre'], ['ex|pen|sive', 1, 'đắt', 'pre'],
    ['im|por|tant', 1, 'quan trọng', 'pre'], ['in|sur|ance', 1, 'bảo hiểm', 'pre'], ['com|pu|ter', 1, 'máy tính', 'pre'], ['con|ve|nient', 1, 'tiện lợi', 'pre'],
    ['ad|ven|ture', 1, 'chuyến phiêu lưu', 'pre'], ['e|mer|gen|cy', 1, 'trường hợp khẩn cấp', 'pre'], ['a|vail|a|ble', 1, 'còn trống, có sẵn', 'pre'],
    ['va|ca|tion', 1, 'kỳ nghỉ', 'tion'], ['di|rec|tion', 1, 'phương hướng', 'tion'], ['con|nec|tion', 1, 'chuyến nối, kết nối', 'tion'],
    ['at|trac|tion', 1, 'điểm tham quan', 'tion'], ['res|er|va|tion', 2, 'sự đặt chỗ', 'tion'], ['in|for|ma|tion', 2, 'thông tin', 'tion'],
    ['des|ti|na|tion', 2, 'điểm đến', 'tion'], ['im|mi|gra|tion', 2, 'nhập cảnh', 'tion'], ['trans|por|ta|tion', 2, 'phương tiện đi lại', 'tion'],
    ['fan|tas|tic', 1, 'tuyệt vời', 'ic'], ['al|ler|gic', 1, 'bị dị ứng', 'ic'], ['Pa|cif|ic', 1, 'Thái Bình Dương', 'ic'], ['e|lec|tric', 1, 'chạy bằng điện', 'ic'],
    ['de|li|cious', 1, 'ngon', 'ian'], ['se|cu|ri|ty', 1, 'an ninh', 'ian'], ['I|tal|ian', 1, 'người/tiếng Ý', 'ian'], ['Eu|ro|pe|an', 2, 'thuộc châu Âu', 'ian'],
    ['Ca|na|di|an', 1, 'người Canada', 'ian'],
    ['thir|teen', 1, 'mười ba (13)', 'teen'], ['thir|ty', 0, 'ba mươi (30)', 'teen'], ['four|teen', 1, 'mười bốn (14)', 'teen'], ['for|ty', 0, 'bốn mươi (40)', 'teen'],
    ['fif|teen', 1, 'mười lăm (15)', 'teen'], ['fif|ty', 0, 'năm mươi (50)', 'teen'], ['six|teen', 1, 'mười sáu (16)', 'teen'], ['six|ty', 0, 'sáu mươi (60)', 'teen'],
    ['eigh|teen', 1, 'mười tám (18)', 'teen'], ['eigh|ty', 0, 'tám mươi (80)', 'teen'], ['nine|teen', 1, 'mười chín (19)', 'teen'], ['nine|ty', 0, 'chín mươi (90)', 'teen'],
    ['Jap|a|nese', 2, 'người/tiếng Nhật', 'end'], ['Chi|nese', 1, 'người/tiếng Trung', 'end'], ['Viet|nam|ese', 2, 'người/tiếng Việt', 'end'],
    ['en|gi|neer', 2, 'kỹ sư', 'end'], ['vol|un|teer', 2, 'tình nguyện viên', 'end'], ['af|ter|noon', 2, 'buổi chiều', 'end'],
    ['bal|loon', 1, 'bóng bay', 'end'], ['sham|poo', 1, 'dầu gội', 'end'],
    ['hos|pi|tal', 0, 'bệnh viện', 'first'], ['res|tau|rant', 0, 'nhà hàng', 'first'], ['phar|ma|cy', 0, 'hiệu thuốc', 'first'], ['cam|er|a', 0, 'máy ảnh', 'first'],
    ['tel|e|phone', 0, 'điện thoại', 'first'], ['el|e|va|tor', 0, 'thang máy', 'first'], ['es|ca|la|tor', 0, 'thang cuốn', 'first'], ['hol|i|day', 0, 'kỳ nghỉ', 'first'],
    ['fes|ti|val', 0, 'lễ hội', 'first'], ['ham|bur|ger', 0, 'bánh hamburger', 'first'], ['med|i|cine', 0, 'thuốc', 'first'], ['am|bu|lance', 0, 'xe cấp cứu', 'first'],
    ['pas|sen|ger', 0, 'hành khách', 'first'], ['pop|u|lar', 0, 'được ưa chuộng', 'first'], ['beau|ti|ful', 0, 'đẹp', 'first'], ['yes|ter|day', 0, 'hôm qua', 'first'],
    ['Sat|ur|day', 0, 'thứ Bảy', 'first'], ['op|po|site', 0, 'đối diện', 'first'], ['in|ter|est|ing', 0, 'thú vị', 'first'], ['Can|a|da', 0, 'Canada', 'first'],
    ['Sin|ga|pore', 0, 'Singapore', 'first'], ['It|a|ly', 0, 'nước Ý', 'first'], ['pho|to|graph', 0, 'bức ảnh', 'first'],
    ['ho|tel', 1, 'khách sạn', 'memo'], ['po|lice', 1, 'cảnh sát', 'memo'], ['re|ceipt', 1, 'hóa đơn, biên lai', 'memo'], ['des|sert', 1, 'món tráng miệng', 'memo'],
    ['Ju|ly', 1, 'tháng Bảy', 'memo'], ['Ja|pan', 1, 'Nhật Bản', 'memo'], ['Ko|re|a', 1, 'Hàn Quốc', 'memo'], ['A|mer|i|ca', 1, 'nước Mỹ', 'memo'],
    ['mu|se|um', 1, 'bảo tàng', 'memo'], ['ba|na|na', 1, 'quả chuối', 'memo'], ['to|ma|to', 1, 'cà chua', 'memo'], ['um|brel|la', 1, 'cái ô', 'memo'],
    ['mos|qui|to', 1, 'con muỗi', 'memo'], ['spa|ghet|ti', 1, 'mì Ý', 'memo'], ['pho|tog|ra|pher', 1, 'nhiếp ảnh gia', 'memo'],
    ['Sep|tem|ber', 1, 'tháng Chín', 'memo'], ['Oc|to|ber', 1, 'tháng Mười', 'memo'], ['No|vem|ber', 1, 'tháng Mười Một', 'memo'], ['De|cem|ber', 1, 'tháng Mười Hai', 'memo']
  ].map(([sy, k, vi, rule]) => {
    const parts = sy.split('|');
    return { w: parts.join(''), parts, k, vi, rule };
  });
  // "ho-TEL": âm được nhấn viết HOA, còn lại viết thường
  const stressLabel = (parts, k) => parts.map((p, j) => j === k ? p.toUpperCase() : p.toLowerCase()).join('-');
  const sayW = w => `<button class="mini" data-say="${esc(w.w)}" title="Nghe">🔊</button>`;
  function stressQ(w) {
    w = w || pick(STRESS);
    const right = stressLabel(w.parts, w.k);
    return {
      type: 'mcq', audio: w.w,
      prompt: `🎧 Nghe từ <b>${esc(w.w)}</b> <span class="muted">(${esc(w.vi)})</span> – âm nào được nhấn mạnh?`,
      options: shuffle(w.parts.map((_, j) => stressLabel(w.parts, j))), correct: right,
      reveal: `<b>${esc(right)}</b> ${sayW(w)}<div class="small">💡 ${esc(STRESS_RULES[w.rule].t)}</div>`
    };
  }
  // Dạng đề quen thuộc: "Chọn từ có trọng âm khác các từ còn lại"
  function stressOddQ() {
    const two = STRESS.filter(x => x.parts.length === 2);
    const k = Math.random() < 0.5 ? 0 : 1;
    const same = shuffle(two.filter(x => x.k === k)).slice(0, 3), odd = pick(two.filter(x => x.k !== k));
    const all = shuffle([...same, odd]);
    return {
      type: 'mcq',
      prompt: '🔍 Chọn từ có trọng âm <b>KHÁC</b> 3 từ còn lại',
      options: all.map(x => x.w), correct: odd.w,
      reveal: `<div class="st-odd">${all.map(x => `<span class="${x === odd ? 'odd' : ''}">${esc(stressLabel(x.parts, x.k))} ${sayW(x)}</span>`).join('')}</div>
        <div class="small">💡 ${esc(odd.w)} nhấn âm ${odd.k === 0 ? 'đầu' : 'thứ hai'}, 3 từ kia nhấn âm ${k === 0 ? 'đầu' : 'thứ hai'}.</div>`
    };
  }
  function stressBuild() {
    const words = shuffle(STRESS).slice(0, 8);
    const qs = words.map(w => stressQ(w));
    for (let j = 0; j < 4; j++) qs.splice(2 + j * 3, 0, stressOddQ());
    return qs;
  }
  function renderStress() {
    const groups = Object.keys(STRESS_RULES);
    app.innerHTML = head('🥁', 'Trọng âm từ', 'Tiếng Việt mỗi tiếng đều rõ như nhau, còn tiếng Anh có một âm được nhấn: to hơn, dài hơn, cao hơn – các âm khác đọc lướt nhẹ. Nhấn sai chỗ, người bản xứ rất khó nghe ra từ bạn nói.') + `
      <details class="card how-card"><summary><b>📘 Mẹo đoán trọng âm</b> <span class="muted small">– chạm vào từ để nghe</span></summary>
        <div class="st-rules">${groups.map(g => {
          const ex = STRESS.filter(x => x.rule === g).slice(0, 4);
          return `<div class="st-rule"><div>📌 ${esc(STRESS_RULES[g].t)}</div><div class="st-ex">${ex.map(x => `<button class="chip" data-say="${esc(x.w)}">${esc(stressLabel(x.parts, x.k))}</button>`).join('')}</div></div>`;
        }).join('')}</div>
        <p class="muted small">Đây là quy tắc “thường gặp”, luôn có ngoại lệ – nghe nhiều là nhớ.</p></details>
      <div class="card" id="stBox"></div>`;
    ED.runQuiz($('#stBox'), stressBuild, (pct, after) => {
      saveTest('stress', pct);
      if (pct >= 0.5) ED.addXP(10, '🥁 Luyện trọng âm xong!');
      after.innerHTML = '';
    }, '🥁 Nghe & chọn trọng âm');
  }

  // ======================================================================
  // ✍️ NGHE CHÉP CHÍNH TẢ: nghe câu → gõ lại → so từng từ, tô màu chỗ sai
  // ======================================================================
  const CONTR = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "it's": 'it is', "that's": 'that is',
    "what's": 'what is', "where's": 'where is', "there's": 'there is', "here's": 'here is', "he's": 'he is', "she's": 'she is',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "won't": 'will not', "isn't": 'is not',
    "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "i'll": 'i will', "we'll": 'we will', "you'll": 'you will',
    "it'll": 'it will', "i'd": 'i would', "we'd": 'we would', "you'd": 'you would', "i've": 'i have', "we've": 'we have',
    "you've": 'you have', "let's": 'let us', "couldn't": 'could not', "wouldn't": 'would not', "shouldn't": 'should not', "haven't": 'have not'
  };
  const nw = w => w.toLowerCase().replace(/[’‘`´]/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '').replace(/^'+|'+$/g, '');
  const toks = str => String(str || '').split(/\s+/).map(raw => ({ raw, n: nw(raw) })).filter(t => t.n);
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const near = (a, b) => Math.max(a.length, b.length) >= 3 && lev(a, b) <= (Math.max(a.length, b.length) >= 6 ? 2 : 1);
  // Gõ "I am" cho "I'm" (hoặc ngược lại) vẫn tính là đúng
  function fixUser(T, U) {
    const tset = new Set(T.map(t => t.n)), out = [];
    for (let j = 0; j < U.length; j++) {
      const u = U[j], two = U[j + 1] ? u.n + ' ' + U[j + 1].n : '';
      const c = two && Object.keys(CONTR).find(k => CONTR[k] === two && tset.has(k));
      if (c) { out.push({ raw: u.raw + ' ' + U[j + 1].raw, n: c }); j++; continue; }
      if (CONTR[u.n] && !tset.has(u.n)) {
        const parts = CONTR[u.n].split(' ');
        if (parts.every(p => tset.has(p))) { parts.forEach((p, k) => out.push({ raw: k ? '' : u.raw, n: p, part: k > 0 })); continue; }
      }
      out.push(u);
    }
    return out;
  }
  function diffWords(target, typed) {
    const T = toks(target), U = fixUser(T, toks(typed)), n = T.length, m = U.length;
    // gõ thiếu dấu nháy (im, dont) trên điện thoại vẫn tính là đúng
    const cost = (a, b) => a.n === b.n || a.n.replace(/'/g, '') === b.n.replace(/'/g, '') ? 0 : near(a.n, b.n) ? 0.4 : 1;
    const D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      D[i][j] = Math.min(D[i - 1][j - 1] + cost(T[i - 1], U[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1);
    }
    const ops = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0) {
        const c = cost(T[i - 1], U[j - 1]);
        if (Math.abs(D[i][j] - (D[i - 1][j - 1] + c)) < 1e-9) {
          ops.push({ t: c === 0 ? 'ok' : c < 1 ? 'near' : 'bad', tw: T[i - 1], uw: U[j - 1] }); i--; j--; continue;
        }
      }
      if (i > 0 && Math.abs(D[i][j] - (D[i - 1][j] + 1)) < 1e-9) { ops.push({ t: 'miss', tw: T[i - 1] }); i--; continue; }
      ops.push({ t: 'extra', uw: U[j - 1] }); j--;
    }
    ops.reverse();
    const cnt = k => ops.filter(o => o.t === k).length;
    const extra = ops.filter(o => o.t === 'extra' && !o.uw.part).length;
    const score = n ? Math.max(0, Math.min(1, (cnt('ok') + 0.6 * cnt('near') - 0.25 * extra) / n)) : 0;
    const html = ops.map(o => {
      if (o.t === 'ok') return `<span class="dw ok">${esc(o.tw.raw)}</span>`;
      if (o.t === 'near') return `<span class="dw near" title="Bạn gõ: ${esc(o.uw.raw)}"><s>${esc(o.uw.raw)}</s> ${esc(o.tw.raw)}</span>`;
      if (o.t === 'bad') return `<span class="dw bad"><s>${esc(o.uw.raw)}</s> ${esc(o.tw.raw)}</span>`;
      if (o.t === 'miss') return `<span class="dw miss" title="Bạn bỏ sót từ này">${esc(o.tw.raw)}</span>`;
      return o.uw.raw ? `<span class="dw extra" title="Từ thừa"><s>${esc(o.uw.raw)}</s></span>` : '';
    }).join(' ');
    return { score, html, ok: cnt('ok'), near: cnt('near'), bad: cnt('bad'), miss: cnt('miss'), extra, n };
  }
  // Chia câu thành các cụm 2–4 từ (ngắt ở dấu câu) để nghe từng cụm
  function chunksOf(en) {
    const out = [];
    en.replace(/([,;:.?!])\s+/g, '$1|').split('|').forEach(p => {
      const w = p.trim().split(/\s+/).filter(Boolean); if (!w.length) return;
      const k = Math.ceil(w.length / 4), size = Math.ceil(w.length / k);
      for (let x = 0; x < w.length; x += size) out.push(w.slice(x, x + size).join(' '));
    });
    return out;
  }
  const hintOf = en => en.split(/\s+/).map(w => w.replace(/([A-Za-z])([A-Za-z'’]*)/, (m, a, b) => a + b.replace(/[A-Za-z]/g, '_'))).join(' ');
  function renderDictation() {
    let len = sessionStorage.getItem('dcLen') || 'short', tid = sessionStorage.getItem('dcTid') || '';
    if (!LENS.some(L => L.id === len)) len = 'short';
    app.innerHTML = head('✍️', 'Nghe chép chính tả', 'Nghe câu → gõ lại đúng từng chữ. Máy so từng từ và tô màu chỗ sai, giúp tai bắt được cả những từ nhỏ hay bị “nuốt” như a, the, to, of, can…') + `
      <div class="rv-modes dc-modes">${LENS.map(L => `<button class="rv-mode" data-l="${L.id}"><span class="rv-ic">${L.icon}</span><b>${L.name}</b><small>${L.sub}</small></button>`).join('')}</div>
      <div class="filter-row">${topicSel('dcTid', tid)}</div>
      <div class="card" id="dcBox"></div>
      <p class="muted small center">💡 Không cần viết hoa hay gõ dấu câu. Nghe bao nhiêu lần cũng được; bấm 🧩 để nghe từng cụm chậm rãi.</p>`;
    const start = () => {
      ED.stopAll();
      $$('.dc-modes .rv-mode').forEach(b => b.classList.toggle('on', b.dataset.l === len));
      dictRound($('#dcBox'), shuffle(pool(tid, len)).slice(0, 6));
    };
    $$('.dc-modes .rv-mode').forEach(b => b.onclick = () => { len = b.dataset.l; sessionStorage.setItem('dcLen', len); start(); });
    $('#dcTid').onchange = e => { tid = e.target.value; sessionStorage.setItem('dcTid', tid); start(); };
    start();
  }
  function dictRound(box, list) {
    let i = 0;
    const res = [];
    const draw = () => {
      if (i >= list.length) return finish();
      const s = list[i];
      let first = null;
      box.innerHTML = `
        <div class="q-top"><span class="muted small">Câu ${i + 1}/${list.length}</span><div class="bar thin"><i style="width:${i / list.length * 100}%"></i></div><span class="small">✍️ ${res.filter(r => r >= 0.8).length}</span></div>
        <p class="q-prompt center">🎧 Nghe rồi gõ lại câu tiếng Anh</p>
        <div class="row center"><button class="btn round big" id="dcP" title="Nghe">🔊</button><button class="btn" id="dcS">🐢 Chậm</button><button class="btn" id="dcC">🧩 Từng cụm</button></div>
        <textarea class="text-in dc-in" id="dcIn" rows="2" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Gõ câu bạn nghe được…"></textarea>
        <div class="dc-hint hidden" id="dcHint"></div>
        <div class="row"><button class="btn small" id="dcH">💡 Gợi ý chữ cái đầu</button><span class="grow"></span><button class="btn primary" id="dcChk">✅ Kiểm tra</button></div>
        <div id="dcRes"></div>
        <div class="row end"><button class="btn primary hidden" id="dcNext">${i + 1 < list.length ? 'Câu tiếp →' : 'Xem kết quả'}</button></div>`;
      const inp = $('#dcIn'), nb = $('#dcNext');
      $('#dcP').onclick = () => speak(s.en);
      $('#dcS').onclick = () => speak(s.en, { slow: true });
      $('#dcC').onclick = async () => {
        ED.stopAll(); const my = ED.runTokenNow();
        for (const c of chunksOf(s.en)) { await speak(c, { slow: true }); if (!alive(my)) return; await sleep(650); if (!alive(my)) return; }
      };
      $('#dcH').onclick = () => { const h = $('#dcHint'); h.textContent = hintOf(s.en); h.classList.remove('hidden'); };
      const check = () => {
        if (!inp.value.trim()) { toast('Hãy gõ câu bạn nghe được trước nhé'); inp.focus(); return; }
        const r = diffWords(s.en, inp.value), p = Math.round(r.score * 100);
        const cls = r.score >= 0.999 ? 'ok' : r.score >= 0.8 ? 'near' : 'bad';
        if (first == null) {
          first = r.score; res.push(r.score);
          hook(r.score >= 0.8, cls === 'near' ? 'near' : '');
          bump('dict', 1);
          if (r.score >= 0.8) ED.addXP(2); else save();
        }
        const msg = r.score >= 0.999 ? '🎉 Chính xác từng chữ!' : r.score >= 0.8 ? '👏 Gần đúng hết rồi!' : r.score >= 0.5 ? '👍 Nghe được hơn nửa câu' : '💪 Nghe lại vài lần nữa nhé';
        $('#dcRes').innerHTML = `<div class="feedback ${cls}">
          <div class="dc-score"><b>${p}%</b> ${msg}${first !== r.score ? ` <span class="small">(lần đầu: ${Math.round(first * 100)}%)</span>` : ''}</div>
          <div class="dc-diff">${r.html}</div>
          ${r.score < 0.999 ? `<div class="dc-legend small"><span class="dw ok">đúng</span><span class="dw near">sai chính tả</span><span class="dw bad">sai từ</span><span class="dw miss">bỏ sót</span><span class="dw extra"><s>thừa</s></span></div>` : ''}
          <div class="dc-full"><div class="dc-en">${ED.tapWords(s.en)}</div><div class="muted">${esc(s.vi)}</div><div class="row">${ED.sayBtns(s.en)}</div></div></div>`;
        $('#dcChk').textContent = '🔁 Sửa & kiểm tra lại';
        nb.classList.remove('hidden');
      };
      $('#dcChk').onclick = check;
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (first != null && !nb.classList.contains('hidden') && e.ctrlKey) nb.click(); else check(); }
      });
      nb.onclick = () => { i++; draw(); };
      setTimeout(() => { if (document.body.contains(inp)) { speak(s.en); if (matchMedia('(pointer:fine)').matches) inp.focus(); } }, 250);
    };
    const finish = () => {
      const avg = res.length ? res.reduce((a, b) => a + b, 0) / res.length : 0;
      saveTest('dict', avg);
      box.innerHTML = `<div class="center"><div class="emoji">${avg >= 0.8 ? '🏆' : avg >= 0.6 ? '👍' : '💪'}</div>
        <h3>Nghe chép đúng trung bình ${Math.round(avg * 100)}%</h3>
        <p class="muted">${avg >= 0.8 ? 'Tai bạn rất thính!' : 'Mẹo: nghe 🧩 từng cụm, để ý các từ nhỏ như a, the, to, of.'}</p></div>
        <div class="dc-sum">${list.map((s, k) => `<div class="dc-sum-row"><span class="dc-pct ${res[k] >= 0.8 ? 'hi' : 'lo'}">${Math.round((res[k] || 0) * 100)}%</span><span class="grow">${esc(s.en)}<br><small class="muted">${esc(s.vi)}</small></span><button class="mini" data-say="${esc(s.en)}">🔊</button></div>`).join('')}</div>
        <div class="row center"><button class="btn" id="dcRe">🔁 Chép lại các câu này</button><button class="btn primary" id="dcNew">🎲 Bộ câu mới</button></div>`;
      if (avg >= 0.6) ED.addXP(8, '✍️ Xong bài nghe chép!');
      $('#dcRe').onclick = () => dictRound(box, list);
      $('#dcNew').onclick = () => renderDictation();
    };
    draw();
  }

  // ======================================================================
  // 💬 CHAT TÌNH HUỐNG: nhắn tin với lễ tân, tài xế, người bán… chọn câu trả lời hay nhất
  // Mỗi lựa chọn: [câu, nghĩa, điểm (2 = tự nhiên, 1 = hiểu được nhưng chưa hay, 0 = sai), giải thích, phản ứng EN, phản ứng VI]
  // ======================================================================
  const CHATS = [
    {
      id: 'hotel', icon: '🏨', name: 'Nhận phòng khách sạn', who: ['👩‍💼', 'Lễ tân'], goal: 'Nhận phòng đã đặt, hỏi mật khẩu wifi.',
      turns: [
        { b: ['Good evening! Welcome to the Harbor Hotel. How can I help you?', 'Chào buổi tối! Chào mừng đến khách sạn Harbor. Tôi giúp gì được cho anh/chị?'], o: [
          ['Hi, I have a reservation under the name Nguyen.', 'Chào chị, tôi đã đặt phòng dưới tên Nguyen.', 2, 'Câu chuẩn khi nhận phòng: I have a reservation under the name + họ của bạn.'],
          ['Give me my room.', 'Đưa phòng cho tôi.', 1, 'Lễ tân vẫn hiểu, nhưng nghe như ra lệnh. Nên nói: I have a reservation…'],
          ["I'd like to book a table for two.", 'Tôi muốn đặt bàn cho hai người.', 0, 'Đây là câu đặt bàn ở nhà hàng, không phải nhận phòng.', "A table? Sorry, this is the hotel reception. Do you have a room reservation?", 'Đặt bàn ạ? Xin lỗi, đây là quầy lễ tân khách sạn. Anh/chị có đặt phòng không?']] },
        { b: ['Let me check… Yes, a double room for three nights. Could I see your passport, please?', 'Để tôi kiểm tra… Vâng, phòng đôi 3 đêm. Cho tôi xem hộ chiếu được không ạ?'], o: [
          ['Sure, here you go.', 'Vâng, đây ạ.', 2, 'Here you go / Here it is = “Đây ạ” khi đưa đồ cho ai đó.'],
          ['Yes. Take it.', 'Ừ. Cầm đi.', 1, 'Hơi cụt lủn. Here you go nghe tự nhiên và lịch sự hơn.'],
          ['No, thank you.', 'Không, cảm ơn.', 0, 'No, thank you là TỪ CHỐI. Bạn cần đưa hộ chiếu để nhận phòng!', "Um… I'm afraid I need to see your passport to check you in.", 'Ừm… tôi e là cần xem hộ chiếu mới làm thủ tục nhận phòng được ạ.']] },
        { b: ['Thank you. Your room is on the fifth floor. Is there anything else I can help you with?', 'Cảm ơn anh/chị. Phòng ở tầng năm. Tôi có thể giúp gì thêm không ạ?'], o: [
          ["What's the Wi-Fi password, please?", 'Mật khẩu wifi là gì vậy?', 2, "Hỏi mật khẩu wifi: What's the Wi-Fi password? – câu dùng mỗi ngày khi đi du lịch."],
          ['Wi-Fi?', 'Wifi?', 1, 'Người ta hiểu, nhưng nói đủ câu sẽ lịch sự hơn nhiều.'],
          ["I'm from Vietnam.", 'Tôi đến từ Việt Nam.', 0, 'Không liên quan đến câu hỏi “cần giúp gì thêm”.', 'Oh, nice! Sorry, did you need anything else for your stay?', 'Ồ, hay quá! Xin lỗi, anh/chị có cần gì thêm cho kỳ nghỉ không ạ?']] },
        { b: ["It's on the card with your key. Would you like some help with your luggage?", 'Mật khẩu ghi trên thẻ đi kèm chìa khóa. Anh/chị có cần giúp mang hành lý không?'], o: [
          ['No, thanks. I can manage.', 'Không cần đâu, cảm ơn. Tôi tự xoay xở được.', 2, 'I can manage = tôi tự lo được. Từ chối khéo và lịch sự.'],
          ['No.', 'Không.', 1, 'Đúng ý nhưng hơi lạnh lùng. Thêm thanks là khác hẳn.'],
          ["Yes, I'd like a window seat.", 'Có, tôi muốn ghế cạnh cửa sổ.', 0, 'Window seat là ghế cạnh cửa sổ trên máy bay/xe.', 'A window seat? Um, do you mean you would like help with your bags?', 'Ghế cạnh cửa sổ ạ? Ừm, ý anh/chị là cần giúp mang túi phải không?']] },
        { b: ['Alright. Enjoy your stay!', 'Vâng. Chúc anh/chị ở vui vẻ!'], o: [
          ['Thank you very much. Have a good night!', 'Cảm ơn nhiều. Chúc chị buổi tối vui vẻ!', 2, 'Cảm ơn và chúc lại – kết thúc rất lịch sự.'],
          ['OK.', 'Ừ.', 1, 'Nên đáp lại lời chúc bằng Thank you!'],
          ["You're welcome.", 'Không có gì.', 0, "You're welcome dùng để đáp lời CẢM ƠN, không phải đáp lời chúc.", 'Ha ha… thank you! Have a good night.', 'Ha ha… cảm ơn! Chúc buổi tối vui vẻ.']] }
      ]
    },
    {
      id: 'cafe', icon: '☕', name: 'Gọi đồ ở quán cà phê', who: ['🧑‍🍳', 'Nhân viên quán'], goal: 'Gọi một ly latte đá mang đi và thanh toán bằng thẻ.',
      turns: [
        { b: ['Hi there! What can I get for you?', 'Chào bạn! Bạn muốn dùng gì?'], o: [
          ['Can I get a large iced latte, please?', 'Cho tôi một ly latte đá cỡ lớn nhé.', 2, 'Can I get…, please? là cách gọi món rất tự nhiên ở quán.'],
          ['I want coffee.', 'Tôi muốn cà phê.', 1, 'Hiểu được nhưng chưa lịch sự và chưa rõ loại nào. Thử: Can I get a…, please?'],
          ["I'm just looking, thanks.", 'Tôi chỉ xem thôi, cảm ơn.', 0, 'Câu này dùng khi đi mua sắm, không dùng để gọi món.', "Oh, okay! Take your time. Let me know when you're ready.", 'Ồ, được! Bạn cứ từ từ. Sẵn sàng thì gọi mình nhé.']] },
        { b: ['Sure. Is that for here or to go?', 'Được ạ. Bạn dùng ở đây hay mang đi?'], o: [
          ['To go, please.', 'Mang đi nhé.', 2, 'To go = mang đi; For here = dùng tại quán.'],
          ['Go.', 'Đi.', 1, 'Chỉ nói Go nghe cụt và dễ hiểu lầm. Nói đủ: To go, please.'],
          ['Yes, please.', 'Vâng, làm ơn.', 0, 'Câu hỏi dạng “A hay B” thì không trả lời Yes/No – phải chọn một.', 'Sorry, is that for here or to go?', 'Xin lỗi, vậy là dùng ở đây hay mang đi ạ?']] },
        { b: ['Anything else? Our muffins are fresh today.', 'Bạn dùng thêm gì không? Bánh muffin hôm nay mới ra lò.'], o: [
          ["No, that's all, thanks.", 'Không, vậy thôi, cảm ơn.', 2, "That's all = vậy thôi – câu chốt khi gọi món."],
          ['Nothing.', 'Không gì.', 1, "Hơi cộc. Thêm that's all, thanks nghe dễ chịu hơn."],
          ["I'm fine, thank you. And you?", 'Tôi khỏe, cảm ơn. Còn bạn?', 0, 'Đây là câu đáp lời hỏi thăm sức khỏe, không phải trả lời gọi thêm món.', "Ha ha, I'm good, thanks! So… nothing else for you?", 'Ha ha, mình khỏe, cảm ơn! Vậy… bạn không dùng thêm gì nhé?']] },
        { b: ["Okay, that's five fifty. Cash or card?", 'Rồi, hết 5 đô 50. Tiền mặt hay thẻ?'], o: [
          ['Card, please. Can I tap?', 'Thẻ nhé. Tôi chạm thẻ được không?', 2, 'Can I tap? = Tôi chạm thẻ/điện thoại để trả được không? (thanh toán không tiếp xúc)'],
          ['Card.', 'Thẻ.', 1, 'Ổn, thêm please cho lịch sự.'],
          ["It's too expensive. Can you give me a discount?", 'Đắt quá. Giảm giá cho tôi được không?', 0, 'Quán cà phê bán theo giá niêm yết, không mặc cả.', 'Sorry, our prices are fixed. Cash or card?', 'Xin lỗi, giá ở đây cố định ạ. Tiền mặt hay thẻ?']] },
        { b: ['Sure, go ahead. Can I get a name for the order?', 'Được, bạn chạm đi. Cho mình xin tên để gọi khi xong món nhé?'], o: [
          ["It's Linh. L-I-N-H.", 'Tên tôi là Linh. L-I-N-H.', 2, 'Đánh vần tên giúp nhân viên ghi đúng lên ly – rất hữu ích với tên tiếng Việt.'],
          ['Linh.', 'Linh.', 1, 'Được, nhưng tên tiếng Việt nên đánh vần thêm cho chắc.'],
          ['Yes, you can.', 'Có, bạn được phép.', 0, 'Họ hỏi TÊN của bạn để gọi khi xong đồ, không phải xin phép.', 'Ha ha, thanks! But what is your name?', 'Ha ha, cảm ơn! Nhưng bạn tên gì vậy?']] },
        { b: ["Thanks, Linh! It'll be ready at the end of the counter.", 'Cảm ơn Linh! Đồ uống sẽ có ở cuối quầy nhé.'], o: [
          ['Great, thank you!', 'Tuyệt, cảm ơn!', 2, 'Ngắn gọn, vui vẻ.'],
          ['OK.', 'Ừ.', 1, 'Được, nhưng thêm thank you sẽ thân thiện hơn.'],
          ['Same to you!', 'Bạn cũng vậy nhé!', 0, 'Same to you dùng để đáp lại lời CHÚC (Have a nice day!), không hợp ở đây.', 'Um… okay! Your drink will be ready soon.', 'Ừm… vâng! Đồ uống của bạn sắp xong rồi.']] }
      ]
    },
    {
      id: 'taxi', icon: '🚕', name: 'Đi taxi', who: ['🧔', 'Tài xế'], goal: 'Nói điểm đến, hỏi giá trước và trả tiền.',
      turns: [
        { b: ['Hi! Where to?', 'Chào! Đi đâu đây?'], o: [
          ['To the Grand Palace Hotel, please.', 'Cho tôi tới khách sạn Grand Palace.', 2, 'To + địa điểm, please. Gọn và chuẩn.'],
          ['Grand Palace Hotel.', 'Khách sạn Grand Palace.', 1, 'Tài xế vẫn hiểu; thêm To… please nghe lịch sự hơn.'],
          ["I'm going to be fine.", 'Tôi sẽ ổn thôi.', 0, 'Không trả lời câu hỏi “đi đâu”.', 'Sorry? Where would you like to go?', 'Hả? Anh/chị muốn đi đâu?']] },
        { b: ['Sure. Do you have the address?', 'Được. Có địa chỉ không?'], o: [
          ['Yes, here it is on my phone.', 'Có, trên điện thoại tôi đây.', 2, 'Đưa địa chỉ bằng chữ là cách an toàn nhất để không đi nhầm.'],
          ['Yes.', 'Có.', 1, 'Họ cần XEM địa chỉ – hãy đưa ra và nói Here it is.'],
          ["It's thirty minutes.", 'Mất 30 phút.', 0, 'Họ hỏi địa chỉ, không hỏi thời gian.', 'Thirty minutes? I mean the address – the street name?', 'Ba mươi phút á? Ý tôi là địa chỉ – tên đường ấy?']] },
        { b: ["Got it. It's about twenty minutes with this traffic.", 'Rồi. Với kiểu kẹt xe này thì khoảng 20 phút.'], o: [
          ['How much will it be, roughly?', 'Khoảng bao nhiêu tiền vậy anh?', 2, 'roughly = khoảng chừng. Hỏi giá trước để khỏi bị “chém”.'],
          ['How much money you want?', 'Anh muốn bao nhiêu tiền?', 1, 'Sai ngữ pháp và nghe hơi gắt. Nên nói: How much will it be?'],
          ['Turn left, please.', 'Rẽ trái nhé.', 0, 'Chưa cần chỉ đường lúc này.', "Left? We're not there yet! Just relax, I'll get you there.", 'Rẽ trái á? Chưa tới đâu! Cứ thư giãn, tôi sẽ chở tới nơi.']] },
        { b: ["Around fifteen dollars. I'll use the meter.", 'Khoảng 15 đô. Tôi bật đồng hồ tính tiền.'], o: [
          ['Great, thanks. Could you turn on the air conditioning?', 'Tốt quá, cảm ơn. Anh bật điều hòa giúp tôi được không?', 2, 'Could you…? = Anh có thể… không? Cách nhờ vả lịch sự.'],
          ['Air con, on.', 'Điều hòa, bật.', 1, 'Tài xế hiểu, nhưng thêm Could you… please? lịch sự hơn nhiều.'],
          ['Keep the change.', 'Khỏi thối lại.', 0, 'Câu này nói lúc TRẢ TIỀN xong, cho tài xế giữ tiền thừa.', "Ha ha, we haven't even started yet!", 'Ha ha, mình còn chưa đi mà!']] },
        { b: ["Sure, no problem. … Okay, here we are! That's fourteen dollars.", 'Được thôi. … Rồi, tới nơi rồi! Hết 14 đô.'], o: [
          ["Here's fifteen. Keep the change.", 'Gửi anh 15. Khỏi thối lại nhé.', 2, 'Keep the change = khỏi thối tiền thừa (một kiểu tip nhẹ).'],
          ['Take it.', 'Cầm lấy.', 1, 'Nghe hơi cộc. Thử: Here you go!'],
          ['Where are we going?', 'Mình đang đi đâu vậy?', 0, 'Đã tới nơi rồi – giờ là lúc trả tiền.', "We're at your hotel! That's fourteen dollars, please.", 'Tới khách sạn của anh/chị rồi! Hết 14 đô ạ.']] },
        { b: ['Thank you! Have a nice day.', 'Cảm ơn! Chúc một ngày tốt lành.'], o: [
          ['You too. Bye!', 'Anh cũng vậy nhé. Tạm biệt!', 2, 'You too = Bạn cũng vậy nhé – cách đáp lời chúc tự nhiên nhất.'],
          ['Thanks.', 'Cảm ơn.', 1, 'Ổn, nhưng đáp lại lời chúc bằng You too! sẽ hay hơn.'],
          ['Me too.', 'Tôi cũng vậy.', 0, 'Người Việt hay dịch “tôi cũng vậy” thành Me too, nhưng đáp lời chúc phải nói You too!', 'Ha ha… you too! Bye!', 'Ha ha… anh/chị cũng vậy! Tạm biệt!']] }
      ]
    },
    {
      id: 'directions', icon: '🗺️', name: 'Hỏi đường', who: ['🙋', 'Người qua đường'], goal: 'Hỏi đường tới ga tàu và nhắc lại chỉ dẫn cho chắc.',
      turns: [
        { nar: 'Bạn bị lạc và muốn tới ga tàu. Hãy bắt chuyện với một người đi đường.', o: [
          ["Excuse me, could you help me? I'm looking for the train station.", 'Xin lỗi, bạn giúp tôi được không? Tôi đang tìm ga tàu.', 2, 'Mở đầu bằng Excuse me là cách bắt chuyện lịch sự với người lạ.'],
          ['Hey! Station where?', 'Ê! Ga ở đâu?', 1, 'Người ta vẫn hiểu nhưng nghe thô. Hãy bắt đầu bằng Excuse me…'],
          ["Sorry, I'm late.", 'Xin lỗi, tôi đến muộn.', 0, 'Câu xin lỗi vì đến muộn, không hợp tình huống.', 'Late? Um… do you need something?', 'Muộn á? Ừm… bạn cần gì à?']] },
        { b: ['Sure! Go straight down this street and turn left at the traffic lights.', 'Được chứ! Đi thẳng đường này rồi rẽ trái ở chỗ đèn giao thông.'], o: [
          ['Straight, then left at the lights. Is it far?', 'Đi thẳng, rồi rẽ trái ở đèn. Có xa không?', 2, 'Nhắc lại chỉ dẫn để chắc mình nghe đúng – mẹo rất hay khi hỏi đường!'],
          ['Okay.', 'Ừ.', 1, 'Được, nhưng nhắc lại chỉ dẫn sẽ giúp tránh đi nhầm.'],
          ['Turn right at the traffic lights?', 'Rẽ phải ở đèn giao thông à?', 0, 'Bạn nghe nhầm rồi: người ta nói LEFT (trái).', 'No, no – LEFT at the traffic lights.', 'Không, không – rẽ TRÁI ở đèn giao thông.']] },
        { b: ["Not really. It's about a ten-minute walk. You'll see it on your right.", 'Không xa lắm. Đi bộ khoảng 10 phút. Ga sẽ ở bên tay phải bạn.'], o: [
          ['Thank you so much for your help!', 'Cảm ơn bạn rất nhiều vì đã giúp!', 2, 'Luôn cảm ơn người đã giúp mình.'],
          ['OK, bye.', 'Ừ, chào.', 1, 'Đúng ý nhưng quên cảm ơn người ta rồi!'],
          ['How much is it?', 'Bao nhiêu tiền?', 0, 'Hỏi đường thì không mất tiền đâu!', 'How much? Ha ha, walking is free!', 'Bao nhiêu tiền á? Ha ha, đi bộ thì miễn phí!']] },
        { b: ['No problem. Have a good trip!', 'Không có gì. Chúc chuyến đi vui vẻ!'], o: [
          ['Thanks! Have a good day!', 'Cảm ơn! Chúc bạn một ngày vui!', 2, 'Cảm ơn lời chúc và chúc lại – rất lịch sự.'],
          ['Yes.', 'Vâng.', 1, 'Nên đáp lời chúc bằng Thanks!'],
          ["I'm sorry.", 'Tôi xin lỗi.', 0, 'Không có gì phải xin lỗi – hãy cảm ơn lời chúc.', 'Sorry? For what? Ha ha, enjoy your trip!', 'Xin lỗi gì cơ? Ha ha, đi chơi vui nhé!']] }
      ]
    },
    {
      id: 'market', icon: '🛍️', name: 'Mua sắm & trả giá', who: ['🧑‍🦱', 'Người bán hàng'], goal: 'Xem hàng thoải mái, hỏi giá và mặc cả khéo một chiếc khăn.',
      turns: [
        { b: ['Hello! Looking for something special today?', 'Xin chào! Hôm nay bạn tìm món gì đặc biệt không?'], o: [
          ['Just looking, thanks.', 'Tôi xem thôi, cảm ơn.', 2, 'Câu “thần chú” khi muốn xem đồ thoải mái mà không bị mời mọc.'],
          ['No.', 'Không.', 1, "Hơi cộc. Just looking, thanks lịch sự hơn."],
          ["Yes, I'm special.", 'Vâng, tôi đặc biệt.', 0, 'Hiểu nhầm câu hỏi rồi: họ hỏi bạn có tìm món gì đặc biệt không.', 'Ha ha! Sure you are. Take a look around!', 'Ha ha! Chắc chắn rồi. Cứ xem thoải mái nhé!']] },
        { b: ['Take your time. These scarves are handmade silk.', 'Cứ từ từ xem nhé. Mấy chiếc khăn này là lụa làm thủ công.'], o: [
          ['They are beautiful. How much is this one?', 'Đẹp quá. Chiếc này bao nhiêu tiền?', 2, 'How much is this one? = Cái này bao nhiêu? Khen trước rồi hỏi giá – rất khéo.'],
          ['How much?', 'Bao nhiêu?', 1, 'Vẫn hiểu, nhưng nói rõ How much is this one? tốt hơn.'],
          ['How many is this?', 'Cái này bao nhiêu cái?', 0, 'How many hỏi SỐ LƯỢNG. Hỏi giá phải dùng How much.', 'How many? Uh… just one. Did you want to know the price?', 'Bao nhiêu cái á? Ờ… có một cái thôi. Bạn muốn hỏi giá à?']] },
        { b: ['That one is forty dollars.', 'Chiếc đó 40 đô.'], o: [
          ["Hmm, that's a bit expensive. Could you do thirty?", 'Hmm, hơi đắt. Bớt còn 30 được không?', 2, "Trả giá lịch sự: That's a bit expensive. Could you do…?"],
          ['Too expensive! Ten dollars!', 'Đắt quá! 10 đô thôi!', 1, 'Trả giá quá gắt dễ làm người bán phật lòng. Hãy nhẹ nhàng hơn.'],
          ['Excuse me, where is the toilet?', 'Xin lỗi, nhà vệ sinh ở đâu?', 0, 'Câu hỏi không liên quan – người bán đang báo giá cho bạn.', "It's behind the market. So… do you want the scarf?", 'Ở phía sau chợ. Vậy… bạn có lấy khăn không?']] },
        { b: ['Thirty is too low. I can give it to you for thirty-five.', '30 thì thấp quá. Tôi để bạn 35.'], o: [
          ["Okay, deal. I'll take it.", 'Được, chốt. Tôi lấy cái này.', 2, "Deal! = Chốt! I'll take it = Tôi lấy cái này."],
          ['If I buy two, can you do sixty?', 'Nếu tôi mua hai cái, 60 được không?', 2, 'Mua nhiều để được giá tốt hơn – cách mặc cả rất hay!'],
          ["No thanks, I'm full.", 'Không, cảm ơn, tôi no rồi.', 0, "I'm full = tôi no rồi (khi ăn uống), không dùng khi mua sắm.", 'Full? Ha ha! So, yes or no?', 'No á? Ha ha! Vậy lấy hay không?']] },
        { b: ['Deal! Would you like a bag?', 'Chốt! Bạn có cần túi không?'], o: [
          ['No, thanks. I have my own bag.', 'Không cần, cảm ơn. Tôi có túi rồi.', 2, 'Từ chối túi ni lông – vừa lịch sự vừa bảo vệ môi trường.'],
          ['Bag no.', 'Túi không.', 1, 'Người bán hiểu, nhưng nói đủ câu No, thanks sẽ tự nhiên hơn.'],
          ["Yes, I'd like it well-done.", 'Có, tôi muốn chín kỹ.', 0, 'Well-done là “chín kỹ” khi gọi bít tết!', "Well-done? Ha ha, it's a scarf, not a steak! Bag or no bag?", 'Chín kỹ á? Ha ha, đây là khăn chứ đâu phải bít tết! Lấy túi không?']] }
      ]
    },
    {
      id: 'pharmacy', icon: '💊', name: 'Ở hiệu thuốc', who: ['👨‍⚕️', 'Dược sĩ'], goal: 'Mua thuốc đau đầu và hỏi rõ cách uống.',
      turns: [
        { b: ['Hi, how can I help you?', 'Chào bạn, tôi giúp gì được?'], o: [
          ['Hi, I have a bad headache. Do you have anything for it?', 'Chào anh, tôi bị đau đầu nặng. Có thuốc gì cho bệnh này không?', 2, 'I have a + tên bệnh. Do you have anything for…? = Có thuốc gì trị… không?'],
          ['Medicine. Headache.', 'Thuốc. Đau đầu.', 1, 'Dược sĩ hiểu, nhưng nói thành câu sẽ dễ nghe và lịch sự hơn.'],
          ["I'd like to check in, please.", 'Tôi muốn làm thủ tục nhận phòng.', 0, 'Check in dùng ở khách sạn, sân bay.', 'Check in? This is a pharmacy! Are you feeling unwell?', 'Nhận phòng á? Đây là hiệu thuốc mà! Bạn thấy không khỏe à?']] },
        { b: ['How long have you had it?', 'Bạn bị bao lâu rồi?'], o: [
          ['Since this morning.', 'Từ sáng nay.', 2, 'Since + mốc thời gian (since this morning); for + khoảng thời gian (for two days).'],
          ['Since two days.', 'Từ hai ngày.', 1, 'Sai nhẹ: khoảng thời gian dùng for (for two days); since dùng với mốc (since Monday).'],
          ["I'm thirty-five years old.", 'Tôi 35 tuổi.', 0, 'Họ hỏi bị đau BAO LÂU rồi, không hỏi tuổi.', 'Okay… but how long have you had the headache?', 'Vâng… nhưng bạn bị đau đầu bao lâu rồi?']] },
        { b: ['Are you allergic to any medicine?', 'Bạn có dị ứng với thuốc nào không?'], o: [
          ["No, I'm not allergic to anything.", 'Không, tôi không dị ứng gì cả.', 2, "Trả lời đủ câu: I'm (not) allergic to…"],
          ['No allergic.', 'Không dị ứng.', 1, "Thiếu động từ. Nói đủ: I'm not allergic to anything."],
          ['Yes, I like it.', 'Có, tôi thích nó.', 0, 'Allergic là bị dị ứng, không phải thích.', 'Sorry, I mean – do you have any allergies to medicine?', 'Xin lỗi, ý tôi là bạn có bị dị ứng thuốc không?']] },
        { b: ['Then take these tablets. Two every six hours, after meals.', 'Vậy bạn uống thuốc viên này. Mỗi lần 2 viên, cách 6 tiếng, sau bữa ăn.'], o: [
          ['Two every six hours, after meals. Got it, thanks.', '2 viên mỗi 6 tiếng, sau bữa ăn. Tôi hiểu rồi, cảm ơn.', 2, 'Nhắc lại liều dùng để chắc chắn mình hiểu đúng – rất quan trọng với thuốc!'],
          ['OK.', 'Ừ.', 1, 'Nên nhắc lại cách uống thuốc để chắc chắn không nhầm.'],
          ['Before meals, right?', 'Trước bữa ăn phải không?', 0, 'Bạn nghe nhầm: dược sĩ nói AFTER meals (sau bữa ăn).', "No – AFTER meals. Please don't take them on an empty stomach.", 'Không – SAU bữa ăn. Đừng uống lúc bụng đói nhé.']] },
        { b: ["You're welcome. If it doesn't get better, please see a doctor.", 'Không có gì. Nếu không đỡ thì nên đi khám bác sĩ nhé.'], o: [
          ['I will. How much do I owe you?', 'Tôi sẽ đi. Tôi phải trả bao nhiêu?', 2, 'How much do I owe you? = Tôi phải trả bạn bao nhiêu?'],
          ['Pay how much?', 'Trả bao nhiêu?', 1, 'Hiểu được nhưng sai trật tự từ. Nói: How much is it?'],
          ['See you tomorrow!', 'Mai gặp lại nhé!', 0, 'Chẳng ai muốn quay lại hiệu thuốc mỗi ngày đâu – hãy hỏi giá để trả tiền.', "I hope you won't need to! That's eight dollars, please.", 'Mong là bạn không phải quay lại! Hết 8 đô nhé.']] }
      ]
    },
    {
      id: 'checkin', icon: '✈️', name: 'Làm thủ tục ở sân bay', who: ['👩‍✈️', 'Nhân viên quầy'], goal: 'Ký gửi hành lý, chọn chỗ ngồi và nhớ giờ lên máy bay.',
      turns: [
        { b: ['Good morning. Where are you flying to today?', 'Chào buổi sáng. Hôm nay anh/chị bay đi đâu?'], o: [
          ["To Tokyo. Here's my passport.", 'Đi Tokyo. Hộ chiếu của tôi đây.', 2, 'Trả lời kèm đưa hộ chiếu – nhanh gọn, chuyên nghiệp.'],
          ['Tokyo.', 'Tokyo.', 1, "Được, nhưng nói To Tokyo kèm Here's my passport sẽ trọn vẹn hơn."],
          ["I'm flying very happy.", 'Tôi bay rất vui.', 0, 'Câu hỏi là bay đi ĐÂU.', 'Ha ha, good! But what is your destination?', 'Ha ha, tốt quá! Nhưng điểm đến của anh/chị là đâu?']] },
        { b: ['Thank you. Are you checking any bags?', 'Cảm ơn. Anh/chị có ký gửi hành lý không?'], o: [
          ['Yes, just this one suitcase.', 'Có, chỉ một va li này thôi.', 2, 'Check a bag = ký gửi hành lý.'],
          ['Bag. One.', 'Túi. Một.', 1, 'Nhân viên hiểu, nhưng nói thành câu sẽ tự nhiên hơn.'],
          ["I'd like the bill, please.", 'Cho tôi xin hóa đơn.', 0, 'The bill là hóa đơn tính tiền ở nhà hàng.', 'The bill? This is the check-in counter! Do you have a suitcase?', 'Hóa đơn á? Đây là quầy làm thủ tục! Anh/chị có va li không?']] },
        { b: ['Did you pack your bag yourself?', 'Anh/chị có tự xếp hành lý không?'], o: [
          ['Yes, I did.', 'Vâng, tôi tự xếp.', 2, 'Câu hỏi Did you…? thì đáp Yes, I did / No, I didn’t.'],
          ['Yes, I do.', 'Vâng, tôi có.', 1, 'Câu hỏi ở thì quá khứ (Did) nên đáp Yes, I did.'],
          ['No, a man gave it to me outside.', 'Không, một người đàn ông ngoài kia đưa cho tôi.', 0, 'Tuyệt đối KHÔNG nhận mang hộ đồ của người lạ – rất nguy hiểm!', 'Oh! For safety reasons, you should never carry bags from strangers. Please check it carefully.', 'Ồ! Vì lý do an toàn, đừng bao giờ mang túi của người lạ. Hãy kiểm tra kỹ nhé.']] },
        { b: ['Would you like a window or an aisle seat?', 'Anh/chị muốn ghế cạnh cửa sổ hay cạnh lối đi?'], o: [
          ['An aisle seat, please.', 'Cho tôi ghế cạnh lối đi.', 2, 'Aisle đọc là /aɪl/ (chữ s câm) = lối đi giữa hai dãy ghế.'],
          ['Window.', 'Cửa sổ.', 1, 'Được, thêm please cho lịch sự: A window seat, please.'],
          ['Yes, please.', 'Vâng, làm ơn.', 0, 'Câu hỏi “A hay B” thì phải chọn một, không trả lời Yes.', 'Sorry – window or aisle?', 'Xin lỗi – cửa sổ hay lối đi ạ?']] },
        { b: ['Here is your boarding pass. Boarding starts at nine fifteen at Gate twenty-two.', 'Thẻ lên máy bay của anh/chị đây. Bắt đầu lên máy bay lúc 9 giờ 15 ở cửa số 22.'], o: [
          ['Nine fifteen at Gate twenty-two. Thank you!', '9 giờ 15 ở cửa 22. Cảm ơn!', 2, 'Nhắc lại giờ và số cửa – vừa kiểm tra, vừa nhớ lâu.'],
          ['OK, thanks.', 'Ừ, cảm ơn.', 1, 'Ổn, nhưng nhắc lại giờ và số cửa để chắc chắn không nhầm 22 với 32.'],
          ['What time is lunch?', 'Mấy giờ ăn trưa?', 0, 'Hỏi không đúng lúc: hãy để ý giờ lên máy bay và số cửa.', 'Meals are served on the plane. Boarding is at nine fifteen, Gate twenty-two.', 'Bữa ăn được phục vụ trên máy bay. Lên máy bay lúc 9:15, cửa 22.']] }
      ]
    },
    {
      id: 'restaurant', icon: '🍽️', name: 'Đi ăn nhà hàng', who: ['🤵', 'Người phục vụ'], goal: 'Xin bàn, gọi món, gọi nước và tính tiền.',
      turns: [
        { b: ['Good evening! Do you have a reservation?', 'Chào buổi tối! Anh/chị có đặt bàn trước không?'], o: [
          ["No, we don't. Do you have a table for two?", 'Không. Còn bàn cho hai người không?', 2, 'A table for two = bàn cho hai người.'],
          ['Two people.', 'Hai người.', 1, 'Hiểu được, nhưng nói thành câu sẽ lịch sự hơn.'],
          ['Yes, I have a reservation for two nights.', 'Có, tôi đặt hai đêm.', 0, 'Two nights là đặt phòng khách sạn.', 'Two nights? Ha ha, I think that is a hotel! Do you mean a table for tonight?', 'Hai đêm á? Ha ha, chắc là khách sạn rồi! Ý anh/chị là bàn tối nay?']] },
        { b: ['Right this way. Are you ready to order?', 'Mời đi lối này. Anh/chị gọi món luôn chứ?'], o: [
          ['Could we have a few more minutes, please?', 'Cho chúng tôi thêm vài phút được không?', 2, 'Xin thêm thời gian xem thực đơn một cách lịch sự.'],
          ['Not ready.', 'Chưa sẵn sàng.', 1, 'Hơi cụt. Thử: Could we have a few more minutes?'],
          ["Yes, I'm ready to go.", 'Rồi, tôi sẵn sàng về rồi.', 0, 'Ready to go = sẵn sàng RỜI ĐI.', 'Leaving already? You just sat down! Ha ha.', 'Về luôn á? Mới ngồi xuống mà! Ha ha.']] },
        { b: ['Sure, take your time. … So, what would you like?', 'Vâng, cứ từ từ ạ. … Vậy anh/chị dùng gì?'], o: [
          ["I'll have the grilled chicken, please. Is it spicy?", 'Cho tôi món gà nướng. Món này có cay không?', 2, "I'll have… = Tôi dùng món… Hỏi thêm Is it spicy? nếu không ăn cay được."],
          ['Give me chicken.', 'Đưa tôi gà.', 1, "Nghe như ra lệnh. Gọi món nên dùng I'll have… / Can I get…"],
          ["I'd like a double room.", 'Tôi muốn một phòng đôi.', 0, 'Phòng đôi là đặt ở khách sạn.', 'A double room? This is a restaurant! Would you like to see the menu again?', 'Phòng đôi á? Đây là nhà hàng mà! Anh/chị xem lại thực đơn nhé?']] },
        { b: ["It's not spicy. Anything to drink?", 'Món này không cay. Anh/chị uống gì không?'], o: [
          ['Just water, please.', 'Chỉ nước lọc thôi.', 2, 'Just water, please – ngắn gọn, lịch sự.'],
          ['Water.', 'Nước.', 1, 'Được, thêm please cho lịch sự.'],
          ["It's delicious.", 'Ngon lắm.', 0, 'Bạn còn chưa ăn mà! Họ đang hỏi đồ uống.', "Ha ha, you haven't tried it yet! What would you like to drink?", 'Ha ha, anh/chị chưa ăn mà! Anh/chị muốn uống gì?']] },
        { nar: 'Bạn đã ăn xong. Người phục vụ quay lại bàn.', b: ['How was everything?', 'Mọi thứ thế nào ạ?'], o: [
          ['It was delicious, thank you. Could we have the bill, please?', 'Rất ngon, cảm ơn. Cho chúng tôi xin hóa đơn nhé.', 2, 'Could we have the bill/check, please? = Cho xin hóa đơn tính tiền.'],
          ['Bill.', 'Hóa đơn.', 1, 'Người phục vụ hiểu, nhưng nói cả câu sẽ lịch sự hơn.'],
          ['Fine, thank you. And you?', 'Tôi khỏe, cảm ơn. Còn anh?', 0, 'How was everything? hỏi về BỮA ĂN, không phải hỏi thăm sức khỏe.', "I'm great, thanks! And… how was the food?", 'Tôi khỏe, cảm ơn! Còn… đồ ăn thế nào ạ?']] },
        { b: ["Here you are. Just so you know, service isn't included.", 'Hóa đơn đây ạ. Xin báo là chưa gồm phí phục vụ.'], o: [
          ["Can I pay by card? I'd like to add a tip.", 'Tôi trả bằng thẻ được không? Tôi muốn thêm tiền tip.', 2, "Service isn't included = chưa gồm phí phục vụ, nên khách thường để thêm tip."],
          ['Card.', 'Thẻ.', 1, 'Được, nhưng hỏi Can I pay by card? lịch sự hơn.'],
          ["Service? I didn't need any help.", 'Phục vụ á? Tôi có cần giúp gì đâu.', 0, 'Service ở đây là PHÍ PHỤC VỤ (tiền tip), không phải “giúp đỡ”.', 'Ha ha, I mean the tip is not included in the price.', 'Ha ha, ý tôi là giá chưa gồm tiền tip.']] }
      ]
    }
  ];
  const chatById = Object.fromEntries(CHATS.map(c => [c.id, c]));
  const starsOf = b => b == null ? '' : b >= 90 ? '⭐⭐⭐' : b >= 60 ? '⭐⭐' : '⭐';
  function renderChats() {
    app.innerHTML = head('💬', 'Chat tình huống', 'Nhắn tin với lễ tân, tài xế, người bán hàng… Chọn câu trả lời hay nhất (hoặc bấm 🎤 nói bằng giọng mình) và xem giải thích vì sao câu đó tự nhiên.') + `
      <div class="chat-list">${CHATS.map(c => {
        const b = best('chat:' + c.id);
        return `<a class="card chat-item" href="#/chat/${c.id}"><span class="chat-ic">${c.icon}</span><span class="grow"><b>${c.name}</b><small class="muted">${esc(c.goal)}</small></span><span class="chat-stars">${starsOf(b) || 'Bắt đầu →'}</span></a>`;
      }).join('')}</div>
      <p class="muted small center">⭐⭐⭐ = chọn câu tự nhiên nhất ở hầu hết các lượt.</p>`;
  }
  function renderChat(c) {
    const viOn = () => localStorage.getItem('edChatVi') === '1';
    app.innerHTML = head(c.icon, c.name, `🎯 Nhiệm vụ: ${esc(c.goal)}`, '#/chat') + `
      <div class="card chat-card${viOn() ? ' show-vi' : ''}" id="chCard">
        <div class="chat-top"><span class="chat-who">${c.who[0]} <b>${esc(c.who[1])}</b></span>
          <label class="chk-row small"><input type="checkbox" id="chVi"${viOn() ? ' checked' : ''}> 🇻🇳 Hiện tiếng Việt</label></div>
        <div class="chat-log" id="chLog"></div>
        <div class="chat-opts" id="chOpts"></div>
      </div>`;
    $('#chVi').onchange = e => { localStorage.setItem('edChatVi', e.target.checked ? '1' : '0'); $('#chCard').classList.toggle('show-vi', e.target.checked); };
    const log = $('#chLog'), box = $('#chOpts');
    const scores = [];
    let ti = 0, busy = false;
    ED.stopAll(); const my = ED.runTokenNow();
    const add = html => { log.insertAdjacentHTML('beforeend', html); const el = log.lastElementChild; (box.innerHTML ? box : el).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return el; };
    const bot = async (en, vi) => {
      const typing = add(`<div class="chat-msg bot"><span class="av">${c.who[0]}</span><div class="cb typing"><i></i><i></i><i></i></div></div>`);
      await sleep(700); typing.remove();
      if (!alive(my)) return;
      add(`<div class="chat-msg bot"><span class="av">${c.who[0]}</span><div class="cb"><div class="en">${ED.tapWords(en)}</div><div class="vi">${esc(vi)}</div><button class="mini" data-say="${esc(en)}" title="Nghe lại">🔊</button></div></div>`);
      await speak(en);
    };
    const opts = excl => {
      const t = c.turns[ti];
      const list = shuffle(t.o.map((o, k) => ({ o, k })).filter(x => !excl.has(x.k)));
      box.innerHTML = `<p class="muted small">Bạn trả lời thế nào?${ED.hasSR ? ' Bấm chọn – hoặc 🎤 nói to câu bạn chọn.' : ''}</p>
        <div class="opts chat-choices">${list.map(({ o, k }) => `<button class="btn opt" data-k="${k}"><span class="en">${esc(o[0])}</span><span class="vi">${esc(o[1])}</span></button>`).join('')}</div>
        ${ED.hasSR ? '<div class="row center"><button class="btn" id="chMic">🎤 Nói câu trả lời</button></div><div id="chHeard" class="small muted center"></div>' : ''}`;
      $$('.opt', box).forEach(b => b.onclick = () => choose(+b.dataset.k, excl, false));
      const mic = $('#chMic');
      if (mic) mic.onclick = async () => {
        mic.disabled = true; mic.textContent = '👂 Đang nghe…';
        try {
          const alts = await ED.recognize();
          let bestK = -1, bestS = 0;
          list.forEach(({ o, k }) => { const r = ED.scoreSpeech(alts, o[0]); if (r.score > bestS) { bestS = r.score; bestK = k; } });
          if (bestK >= 0 && bestS >= 60) { choose(bestK, excl, true, bestS); return; }
          $('#chHeard').textContent = `Máy nghe được: “${alts[0] || ''}” – chưa khớp câu nào. Nói lại hoặc bấm chọn nhé.`;
        } catch (e) { $('#chHeard').textContent = ED.recErr(e); }
        mic.disabled = false; mic.textContent = '🎤 Nói lại';
      };
    };
    const choose = async (k, excl, spoken, sc) => {
      if (busy) return; busy = true;
      const o = c.turns[ti].o[k];
      box.innerHTML = '';
      add(`<div class="chat-msg me"><div class="cb"><div class="en">${esc(o[0])}</div><div class="vi">${esc(o[1])}</div>${spoken ? `<small class="said">🎤 ${sc}%</small>` : ''}</div></div>`);
      if (scores[ti] == null) scores[ti] = o[2];
      hook(o[2] > 0, o[2] === 1 ? 'near' : '');
      add(`<div class="chat-note s${o[2]}">${o[2] === 2 ? '✅ <b>Rất tự nhiên!</b>' : o[2] === 1 ? '🟡 <b>Hiểu được, nhưng…</b>' : '❌ <b>Chưa hợp.</b>'} ${esc(o[3])}</div>`);
      if (!spoken) { await speak(o[0]); if (!alive(my)) return; }
      if (o[2] === 0) {
        await bot(o[4] || "Sorry, I don't quite understand.", o[5] || 'Xin lỗi, tôi chưa hiểu lắm.');
        if (!alive(my)) return;
        excl.add(k); busy = false; opts(excl); return;
      }
      ti++;
      if (ti >= c.turns.length) { busy = false; return finish(); }
      await startTurn(c.turns[ti]);
      if (!alive(my)) return;
      busy = false; opts(new Set());
    };
    const finish = () => {
      const pct = scores.reduce((a, b) => a + (b || 0), 0) / (2 * c.turns.length);
      const prev = best('chat:' + c.id);
      saveTest('chat:' + c.id, pct); bump('chat', 1);
      ED.addXP(10, '💬 Hoàn thành đoạn chat!');
      const good = c.turns.map(t => t.o.filter(o => o[2] === 2)).flat();
      add(`<div class="chat-end"><div class="emoji">${pct >= 0.9 ? '🏆' : pct >= 0.6 ? '👏' : '💪'}</div>
        <h3>${starsOf(Math.round(pct * 100))} Hoàn thành!</h3>
        <p class="muted">Chọn câu tự nhiên nhất ngay lần đầu ở ${scores.filter(x => x === 2).length}/${c.turns.length} lượt.${prev != null ? ` Lần trước tốt nhất: ${prev}%.` : ''}</p>
        <div class="chat-keep"><b>📌 Câu hay nên nhớ</b>${good.map(o => `<div class="ck"><span class="grow">${esc(o[0])}<br><small class="muted">${esc(o[1])}</small></span><button class="mini" data-say="${esc(o[0])}">🔊</button></div>`).join('')}</div>
        <div class="row center"><button class="btn" id="chRe">🔁 Chơi lại</button><a class="btn primary" href="#/chat">💬 Tình huống khác</a></div></div>`);
      $('#chRe').onclick = () => renderChat(c);
    };
    async function startTurn(t) {
      if (t.nar) { add(`<div class="chat-nar">📍 ${esc(t.nar)}</div>`); await sleep(400); }
      if (t.b && alive(my)) await bot(...t.b);
    }
    startTurn(c.turns[0]).then(() => { if (alive(my)) opts(new Set()); });
  }

  // ======================================================================
  // 😎 NÓI TỰ NHIÊN HƠN: câu “sách vở” / câu dịch từng chữ → câu người bản xứ hay nói
  // [nhóm, câu cứng hoặc sai, [câu tự nhiên], tình huống, giải thích]
  // ======================================================================
  const NAT_CATS = { hi: '🤝 Chào hỏi & xã giao', eat: '🍽️ Ăn uống & mua sắm', ask: '🙏 Nhờ vả & hỏi han', err: '⚠️ Lỗi người Việt hay mắc' };
  const NAT = [
    ['hi', "I'm fine, thank you. And you?", ['Pretty good, thanks. You?', 'Not bad! How about you?'], 'Khi được hỏi How are you?', 'Câu trong sách không sai, nhưng ai cũng nói y hệt nên nghe như đọc thuộc lòng. Người bản xứ đáp ngắn và thoải mái hơn.'],
    ['hi', 'Goodbye.', ['See you!', 'Take care!'], 'Chào tạm biệt bạn bè, người quen', 'Goodbye nghe khá trang trọng, đôi khi như chia tay lâu dài. Hằng ngày người ta hay nói See you / Take care / Bye!'],
    ['hi', 'I am sorry, I am late.', ["Sorry I'm late!"], 'Xin lỗi vì đến muộn', "Khi nói, người bản xứ hầu như luôn rút gọn: I'm, it's, don't, can't. Nói đủ “I am…” nghe cứng như văn viết."],
    ['hi', 'What is your job?', ['What do you do?'], 'Hỏi nghề nghiệp', 'What is your job? đúng ngữ pháp nhưng nghe như điền tờ khai. Câu tự nhiên là What do you do?'],
    ['hi', 'Wait me a moment.', ['Just a second!', 'Hang on a sec.'], 'Nhờ ai đợi một chút', 'Wait luôn đi với for (wait for me). Khi nói nhanh, người ta dùng Just a second / Hang on.'],
    ['eat', 'I want a coffee.', ['Can I get a coffee, please?', "I'll have a coffee, please."], 'Gọi đồ uống ở quán', 'I want… nghe như đòi. Gọi món nên dùng Can I get… / I’ll have… + please.'],
    ['eat', 'Give me the bill.', ['Could we get the check, please?', 'Can I have the bill, please?'], 'Xin thanh toán ở nhà hàng', 'Câu mệnh lệnh Give me… nghe thô. Người Mỹ hay nói check, người Anh/Úc nói bill.'],
    ['eat', 'How about the price?', ['How much is this?', "What's the price?"], 'Hỏi giá món đồ', 'How about…? dùng để GỢI Ý (How about pizza? = Ăn pizza nhé?), không dùng để hỏi giá.'],
    ['eat', "It's very delicious.", ['This is so good!', "It's really tasty!"], 'Khen món ăn ngon', 'Delicious đã có nghĩa là “rất ngon” nên ít đi với very. Ngoài đời người ta hay nói So good! / Really tasty! / Amazing!'],
    ['eat', 'I will pay for you.', ["It's on me!", 'My treat!'], 'Mời ai đó (mình trả tiền)', 'It’s on me / My treat là cách mời rất tự nhiên, thân thiện.'],
    ['eat', 'Can I try?', ['Can I try this on?'], 'Hỏi thử quần áo, giày dép', 'Thử đồ để mặc phải có on: try ON. Còn Can I try it? hợp khi xin nếm thử đồ ăn.'],
    ['eat', "No, I don't want.", ['No, thanks.', "I'm good, thanks."], 'Từ chối khi người bán mời mua', 'Want cần tân ngữ (I don’t want it), mà nói vậy cũng nghe gắt. No, thanks / I’m good, thanks lịch sự hơn.'],
    ['eat', 'Can you give me discount?', ['Can you give me a discount?', 'Is that your best price?'], 'Mặc cả, xin bớt giá', 'Đừng quên a trước danh từ số ít. Is that your best price? là cách mặc cả rất khéo.'],
    ['ask', 'Speak slowly!', ['Could you speak a bit more slowly, please?'], 'Nhờ người ta nói chậm lại', 'Câu mệnh lệnh nghe như ra lệnh. Thêm Could you… please? là lịch sự ngay.'],
    ['ask', "I can't hear.", ["Sorry, I didn't catch that.", 'Sorry, could you say that again?'], 'Khi không nghe kịp', 'I can’t hear = tai tôi không nghe thấy (do ồn hoặc tai kém). Không nghe kịp thì nói I didn’t catch that.'],
    ['ask', 'Where is toilet?', ["Excuse me, where's the restroom?", 'Where are the toilets?'], 'Hỏi nhà vệ sinh', 'Đừng quên the. Ở Mỹ hay nói restroom/bathroom, ở Anh/Úc nói toilets.'],
    ['ask', 'Please tell me the way to go to the station.', ['How do I get to the station?'], 'Hỏi đường tới nhà ga', 'Câu ngắn và tự nhiên nhất: How do I get to…? (Tôi đi tới… thế nào?)'],
    ['ask', 'What is the time now?', ['What time is it?', 'Do you have the time?'], 'Hỏi giờ', 'Do you have the time? = Bạn biết mấy giờ rồi không? (khác Do you have time? = Bạn có rảnh không?)'],
    ['ask', 'I have a question want to ask.', ['Can I ask you something?'], 'Xin phép hỏi một câu', 'Câu gốc dịch từng chữ từ tiếng Việt nên sai ngữ pháp.'],
    ['err', "I'm boring.", ["I'm bored."], 'Tôi thấy chán', 'I’m boring = Tôi là người nhàm chán! Cảm giác của mình dùng đuôi -ed: bored, tired, interested, excited.'],
    ['err', 'I very like it.', ['I really like it.', 'I like it a lot.'], 'Tôi rất thích nó', 'Very không đứng trước động từ. Dùng really like hoặc like… a lot / very much.'],
    ['err', 'I go to Da Nang last year.', ['I went to Da Nang last year.'], 'Năm ngoái tôi đi Đà Nẵng', 'Tiếng Việt không chia thì, nhưng tiếng Anh có: last year → quá khứ went.'],
    ['err', 'I am agree.', ['I agree.'], 'Tôi đồng ý', 'Agree là động từ nên không cần am: I agree / I don’t agree.'],
    ['err', 'He very handsome.', ["He's very handsome."], 'Anh ấy rất đẹp trai', 'Câu tiếng Anh nào cũng cần động từ: tính từ phải đi sau am / is / are.'],
    ['err', 'Me too. (đáp “Have a nice day!”)', ['You too!'], 'Đáp lại lời chúc Have a nice day!', 'Me too = tôi cũng vậy (nói về mình). Đáp lời chúc phải nói You too! = Bạn cũng vậy nhé!'],
    ['err', "I'm very hungry, I want to eat.", ["I'm starving!"], 'Đói quá', 'I’m starving = đói lả – cách nói phóng đại rất phổ biến. Câu gốc không sai nhưng dài và cứng.']
  ].map(([cat, bad, good, vi, note], k) => ({ id: k, cat, bad, good, vi, note }));
  const badText = x => x.bad.replace(/\s*\(.*\)\s*$/, '');
  function natQ() {
    const x = pick(NAT);
    if (Math.random() < 0.6) {
      return {
        type: 'mcq', prompt: `🎯 ${esc(x.vi)}. Câu nào <b>${x.cat === 'err' ? 'đúng' : 'tự nhiên hơn'}</b>?`,
        options: shuffle([x.good[0], badText(x)]), correct: x.good[0],
        reveal: `<div>✅ ${x.good.map(g => `<b>${esc(g)}</b> <button class="mini" data-say="${esc(g)}">🔊</button>`).join(' · ')}</div><div class="small">💡 ${esc(x.note)}</div>`
      };
    }
    const g = pick(x.good);
    const others = shuffle(NAT.filter(y => y !== x)).map(y => y.vi).filter(v => v !== x.vi);
    const opts = [x.vi]; others.forEach(v => { if (opts.length < 4 && !opts.includes(v)) opts.push(v); });
    return {
      type: 'mcq', prompt: '🎧 Nghe câu này – người ta nói khi nào?', audio: g,
      options: shuffle(opts), correct: x.vi,
      reveal: `<div><b>${esc(g)}</b> – ${esc(x.vi)}</div><div class="small">💡 ${esc(x.note)}</div>`
    };
  }
  function renderNatural() {
    let tab = sessionStorage.getItem('natTab') || 'learn';
    app.innerHTML = head('😎', 'Nói tự nhiên hơn', 'Nhiều câu học trong sách đúng nhưng nghe cứng, hoặc là câu “dịch từng chữ” từ tiếng Việt. Đây là cách người bản xứ thật sự nói.') + `
      <div class="rv-modes nat-tabs"><button class="rv-mode" data-t="learn"><span class="rv-ic">📖</span><b>Xem ${NAT.length} cặp câu</b><small>chạm 🔊 để nghe</small></button>
        <button class="rv-mode" data-t="quiz"><span class="rv-ic">🎯</span><b>Làm bài</b><small>10 câu</small></button></div>
      <div id="natBox"></div>`;
    const show = () => {
      ED.stopAll();
      $$('.nat-tabs .rv-mode').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
      const box = $('#natBox');
      if (tab === 'quiz') {
        box.innerHTML = '<div class="card" id="natQuiz"></div>';
        ED.runQuiz($('#natQuiz'), () => Array.from({ length: 10 }, natQ), (pct, after) => {
          saveTest('nat', pct);
          if (pct >= 0.5) ED.addXP(10, '😎 Luyện nói tự nhiên xong!');
          after.innerHTML = '';
        }, '😎 Câu nào tự nhiên hơn?');
        return;
      }
      box.innerHTML = Object.keys(NAT_CATS).map(cat => `<h2 class="section-title">${NAT_CATS[cat]}</h2>
        <div class="nat-list">${NAT.filter(x => x.cat === cat).map(x => `<div class="card nat-item">
          <div class="nat-ctx">🎯 ${esc(x.vi)}</div>
          <div class="nat-bad">${cat === 'err' ? '❌ Sai' : '📕 Nghe cứng'}: <s>${esc(x.bad)}</s></div>
          <div class="nat-good">✅ ${x.good.map(g => `<span class="ng"><b>${esc(g)}</b> <button class="mini" data-say="${esc(g)}" title="Nghe">🔊</button></span>`).join('')}</div>
          <div class="nat-note">💡 ${esc(x.note)}</div></div>`).join('')}</div>`).join('');
    };
    $$('.nat-tabs .rv-mode').forEach(b => b.onclick = () => { tab = b.dataset.t; sessionStorage.setItem('natTab', tab); show(); });
    show();
  }

  // ======================================================================
  // 🎁 NHIỆM VỤ HẰNG NGÀY + ❄️ GIỮ CHUỖI (giống Daily Quests & Streak Freeze)
  // ======================================================================
  const QK = {
    xp: { icon: '⭐', f: n => `Kiếm ${n} XP` },
    ok: { icon: '✅', f: n => `Trả lời đúng ${n} câu` },
    daily: { icon: '🎯', f: () => 'Làm “Thử thách hôm nay”', link: '#/daily' },
    shadow: { icon: '🎙️', f: n => `Nói đuổi ${n} câu`, link: '#/shadow' },
    dict: { icon: '✍️', f: n => `Nghe chép ${n} câu`, link: '#/dictation' },
    chat: { icon: '💬', f: n => `Xong ${n} đoạn chat tình huống`, link: '#/chat' },
    stress: { icon: '🥁', f: n => `Đúng ${n} câu trọng âm`, link: '#/stress' }
  };
  const QPOOL = [['ok', 15], ['ok', 25], ['daily', 1], ['shadow', 5], ['dict', 3], ['chat', 1], ['stress', 8]];
  const FREEZE_MAX = 2;
  function seeded(str) {
    let h = 2166136261;
    for (let k = 0; k < str.length; k++) { h ^= str.charCodeAt(k); h = Math.imul(h, 16777619); }
    let a = h >>> 0;
    return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function questsFor(day) {
    const r = seeded('quest:' + day);
    const xp = r() < 0.5 ? ['xp', 30] : ['xp', 50];
    const p = QPOOL.slice();
    const a = p.splice(Math.floor(r() * p.length), 1)[0];
    const rest = p.filter(x => x[0] !== a[0]);
    const b = rest[Math.floor(r() * rest.length)];
    return [xp, a, b];
  }
  function qs() {
    const s = S(), t = today();
    if (!s.quest || s.quest.date !== t) s.quest = { date: t, c: {}, got: false, doneIds: [] };
    s.quest.c = s.quest.c || {}; s.quest.doneIds = s.quest.doneIds || [];
    return s.quest;
  }
  const qProg = (q, st) => {
    const [k, n] = q;
    const v = k === 'daily' ? ((S().daily || {})[st.date] != null ? 1 : 0) : (st.c[k] || 0);
    return [Math.min(v, n), n];
  };
  function checkQuests() {
    const st = qs(), list = questsFor(st.date);
    let delay = 900;
    list.forEach(q => {
      const id = q[0] + q[1], [v, n] = qProg(q, st);
      if (v >= n && !st.doneIds.includes(id)) {
        st.doneIds.push(id);
        setTimeout(() => toast(`✅ Xong nhiệm vụ: ${QK[q[0]].f(q[1])}`, 2200), delay); delay += 2300;
      }
    });
    if (!st.got && list.every(q => { const [v, n] = qProg(q, st); return v >= n; })) {
      st.got = true;
      const s = S(), had = s.freeze || 0;
      s.freeze = Math.min(FREEZE_MAX, had + 1);
      s.qd = [...new Set([...(s.qd || []), st.date])].sort().slice(-120);
      setTimeout(() => ED.addXP(20, `🎁 Xong cả 3 nhiệm vụ!${had < FREEZE_MAX ? ' +1 ❄️ giữ chuỗi' : ''}`), delay);
    }
    save();
  }
  function bump(k, n = 1) {
    const st = qs(); st.c[k] = (st.c[k] || 0) + n;
    checkQuests();
  }
  ED.EXT.xp.push((t, n) => { const st = qs(); st.c.xp = (st.c.xp || 0) + n; checkQuests(); });
  ED.EXT.answer.push(ok => {
    if (!ok) return;
    const st = qs(); st.c.ok = (st.c.ok || 0) + 1;
    if (/^#\/stress/.test(location.hash)) st.c.stress = (st.c.stress || 0) + 1;
    checkQuests();
  });
  function questCard() {
    const st = qs(), list = questsFor(st.date), s = S();
    const rows = list.map(q => {
      const [v, n] = qProg(q, st), k = QK[q[0]], ok = v >= n;
      const inner = `<span class="qi">${ok ? '✅' : k.icon}</span><span class="qn">${k.f(q[1])}</span><span class="qv">${v}/${n}</span><span class="bar thin"><i style="width:${v / n * 100}%"></i></span>`;
      return k.link && !ok ? `<a class="q-row" href="${k.link}">${inner}</a>` : `<div class="q-row${ok ? ' ok' : ''}">${inner}</div>`;
    }).join('');
    const fz = s.freeze || 0;
    return `<div class="card quest-card${st.got ? ' done' : ''}">
      <div class="card-head"><h3>🎁 Nhiệm vụ hôm nay</h3><span class="frz" title="Lần giữ chuỗi đang có">❄️ ${fz}/${FREEZE_MAX}</span></div>
      <div class="q-rows">${rows}</div>
      <p class="muted small">${st.got ? '🎉 Đã nhận thưởng hôm nay. Mai có nhiệm vụ mới!' : 'Xong cả 3: <b>+20 XP</b> và <b>1 lần ❄️ giữ chuỗi</b>'} – lỡ quên học 1 ngày, ❄️ tự giữ chuỗi 🔥 cho bạn (giữ tối đa ${FREEZE_MAX} lần).</p></div>`;
  }
  // Tìm vị trí ngay sau thẻ "Thử thách hôm nay" (đứng đầu danh sách thẻ mở rộng)
  ED.EXT.home.splice(Math.min(1, ED.EXT.home.length), 0, questCard);

  // Quên học: tự dùng ❄️ để giữ chuỗi ngày
  function applyFreeze() {
    const s = S();
    if (!s || !s.lastStudy || !(s.streak > 0) || !((s.freeze || 0) > 0)) return;
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const [y, m, d] = s.lastStudy.split('-').map(Number);
    const last = new Date(y, m - 1, d);
    const gap = Math.round((t - last) / 864e5) - 1; // số ngày bị bỏ lỡ
    if (gap < 1 || gap > s.freeze) return;
    const missed = [];
    for (let k = 1; k <= gap; k++) { const x = new Date(last); x.setDate(x.getDate() + k); missed.push(ymd(x)); }
    s.freeze -= gap;
    s.frz = [...new Set([...(s.frz || []), ...missed])].sort().slice(-60);
    const yd = new Date(t); yd.setDate(yd.getDate() - 1);
    s.lastStudy = ymd(yd);
    save();
    if (ED.updateHeader) ED.updateHeader();
    setTimeout(() => toast(`❄️ Bạn quên học ${gap === 1 ? 'hôm qua' : gap + ' ngày'} – đã dùng ${gap} lần giữ chuỗi. Chuỗi ${s.streak} ngày 🔥 vẫn còn!`, 4200), 1500);
  }
  ED.EXT.preXP.push(applyFreeze);
  setTimeout(applyFreeze, 2500); // chờ đồng bộ tài khoản (nếu có) rồi mới xét
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') applyFreeze(); });

  // ======================================================================
  // ➕ Lưu từ vào sổ & 🎬 xem từ trong video thật (YouGlish) ngay ở bảng chạm-từ
  // ======================================================================
  const ytUrl = w => `https://youglish.com/pronounce/${encodeURIComponent(w)}/english`;
  ED.EXT.tip.push((w, lw, g, el, v) => {
    const base = (g && g.base) || lw;
    const W = ED.WORDS[base] || ED.WORDS[lw];
    const vi = (g && g.vi) || (v && v.vi) || (W && W.w && W.w.vi) || '';
    const s = S(), mine = (s.mine || {})[base];
    const has = !!(s.srs[base] || (mine && !mine.del));
    const ctxEl = el.parentElement;
    let ex = ctxEl ? $$('.tw', ctxEl).map(x => x.textContent).join(' ') : '';
    if (ex.length > 160 || ex.split(' ').length < 3) ex = '';
    return `<div class="wt-act"><button class="mini" data-wt-save="${esc(base)}" data-vi="${esc(vi)}" data-ex="${esc(ex)}"${has ? ' disabled' : ''}>${has ? '✓ Đã có trong lịch ôn' : '➕ Lưu vào sổ từ'}</button>
      <a class="mini" href="${ytUrl(base)}" target="_blank" rel="noopener" title="Nghe người bản xứ nói từ này trong video YouTube (YouGlish)">🎬 Nghe trong video</a></div>`;
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-wt-save]');
    if (!b || b.disabled) return;
    e.preventDefault(); e.stopPropagation();
    const en = b.dataset.wtSave;
    let vi = b.dataset.vi;
    const W = ED.WORDS[en], lesson = !!(W && !(W.t && W.t.id === 'mine'));
    if (!lesson && !vi) { vi = (prompt(`Nghĩa tiếng Việt của “${en}” là gì?`) || '').trim(); if (!vi) return; }
    const r = ED.addMine ? ED.addMine(en, vi, b.dataset.ex) : false;
    if (!r) return;
    b.disabled = true; b.textContent = '✓ Đã lưu';
    toast(r === 'lesson' ? `🧠 Đã đưa “${en}” vào lịch ôn tập` : `📒 Đã lưu “${en}” vào Sổ từ – sẽ ôn từ ngày mai`, 2400);
  }, true);

  // ---------------- Thành tích mới ----------------
  if (ED.BADGES) ED.BADGES.push(
    { id: 'shadow50', icon: '🎙️', name: 'Bắt chước siêu đẳng', desc: 'Nói đuổi 50 câu', v: s => [(s.sh || {}).n || 0, 50] },
    { id: 'dict', icon: '✍️', name: 'Tai thính, tay nhanh', desc: 'Đạt ≥ 80% bài nghe chép', v: () => [(best('dict') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'stress', icon: '🥁', name: 'Nhấn đúng nhịp', desc: 'Đạt ≥ 80% bài trọng âm', v: () => [(best('stress') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'chat5', icon: '💬', name: 'Giao tiếp tự tin', desc: 'Đạt ⭐⭐⭐ ở 5 đoạn chat', v: s => [Object.keys(s.tests || {}).filter(k => k.startsWith('chat:') && s.tests[k].best >= 90).length, 5] },
    { id: 'nat', icon: '😎', name: 'Nói như người bản xứ', desc: 'Đạt ≥ 80% bài nói tự nhiên', v: () => [(best('nat') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'quest7', icon: '🎁', name: 'Chăm làm nhiệm vụ', desc: 'Xong đủ 3 nhiệm vụ trong 7 ngày', v: s => [(s.qd || []).length, 7] }
  );

  // ---------------- Ô luyện tập ở trang chủ ----------------
  if (ED.EXT.tools) ED.EXT.tools.push(
    () => ['#/dictation', '✍️', 'Nghe chép chính tả', best('dict') != null ? `Cao nhất: ${best('dict')}%` : 'Nghe rồi gõ lại từng chữ', 'ear'],
    () => ['#/shadow', '🎙️', 'Nói đuổi (shadowing)', (S().sh || {}).n ? `Đã nói ${S().sh.n} câu` : 'Nghe, nói theo, ghi âm', 'ear'],
    () => ['#/stress', '🥁', 'Trọng âm từ', best('stress') != null ? `Cao nhất: ${best('stress')}%` : 'ho-TEL hay HO-tel?', 'ear'],
    () => ['#/chat', '💬', 'Chat tình huống', `${CHATS.filter(c => best('chat:' + c.id) != null).length}/${CHATS.length} tình huống`, 'life'],
    () => ['#/natural', '😎', 'Nói tự nhiên hơn', 'Câu sách vở → câu đời thực', 'life']
  );

  // ---------------- Gộp tiến độ giữa các máy ----------------
  ED.EXT.merge.push((a, b, m) => {
    m.sh = { n: Math.max((a.sh || {}).n || 0, (b.sh || {}).n || 0) };
    const qa = a.quest, qb = b.quest;
    if (qa && qb && qa.date === qb.date) {
      const c = Object.assign({}, qa.c || {});
      Object.keys(qb.c || {}).forEach(k => { c[k] = Math.max(c[k] || 0, qb.c[k] || 0); });
      m.quest = { date: qa.date, c, got: !!(qa.got || qb.got), doneIds: [...new Set([...(qa.doneIds || []), ...(qb.doneIds || [])])] };
    } else if (qa || qb) m.quest = !qb || (qa && qa.date > qb.date) ? qa : qb;
    m.qd = [...new Set([...(a.qd || []), ...(b.qd || [])])].sort().slice(-120);
    m.frz = [...new Set([...(a.frz || []), ...(b.frz || [])])].sort().slice(-60);
  });

  // ---------------- Đăng ký trang ----------------
  Object.assign(ED.EXT.routes, {
    shadow: renderShadow,
    stress: renderStress,
    dictation: renderDictation,
    chat: h => (chatById[h[1]] ? renderChat(chatById[h[1]]) : renderChats()),
    natural: renderNatural
  });
  Object.assign(ED, { stressQ, natQ, diffWords, questsFor, CHATS, STRESS, QUEST: { QK, QPOOL, bump } });
});
