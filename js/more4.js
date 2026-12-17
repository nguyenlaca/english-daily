/* English Daily – Phần mở rộng (đợt 5)
   🔤 Bảng phiên âm IPA · 🔗 Nối âm & nuốt âm · 📖 Truyện song ngữ · 🎮 Góc trò chơi
   📕 Sổ câu sai · 🔍 Tìm lỗi sai · 📅 Lịch học & điểm mạnh/yếu · 🖨️ In sổ tay
   Nạp sau more3.js, trước app.js. */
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
  const hook = (ok, cls) => (ED.EXT.answer || []).forEach(f => { try { f(ok, cls); } catch (e) { /* ignore */ } });
  const alive = my => ED.runTokenNow() === my;
  const bump = (k, n) => { if (ED.QUEST) ED.QUEST.bump(k, n || 1); };
  // 4 lựa chọn: đáp án + phương án nhiễu (ưu tiên theo thứ tự nếu ordered)
  function opts4(right, pool, ordered, n = 4) {
    const out = [right];
    for (const x of (ordered ? pool : shuffle(pool))) { if (out.length >= n) break; if (x != null && x !== '' && !out.includes(x)) out.push(x); }
    return shuffle(out);
  }
  const tabs = (cls, list, cur) => `<div class="seg ${cls}">${list.map(([id, label]) => `<button class="seg-btn${id === cur ? ' active' : ''}" data-t="${id}">${label}</button>`).join('')}</div>`;
  function bindTabs(cls, key, onShow) {
    $$('.' + cls + ' .seg-btn').forEach(b => b.onclick = () => {
      ED.stopAll();
      $$('.' + cls + ' .seg-btn').forEach(x => x.classList.toggle('active', x === b));
      sessionStorage.setItem(key, b.dataset.t); onShow(b.dataset.t);
    });
  }
  // Từ vựng có sẵn trong các bài (đã mở khóa cấp độ) – dùng cho trò chơi
  function lessonWords(onlyOpen = true) {
    const seen = new Set(), out = [];
    ED.TOPICS.forEach(t => (onlyOpen ? ED.openWords(t) : t.vocab).forEach(w => {
      if (!w || !w.en || !w.vi || seen.has(w.en)) return; seen.add(w.en); out.push(Object.assign({ tid: t.id, ticon: t.icon }, w));
    }));
    return out;
  }

  // ======================================================================
  // 🔤 BẢNG PHIÊN ÂM IPA (44 âm) – chạm để nghe, mẹo cho người Việt, luyện đọc phiên âm
  // ======================================================================
  // [ký hiệu, nhóm, ví dụ (phần in đậm trong ngoặc vuông), mẹo, giọng Mỹ (nếu khác), khó với người Việt]
  const IPA = [
    ['iː', 'v', ['s[ee]', 't[ea]', 'sl[ee]p'], 'Giống “i” tiếng Việt nhưng KÉO DÀI, miệng cười căng sang hai bên.'],
    ['ɪ', 'v', ['s[i]t', 't[i]cket', 'b[i]g'], 'Ngắn và thả lỏng, nằm giữa “i” và “ê”. Đừng kéo dài thành /iː/: ship ≠ sheep.', '', 1],
    ['ʊ', 'v', ['b[oo]k', 'g[oo]d', 'p[u]t'], 'Ngắn, môi hơi tròn, lưỡi thả lỏng – như “u” rất ngắn.', '', 1],
    ['uː', 'v', ['f[oo]d', 'bl[ue]', 'tw[o]'], 'Giống “u” tiếng Việt kéo dài, môi tròn chu ra trước.'],
    ['e', 'v', ['b[e]d', 't[e]n', 'm[e]nu'], 'Gần giống “e” tiếng Việt, miệng mở vừa.'],
    ['ə', 'v', ['[a]bout', 'sof[a]', 'p[o]lice'], 'Âm “ơ” rất nhẹ, ngắn, KHÔNG nhấn – âm xuất hiện nhiều nhất trong tiếng Anh.', '', 1],
    ['ɜː', 'v', ['b[ir]d', 'w[or]k', '[ear]ly'], 'Như “ơ” kéo dài. Giọng Mỹ cong lưỡi thêm /r/.', 'ɜːr'],
    ['ɔː', 'v', ['s[aw]', 'w[a]lk', 'b[a]ll'], 'Như “o” tiếng Việt kéo dài, môi tròn.'],
    ['æ', 'v', ['c[a]t', 'b[a]g', 't[a]xi'], 'Há miệng rộng, âm nằm giữa “a” và “e”. Người Việt hay đọc thành “e”: bad ≠ bed.', '', 1],
    ['ʌ', 'v', ['c[u]p', 'b[u]s', 'm[o]ney'], 'Giống “ă/â” tiếng Việt, ngắn và dứt khoát.'],
    ['ɑː', 'v', ['f[a]ther', 'c[a]lm', 'c[ar]'], 'Như “a” tiếng Việt kéo dài, há miệng rộng.', 'ɑːr (car)'],
    ['ɒ', 'v', ['h[o]t', 'st[o]p', 'sh[o]p'], 'Giọng Anh: “o” ngắn, môi hơi tròn.', 'ɑː (hot = /hɑːt/)'],
    ['ɪə', 'd', ['h[ere]', 'n[ear]', 'b[eer]'], 'Lướt từ /ɪ/ sang /ə/, như “ia”.', 'ɪr'],
    ['eɪ', 'd', ['d[ay]', 'r[ai]n', 'g[a]te'], 'Như “ây”: lướt từ /e/ sang /ɪ/. Đừng đọc thành “ê” phẳng.', '', 1],
    ['ʊə', 'd', ['t[our]', 'c[ure]', 't[ou]rist'], 'Lướt “ua”.', 'ʊr'],
    ['ɔɪ', 'd', ['b[oy]', 't[oy]', 'c[oi]n'], 'Như “oi” tiếng Việt.'],
    ['əʊ', 'd', ['g[o]', 'n[o]', 'ph[o]ne'], 'Giọng Anh như “âu”. Đừng đọc thành “ô” phẳng: phone, hotel.', 'oʊ (như “ôu”)', 1],
    ['eə', 'd', ['h[air]', 'wh[ere]', 'ch[air]'], 'Lướt từ “e” sang “ơ”.', 'er'],
    ['aɪ', 'd', ['m[y]', 'n[i]ce', 'fl[igh]t'], 'Như “ai” tiếng Việt.'],
    ['aʊ', 'd', ['n[ow]', 'h[ou]se', 't[ow]n'], 'Như “ao” tiếng Việt.'],
    ['p', 'c', ['[p]en', 'ma[p]', 'ha[pp]y'], 'Bật hơi mạnh (để tay trước miệng sẽ thấy luồng hơi). Cuối từ phải khép môi: map, stop.', '', 1],
    ['b', 'c', ['[b]us', 'jo[b]', 'ba[b]y'], 'Như “b”; cuối từ (job, cab) vẫn phải khép môi.'],
    ['t', 'c', ['[t]ea', '[t]icket', 'wai[t]'], 'Đầu lưỡi chạm chân răng trên rồi BẬT HƠI – khác “t” tiếng Việt. Cuối từ đừng nuốt: wait, seat.', '', 1],
    ['d', 'c', ['[d]ay', 'be[d]', '[d]oor'], 'Đầu lưỡi chạm chân răng trên, có rung – gần “đ”. Cuối từ phải đọc rõ: bed, food.'],
    ['tʃ', 'c', ['[ch]eck', '[ch]eap', 'wa[tch]'], 'Như “ch” nhưng tròn môi và bật mạnh hơn.'],
    ['dʒ', 'c', ['[j]ob', '[j]uice', 'bri[dge]'], 'Như /tʃ/ nhưng rung cổ – “dj”. Đừng đọc thành “z”: juice, job.', '', 1],
    ['k', 'c', ['[c]ar', '[k]ey', 'boo[k]'], 'Bật hơi mạnh; cuối từ (book, back) phải đọc rõ.'],
    ['g', 'c', ['[g]o', 'ba[g]', 'bi[g]'], 'Như “g”; cuối từ (bag, big) vẫn phải có.'],
    ['f', 'c', ['[f]ish', 'co[ff]ee', 'lau[gh]'], 'Như “ph”: răng trên chạm môi dưới, thổi hơi.'],
    ['v', 'c', ['[v]ery', '[v]isa', 'fi[v]e'], 'Răng trên chạm môi dưới và rung. Cuối từ (five, have) đừng bỏ.'],
    ['θ', 'c', ['[th]ink', '[th]ree', 'ba[th]'], 'Đặt đầu lưỡi GIỮA hai hàm răng rồi thổi hơi – không có trong tiếng Việt. Đừng đọc thành “t” hay “x”.', '', 1],
    ['ð', 'c', ['[th]is', '[th]e', 'mo[th]er'], 'Như /θ/ nhưng rung cổ. Đừng đọc thành “d” hay “z”.', '', 1],
    ['s', 'c', ['[s]ee', 'bu[s]', '[c]ity'], 'Như “x” tiếng Việt; cuối từ (bus, rice) phải xì hơi rõ.'],
    ['z', 'c', ['[z]oo', 'i[s]', 'ro[s]e'], 'Như “d” giọng Bắc (z) – có rung. Cuối từ (is, cars) hay bị bỏ quên.', '', 1],
    ['ʃ', 'c', ['[sh]op', '[sh]ip', 'sta[ti]on'], 'Tròn môi đưa ra trước, thổi hơi như khi nói “suỵt”.'],
    ['ʒ', 'c', ['televi[s]ion', 'u[s]ually', 'mea[s]ure'], 'Như /ʃ/ nhưng có rung – gần “gi” đọc mềm. Ít gặp.'],
    ['m', 'c', ['[m]ap', 'roo[m]', 'su[mm]er'], 'Như “m” tiếng Việt.'],
    ['n', 'c', ['[n]o', '[n]ine', 'trai[n]'], 'Như “n”, hơi đi ra mũi.'],
    ['ŋ', 'c', ['si[ng]', 'morni[ng]', 'tha[n]k'], 'Như “ng” tiếng Việt – đuôi -ing.'],
    ['h', 'c', ['[h]ot', '[h]otel', '[h]elp'], 'Như “h” tiếng Việt, hơi nhẹ.'],
    ['l', 'c', ['[l]ike', 'hote[l]', 'ba[ll]'], 'Như “l”; CUỐI từ (hotel, ball) vẫn phải cong lưỡi chạm chân răng – đừng bỏ.', '', 1],
    ['r', 'c', ['[r]ed', '[r]ice', '[r]oom'], 'Cong lưỡi về sau, KHÔNG chạm vòm miệng, không rung như “r” tiếng Việt.', '', 1],
    ['w', 'c', ['[w]ater', '[w]indow', '[w]ay'], 'Tròn môi rồi mở ra nhanh – như “qu/oa”.'],
    ['j', 'c', ['[y]es', '[y]ou', '[y]ear'], 'Như “d” giọng Nam hoặc “i” lướt: yes, you.']
  ].map(([sym, g, ex, tip, us, hard]) => ({
    sym, g, tip, us: us || '', hard: !!hard,
    ex: ex.map(x => ({ w: x.replace(/[[\]]/g, ''), h: esc(x).replace(/\[([^\]]+)\]/, '<b>$1</b>') }))
  }));
  const IPA_G = { v: '🅰️ Nguyên âm đơn (12)', d: '🔀 Nguyên âm đôi (8)', c: '🅱️ Phụ âm (24)' };
  // cặp âm hay nhầm – dùng làm phương án nhiễu
  const IPA_NEAR = {
    'iː': ['ɪ', 'eɪ', 'e'], 'ɪ': ['iː', 'e', 'ə'], 'ʊ': ['uː', 'ʌ', 'ɔː'], 'uː': ['ʊ', 'əʊ', 'ɔː'], 'e': ['æ', 'ɪ', 'eɪ'], 'ə': ['ʌ', 'ɜː', 'e'],
    'ɜː': ['ə', 'ʌ', 'ɑː'], 'ɔː': ['ɒ', 'əʊ', 'ʊ'], 'æ': ['e', 'ʌ', 'ɑː'], 'ʌ': ['ɑː', 'æ', 'ə'], 'ɑː': ['ʌ', 'æ', 'ɔː'], 'ɒ': ['ɔː', 'ʌ', 'əʊ'],
    'eɪ': ['e', 'aɪ', 'iː'], 'ɔɪ': ['aɪ', 'əʊ', 'ɔː'], 'əʊ': ['ɔː', 'aʊ', 'uː'], 'aɪ': ['eɪ', 'ɔɪ', 'aʊ'], 'aʊ': ['əʊ', 'aɪ', 'ɔː'],
    'p': ['b', 'f', 't'], 'b': ['p', 'v', 'm'], 't': ['d', 'θ', 'tʃ'], 'd': ['t', 'ð', 'dʒ'], 'tʃ': ['ʃ', 'dʒ', 't'], 'dʒ': ['tʃ', 'z', 'ʒ'],
    'k': ['g', 't', 'h'], 'g': ['k', 'dʒ', 'd'], 'f': ['v', 'p', 'θ'], 'v': ['f', 'w', 'b'], 'θ': ['t', 's', 'ð'], 'ð': ['d', 'z', 'θ'],
    's': ['ʃ', 'z', 'θ'], 'z': ['s', 'ʒ', 'dʒ'], 'ʃ': ['s', 'tʃ', 'ʒ'], 'ʒ': ['ʃ', 'dʒ', 'z'], 'm': ['n', 'b', 'ŋ'], 'n': ['ŋ', 'l', 'm'],
    'ŋ': ['n', 'g', 'm'], 'h': ['k', 'f', 'w'], 'l': ['n', 'r', 'w'], 'r': ['l', 'w', 'j'], 'w': ['v', 'r', 'j'], 'j': ['dʒ', 'w', 'ɪ']
  };
  const ipaBy = Object.fromEntries(IPA.map(x => [x.sym, x]));
  const slash = s => `/${s}/`;
  // Câu hỏi 1: phần in đậm đọc là âm nào? (bỏ các âm chỉ có ở giọng Anh để khỏi lệch với giọng đọc Mỹ)
  function ipaSoundQ() {
    const x = pick(IPA.filter(i => !['ɒ', 'ɪə', 'ʊə', 'eə'].includes(i.sym)));
    const e = pick(x.ex);
    const pool = [...(IPA_NEAR[x.sym] || []), ...shuffle(IPA.filter(i => i.g === x.g).map(i => i.sym))];
    return {
      type: 'mcq', audio: e.w,
      prompt: `🎧 Nghe từ <span class="ipa-word">${e.h}</span> – phần <b>in đậm</b> đọc là âm nào?`,
      options: opts4(x.sym, pool, true).map(slash), correct: slash(x.sym),
      reveal: `<b>${slash(x.sym)}</b>${x.us ? ` <small>(giọng Mỹ: /${esc(x.us)}/)</small>` : ''} – ${x.ex.map(y => `${y.h} <button class="mini" data-say="${esc(y.w)}">🔊</button>`).join(' ')}<div class="small">💡 ${esc(x.tip)}</div>`
    };
  }
  // Câu hỏi 2: đọc phiên âm trong từ điển (dữ liệu bài học dùng phiên âm giọng Mỹ)
  let _ipaWords = null;
  const ipaWords = () => _ipaWords || (_ipaWords = lessonWords(false).filter(w => w.ipa && /^[a-z]+$/.test(w.en) && w.en.length >= 3));
  function ipaReadQ() {
    const ws = ipaWords(), w = pick(ws);
    const similar = shuffle(ws.filter(x => x.en !== w.en && (x.en[0] === w.en[0] || Math.abs(x.en.length - w.en.length) <= 1))).map(x => x.en);
    if (Math.random() < 0.6) {
      return {
        type: 'mcq', prompt: '🔎 Phiên âm này là từ nào?', html: `<div class="ipa-big">${esc(w.ipa)}</div>`,
        options: opts4(w.en, similar, true), correct: w.en,
        reveal: `<b>${esc(w.en)}</b> ${esc(w.ipa)} – ${esc(w.vi)} <button class="mini" data-say="${esc(w.en)}">🔊</button>`
      };
    }
    const sims = shuffle(ws.filter(x => x.en !== w.en && x.ipa !== w.ipa && (x.en[0] === w.en[0] || Math.abs(x.en.length - w.en.length) <= 1))).map(x => x.ipa);
    return {
      type: 'mcq', audio: w.en, prompt: `🎧 Nghe từ <b>${esc(w.en)}</b> (${esc(w.vi)}) – chọn phiên âm đúng`,
      options: opts4(w.ipa, sims, true), correct: w.ipa,
      reveal: `<b>${esc(w.en)}</b> = ${esc(w.ipa)}`
    };
  }
  function ipaPanel(x) {
    return `<div class="ipa-sym">${slash(x.sym)}</div>
      <div class="ipa-info"><div class="muted small">${IPA_G[x.g].replace(/\s*\(\d+\)/, '')}${x.hard ? ' · <span class="ipa-hard">⚠️ người Việt hay sai</span>' : ''}</div>
        <div class="ipa-tip">💡 ${esc(x.tip)}</div>${x.us ? `<div class="small">🇺🇸 Giọng Mỹ: <b>/${esc(x.us)}/</b></div>` : ''}
        <div class="ipa-exs">${x.ex.map(e => `<button class="chip" data-say="${esc(e.w)}">${e.h} 🔊</button>`).join('')}</div></div>`;
  }
  function renderIPA() {
    let tab = sessionStorage.getItem('ipaTab') || 'chart';
    app.innerHTML = head('🔤', 'Bảng phiên âm IPA', '44 âm của tiếng Anh. Đọc được phiên âm là tự tra được cách đọc của bất kỳ từ nào trong từ điển.') +
      tabs('ipa-tabs', [['chart', '📖 Bảng âm'], ['sound', '🎧 Nghe âm'], ['read', '🔎 Đọc phiên âm']], tab) + '<div id="ipaBox"></div>';
    const show = t => {
      tab = t; const box = $('#ipaBox');
      if (t === 'chart') {
        box.innerHTML = `<div class="card ipa-panel" id="ipaPanel">${ipaPanel(ipaBy['æ'])}</div>
          ${Object.keys(IPA_G).map(g => `<h2 class="section-title">${IPA_G[g]}</h2><div class="ipa-grid">${IPA.filter(x => x.g === g).map(x =>
            `<button class="ipa-tile${x.hard ? ' hard' : ''}" data-s="${esc(x.sym)}"><b>${slash(x.sym)}</b><small>${x.ex[0].h}</small></button>`).join('')}</div>`).join('')}
          <div class="card"><h3>📌 Ghi nhớ nhanh</h3><ul class="how-list">
            <li>Dấu <b>ː</b> nghĩa là âm <b>dài</b>: /iː/ dài, /ɪ/ ngắn.</li>
            <li>Dấu <b>ˈ</b> đứng trước âm tiết được <b>nhấn mạnh</b>: /ˈhæpi/ = HAP-py; <b>ˌ</b> là nhấn phụ.</li>
            <li>Ô có viền cam ⚠️ là âm người Việt hay đọc sai – nên luyện kỹ.</li>
            <li>Bảng này theo chuẩn sách giáo khoa (Anh-Anh). Từ điển trong web dùng <b>giọng Mỹ</b>: /oʊ/ thay cho /əʊ/, có /r/ sau nguyên âm (/ɪr/, /er/, /ɑːr/).</li></ul></div>`;
        $$('.ipa-tile', box).forEach(b => b.onclick = async () => {
          const x = ipaBy[b.dataset.s];
          $$('.ipa-tile', box).forEach(y => y.classList.toggle('on', y === b));
          $('#ipaPanel').innerHTML = ipaPanel(x);
          if (matchMedia('(max-width: 700px)').matches) $('#ipaPanel').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          ED.stopAll(); const my = ED.runTokenNow();
          for (const e of x.ex) { await speak(e.w); if (!alive(my)) return; await sleep(250); }
        });
        return;
      }
      box.innerHTML = '<div class="card" id="ipaQuiz"></div>';
      const reading = t === 'read';
      ED.runQuiz($('#ipaQuiz'), () => Array.from({ length: 10 }, () => (reading ? ipaReadQ() : ipaSoundQ())), (pct, after) => {
        saveTest(reading ? 'ipaR' : 'ipa', pct);
        if (pct >= 0.5) ED.addXP(10, '🔤 Luyện phiên âm xong!');
        after.innerHTML = '';
      }, reading ? '🔎 Đọc phiên âm (giọng Mỹ)' : '🎧 Phần in đậm đọc là âm nào?');
    };
    bindTabs('ipa-tabs', 'ipaTab', show);
    show(tab);
  }

  // ======================================================================
  // 🔗 NỐI ÂM & NUỐT ÂM – vì sao nghe người bản xứ nói không ra từ?
  // ======================================================================
  const LINK = [
    { id: 'link', icon: '🔗', name: 'Nối phụ âm với nguyên âm', rule: 'Từ trước kết thúc bằng PHỤ ÂM, từ sau bắt đầu bằng NGUYÊN ÂM → đọc dính liền như một từ.',
      ex: [['check in', 'che-kin', 'làm thủ tục'], ['turn off', 'tur-noff', 'tắt'], ['pick it up', 'pi-ki-tup', 'nhặt nó lên'], ['an apple', 'a-napple', 'một quả táo'],
        ['get out', 'ge-tout', 'ra ngoài'], ['Is it open?', 'i-zi-topen?', 'Có mở cửa không?'], ['Hold on a minute.', 'hol-do-na minute', 'Chờ một chút.'], ['Come in!', 'co-min!', 'Mời vào!']] },
    { id: 'weak', icon: '🪶', name: 'Âm yếu (đọc lướt)', rule: 'Các từ nhỏ như a, to, for, of, can, and, at, from thường đọc rất nhẹ thành /ə/. Vì vậy câu nghe như thiếu từ.',
      ex: [['a cup of tea', 'ə cup ə tea', 'một tách trà'], ['I can swim.', 'I kən swim', 'Tôi biết bơi.'], ['fish and chips', 'fish ən chips', 'cá và khoai tây chiên'],
        ['two for one', 'two fər one', 'mua một tặng một'], ['I want to go.', 'I want tə go', 'Tôi muốn đi.'], ['from Vietnam', 'frəm Vietnam', 'từ Việt Nam'], ['at the airport', 'ət thə airport', 'ở sân bay'], ['a lot of people', 'ə lot ə people', 'rất nhiều người']],
      note: 'Mẹo nghe <b>can</b> và <b>can’t</b>: “I <b>can</b> go” đọc nhẹ /kən/; “I <b>can’t</b> go” đọc mạnh, rõ /kænt/ (giọng Mỹ).' },
    { id: 'drop', icon: '✂️', name: 'Nuốt âm', rule: 'Khi 3 phụ âm đứng liền nhau, âm /t/ hoặc /d/ ở giữa thường bị bỏ đi cho dễ nói.',
      ex: [['next door', 'nex door', 'nhà bên cạnh'], ['last night', 'las night', 'tối qua'], ['first class', 'firs class', 'hạng nhất'], ['must be', 'mus be', 'chắc hẳn là'],
        ['handbag', 'hanbag', 'túi xách'], ['sandwich', 'sanwich', 'bánh mì kẹp'], ['old man', 'ol man', 'ông già'], ['Christmas', 'Chrismas', 'Giáng sinh']] },
    { id: 'flap', icon: '🇺🇸', name: 'Chữ T “mềm” giọng Mỹ', rule: 'Giọng Mỹ: chữ /t/ nằm giữa hai nguyên âm được đọc nhanh, nhẹ gần như /d/.',
      ex: [['water', 'wa-der', 'nước'], ['better', 'be-der', 'tốt hơn'], ['city', 'ci-dy', 'thành phố'], ['a lot of', 'a lo-dof', 'nhiều'],
        ['Get up!', 'ge-dup!', 'Dậy đi!'], ['bottle', 'bo-ddle', 'cái chai'], ['meeting', 'mee-ding', 'cuộc họp'], ['What a beautiful day!', 'wha-də beau-di-ful day', 'Ngày đẹp quá!']] },
    { id: 'glide', icon: '〰️', name: 'Thêm /j/, /w/ giữa hai nguyên âm', rule: 'Hai nguyên âm gặp nhau: chen nhẹ /j/ (sau i, ee, ay…) hoặc /w/ (sau u, oo, o…) để nối mượt.',
      ex: [['I am', 'I-yam', 'tôi là'], ['the end', 'thee-yend', 'kết thúc'], ['say it', 'say-yit', 'nói đi'], ['do it', 'do-wit', 'làm đi'],
        ['go out', 'go-wout', 'đi ra ngoài'], ['two eggs', 'two-weggs', 'hai quả trứng'], ['How are you?', 'how-wa-you?', 'Bạn khỏe không?'], ['see it', 'see-yit', 'thấy nó']] },
    { id: 'slang', icon: '💬', name: 'Dạng nói tắt (gonna, wanna…)', rule: 'Nói nhanh, người bản xứ gộp từ: gonna = going to, wanna = want to… Nên NGHE hiểu; khi nói với người lạ hoặc viết thì dùng dạng đầy đủ.',
      ex: [["I'm gonna check out at ten.", "I'm going to check out at ten.", 'Tôi sẽ trả phòng lúc 10 giờ.'], ['Do you wanna grab a coffee?', 'Do you want to grab a coffee?', 'Đi uống cà phê không?'],
        ['I gotta go.', 'I have got to go.', 'Tôi phải đi rồi.'], ["It's kinda expensive.", "It's kind of expensive.", 'Hơi đắt.'], ['Lemme see.', 'Let me see.', 'Để tôi xem.'],
        ['Gimme a sec.', 'Give me a second.', 'Đợi tôi một giây.'], ['Whatcha doing?', 'What are you doing?', 'Bạn đang làm gì đó?'], ['I dunno.', "I don't know.", 'Tôi không biết.']] }
  ];
  const SLANG = [['gonna', 'going to'], ['wanna', 'want to'], ['gotta', 'have got to'], ['kinda', 'kind of'], ['lemme', 'let me'], ['gimme', 'give me'],
    ['dunno', "don't know"], ['whatcha', 'what are you'], ['outta', 'out of'], ['lotta', 'a lot of'], ['shoulda', 'should have'], ['coulda', 'could have']];
  const CAN = [['I can swim.', 'Tôi biết bơi.', "I can't swim.", 'Tôi không biết bơi.'], ['She can drive.', 'Cô ấy biết lái xe.', "She can't drive.", 'Cô ấy không biết lái xe.'],
    ['We can park here.', 'Chúng ta được đỗ xe ở đây.', "We can't park here.", 'Chúng ta không được đỗ xe ở đây.'], ['You can smoke here.', 'Bạn được hút thuốc ở đây.', "You can't smoke here.", 'Bạn không được hút thuốc ở đây.'],
    ['I can come tomorrow.', 'Mai tôi đến được.', "I can't come tomorrow.", 'Mai tôi không đến được.'], ['He can speak French.', 'Anh ấy nói được tiếng Pháp.', "He can't speak French.", 'Anh ấy không nói được tiếng Pháp.']];
  // câu để đếm số từ (lấy từ bài học, 4–9 từ, không có chữ số)
  let _countPool = null;
  const countPool = () => _countPool || (_countPool = (() => {
    const seen = new Set(), out = [];
    ED.TOPICS.forEach(t => [...(t.phrases || []), ...(t.dialogue || [])].forEach(p => {
      const en = String(p.en || '').trim(), n = en.split(/\s+/).length;
      if (en && !seen.has(en) && !/\d/.test(en) && n >= 4 && n <= 9) { seen.add(en); out.push({ en, vi: p.vi, n }); }
    }));
    return out;
  })());
  function linkQ(kind) {
    kind = kind || pick(['count', 'count', 'sound', 'sound', 'slang', 'can']);
    if (kind === 'count') {
      const s = pick(countPool());
      const opts = shuffle([s.n - 1, s.n, s.n + 1, s.n + 2].map(String));
      return {
        type: 'mcq', audio: s.en, prompt: '🎧 Nghe câu này – có <b>bao nhiêu từ</b>? <small class="muted">(I\'m, don\'t… tính là 1 từ)</small>',
        options: opts, correct: String(s.n),
        reveal: `<div class="lk-count">${s.en.split(/\s+/).map(w => `<span>${esc(w)}</span>`).join('')}</div><div class="small muted">${esc(s.vi)}</div>`
      };
    }
    if (kind === 'slang') {
      const [sl, full] = pick(SLANG);
      const ex = LINK.find(l => l.id === 'slang').ex.find(e => e[0].toLowerCase().includes(sl));
      return {
        type: 'mcq', audio: ex ? ex[0] : sl,
        prompt: `💬 “<b>${sl}</b>”${ex ? ` – trong câu <i>${esc(ex[0])}</i>` : ''} là dạng nói nhanh của…`,
        options: opts4(full, SLANG.map(x => x[1])), correct: full,
        reveal: `<b>${sl}</b> = ${esc(full)}${ex ? `<div class="small">${esc(ex[1])} – ${esc(ex[2])}</div>` : ''}`
      };
    }
    if (kind === 'can') {
      const c = pick(CAN), neg = Math.random() < 0.5;
      return {
        type: 'mcq', audio: neg ? c[2] : c[0], prompt: '🎧 Nghe kỹ <b>can</b> hay <b>can’t</b> – câu này nghĩa là gì?',
        options: shuffle([c[1], c[3]]), correct: neg ? c[3] : c[1],
        reveal: `<b>${esc(neg ? c[2] : c[0])}</b><div class="small">💡 can đọc nhẹ /kən/; can't đọc mạnh và rõ /kænt/.</div>`
      };
    }
    const L = pick(LINK.filter(l => l.id !== 'slang')), e = pick(L.ex);
    return {
      type: 'mcq', audio: e[0], prompt: `🎧 Nghe “<b>${esc(e[0])}</b>” – người bản xứ đọc nối nghe như thế nào?`,
      options: opts4(e[1], L.ex.map(x => x[1])), correct: e[1],
      reveal: `<b>${esc(e[0])}</b> → nghe như “${esc(e[1])}” <div class="small">${L.icon} ${esc(L.rule)}</div>`
    };
  }
  function renderLinking() {
    let tab = sessionStorage.getItem('lkTab') || 'learn';
    app.innerHTML = head('🔗', 'Nối âm & nuốt âm', 'Người bản xứ không đọc rời từng từ như sách: họ nối, nuốt, đọc lướt. Hiểu 6 hiện tượng này, tai bạn sẽ “mở” ra rất nhiều.') +
      tabs('lk-tabs', [['learn', '📖 Học'], ['quiz', '🎧 Luyện nghe']], tab) + '<div id="lkBox"></div>';
    const show = t => {
      const box = $('#lkBox');
      if (t === 'quiz') {
        box.innerHTML = '<div class="card" id="lkQuiz"></div><p class="muted small center">💡 Bấm 🐢 để nghe chậm. Bài đếm số từ là bài luyện tai kinh điển: các từ nhỏ như a, to, of rất dễ bị “mất”.</p>';
        ED.runQuiz($('#lkQuiz'), () => Array.from({ length: 10 }, () => linkQ()), (pct, after) => {
          saveTest('link', pct);
          if (pct >= 0.5) ED.addXP(10, '🔗 Luyện nối âm xong!');
          after.innerHTML = '';
        }, '🔗 Nghe như người bản xứ');
        return;
      }
      box.innerHTML = LINK.map(L => `<div class="card lk-card"><h3>${L.icon} ${esc(L.name)}</h3><p>${esc(L.rule)}</p>
        <div class="lk-list">${L.ex.map(e => `<div class="lk-row"><button class="mini" data-say="${esc(e[0])}" title="Nghe">🔊</button><button class="mini" data-say="${esc(e[0])}" data-slow="1" title="Nghe chậm">🐢</button>
          <span class="lk-en"><b>${esc(e[0])}</b> → <span class="lk-sl">${esc(e[1])}</span></span><small class="muted">${esc(e[2])}</small></div>`).join('')}</div>
        ${L.note ? `<p class="small notice-lite">💡 ${L.note}</p>` : ''}</div>`).join('');
    };
    bindTabs('lk-tabs', 'lkTab', show);
    show(tab);
  }

  // ======================================================================
  // 📖 TRUYỆN SONG NGỮ (kiểu Duolingo Stories): đọc từng câu, nghe giọng nhân vật, trả lời câu hỏi giữa truyện
  // Dòng: [người nói ('' = người kể), tiếng Anh, tiếng Việt]; câu hỏi: { at: sau dòng số, q, o: [đúng, sai, sai], why }
  // ======================================================================
  const STORIES = [
    {
      id: 'seat', icon: '✈️', title: 'The Window Seat', vi: 'Ghế cạnh cửa sổ', level: 'A1', cast: { Mai: ['👩', 1.2], Tom: ['👨', 0.85] },
      lines: [
        ['', 'Mai is flying to Singapore. It is her first time on a plane.', 'Mai đang bay đi Singapore. Đây là lần đầu cô đi máy bay.'],
        ['', 'She finds her seat, 23A. But a man is sitting there.', 'Cô tìm thấy ghế của mình, 23A. Nhưng có một người đàn ông đang ngồi đó.'],
        ['Mai', "Excuse me, I think you're in my seat. I have 23A.", 'Xin lỗi, hình như anh đang ngồi ghế của tôi. Tôi ngồi 23A.'],
        ['Tom', "Oh, sorry! I'm in 23B.", 'Ồ, xin lỗi! Tôi ngồi 23B.'],
        ['', 'Tom moves, and Mai sits by the window.', 'Tom chuyển chỗ, và Mai ngồi cạnh cửa sổ.'],
        ['Tom', 'Is this your first flight?', 'Đây là chuyến bay đầu tiên của cô à?'],
        ['Mai', "Yes, it is. I'm a little nervous.", 'Vâng. Tôi hơi lo.'],
        ['Tom', "Don't worry. Flying is very safe. Look, we're taking off!", 'Đừng lo. Đi máy bay rất an toàn. Nhìn kìa, mình đang cất cánh!'],
        ['', 'The plane goes up. The city looks very small.', 'Máy bay bay lên. Thành phố trông thật nhỏ bé.'],
        ['Mai', "Wow! It's beautiful!", 'Ồ! Đẹp quá!'],
        ['', 'She turns to Tom. His eyes are closed. His hands are holding the seat.', 'Cô quay sang Tom. Mắt anh nhắm lại. Hai tay anh bám chặt vào ghế.'],
        ['Mai', 'Are you okay?', 'Anh có sao không?'],
        ['Tom', 'To be honest… this is my first flight too!', 'Nói thật nhé… đây cũng là chuyến bay đầu tiên của tôi!']
      ],
      qs: [
        { at: 4, q: 'Why does Mai talk to the man?', o: ['He is in her seat.', 'She wants a drink.', 'He is her friend.'], why: 'Mai nói: “I think you’re in my seat.”' },
        { at: 7, q: 'How does Mai feel?', o: ['A little nervous', 'Very angry', 'Very tired'], why: 'Mai nói: “I’m a little nervous.”' },
        { at: 13, q: 'What is funny at the end?', o: ['Tom is nervous too.', 'Mai falls asleep.', 'The plane is late.'], why: 'Tom nói “this is my first flight too!” – anh ấy cũng sợ.' }
      ]
    },
    {
      id: 'room', icon: '🏨', title: 'A Room with a View', vi: 'Căn phòng nhìn ra sông', level: 'A2', cast: { Lan: ['👩', 1.2], Receptionist: ['👨‍💼', 0.9] },
      lines: [
        ['', 'Lan arrives at her hotel in Bangkok late at night.', 'Lan đến khách sạn ở Bangkok lúc đêm muộn.'],
        ['Receptionist', 'Good evening. Your room is 108, on the first floor.', 'Chào buổi tối. Phòng của chị là 108, ở tầng một.'],
        ['', 'The room is small, and it is right next to the elevator.', 'Căn phòng nhỏ, lại nằm ngay cạnh thang máy.'],
        ['', "Every few minutes, she hears 'Ding! Ding!' She can't sleep.", 'Cứ vài phút cô lại nghe “Ding! Ding!”. Cô không ngủ được.'],
        ['', 'She goes back to the front desk.', 'Cô quay lại quầy lễ tân.'],
        ['Lan', "I'm sorry to bother you, but my room is very noisy. Could I change rooms, please?", 'Xin lỗi đã làm phiền, nhưng phòng tôi ồn quá. Tôi đổi phòng được không?'],
        ['Receptionist', "I'm sorry about that. Let me check… We have a room on the twelfth floor.", 'Rất xin lỗi chị. Để tôi kiểm tra… Chúng tôi còn một phòng ở tầng mười hai.'],
        ['Receptionist', "It's bigger, and it has a view of the river. No extra charge.", 'Phòng rộng hơn và nhìn ra sông. Không tính thêm tiền.'],
        ['Lan', 'Really? Thank you so much!', 'Thật ạ? Cảm ơn anh nhiều lắm!'],
        ['', 'The next morning, Lan opens the curtains. The sun is rising over the river.', 'Sáng hôm sau, Lan kéo rèm cửa. Mặt trời đang mọc trên dòng sông.'],
        ['Lan', 'Being polite really works!', 'Lịch sự đúng là có tác dụng!']
      ],
      qs: [
        { at: 4, q: "What's the problem with the room?", o: ["It's noisy.", "It's too cold.", "It's too expensive."], why: 'Cô nghe “Ding! Ding!” cả đêm – phòng ồn (noisy).' },
        { at: 8, q: 'Does Lan pay more for the new room?', o: ['No, she doesn’t.', 'Yes, ten dollars.', 'Yes, double the price.'], why: 'No extra charge = không tính thêm tiền.' },
        { at: 11, q: 'What does Lan learn?', o: ['Asking politely can help.', 'Hotels are always noisy.', 'Elevators are dangerous.'], why: '“Being polite really works!” – lịch sự thì được giúp đỡ.' }
      ]
    },
    {
      id: 'spicy', icon: '🌶️', title: 'Not Too Spicy', vi: 'Đừng cay quá nhé', level: 'A1', cast: { Minh: ['👨', 0.9], Waiter: ['🧑‍🍳', 1.1] },
      lines: [
        ['', 'Minh is at a small restaurant in Bangkok.', 'Minh đang ở một nhà hàng nhỏ ở Bangkok.'],
        ['Waiter', 'Hi! What would you like?', 'Chào anh! Anh muốn dùng gì?'],
        ['Minh', "I'll have the green curry, please.", 'Cho tôi món cà ri xanh.'],
        ['Waiter', 'Spicy or not spicy?', 'Cay hay không cay?'],
        ['Minh', 'Hmm… a little spicy, please.', 'Ừm… cay một chút thôi.'],
        ['', 'Ten minutes later, the curry arrives. It smells great.', 'Mười phút sau, món cà ri được mang ra. Thơm phức.'],
        ['', 'Minh takes a big bite. His face turns red, and he starts to cough.', 'Minh ăn một miếng to. Mặt anh đỏ bừng và bắt đầu ho sặc sụa.'],
        ['Minh', 'Water! Can I have some water, please?', 'Nước! Cho tôi xin ít nước!'],
        ['Waiter', 'Here you go. Was it too spicy?', 'Nước đây ạ. Cay quá hả anh?'],
        ['Minh', 'Yes! I said a little spicy!', 'Đúng! Tôi nói cay một chút mà!'],
        ['Waiter', "Sorry! For us, this is a little spicy. Next time, say 'not spicy at all'.", 'Xin lỗi! Với chúng tôi thế này là cay một chút. Lần sau anh nói “not spicy at all” nhé.'],
        ['', 'Minh laughs and orders some rice and a mango smoothie.', 'Minh bật cười và gọi thêm cơm với sinh tố xoài.'],
        ['Minh', 'Lesson learned!', 'Rút ra bài học rồi!']
      ],
      qs: [
        { at: 5, q: 'What does Minh ask for?', o: ['A little spicy', 'Very spicy', 'Not spicy at all'], why: 'Minh nói: “a little spicy, please.”' },
        { at: 8, q: 'How is the curry for Minh?', o: ['Much too spicy', 'Too cold', 'Too sweet'], why: 'Mặt đỏ bừng, ho, xin nước – quá cay!' },
        { at: 13, q: 'What should Minh say next time?', o: ['Not spicy at all', 'Very spicy, please', 'A little spicy'], why: 'Người phục vụ khuyên: “say ‘not spicy at all’.”' }
      ]
    },
    {
      id: 'bag', icon: '🧳', title: 'Where Is My Suitcase?', vi: 'Va li của tôi đâu?', level: 'A2', cast: { Hung: ['👨', 0.9], Staff: ['👩‍💼', 1.15] },
      lines: [
        ['', 'Hung lands in Sydney. He waits at baggage claim for his suitcase.', 'Hùng hạ cánh ở Sydney. Anh chờ va li ở băng chuyền hành lý.'],
        ['', "Thirty minutes pass. All the other passengers leave. His suitcase isn't there.", 'Ba mươi phút trôi qua. Hành khách khác đều đã đi hết. Va li của anh vẫn không thấy.'],
        ['', 'He goes to the lost baggage desk.', 'Anh đến quầy hành lý thất lạc.'],
        ['Hung', "Hi. My suitcase didn't arrive. My flight was from Ho Chi Minh City.", 'Chào chị. Va li của tôi không tới. Tôi bay từ TP. Hồ Chí Minh.'],
        ['Staff', "I'm sorry to hear that. Can you describe it?", 'Rất tiếc. Anh mô tả nó được không?'],
        ['Hung', "It's a large black suitcase with a red ribbon on the handle.", 'Đó là va li đen cỡ lớn, có buộc dải ruy băng đỏ ở tay cầm.'],
        ['Staff', "Let me check… Ah, it's in Melbourne! It went on the wrong plane.", 'Để tôi kiểm tra… À, nó ở Melbourne! Nó bị đưa lên nhầm máy bay.'],
        ['Staff', "Don't worry. It will arrive tomorrow morning. We can deliver it to your hotel.", 'Đừng lo. Sáng mai nó sẽ tới. Chúng tôi có thể giao tới khách sạn của anh.'],
        ['Hung', "That's great. I'm staying at the Harbour Hotel. Here's my phone number.", 'Tốt quá. Tôi ở khách sạn Harbour. Đây là số điện thoại của tôi.'],
        ['', 'The next morning, someone knocks on his door. It is his suitcase – with the red ribbon.', 'Sáng hôm sau, có người gõ cửa. Đó là va li của anh – với dải ruy băng đỏ.'],
        ['Hung', 'Welcome back, my friend!', 'Chào mừng trở lại, bạn hiền!']
      ],
      qs: [
        { at: 2, q: 'Where is Hung waiting?', o: ['At baggage claim', 'At the gate', 'At the hotel'], why: 'He waits at baggage claim = băng chuyền nhận hành lý.' },
        { at: 7, q: 'Where is the suitcase?', o: ['In Melbourne', 'In Sydney', 'In Vietnam'], why: '“It’s in Melbourne! It went on the wrong plane.”' },
        { at: 11, q: 'How does Hung get his suitcase back?', o: ['The airline brings it to his hotel.', 'He flies to Melbourne.', 'He buys a new one.'], why: '“We can deliver it to your hotel.”' }
      ]
    },
    {
      id: 'taxi', icon: '🚕', title: 'The Long Way', vi: 'Đường vòng', level: 'A2', cast: { Linh: ['👩', 1.2], Driver: ['🧔', 0.8] },
      lines: [
        ['', 'Linh takes a taxi from the airport to her hotel.', 'Linh bắt taxi từ sân bay về khách sạn.'],
        ['Driver', 'Where to?', 'Đi đâu?'],
        ['Linh', 'The Grand Hotel, please. How long does it take?', 'Khách sạn Grand. Mất bao lâu vậy anh?'],
        ['Driver', 'About fifteen minutes.', 'Khoảng mười lăm phút.'],
        ['', 'Thirty minutes later, they are still driving. Linh checks the map on her phone.', 'Ba mươi phút sau, xe vẫn đang chạy. Linh xem bản đồ trên điện thoại.'],
        ['', 'The hotel is behind them! The driver is going the long way.', 'Khách sạn ở phía sau rồi! Tài xế đang đi đường vòng.'],
        ['Linh', 'Excuse me, I think we passed the hotel. It’s back there on the map.', 'Xin lỗi, hình như mình đi qua khách sạn rồi. Trên bản đồ nó ở phía sau.'],
        ['Driver', "Oh… really? Sorry, I'll turn around.", 'Ồ… thật à? Xin lỗi, tôi quay lại.'],
        ['', 'Five minutes later, they arrive. The meter says forty dollars.', 'Năm phút sau thì tới. Đồng hồ tính tiền báo bốn mươi đô.'],
        ['Linh', 'This should be a fifteen-minute trip. You went the wrong way.', 'Chuyến này lẽ ra chỉ mười lăm phút. Anh đi sai đường mà.'],
        ['Driver', 'Okay, okay. Twenty dollars is fine.', 'Thôi được. Hai mươi đô thôi.'],
        ['', 'From that day, Linh always opens the map before she gets in a taxi.', 'Từ hôm đó, lần nào lên taxi Linh cũng mở bản đồ trước.']
      ],
      qs: [
        { at: 6, q: 'What is the problem?', o: ['The driver is taking a longer route.', 'The taxi is broken.', 'Linh lost her phone.'], why: '“The driver is going the long way” = tài xế đi đường vòng.' },
        { at: 11, q: 'How much does Linh pay?', o: ['Twenty dollars', 'Forty dollars', 'Fifteen dollars'], why: '“Twenty dollars is fine.”' },
        { at: 12, q: 'What does Linh do now?', o: ['She checks the map in every taxi.', 'She never takes taxis.', 'She drives herself.'], why: 'Linh always opens the map before she gets in a taxi.' }
      ]
    },
    {
      id: 'tokyo', icon: '🗾', title: 'Lost in Tokyo', vi: 'Lạc ở Tokyo', level: 'A2', cast: { 'Mr. Tran': ['👴', 0.8], 'Mrs. Tran': ['👵', 1.1], Yuki: ['👩', 1.3] },
      lines: [
        ['', 'Mr. and Mrs. Tran are visiting Tokyo. They want to see a famous temple.', 'Ông bà Trần đang du lịch Tokyo. Họ muốn thăm một ngôi chùa nổi tiếng.'],
        ['Mrs. Tran', "I think we're lost. Everything is in Japanese!", 'Hình như mình lạc rồi. Chỗ nào cũng toàn chữ Nhật!'],
        ['Mr. Tran', "Let's ask someone.", 'Mình hỏi ai đó đi.'],
        ['', 'A young woman is waiting at the traffic lights.', 'Một cô gái trẻ đang đứng chờ ở đèn giao thông.'],
        ['Mr. Tran', 'Excuse me. Do you speak English?', 'Xin lỗi cô. Cô có nói tiếng Anh không?'],
        ['Yuki', 'A little. Can I help you?', 'Một chút ạ. Cháu giúp gì được ạ?'],
        ['Mr. Tran', "We're looking for Senso-ji Temple. Is it far from here?", 'Chúng tôi đang tìm chùa Senso-ji. Có xa đây không?'],
        ['Yuki', 'Not too far. Go straight for two blocks, then turn right at the big red gate.', 'Không xa lắm ạ. Đi thẳng hai dãy nhà, rồi rẽ phải ở cánh cổng lớn màu đỏ.'],
        ['Mrs. Tran', 'Straight for two blocks, then right at the red gate. Thank you!', 'Đi thẳng hai dãy nhà, rồi rẽ phải ở cổng đỏ. Cảm ơn cháu!'],
        ['Yuki', "Actually, I'm going that way too. Let's walk together!", 'Thật ra cháu cũng đi đường đó. Mình đi cùng nhé!'],
        ['', 'On the way, they talk about food, family and travel.', 'Trên đường đi, họ trò chuyện về ẩm thực, gia đình và du lịch.'],
        ['Mr. Tran', "If you visit Vietnam, please call us. We'll show you Hanoi!", 'Nếu cháu sang Việt Nam thì gọi ông bà nhé. Ông bà sẽ dẫn cháu đi chơi Hà Nội!']
      ],
      qs: [
        { at: 5, q: 'Who do they ask for help?', o: ['A young woman', 'A police officer', 'A taxi driver'], why: 'A young woman is waiting at the traffic lights.' },
        { at: 9, q: 'Where do they turn right?', o: ['At the big red gate', 'At the station', 'At the traffic lights'], why: '“turn right at the big red gate”' },
        { at: 12, q: 'Why does Yuki walk with them?', o: ['She is going the same way.', 'She is a tour guide.', 'She is their granddaughter.'], why: '“I’m going that way too.”' }
      ]
    },
    {
      id: 'sick', icon: '💊', title: 'Sick in Seoul', vi: 'Đau bụng ở Seoul', level: 'A2', cast: { Hoa: ['👩', 1.2], Pharmacist: ['👨‍⚕️', 0.85] },
      lines: [
        ['', 'Hoa is on holiday in Seoul. Last night she ate a lot of street food.', 'Hoa đang đi chơi ở Seoul. Tối qua cô ăn rất nhiều đồ ăn đường phố.'],
        ['', 'This morning she has a terrible stomachache.', 'Sáng nay cô bị đau bụng dữ dội.'],
        ['', 'She finds a pharmacy near her hotel.', 'Cô tìm được một hiệu thuốc gần khách sạn.'],
        ['Pharmacist', 'Good morning. How can I help you?', 'Chào cô. Tôi giúp gì được?'],
        ['Hoa', 'I have a stomachache. I ate a lot of spicy food last night.', 'Tôi bị đau bụng. Tối qua tôi ăn nhiều đồ cay quá.'],
        ['Pharmacist', 'Do you have a fever?', 'Cô có bị sốt không?'],
        ['Hoa', "No, I don't. But I feel a little sick.", 'Không ạ. Nhưng tôi hơi buồn nôn.'],
        ['Pharmacist', 'Take one of these after each meal, and drink lots of water.', 'Uống một viên sau mỗi bữa ăn, và uống thật nhiều nước.'],
        ['Hoa', 'One after each meal. Okay. How much is it?', 'Một viên sau mỗi bữa. Vâng. Bao nhiêu tiền ạ?'],
        ['Pharmacist', 'Eight thousand won. And maybe no street food today!', 'Tám nghìn won. Và hôm nay có lẽ đừng ăn đồ đường phố nữa nhé!'],
        ['', 'The next day, Hoa feels much better. She walks past the market…', 'Hôm sau, Hoa thấy khỏe hơn nhiều. Cô đi ngang qua khu chợ…'],
        ['Hoa', 'Just one small snack. Not spicy!', 'Chỉ một món nhỏ thôi. Không cay!']
      ],
      qs: [
        { at: 2, q: "What's wrong with Hoa?", o: ['She has a stomachache.', 'She has a headache.', 'She lost her passport.'], why: '“a terrible stomachache” = đau bụng dữ dội.' },
        { at: 7, q: 'Does Hoa have a fever?', o: ['No, she doesn’t.', 'Yes, a high fever.', 'Yes, a little.'], why: 'Hoa trả lời: “No, I don’t.”' },
        { at: 9, q: 'When should Hoa take the medicine?', o: ['After each meal', 'Only before bed', 'Every hour'], why: '“Take one of these after each meal.”' }
      ]
    },
    {
      id: 'gift', icon: '🎁', title: 'A Gift for Mom', vi: 'Quà cho mẹ', level: 'A2', cast: { Nam: ['👨', 0.95], Seller: ['🧕', 1.15] },
      lines: [
        ['', 'Nam is at a market in Bali. He wants to buy a gift for his mother.', 'Nam đang ở một khu chợ ở Bali. Anh muốn mua quà cho mẹ.'],
        ['Seller', 'Hello, my friend! Come and look. Very beautiful scarves!', 'Chào bạn! Vào xem đi. Khăn đẹp lắm!'],
        ['Nam', "Just looking, thanks… Actually, how much is this blue one?", 'Tôi xem thôi, cảm ơn… À mà, cái màu xanh này bao nhiêu?'],
        ['Seller', 'For you, three hundred thousand rupiah.', 'Với bạn thì ba trăm nghìn rupiah.'],
        ['Nam', "Hmm, that's a bit expensive. Is that your best price?", 'Hmm, hơi đắt. Đó là giá tốt nhất chưa?'],
        ['Seller', 'Okay, two hundred and fifty.', 'Thôi được, hai trăm năm mươi.'],
        ['Nam', 'If I buy two, can you do four hundred?', 'Nếu tôi mua hai cái, bốn trăm được không?'],
        ['Seller', 'Four hundred and fifty. Final price!', 'Bốn trăm năm mươi. Giá chót!'],
        ['Nam', 'Deal!', 'Chốt!'],
        ['', 'Nam buys a blue scarf for his mom and a red one for his sister.', 'Nam mua một chiếc khăn xanh cho mẹ và một chiếc đỏ cho em gái.'],
        ['', 'At the airport, he sees the same scarves in a shop… for two hundred thousand each!', 'Ở sân bay, anh thấy đúng loại khăn đó trong một cửa hàng… giá hai trăm nghìn một chiếc!'],
        ['Nam', 'Oh well. At least I practiced my English!', 'Thôi kệ. Ít ra mình cũng được luyện tiếng Anh!']
      ],
      qs: [
        { at: 3, q: 'What does Nam want to buy?', o: ['A scarf', 'A hat', 'A bag'], why: '“how much is this blue one?” – chiếc khăn màu xanh.' },
        { at: 9, q: 'How many scarves does Nam buy?', o: ['Two', 'One', 'Three'], why: '“If I buy two…” và cuối cùng “Deal!”' },
        { at: 12, q: 'Why is Nam surprised at the airport?', o: ['The scarves are cheaper there.', 'The scarves are more expensive.', 'He lost his scarves.'], why: 'Ở sân bay chỉ 200 nghìn/chiếc – rẻ hơn ở chợ!' }
      ]
    }
  ];
  const storyById = Object.fromEntries(STORIES.map(s => [s.id, s]));
  const voiceOf = (st, who) => (who && st.cast[who]) ? st.cast[who] : ['📖', 1];
  function renderStories() {
    const done = STORIES.filter(s => best('story:' + s.id) != null).length;
    app.innerHTML = head('📖', 'Truyện song ngữ', 'Truyện ngắn tình huống du lịch, có giọng đọc từng nhân vật. Đọc từng câu, chạm vào từ lạ để tra nghĩa, trả lời câu hỏi giữa truyện.') + `
      <p class="muted small">Đã đọc ${done}/${STORIES.length} truyện.</p>
      <div class="story-list">${STORIES.map(s => {
        const b = best('story:' + s.id);
        return `<a class="card story-item${b != null ? ' done' : ''}" href="#/stories/${s.id}"><span class="story-ic">${s.icon}</span>
          <span class="grow"><b>${esc(s.title)}</b><small class="muted">${esc(s.vi)} · ${s.level} · ${s.lines.length} câu</small></span>
          <span class="story-st">${b != null ? `✅ ${b}%` : 'Đọc →'}</span></a>`;
      }).join('')}</div>`;
  }
  function renderStory(st) {
    const viOn = () => localStorage.getItem('edStoryVi') === '1';
    app.innerHTML = head(st.icon, esc(st.title), `${esc(st.vi)} · Trình độ ${st.level}`, '#/stories') + `
      <div class="card story-card${viOn() ? ' show-vi' : ''}" id="stCard">
        <div class="story-top"><span class="muted small" id="stProg">0/${st.lines.length}</span><div class="bar thin"><i id="stBar"></i></div>
          <label class="chk-row small"><input type="checkbox" id="stVi"${viOn() ? ' checked' : ''}> 🇻🇳 Hiện nghĩa</label></div>
        <div class="story-cast">${Object.keys(st.cast).map(n => `<span>${st.cast[n][0]} ${esc(n)}</span>`).join('')}</div>
        <div class="story-body" id="stBody"></div>
        <div class="row center" id="stCtl"><button class="btn primary" id="stNext">▶️ Bắt đầu đọc</button></div>
      </div>`;
    $('#stVi').onchange = e => { localStorage.setItem('edStoryVi', e.target.checked ? '1' : '0'); $('#stCard').classList.toggle('show-vi', e.target.checked); };
    const body = $('#stBody'), ctl = $('#stCtl');
    let li = 0, right = 0, asked = 0;
    const sayLine = (k, opts) => { const [who, en] = st.lines[k]; return speak(en, Object.assign({ pitch: voiceOf(st, who)[1] }, opts || {})); };
    const lineHTML = (k) => {
      const [who, en, vi] = st.lines[k], v = voiceOf(st, who);
      return `<div class="st-line${who ? ' talk' : ' narr'}" data-k="${k}">${who ? `<span class="st-av" title="${esc(who)}">${v[0]}</span>` : ''}
        <div class="st-txt">${who ? `<b class="st-who">${esc(who)}</b>` : ''}<div class="en">${ED.tapWords(en)}</div><div class="vi">${esc(vi)}</div></div>
        <button class="mini st-say" data-k="${k}" title="Nghe">🔊</button></div>`;
    };
    body.addEventListener('click', e => { const b = e.target.closest('.st-say'); if (b) { e.preventDefault(); ED.stopAll(); sayLine(+b.dataset.k); } });
    const progress = () => { $('#stProg').textContent = `${li}/${st.lines.length}`; $('#stBar').style.width = (li / st.lines.length * 100) + '%'; };
    const ask = q => new Promise(resolve => {
      const opts = shuffle(q.o.slice());
      const el = document.createElement('div'); el.className = 'st-q';
      el.innerHTML = `<div class="st-qt">❓ ${esc(q.q)}</div><div class="opts">${opts.map((o, k) => `<button class="btn opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div class="feedback"></div>`;
      body.appendChild(el); ctl.classList.add('hidden');
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      let first = true;
      $$('.opt', el).forEach(b => b.onclick = () => {
        const pickd = opts[+b.dataset.k], ok = pickd === q.o[0];
        hook(ok, '');
        asked += first ? 1 : 0;
        if (ok) {
          if (first) right++;
          $$('.opt', el).forEach(x => { x.disabled = true; if (opts[+x.dataset.k] === q.o[0]) x.classList.add('right'); });
          const fb = $('.feedback', el); fb.className = 'feedback ok'; fb.innerHTML = `${first ? '🎉 Chính xác!' : '👍 Đúng rồi!'} <span class="small">${esc(q.why)}</span>`;
          ctl.classList.remove('hidden'); resolve();
        } else {
          b.disabled = true; b.classList.add('wrong'); first = false;
          const fb = $('.feedback', el); fb.className = 'feedback bad'; fb.textContent = '❌ Chưa đúng – đọc lại đoạn trên rồi chọn lại nhé.';
        }
      });
    });
    const finish = () => {
      const pct = st.qs.length ? right / st.qs.length : 1;
      const prev = best('story:' + st.id);
      saveTest('story:' + st.id, pct); bump('story', 1);
      ED.addXP(prev == null ? 12 : 5, '📖 Đọc xong truyện!');
      ctl.innerHTML = '';
      body.insertAdjacentHTML('beforeend', `<div class="st-end"><div class="emoji">${pct === 1 ? '🏆' : '👏'}</div><h3>Hết truyện!</h3>
        <p class="muted">Trả lời đúng ngay lần đầu ${right}/${st.qs.length} câu hỏi.</p>
        <div class="row center"><button class="btn" id="stPlay">🎧 Nghe lại cả truyện</button><button class="btn" id="stAgain">🔁 Đọc lại</button><a class="btn primary" href="#/stories">📚 Truyện khác</a></div></div>`);
      $('#stAgain').onclick = () => renderStory(st);
      $('#stPlay').onclick = async () => {
        ED.stopAll(); const my = ED.runTokenNow();
        for (let k = 0; k < st.lines.length; k++) {
          const el = $(`.st-line[data-k="${k}"]`, body);
          $$('.st-line', body).forEach(x => x.classList.toggle('playing', x === el));
          if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          await sayLine(k); if (!alive(my)) return; await sleep(350);
        }
        $$('.st-line', body).forEach(x => x.classList.remove('playing'));
      };
    };
    const step = async () => {
      if (li >= st.lines.length) return finish();
      ED.stopAll();
      body.insertAdjacentHTML('beforeend', lineHTML(li));
      const el = body.lastElementChild; el.classList.add('fresh');
      $$('.st-line', body).forEach(x => x.classList.toggle('playing', x === el));
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      const k = li; li++; progress();
      $('#stNext').textContent = li >= st.lines.length ? '🏁 Kết thúc' : 'Tiếp ▶';
      sayLine(k);
      const q = st.qs.find(x => x.at === li);
      if (q) await ask(q);
    };
    $('#stNext').onclick = step;
  }

  // ======================================================================
  // 🎮 GÓC TRÒ CHƠI: ⚡ Đúng/Sai 60 giây · 🎧 Nghe nhanh · 🔤 Đoán chữ · 🃏 Lật thẻ
  // ======================================================================
  const G = () => { const s = S(); s.games = s.games || {}; return s.games; };
  const GAMES = [
    { id: 'rush', icon: '⚡', name: 'Đúng hay sai?', sub: '60 giây – nghĩa này đúng không?', bestTxt: g => g.rush ? `Kỷ lục: ${g.rush} điểm` : 'Chưa chơi' },
    { id: 'listen', icon: '🎧', name: 'Nghe nhanh', sub: '60 giây – nghe từ, chọn nghĩa', bestTxt: g => g.listen ? `Kỷ lục: ${g.listen} điểm` : 'Chưa chơi' },
    { id: 'hang', icon: '🔤', name: 'Đoán chữ', sub: 'Đoán từng chữ cái, 6 mạng', bestTxt: g => g.hang ? `Đã đoán đúng ${g.hang} từ` : 'Chưa chơi' },
    { id: 'memo', icon: '🃏', name: 'Lật thẻ trí nhớ', sub: 'Tìm 6 cặp Anh – Việt', bestTxt: g => g.memo ? `Kỷ lục: ${g.memo} lượt` : 'Chưa chơi' }
  ];
  function renderGames(h) {
    const id = h && h[1];
    if (id === 'rush' || id === 'listen') return gameTimed(id);
    if (id === 'hang') return gameHang();
    if (id === 'memo') return gameMemo();
    const g = G();
    app.innerHTML = head('🎮', 'Góc trò chơi', 'Ôn từ vựng mà như chơi game – mỗi lượt chỉ 1–2 phút. Từ được lấy trong các bài bạn đã mở.') + `
      <div class="game-grid">${GAMES.map(x => `<a class="card game-tile" href="#/games/${x.id}"><span class="game-ic">${x.icon}</span><b>${x.name}</b><small class="muted">${x.sub}</small><span class="game-best">${x.bestTxt(g)}</span></a>`).join('')}</div>`;
  }
  const gameHead = (x, sub) => head(x.icon, x.name, sub, '#/games');
  function gameOver(box, id, score, unit, lowerBetter) {
    const g = G(), prev = g[id] || 0;
    const record = lowerBetter ? (!prev || score < prev) : score > prev;
    if (record) g[id] = score;
    bump('game', 1); save();
    const xp = id === 'memo' ? (score <= 12 ? 8 : 5) : Math.min(15, Math.floor(score / 3));
    if (xp > 0) ED.addXP(xp, record ? '🏆 Kỷ lục mới!' : '🎮 Chơi hay lắm!');
    return `<div class="center game-over"><div class="emoji">${record ? '🏆' : '🎮'}</div><h3>${score} ${unit}</h3>
      <p class="muted">${record ? (prev ? `Kỷ lục mới! (trước đó: ${prev})` : 'Kỷ lục đầu tiên!') : `Kỷ lục của bạn: ${g[id]} ${unit}`}</p></div>`;
  }
  // ⚡ & 🎧 – trò chơi 60 giây
  function gameTimed(id) {
    const x = GAMES.find(y => y.id === id), listen = id === 'listen';
    app.innerHTML = gameHead(x, listen ? 'Nghe từ tiếng Anh, chọn nghĩa đúng càng nhanh càng tốt. Đúng liên tiếp được cộng thưởng!' : 'Từ và nghĩa hiện ra – bấm ✓ nếu đúng, ✗ nếu sai. Trên máy tính dùng phím 1 / 2.') + '<div class="card game-box" id="gBox"></div>';
    const box = $('#gBox');
    const words = lessonWords();
    if (words.length < 8) { box.innerHTML = '<p>Hãy học vài chủ đề trước để có từ chơi nhé.</p>'; return; }
    const intro = () => {
      box.innerHTML = `<div class="center"><div class="emoji">${x.icon}</div><p>${words.length} từ trong kho của bạn. Bạn có <b>60 giây</b>.</p>
        <button class="btn primary big-go" id="gGo">▶️ Bắt đầu</button></div>`;
      $('#gGo').onclick = play;
    };
    let timer = null;
    window.addEventListener('hashchange', () => clearInterval(timer), { once: true });
    const play = () => {
      ED.stopAll(); const my = ED.runTokenNow();
      let score = 0, streak = 0, left = 60, cur = null, n = 0;
      box.innerHTML = `<div class="game-hud"><span>⏱️ <b id="gT">60</b>s</span><span>⭐ <b id="gS">0</b></span><span id="gK" class="g-streak"></span></div>
        <div class="bar thin g-time"><i id="gBar" style="width:100%"></i></div><div id="gQ" class="g-q"></div>`;
      const end = () => {
        clearInterval(timer);
        if (!alive(my)) return;
        box.innerHTML = gameOver(box, id, score, 'điểm') + `<div class="row center"><button class="btn primary" id="gAgain">🔁 Chơi lại</button><a class="btn" href="#/games">🎮 Trò khác</a></div>`;
        $('#gAgain').onclick = play;
      };
      timer = setInterval(() => {
        if (!alive(my)) { clearInterval(timer); return; }
        left--; $('#gT').textContent = left; $('#gBar').style.width = (left / 60 * 100) + '%';
        if (left <= 0) end();
      }, 1000);
      const answer = ok => {
        hook(ok, '');
        if (ok) { streak++; score += streak >= 10 ? 3 : streak >= 5 ? 2 : 1; } else streak = 0;
        $('#gS').textContent = score;
        $('#gK').textContent = streak >= 3 ? `🔥 x${streak >= 10 ? 3 : streak >= 5 ? 2 : 1} · ${streak} liên tiếp` : '';
        const q = $('#gQ'); q.classList.remove('flash-ok', 'flash-bad'); void q.offsetWidth; q.classList.add(ok ? 'flash-ok' : 'flash-bad');
        if (!ok && cur) toast(`${cur.en} = ${cur.vi}`, 1400);
        next();
      };
      const next = () => {
        n++;
        let w = pick(words); if (cur && w.en === cur.en) w = pick(words);
        cur = w;
        const q = $('#gQ');
        if (listen) {
          const opts = opts4(w.vi, shuffle(words.filter(y => y.vi !== w.vi)).slice(0, 6).map(y => y.vi));
          q.innerHTML = `<div class="g-word"><button class="btn round big" id="gSay">🔊</button></div><div class="opts g-opts">${opts.map((o, k) => `<button class="btn opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
          $('#gSay').onclick = () => speak(w.en);
          $$('.opt', q).forEach(b => b.onclick = () => answer(opts[+b.dataset.k] === w.vi));
          speak(w.en);
        } else {
          const truth = Math.random() < 0.5;
          const other = words.filter(y => y.vi !== w.vi);
          const shown = truth ? w.vi : pick(other).vi;
          q.innerHTML = `<div class="g-word"><b>${esc(w.en)}</b><span class="g-eq">=</span><span>${esc(shown)}</span></div>
            <div class="opts g-tf"><button class="btn opt g-yes" data-v="1">✓ Đúng</button><button class="btn opt g-no" data-v="0">✗ Sai</button></div>`;
          $$('.opt', q).forEach(b => b.onclick = () => answer((b.dataset.v === '1') === truth));
        }
      };
      next();
    };
    intro();
  }
  // 🔤 Đoán chữ: đoán từng chữ cái, có gợi ý nghĩa tiếng Việt
  function gameHang() {
    const x = GAMES.find(y => y.id === 'hang');
    app.innerHTML = gameHead(x, 'Đoán từng chữ cái của từ tiếng Anh. Có nghĩa tiếng Việt gợi ý, sai 6 lần là thua. Trên máy tính có thể gõ phím.') + '<div class="card game-box" id="gBox"></div>';
    const box = $('#gBox');
    const words = lessonWords().filter(w => /^[a-z]{4,10}$/.test(w.en));
    let win = 0, lost = 0;
    const round = () => {
      const w = pick(words), word = w.en.toUpperCase(), got = new Set(), bad = new Set();
      let over = false;
      const draw = () => {
        const shown = [...word].map(c => got.has(c) ? c : '_');
        const lives = 6 - bad.size, done = !shown.includes('_');
        box.innerHTML = `<div class="game-hud"><span class="hang-lives" aria-label="Còn ${Math.max(0, lives)} mạng">${'❤️'.repeat(Math.max(0, lives))}${'🤍'.repeat(6 - Math.max(0, lives))}</span><span>✅ ${win} · ❌ ${lost}</span></div>
          <div class="hang-hint">${w.ticon} <b>${esc(w.vi)}</b> <small class="muted">(${word.length} chữ cái)</small></div>
          <div class="hang-word">${shown.map(c => `<span>${c === '_' ? '' : c}</span>`).join('')}</div>
          <div class="hang-keys">${'QWERTYUIOPASDFGHJKLZXCVBNM'.split('').map(c => `<button class="hk${got.has(c) ? ' ok' : bad.has(c) ? ' no' : ''}" data-c="${c}"${got.has(c) || bad.has(c) || over ? ' disabled' : ''}>${c}</button>`).join('')}</div>
          <div id="hangRes" class="center"></div>`;
        $$('.hk', box).forEach(b => b.onclick = () => guess(b.dataset.c));
        if ((done || lives <= 0) && !over) {
          over = true;
          if (done) { win++; G().hang = (G().hang || 0) + 1; bump('game', 1); save(); ED.addXP(3, '🔤 Đoán đúng!'); hook(true, ''); } else { lost++; hook(false, ''); }
          $$('.hk', box).forEach(b => { b.disabled = true; });
          $('#hangRes').innerHTML = `<p>${done ? '🎉 Giỏi quá!' : '😅 Hết mạng rồi!'} Từ đó là <b>${esc(w.en)}</b> ${esc(w.ipa || '')} <button class="mini" data-say="${esc(w.en)}">🔊</button></p>
            <button class="btn primary" id="hangNext">Từ tiếp →</button>`;
          speak(w.en);
          $('#hangNext').onclick = round;
        }
      };
      const guess = c => {
        if (over || got.has(c) || bad.has(c)) return;
        (word.includes(c) ? got : bad).add(c);
        draw();
      };
      draw();
      keyHandler = e => {
        if (!document.body.contains(box) || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === 'Enter' && over) { const n = $('#hangNext'); if (n) n.click(); return; }
        if (/^[a-z]$/i.test(e.key)) { e.preventDefault(); guess(e.key.toUpperCase()); }
      };
    };
    round();
  }
  let keyHandler = null;
  document.addEventListener('keydown', e => { if (keyHandler && /^#\/games\/hang/.test(location.hash)) keyHandler(e); });
  // 🃏 Lật thẻ: tìm cặp Anh – Việt
  function gameMemo() {
    const x = GAMES.find(y => y.id === 'memo');
    app.innerHTML = gameHead(x, 'Lật 2 thẻ một lượt, tìm thẻ tiếng Anh và thẻ nghĩa tiếng Việt khớp nhau. Càng ít lượt càng giỏi!') + '<div class="card game-box" id="gBox"></div>';
    const box = $('#gBox');
    const play = () => {
      const ws = [];
      shuffle(lessonWords()).forEach(w => { if (ws.length < 6 && !ws.some(y => y.vi === w.vi || y.en === w.en)) ws.push(w); });
      const cards = shuffle(ws.flatMap((w, k) => [{ k, t: w.en, en: true }, { k, t: w.vi, en: false }]));
      let open = [], moves = 0, found = 0, lock = false;
      const t0 = Date.now();
      box.innerHTML = `<div class="game-hud"><span>🔁 <b id="mMoves">0</b> lượt</span><span>✅ <b id="mFound">0</b>/6 cặp</span></div>
        <div class="memo-grid">${cards.map((c, i) => `<button class="memo-card" data-i="${i}"><span class="mc-back">?</span><span class="mc-face${c.en ? ' en' : ''}">${esc(c.t)}</span></button>`).join('')}</div>`;
      $$('.memo-card', box).forEach(b => b.onclick = () => {
        const i = +b.dataset.i, c = cards[i];
        if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
        b.classList.add('up'); open.push([i, b]);
        if (c.en) speak(c.t);
        if (open.length < 2) return;
        moves++; $('#mMoves').textContent = moves;
        const [[i1, b1], [i2, b2]] = open; open = [];
        if (cards[i1].k === cards[i2].k && i1 !== i2) {
          b1.classList.add('done'); b2.classList.add('done'); found++; $('#mFound').textContent = found; hook(true, '');
          if (found === 6) setTimeout(() => {
            const sec = Math.round((Date.now() - t0) / 1000);
            box.innerHTML = gameOver(box, 'memo', moves, 'lượt', true) + `<p class="center muted">Thời gian: ${sec} giây</p>
              <div class="memo-sum">${ws.map(w => `<span><b>${esc(w.en)}</b> = ${esc(w.vi)} <button class="mini" data-say="${esc(w.en)}">🔊</button></span>`).join('')}</div>
              <div class="row center"><button class="btn primary" id="gAgain">🔁 Chơi lại</button><a class="btn" href="#/games">🎮 Trò khác</a></div>`;
            $('#gAgain').onclick = play;
          }, 500);
        } else {
          lock = true;
          setTimeout(() => { b1.classList.remove('up'); b2.classList.remove('up'); lock = false; }, 900);
        }
      });
    };
    play();
  }

  // ======================================================================
  // 📕 SỔ CÂU SAI – câu trả lời sai ở bất kỳ bài nào tự vào sổ; làm đúng 2 lần thì gạch khỏi sổ
  // (lưu riêng trên máy này để không làm nặng phần đồng bộ)
  // ======================================================================
  const MK = 'englishDaily.mist', MMAX = 60;
  const mLoad = () => { try { const a = JSON.parse(localStorage.getItem(MK) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const mSave = a => { try { localStorage.setItem(MK, JSON.stringify(a.slice(-MMAX))); } catch (e) { /* đầy bộ nhớ thì thôi */ } };
  const strip = h => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
  const qAns = q => q.type === 'mcq' ? q.correct : q.type === 'order' ? q.answer : (q.answers || [])[0];
  const qKey = q => [q.type, strip(q.prompt).slice(0, 80), q.text || '', q.audio || '', qAns(q) || ''].join('|');
  ED.EXT.answer.push((ok, cls, q) => {
    if (!q || !['mcq', 'type', 'order'].includes(q.type) || q.noMist) return;
    const onM = /^#\/mistakes/.test(location.hash);
    // câu đọc hiểu cần cả đoạn văn mới làm được → không đưa vào sổ
    if (!onM && /\/read$/.test(location.hash)) return;
    const k = q._k || qKey(q), a = mLoad(), i = a.findIndex(x => x._k === k);
    if (ok) {
      if (i < 0) return;
      a[i].ok = (a[i].ok || 0) + 1;
      if (a[i].ok >= 2) { a.splice(i, 1); const s = S(); s.mc = (s.mc || 0) + 1; save(); }
      mSave(a); return;
    }
    if (i >= 0) { const it = a.splice(i, 1)[0]; it.n = (it.n || 1) + 1; it.ok = 0; it.d = today(); a.push(it); mSave(a); return; }
    if (onM) return;
    let it;
    try { it = JSON.parse(JSON.stringify(q)); } catch (e) { return; }
    const size = JSON.stringify(it).length;
    if (!qAns(it) || size > 6000) return;
    Object.assign(it, { _k: k, n: 1, ok: 0, d: today(), src: location.hash || '#/' });
    a.push(it); mSave(a);
  });
  const srcName = h => {
    const p = String(h || '').replace(/^#\/?/, '').split('/');
    if (p[0] === 'topic' && ED.byId[p[1]]) return `${ED.byId[p[1]].icon} ${ED.byId[p[1]].name}`;
    const map = { review: '⚡ Ôn tập nhanh', srs: '🧠 Ôn tập hôm nay', test: '📝 Kiểm tra', daily: '🎯 Thử thách hôm nay', grammar: '📐 Ngữ pháp', alphabet: '🔤 Bảng chữ cái', nums: '🔢 Nghe số', stress: '🥁 Trọng âm', natural: '😎 Nói tự nhiên', announce: '📢 Thông báo', signs: '🪧 Biển báo', patterns: '🧱 Mẫu câu', arrival: '🛬 Nhập cảnh', ipa: '🔤 Phiên âm IPA', linking: '🔗 Nối âm', trip: '🧳 Chuyến đi', pron: '👄 Phát âm' };
    return map[p[0]] || '📚 Bài học';
  };
  function prepQ(it) {
    const q = Object.assign({}, it);
    if (q.type === 'mcq' && Array.isArray(q.options) && !q.options.some(o => /^✅|^❌/.test(o))) q.options = shuffle(q.options.slice());
    if (q.type === 'order' && Array.isArray(q.words)) q.words = shuffle(q.words.slice());
    return q;
  }
  function renderMistakes() {
    const a = mLoad(), s = S();
    app.innerHTML = head('📕', 'Sổ câu sai', 'Câu nào bạn trả lời sai (ở bài tập, ôn tập, kiểm tra…) sẽ tự vào đây. Làm đúng <b>2 lần</b> thì câu đó được gạch khỏi sổ.') + `
      <div class="card mist-top">
        <div class="mist-num"><b>${a.length}</b><span>câu đang chờ ôn</span></div>
        <div class="mist-num ok"><b>${s.mc || 0}</b><span>câu đã gạch khỏi sổ</span></div>
        ${a.length ? `<button class="btn primary" id="mGo">▶️ Ôn ${Math.min(10, a.length)} câu</button>` : ''}
      </div>
      <div id="mBox"></div>
      ${a.length ? `<div class="card"><div class="card-head"><h3>📋 Các câu trong sổ</h3><button class="btn small" id="mClear">🗑️ Xóa hết</button></div>
        <div class="mist-list">${a.slice().reverse().map(it => {
          const p = strip(it.prompt), body = it.text ? strip(it.text) : it.audio ? '🔊 ' + it.audio : '';
          return `<div class="mist-item" data-k="${esc(it._k)}">
            <div class="mi-main"><div class="mi-p">${esc(p.length > 90 ? p.slice(0, 88) + '…' : p)}</div>
              ${body ? `<div class="mi-t">${esc(body.length > 120 ? body.slice(0, 118) + '…' : body)}</div>` : ''}
              <div class="mi-a">✅ <b>${esc(strip(qAns(it)))}</b></div>
              <div class="mi-m muted small">${srcName(it.src)} · sai ${it.n || 1} lần · ${ED.fmtDay(it.d)}${it.ok ? ` · <span class="mi-ok">đúng ${it.ok}/2</span>` : ''}</div></div>
            <button class="mini mi-del" title="Bỏ câu này khỏi sổ" aria-label="Bỏ câu này khỏi sổ">✕</button></div>`;
        }).join('')}</div></div>`
        : `<div class="card center"><div class="emoji">🎉</div><p>Sổ đang trống – chưa có câu sai nào cần ôn.</p><p class="muted small">Cứ học bình thường, câu nào làm sai sẽ tự được ghi vào đây để bạn ôn lại.</p><a class="btn primary" href="#/review">⚡ Làm bài ôn tập nhanh</a></div>`}
      <p class="muted small">📱 Sổ này lưu trên máy này (không đồng bộ sang máy khác). Số câu đã gạch thì vẫn được đồng bộ.</p>`;
    const go = $('#mGo');
    if (go) go.onclick = () => {
      $('.mist-top').classList.add('hidden');
      const lst = $('.mist-list'); if (lst) lst.closest('.card').classList.add('hidden');
      const box = $('#mBox'); box.className = 'card';
      const c0 = s.mc || 0;
      ED.runQuiz(box, () => shuffle(mLoad()).slice(0, 10).map(prepQ), (pct, after) => {
        const gone = (S().mc || 0) - c0, left = mLoad().length;
        after.innerHTML = `<a class="btn primary" href="#/mistakes" id="mBack">📕 Về sổ (${left} câu)</a>`;
        $('#mBack').onclick = e => { e.preventDefault(); renderMistakes(); };
        if (gone > 0) toast(`✂️ Đã gạch ${gone} câu khỏi sổ!`, 2200);
      }, '📕 Ôn câu sai');
    };
    $$('.mi-del').forEach(b => b.onclick = () => {
      const k = b.closest('.mist-item').dataset.k;
      mSave(mLoad().filter(x => x._k !== k)); renderMistakes();
    });
    const clr = $('#mClear');
    if (clr) clr.onclick = () => { if (confirm('Xóa hết các câu trong sổ câu sai?')) { mSave([]); renderMistakes(); } };
  }

  // ======================================================================
  // 🔍 TÌM LỖI SAI – lỗi kinh điển của người Việt: chạm vào chữ sai rồi chọn cách sửa
  // ======================================================================
  // [câu (*chữ sai*), cách sửa ('' = bỏ chữ đó), 2 phương án nhiễu, giải thích]
  const ERRS = [
    ['I *very* like Vietnamese food.', 'really', ['much', 'so much'], '“very” không đứng trước động từ. Nói: I <b>really</b> like… hoặc I like … <b>very much</b>.'],
    ['She *go* to work by bus every day.', 'goes', ['going', 'gone'], 'Thì hiện tại đơn, chủ ngữ he/she/it → động từ thêm -s/-es: she <b>goes</b>.'],
    ['I *am* agree with you.', '', ['do', 'was'], '“agree” đã là động từ, không cần “am”: I <b>agree</b> with you.'],
    ['We arrived *in* the airport at 6 a.m.', 'at', ['on', 'to'], '<b>arrive at</b> + nơi cụ thể (sân bay, ga, khách sạn); <b>arrive in</b> + thành phố/quốc gia.'],
    ['There *is* many tourists in Hoi An.', 'are', ['be', 'has'], 'Danh từ số nhiều (many tourists) → <b>There are</b>.'],
    ['Can you *say* me the way to the station?', 'tell', ['speak', 'talk'], '<b>tell + người</b>: tell me. “say” không đi thẳng với người (say something to someone).'],
    ['I *have* 30 years old.', 'am', ['get', 'has'], 'Nói tuổi dùng “to be”, không dùng “have”: I <b>am</b> 30 (years old).'],
    ['This room is *biger* than that one.', 'bigger', ['more big', 'more bigger'], 'Tính từ ngắn kiểu phụ âm–nguyên âm–phụ âm: gấp đôi phụ âm cuối + -er: big → <b>bigger</b>.'],
    ['I look forward to *see* you in Da Nang.', 'seeing', ['saw', 'seen'], 'Trong “look forward <b>to</b>”, “to” là giới từ → theo sau là V-ing: to <b>seeing</b>.'],
    ['I need *an* information about the tour.', 'some', ['a', 'many'], '“information” không đếm được: <b>some</b> information / a piece of information.'],
    ['I *live* in Hanoi since 2015.', 'have lived', ['lived', 'am living'], 'Có “since/for” + việc kéo dài đến bây giờ → hiện tại hoàn thành: I <b>have lived</b>…'],
    ['Could you *borrow* me your pen?', 'lend', ['give back', 'take'], '<b>borrow</b> = mượn (của ai); <b>lend</b> = cho (ai) mượn: Could you <b>lend</b> me…? / Can I borrow…?'],
    ["I'm going *to* home now.", '', ['at', 'in'], 'Sau go/come/get, “home” không cần giới từ: go <b>home</b>, get home.'],
    ["It's *a* very good news!", '', ['an', 'one'], '“news” không đếm được, không dùng “a”: It\'s very good <b>news</b>.'],
    ['*How* is the weather like today?', 'What', ['Which', 'Who'], '<b>What</b> is the weather like? = How is the weather? Không dùng “How … like”.'],
    ['I stayed in Sapa *during* three days.', 'for', ['in', 'since'], '<b>for</b> + khoảng thời gian (for three days); <b>during</b> + sự kiện (during the trip).'],
    ['Call me when you *will* arrive.', '', ['would', 'shall'], 'Sau when/if/as soon as (nói về tương lai) dùng hiện tại đơn: when you <b>arrive</b>.'],
    ['There are too *much* people here.', 'many', ['lot', 'more'], '“people” đếm được → <b>many</b>/too many. “much” dùng cho danh từ không đếm được.'],
    ['Please *wait* me here.', 'wait for', ['waiting', 'wait to'], '<b>wait for</b> + người/vật: Please <b>wait for</b> me here.'],
    ["I'm afraid of *fly*.", 'flying', ['fly to', 'flew'], 'Sau giới từ (of, in, at, about…) động từ thêm -ing: afraid of <b>flying</b>.'],
    ["Let's *going* to the beach.", 'go', ['to go', 'went'], '<b>Let\'s + động từ nguyên mẫu</b> (không “to”): Let\'s <b>go</b>.'],
    ['He *don\'t* speak English.', "doesn't", ["isn't", 'not'], 'He/She/It → <b>doesn\'t</b> + động từ nguyên mẫu.'],
    ["I didn't *went* to the party.", 'go', ['gone', 'going'], 'Sau did/didn\'t dùng động từ nguyên mẫu: I didn\'t <b>go</b>.'],
    ['What time does the bus *leaves*?', 'leave', ['left', 'leaving'], 'Câu hỏi đã có “does” → động từ chính về nguyên mẫu: does the bus <b>leave</b>?'],
    ['I was born *on* 1990.', 'in', ['at', 'since'], '<b>in</b> + năm/tháng (in 1990, in May); <b>on</b> + ngày (on May 5th).'],
    ['See you *in* Monday!', 'on', ['at', 'by'], '<b>on</b> + thứ trong tuần / ngày cụ thể: on Monday.'],
    ['The meeting is *on* 3 p.m.', 'at', ['in', 'by'], '<b>at</b> + giờ: at 3 p.m., at noon.'],
    ['She is *more* taller than me.', '', ['most', 'very'], 'Tính từ ngắn so sánh hơn chỉ cần -er: <b>taller</b>, không thêm “more”.'],
    ['I want *buying* a SIM card.', 'to buy', ['buy', 'bought'], '<b>want + to + động từ</b>: I want <b>to buy</b>…'],
    ['How *much* bags can I bring?', 'many', ['long', 'often'], '“bags” đếm được → How <b>many</b>…? (How much dùng cho tiền hoặc thứ không đếm được.)'],
    ['I *have* visited Japan last year.', '', ['has', 'am'], 'Có mốc quá khứ (last year, yesterday, in 2019) → quá khứ đơn: I <b>visited</b> Japan last year.'],
    ['Is *it* a bank near here?', 'there', ['they', 'its'], 'Hỏi “có … không” ở đâu đó: <b>Is there</b> a bank near here?'],
    ['I am *interesting* in Vietnamese history.', 'interested', ['interest', 'interests'], '-ed = người cảm thấy: I\'m <b>interested</b>. -ing = vật gây ra cảm giác: an interesting book.'],
    ['The tour was so *bored*.', 'boring', ['bore', 'bores'], 'Chuyến đi gây chán → <b>boring</b>. Người cảm thấy chán → bored.'],
    ['He *explained* me the rules.', 'explained to', ['said', 'told to'], '<b>explain something to someone</b>: He explained the rules <b>to me</b>.'],
    ['Turn *on* left at the corner.', '', ['to', 'at'], 'Chỉ đường: <b>Turn left / Turn right</b> – không cần giới từ.'],
    ['The bus stop is in *front* the hotel.', 'front of', ['front to', 'fronts'], 'Dùng đủ cụm <b>in front of</b>: in front of the hotel.'],
    ['She can *speaks* three languages.', 'speak', ['spoke', 'speaking'], 'Sau can/could/will/should… dùng động từ nguyên mẫu: can <b>speak</b>.'],
    ['Would you like *go* with us?', 'to go', ['going', 'went'], '<b>Would you like + to + động từ?</b> = Bạn có muốn…?'],
    ['Excuse me, where *are* the toilet?', 'is', ['be', 'am'], '“the toilet” số ít → where <b>is</b>…?'],
    ['Our flight is *delay*.', 'delayed', ['delaying', 'delays'], 'Bị động: be + V3 → The flight is <b>delayed</b> (bị hoãn).'],
    ['I *loose* my passport yesterday.', 'lost', ['lose', 'loses'], '“yesterday” → quá khứ: lose – <b>lost</b> – lost. (“loose” là tính từ = lỏng.)'],
    ['The room has *a* air conditioner.', 'an', ['any', 'many'], 'Trước âm nguyên âm (theo cách đọc) dùng <b>an</b>: an air conditioner, an hour.'],
    ['It takes two *hour* to get there.', 'hours', ["hour's", 'houres'], 'Số nhiều: two <b>hours</b>.'],
    ["I've been waiting *since* two hours.", 'for', ['during', 'from'], '<b>since</b> + mốc thời gian (since 9 a.m.); <b>for</b> + khoảng thời gian (for two hours).'],
    ['Each room *have* a balcony.', 'has', ['having', 'are'], '<b>each + danh từ số ít</b> → động từ số ít: Each room <b>has</b>…'],
    ['Everybody *are* waiting for you.', 'is', ['be', 'were'], 'everybody / everyone / nobody → động từ số ít: Everybody <b>is</b>…'],
    ['I *maked* a reservation.', 'made', ['make', 'makes'], '“make” là động từ bất quy tắc: make – <b>made</b> – made.'],
    ['Can you speak more *slow*?', 'slowly', ['slows', 'slowing'], 'Bổ nghĩa cho động từ (speak) dùng trạng từ: speak more <b>slowly</b>.'],
    ['This is the *goodest* restaurant in town.', 'best', ['most good', 'better'], 'good – better – <b>best</b> (bất quy tắc).'],
    ['She is married *with* a doctor.', 'to', ['for', 'by'], '<b>be married to</b> someone = kết hôn với ai.'],
    ['Please *open* the light.', 'turn on', ['close', 'make'], 'Bật/tắt đèn, quạt, máy lạnh: <b>turn on / turn off</b> (không dùng open/close).'],
    ['I *go* to Da Lat last weekend.', 'went', ['goes', 'gone'], '“last weekend” → quá khứ đơn: <b>went</b>.'],
    ['I am used to *get* up early.', 'getting', ['got', 'gets'], '<b>be used to + V-ing</b> = quen với việc…: I\'m used to <b>getting</b> up early.'],
    ['You should *to* rest more.', '', ['for', 'be'], '<b>should + động từ nguyên mẫu</b>, không có “to”: You should <b>rest</b> more.'],
    ['There *have* a market near my hotel.', 'is', ['has', 'are'], 'Nói “có cái gì ở đâu” dùng <b>There is / There are</b>, không dùng “There have” (dịch từ chữ “có”).'],
    ['I *very* tired today.', 'am very', ['so', 'too'], 'Tiếng Anh cần “to be” trước tính từ: I <b>am</b> very tired.'],
    ['Yesterday I *buy* a new phone.', 'bought', ['buyed', 'buys'], '“Yesterday” → quá khứ: buy – <b>bought</b> – bought.'],
    ['My sister *she* works in a bank.', '', ['her', 'he'], 'Không lặp lại chủ ngữ: My sister <b>works</b> in a bank.']
  ];
  const parseErr = s => s.split(' ').map(tok => {
    const m = tok.match(/^(.*?)\*(.+?)\*(.*)$/);
    return m ? { pre: m[1], w: m[2], post: m[3], bad: true } : { pre: '', w: tok, post: '', bad: false };
  });
  const fixedSentence = (e) => {
    const toks = parseErr(e[0]);
    const out = toks.map(t => t.bad ? (e[1] ? t.pre + e[1] + t.post : (t.pre + t.post)) : t.w).filter(x => x !== '').join(' ');
    return out.charAt(0).toUpperCase() + out.slice(1);
  };
  function renderErrors() {
    app.innerHTML = head('🔍', 'Tìm lỗi sai', 'Mỗi câu có <b>đúng 1 chữ sai</b> – lỗi người Việt rất hay mắc. ① Chạm vào chữ sai ② Chọn cách sửa đúng.') + `
      <div class="card" id="eBox"></div>`;
    const box = $('#eBox');
    const intro = () => {
      const b = best('err');
      box.innerHTML = `<div class="center"><div class="emoji">🔍</div><p>${ERRS.length} câu mẫu · mỗi lượt <b>10 câu</b>, mỗi câu tối đa 2 điểm.</p>
        ${b != null ? `<p class="muted">Điểm cao nhất: <b>${b}%</b></p>` : ''}<button class="btn primary" id="eGo">▶️ Bắt đầu</button></div>`;
      $('#eGo').onclick = play;
    };
    const play = () => {
      ED.stopAll();
      const list = shuffle(ERRS.slice()).slice(0, 10);
      let i = 0, pts = 0, full = 0;
      const step = () => {
        if (i >= list.length) return finish();
        const e = list[i], toks = parseErr(e[0]);
        let p1 = 0;
        box.innerHTML = `<div class="q-top"><span class="muted small">Câu ${i + 1}/${list.length}</span><div class="bar thin"><i style="width:${i / list.length * 100}%"></i></div><span class="small">⭐ ${pts}</span></div>
          <p class="q-prompt">① Chạm vào <b>chữ bị sai</b>:</p>
          <div class="err-sent">${toks.map((t, k) => `<button class="err-w" data-k="${k}">${esc(t.pre + t.w + t.post)}</button>`).join(' ')}</div>
          <div id="eStep2"></div><div id="eFb" class="feedback"></div>
          <div class="row end"><button class="btn primary hidden" id="eNext">${i + 1 < list.length ? 'Câu tiếp →' : 'Xem kết quả'}</button></div>`;
        const badK = toks.findIndex(t => t.bad);
        $$('.err-w', box).forEach(b => b.onclick = () => {
          if (box.dataset.lock === '1') return;
          box.dataset.lock = '1';
          const k = +b.dataset.k, ok = k === badK;
          $$('.err-w', box).forEach(x => { x.disabled = true; if (+x.dataset.k === badK) x.classList.add('bad-w'); });
          if (!ok) b.classList.add('miss');
          if (ok) p1 = 1;
          hook(ok, '');
          step2(e, toks[badK]);
        });
        box.dataset.lock = '';
        const step2 = (e, t) => {
          const lab = x => x === '' ? '(bỏ chữ này)' : x;
          const opts = shuffle([e[1], ...e[2]]);
          $('#eStep2').innerHTML = `<p class="q-prompt">${p1 ? '✅ Đúng chỗ rồi!' : `❌ Chữ sai là <b>“${esc(t.w)}”</b>.`} ② Sửa <b>“${esc(t.w)}”</b> thành:</p>
            <div class="opts">${opts.map((o, k) => `<button class="btn opt" data-k="${k}">${esc(lab(o))}</button>`).join('')}</div>`;
          $$('#eStep2 .opt').forEach(b => b.onclick = () => {
            const o = opts[+b.dataset.k], ok = o === e[1];
            $$('#eStep2 .opt').forEach(x => { x.disabled = true; if (opts[+x.dataset.k] === e[1]) x.classList.add('right'); });
            if (!ok) b.classList.add('wrong');
            hook(ok, '');
            const got = p1 + (ok ? 1 : 0);
            pts += got;
            if (got === 2) { full++; bump('err', 1); ED.addXP(2); }
            const fixed = fixedSentence(e);
            const fb = $('#eFb');
            fb.className = 'feedback ' + (got === 2 ? 'ok' : got === 1 ? 'near' : 'bad');
            fb.innerHTML = `<div>${got === 2 ? '🎉 Chính xác!' : got === 1 ? '👌 Đúng một nửa.' : '❌ Chưa đúng.'} Câu đúng: <b>${esc(fixed)}</b> <button class="mini" data-say="${esc(fixed)}">🔊</button></div><div class="small">💡 ${e[3]}</div>`;
            speak(fixed);
            const n = $('#eNext'); n.classList.remove('hidden'); n.focus();
            n.onclick = () => { i++; step(); };
          });
        };
      };
      const finish = () => {
        const pct = pts / (list.length * 2);
        saveTest('err', pct);
        if (pct >= 0.8) ED.addXP(5, '🔍 Mắt tinh quá!');
        box.innerHTML = `<div class="center"><div class="emoji">${pct >= 0.8 ? '🏆' : pct >= 0.6 ? '👍' : '💪'}</div>
          <h3>${pts}/${list.length * 2} điểm</h3><p class="muted">Sửa trọn vẹn ${full}/${list.length} câu · cao nhất: ${best('err')}%</p>
          <div class="row center"><button class="btn primary" id="eAgain">🔁 Lượt mới</button><a class="btn" href="#/grammar">📐 Xem ngữ pháp</a></div></div>`;
        $('#eAgain').onclick = play;
      };
      step();
    };
    intro();
  }

  // ======================================================================
  // 📅 THỐNG KÊ NÂNG CAO: lịch học 16 tuần + điểm mạnh/yếu từng kỹ năng
  // ======================================================================
  function calCard(s) {
    const goal = s.goal || 50, frz = new Set(s.frz || []), days = s.days || {};
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const tk = ymd(t), dow = (t.getDay() + 6) % 7;
    const start = new Date(t); start.setDate(t.getDate() - dow - 7 * 15);
    const cells = [], months = [];
    let act = 0, tot = 0, run = 0, longest = 0;
    for (let c = 0; c < 16; c++) {
      const d = new Date(start); d.setDate(start.getDate() + c * 7);
      months.push(d.getDate() <= 7 || c === 0 ? `T${d.getMonth() + 1}` : '');
    }
    if (months[1]) months[0] = ''; // tránh 2 nhãn tháng dính nhau ở cột đầu
    for (let k = 0; k < 16 * 7; k++) {
      const d = new Date(start); d.setDate(start.getDate() + k);
      if (d > t) { cells.push('<i class="cal-c fut"></i>'); continue; }
      const key = ymd(d), v = days[key] || 0, fz = !v && frz.has(key);
      tot++;
      if (v > 0) act++;
      run = v > 0 || fz ? run + 1 : 0; longest = Math.max(longest, run);
      const lv = v <= 0 ? 0 : v < goal / 2 ? 1 : v < goal ? 2 : v < goal * 2 ? 3 : 4;
      cells.push(`<i class="cal-c l${lv}${fz ? ' fz' : ''}${key === tk ? ' now' : ''}" title="${ED.fmtDay(key)}: ${fz ? '❄️ giữ chuỗi' : v + ' XP'}"></i>`);
    }
    return `<div class="card cal-card"><div class="card-head"><h3>📅 Lịch học 16 tuần</h3><span class="muted small">Học <b>${act}</b>/${tot} ngày</span></div>
      <div class="cal-wrap"><div class="cal-days"><span>T2</span><span></span><span>T4</span><span></span><span>T6</span><span></span><span>CN</span></div>
        <div class="cal-main"><div class="cal-months">${months.map(m => `<span>${m}</span>`).join('')}</div>
        <div class="cal" role="img" aria-label="Lịch học: ${act} ngày có học trong ${tot} ngày gần đây">${cells.join('')}</div></div></div>
      <div class="cal-leg"><span>Ít</span><i class="cal-c l0"></i><i class="cal-c l1"></i><i class="cal-c l2"></i><i class="cal-c l3"></i><i class="cal-c l4"></i><span>Nhiều</span>
        <i class="cal-c fz"></i><span>❄️ giữ chuỗi</span></div>
      <p class="muted small">Ô đậm nhất = đạt gấp đôi mục tiêu ${goal} XP. Chuỗi dài nhất trong 16 tuần: <b>${longest}</b> ngày.</p></div>`;
  }
  function skillCard(s) {
    const T = ED.TOPICS, n = T.length || 1;
    const sk = id => T.filter(t => ED.skillDone(t.id, id)).length / n;
    const b = k => Math.min(1, (best(k) || 0) / 100);
    const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
    const chats = ED.CHATS || [];
    const known = Object.keys(s.known || {}).filter(en => ED.WORDS[en]).length;
    const totalW = T.reduce((a, t) => a + t.vocab.length, 0) || 1;
    const G = ED.GRAMMAR || [];
    const rows = [
      ['🎧', 'Nghe', avg([sk('listen'), b('dict'), b('ann'), b('ipa')]), '#/dictation', '✍️ Nghe chép chính tả'],
      ['🗣️', 'Nói & phát âm', avg([sk('speak'), Math.min(1, ((s.sh || {}).n || 0) / 50), b('stress'), b('link')]), '#/shadow', '🎙️ Nói đuổi'],
      ['💬', 'Giao tiếp', avg([chats.length ? avg(chats.map(c => b('chat:' + c.id))) : 0, b('nat'), b('arrq')]), '#/chat', '💬 Chat tình huống'],
      ['📖', 'Đọc hiểu', avg([sk('read'), avg(STORIES.map(x => b('story:' + x.id))), b('sign')]), '#/stories', '📖 Truyện song ngữ'],
      ['📐', 'Ngữ pháp & viết', avg([G.length ? G.filter(g => (s.gram || {})[g.id]).length / G.length : 0, b('err'), sk('write')]), '#/errors', '🔍 Tìm lỗi sai'],
      ['📚', 'Từ vựng', avg([Math.min(1, known / totalW * 2), sk('vocab')]), '#/srs', '🧠 Ôn tập hôm nay']
    ].map(r => { r[2] = Math.round(r[2] * 100); return r; });
    const weak = rows.slice().sort((x, y) => x[2] - y[2])[0], strong = rows.slice().sort((x, y) => y[2] - x[2])[0];
    return `<div class="card sk-card"><h3>💪 Điểm mạnh & điểm yếu</h3>
      <div class="sk-rows">${rows.map(r => `<a class="sk-row${r === weak ? ' weak' : ''}" href="${r[3]}"><span class="sk-ic">${r[0]}</span><span class="sk-nm">${r[1]}</span>
        <span class="bar thin"><i style="width:${Math.max(2, r[2])}%"></i></span><span class="sk-pc">${r[2]}</span></a>`).join('')}</div>
      <p class="sk-tip">💡 ${strong[2] > weak[2] ? `Mạnh nhất: <b>${strong[1]}</b>. ` : ''}Nên luyện thêm: <b>${weak[1]}</b> – thử <a href="${weak[3]}">${weak[4]}</a>.</p>
      <p class="muted small">Điểm 0–100 tính từ các kỹ năng đã xong trong từng chủ đề và điểm cao nhất ở các phần luyện tập.</p></div>`;
  }
  if (ED.EXT.stats) ED.EXT.stats.push(calCard, skillCard);

  // ======================================================================
  // 🖨️ IN SỔ TAY – câu nói / từ vựng / sổ từ riêng → in giấy hoặc lưu PDF mang theo
  // ======================================================================
  function renderPrint() {
    const s = S();
    const mine = Object.values(s.mine || {}).filter(x => x && !x.del && x.en);
    const travel = ED.TOPICS.filter(t => t.group === 'travel').map(t => t.id);
    let st;
    try { st = JSON.parse(sessionStorage.getItem('edPrint') || 'null'); } catch (e) { st = null; }
    st = Object.assign({ what: 'pb', tids: travel, ipa: true, hide: false }, st || {});
    app.innerHTML = head('🖨️', 'In sổ tay', 'Chọn nội dung rồi bấm <b>In / Lưu PDF</b>. Trên điện thoại: chọn “Lưu thành PDF” để xem lại khi không có mạng.') + `
      <div class="card no-print pr-ctl">
        ${tabs('pr-what', [['pb', '🗂️ Câu nói'], ['vocab', '📚 Từ vựng'], ['mine', `📒 Sổ từ (${mine.length})`]], st.what)}
        <div id="prTopicsWrap"><div class="row pr-sel"><span class="muted small">Chủ đề:</span><button class="mini" id="prAll">Chọn hết</button><button class="mini" id="prTravel">Du lịch</button><button class="mini" id="prNone">Bỏ chọn</button></div>
          <div class="pr-topics">${ED.TOPICS.map(t => `<button class="chip pr-t${st.tids.includes(t.id) ? ' on' : ''}" data-t="${t.id}">${t.icon} ${esc(t.name)}</button>`).join('')}</div></div>
        <div class="chk-row"><label><input type="checkbox" id="prIpa"${st.ipa ? ' checked' : ''}> Kèm phiên âm (từ vựng)</label>
          <label><input type="checkbox" id="prHide"${st.hide ? ' checked' : ''}> Che nghĩa tiếng Việt (để tự kiểm tra)</label></div>
        <div class="row"><button class="btn primary" id="prGo">🖨️ In / Lưu PDF</button><span class="muted small" id="prCount"></span></div>
      </div>
      <div class="print-area card" id="prArea"></div>`;
    const keep = () => sessionStorage.setItem('edPrint', JSON.stringify(st));
    const draw = () => {
      keep();
      $('#prTopicsWrap').hidden = st.what === 'mine';
      $$('.pr-t').forEach(b => b.classList.toggle('on', st.tids.includes(b.dataset.t)));
      const vi = x => st.hide ? '<span class="pr-blank"></span>' : esc(x);
      const sel = ED.TOPICS.filter(t => st.tids.includes(t.id));
      let title = '', body = '', count = 0;
      if (st.what === 'mine') {
        title = '📒 Sổ từ của tôi';
        count = mine.length;
        body = mine.length ? `<table class="pr-tbl">${mine.sort((x, y) => x.en.localeCompare(y.en)).map(w => `<tr><td><b>${esc(w.en)}</b>${w.ex ? `<div class="pr-ex">${esc(w.ex)}</div>` : ''}</td><td>${vi(w.vi)}</td></tr>`).join('')}</table>`
          : '<p class="muted">Sổ từ đang trống. Thêm từ ở “📒 Sổ từ của tôi” hoặc chạm vào từ trong bài rồi bấm ➕ Lưu.</p>';
      } else if (st.what === 'vocab') {
        title = '📚 Từ vựng theo chủ đề';
        body = sel.map(t => { count += t.vocab.length; return `<section class="pr-sec"><h3>${t.icon} ${esc(t.name)} <small>${esc(t.en)}</small></h3>
          <table class="pr-tbl">${t.vocab.map(w => `<tr><td><b>${esc(w.en)}</b>${st.ipa && w.ipa ? ` <span class="pr-ipa">${esc(w.ipa)}</span>` : ''}</td><td>${vi(w.vi)}</td><td class="pr-k">${s.known[w.en] ? '✓' : ''}</td></tr>`).join('')}</table></section>`; }).join('');
      } else {
        title = '🗂️ Câu nói theo tình huống';
        const pb = window.PHRASEBOOK || [];
        body = sel.map(t => {
          const seen = new Set(), rows = [];
          [...t.phrases, ...pb.filter(p => p.tag === t.id)].forEach(p => { const k = p.en.toLowerCase(); if (!seen.has(k)) { seen.add(k); rows.push(p); } });
          count += rows.length;
          return `<section class="pr-sec"><h3>${t.icon} ${esc(t.name)} <small>${esc(t.en)}</small></h3>
            <table class="pr-tbl">${rows.map(p => `<tr><td><b>${esc(p.en)}</b></td><td>${vi(p.vi)}</td></tr>`).join('')}</table></section>`;
        }).join('');
      }
      if (st.what !== 'mine' && !sel.length) body = '<p class="muted">Hãy chọn ít nhất 1 chủ đề ở trên.</p>';
      $('#prCount').textContent = count ? `${count} ${st.what === 'pb' ? 'câu' : 'từ'}` : '';
      $('#prArea').innerHTML = `<div class="pr-head"><b>🌏 English Daily</b> · ${title}<span>${ED.fmtDay(today())}/${new Date().getFullYear()}</span></div>${body}`;
      $('#prGo').disabled = !count;
    };
    bindTabs('pr-what', 'edPrintTab', t => { st.what = t; draw(); });
    $$('.pr-t').forEach(b => b.onclick = () => {
      const id = b.dataset.t;
      st.tids = st.tids.includes(id) ? st.tids.filter(x => x !== id) : [...st.tids, id];
      draw();
    });
    $('#prAll').onclick = () => { st.tids = ED.TOPICS.map(t => t.id); draw(); };
    $('#prTravel').onclick = () => { st.tids = travel.slice(); draw(); };
    $('#prNone').onclick = () => { st.tids = []; draw(); };
    $('#prIpa').onchange = e => { st.ipa = e.target.checked; draw(); };
    $('#prHide').onchange = e => { st.hide = e.target.checked; draw(); };
    $('#prGo').onclick = () => { try { window.print(); } catch (e) { toast('Trình duyệt này không hỗ trợ in.'); } };
    draw();
  }

  // ======================================================================
  // Nhiệm vụ mới · thành tích · ô ở trang chủ · gộp tiến độ · đăng ký trang
  // ======================================================================
  if (ED.QUEST) {
    Object.assign(ED.QUEST.QK, {
      story: { icon: '📖', f: n => `Đọc xong ${n} truyện song ngữ`, link: '#/stories' },
      game: { icon: '🎮', f: n => `Chơi ${n} lượt ở Góc trò chơi`, link: '#/games' },
      err: { icon: '🔍', f: n => `Sửa đúng ${n} câu sai`, link: '#/errors' }
    });
    ED.QUEST.QPOOL.push(['story', 1], ['game', 2], ['err', 5]);
  }
  if (ED.BADGES) ED.BADGES.push(
    { id: 'ipa', icon: '🔤', name: 'Đọc được phiên âm', desc: 'Đạt ≥ 80% bài đọc phiên âm IPA', v: () => [(best('ipaR') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'link', icon: '🔗', name: 'Nói liền mạch', desc: 'Đạt ≥ 80% bài nối âm', v: () => [(best('link') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'story5', icon: '📖', name: 'Mọt truyện', desc: 'Đọc xong 5 truyện song ngữ', v: s => [Object.keys(s.tests || {}).filter(k => k.startsWith('story:')).length, 5] },
    { id: 'rush30', icon: '⚡', name: 'Phản xạ thần tốc', desc: 'Đạt 30 điểm trò “Đúng hay sai?”', v: s => [Math.min(30, (s.games || {}).rush || 0), 30] },
    { id: 'err', icon: '🔍', name: 'Thám tử ngữ pháp', desc: 'Đạt ≥ 80% bài tìm lỗi sai', v: () => [(best('err') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'mist20', icon: '✂️', name: 'Không sai lần hai', desc: 'Gạch 20 câu khỏi sổ câu sai', v: s => [Math.min(20, s.mc || 0), 20] }
  );
  if (ED.EXT.tools) ED.EXT.tools.push(
    () => ['#/ipa', '🔤', 'Bảng phiên âm IPA', best('ipaR') != null ? `Đọc phiên âm: ${best('ipaR')}%` : '44 âm – chạm để nghe', 'ear'],
    () => ['#/linking', '🔗', 'Nối âm & nói nhanh', best('link') != null ? `Cao nhất: ${best('link')}%` : 'Vì sao người bản xứ nói nhanh?', 'ear'],
    () => ['#/stories', '📖', 'Truyện song ngữ', `${STORIES.filter(x => best('story:' + x.id) != null).length}/${STORIES.length} truyện đã đọc`, 'fun'],
    () => ['#/games', '🎮', 'Góc trò chơi', (S().games || {}).rush ? `Kỷ lục ⚡ ${S().games.rush} điểm` : '4 trò ôn từ 1–2 phút', 'fun'],
    () => ['#/errors', '🔍', 'Tìm lỗi sai', best('err') != null ? `Cao nhất: ${best('err')}%` : 'Lỗi người Việt hay mắc', 'fun'],
    () => { const n = mLoad().length; return ['#/mistakes', '📕', 'Sổ câu sai', n ? `${n} câu chờ ôn lại` : 'Câu làm sai tự lưu vào đây', 'prog']; },
    () => ['#/print', '🖨️', 'In sổ tay', 'In / lưu PDF mang theo', 'prog']
  );
  ED.EXT.merge.push((a, b, m) => {
    const ga = a.games || {}, gb = b.games || {}, g = {};
    ['rush', 'listen', 'hang'].forEach(k => { const v = Math.max(ga[k] || 0, gb[k] || 0); if (v) g[k] = v; });
    const mm = [ga.memo, gb.memo].filter(x => x > 0);
    if (mm.length) g.memo = Math.min(...mm);
    m.games = g;
    m.mc = Math.max(a.mc || 0, b.mc || 0);
  });
  Object.assign(ED.EXT.routes, {
    ipa: renderIPA,
    linking: renderLinking,
    stories: h => (storyById[h[1]] ? renderStory(storyById[h[1]]) : renderStories()),
    games: renderGames,
    mistakes: renderMistakes,
    errors: renderErrors,
    print: renderPrint
  });
  Object.assign(ED, { STORIES, ERRS, IPA, mistakes: { load: mLoad, save: mSave }, QB: { ipaSoundQ, ipaReadQ, linkQ, fixedSentence, parseErr } });
});
