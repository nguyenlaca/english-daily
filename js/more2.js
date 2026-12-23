/* English Daily – Phần mở rộng (đợt 3):
   📢 Nghe thông báo · 🪧 Biển báo & giấy tờ · 🛂 Tờ khai nhập cảnh · 🧩 Khung câu vạn năng
   🎯 Thử thách hôm nay · 🔠 Cỡ chữ · 🔔 Âm báo đúng/sai · ⌨️ Phím tắt 1–4
   Nạp sau more.js, trước app.js. */
(window.EDX = window.EDX || []).push(function (ED) {
  const { $, $$, esc, shuffle, ymd, app, speak, toast } = ED;
  const S = () => ED.S;
  const save = () => ED.save();
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const today = () => ymd(new Date());
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const head = (icon, title, sub, back = '#/') => `<a class="back" href="${back}">← ${back === '#/' ? 'Trang chủ' : 'Quay lại'}</a>
    <div class="topic-title"><span class="big-icon">${icon}</span><div><h1>${title}</h1>${sub ? `<div class="muted">${sub}</div>` : ''}</div></div>`;
  function saveTest(k, pct) {
    const s = S(); if (!s.tests || typeof s.tests !== 'object') s.tests = {};
    const p = Math.round(pct * 100), cur = s.tests[k] || {};
    s.tests[k] = { best: Math.max(cur.best || 0, p), last: p, date: today() }; save();
  }
  const best = k => ((S().tests || {})[k] || {}).best;
  // 4 lựa chọn: đáp án đúng + 3 phương án nhiễu (ordered = giữ thứ tự ưu tiên của pool)
  function opts4(right, pool, ordered) {
    const out = [right];
    for (const x of (ordered ? pool : shuffle(pool))) { if (out.length >= 4) break; if (x != null && x !== '' && !out.includes(x)) out.push(x); }
    return shuffle(out);
  }
  const mcq = (prompt, right, pool, extra, ordered) => Object.assign({ type: 'mcq', prompt, options: opts4(right, pool, ordered), correct: right }, extra || {});

  // ---------------- Số & giờ ----------------
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const w2 = n => n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  const pad2 = n => String(n).padStart(2, '0');
  const tm = (h, m) => `${h}:${pad2(m)}`;
  const hm = (h, m) => `${pad2(h)}:${pad2(m)}`;
  const sayTm = (h, m) => `${w2(h)} ${m === 0 ? "o'clock" : m < 10 ? 'oh ' + ONES[m] : w2(m)}`;
  const T = (h, m) => ({ d: tm(h, m), s: sayTm(h, m) });
  // Phương án nhiễu cho số: ưu tiên 13↔30, 12↔21 (người Việt hay nghe nhầm)
  function numAlts(n) {
    const pre = [];
    if (n >= 13 && n <= 19) pre.push((n - 10) * 10);
    if (n % 10 === 0 && n >= 30 && n <= 90) pre.push(n / 10 + 10);
    const s = String(n); if (s.length === 2 && s[1] !== '0' && s[0] !== s[1]) pre.push(+(s[1] + s[0]));
    return [...pre, ...shuffle([n + 1, n > 2 ? n - 1 : n + 3, n + 2, n > 3 ? n - 2 : n + 4, n + 10])].filter(x => x !== n && x > 0);
  }
  function timeAlts(h, m, f = tm, h24 = false) {
    const H = x => h24 ? (x + 24) % 24 : ((x + 11) % 12) + 1;
    const pre = [];
    if (m >= 13 && m <= 19) pre.push(f(h, (m - 10) * 10));
    if (m % 10 === 0 && m >= 30 && m <= 50) pre.push(f(h, m / 10 + 10));
    const rest = shuffle([f(H(h + 1), m), f(H(h - 1), m), f(h, (m + 30) % 60), f(h, (m + 15) % 60), f(H(h + 1), (m + 30) % 60)]);
    return [...pre, ...rest].filter(x => x !== f(h, m));
  }
  // Ghép câu: d = chữ hiển thị, s = chữ cho máy đọc (vd. số hiệu chuyến bay đọc từng ký tự)
  function A(strs, ...vals) {
    let d = '', s = '';
    strs.forEach((p, i) => {
      d += p; s += p;
      if (i < vals.length) { const v = vals[i]; d += v && typeof v === 'object' ? v.d : v; s += v && typeof v === 'object' ? v.s : v; }
    });
    return { d, s };
  }
  const AIRLINES = ['LA', 'PW', 'BS', 'GL'];
  function flight() {
    const c = pick(AIRLINES), n = rnd(12, 989);
    return { c, n, d: c + n, s: c.split('').join(' ') + ' ' + String(n).split('').join(' ') };
  }
  function flightAlts(f) {
    const s = String(f.n), rev = s.split('').reverse().join(''), other = () => pick(AIRLINES.filter(x => x !== f.c));
    const o = [];
    if (rev !== s && rev[0] !== '0') o.push(f.c + rev);
    o.push(other() + f.n, f.c + (f.n + 1), f.c + (f.n + 10));
    return o;
  }
  function gate() { const L = pick(['', '', 'B', 'C', 'D', 'E']), n = rnd(1, 40); return { L, n, d: L + n, s: (L ? L + ' ' : '') + n }; }
  function gateAlts(g) { const o = numAlts(g.n).map(x => g.L + x); if (g.L) o.splice(1, 0, pick(['B', 'C', 'D', 'E'].filter(x => x !== g.L)) + g.n); return o; }
  const CITIES = [['Tokyo', 'Tokyo'], ['Seoul', 'Seoul'], ['Singapore', 'Singapore'], ['Bangkok', 'Bangkok'], ['Sydney', 'Sydney'], ['London', 'London'],
    ['Paris', 'Paris'], ['Taipei', 'Đài Bắc'], ['Hong Kong', 'Hồng Kông'], ['Kuala Lumpur', 'Kuala Lumpur'], ['Osaka', 'Osaka'], ['Melbourne', 'Melbourne'], ['Dubai', 'Dubai']];
  const cityAlts = c => shuffle(CITIES.filter(x => x !== c)).map(x => x[0]);
  const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
  const mins = x => `${x} phút`;

  // ======================================================================
  // 📢 NGHE THÔNG BÁO (sân bay, máy bay, tàu xe, khách sạn…)
  // Mỗi mẫu trả về { en: {d, s}, vi, asks: [[câu hỏi, đáp án, phương án nhiễu]] }
  // ======================================================================
  const REASONS = [['bad weather', 'thời tiết xấu'], ['a technical problem', 'có sự cố kỹ thuật'], ['the late arrival of the aircraft', 'máy bay đến muộn'],
    ['heavy air traffic', 'đường bay quá đông'], ['a crew change', 'thay đổi tổ bay']];
  const PAX = ['Tran Thi Lan', 'Nguyen Van Minh', 'Le Thu Ha', 'Pham Quoc Bao', 'Do Thanh Tam', 'Vu Hoang Anh'];
  const MEALS = [['breakfast', 'bữa sáng'], ['lunch', 'bữa trưa'], ['dinner', 'bữa tối'], ['a light snack', 'đồ ăn nhẹ']];
  const DISHES = [['chicken with rice', 'gà với cơm'], ['beef with noodles', 'bò với mì'], ['fish with potatoes', 'cá với khoai tây'],
    ['pork with vegetables', 'thịt heo với rau'], ['pasta with tomato sauce', 'mì Ý sốt cà chua']];
  const STATIONS = ['Central Station', 'City Hall', 'Airport Terminal 2', 'Harbour Front', 'Riverside', 'Museum', 'Chinatown', 'Old Town', 'University', 'Main Street'];
  const TOWNS = ['Northbridge', 'Westfield', 'Kingston', 'Bayview', 'Greenwood', 'Hillside', 'Lakeside', 'Eastwood'];
  const LINES = [['Green', 'Xanh lá'], ['Red', 'Đỏ'], ['Blue', 'Xanh dương'], ['Yellow', 'Vàng'], ['Purple', 'Tím']];
  const PLACES = [['the night market', 'chợ đêm'], ['the old temple', 'ngôi chùa cổ'], ['the souvenir shop', 'cửa hàng lưu niệm'], ['the waterfall', 'thác nước'], ['the beach', 'bãi biển'], ['the palace', 'cung điện']];
  const SALE_ITEMS = [['shoes', 'giày', 'shoe'], ['bags', 'túi xách', 'bag'], ['jackets', 'áo khoác', 'clothing'], ['watches', 'đồng hồ', 'watch'], ['toys', 'đồ chơi', 'toy']];
  const combos = (a, b, all) => shuffle(all.filter(x => x !== a && x !== b)).flatMap(x => [`${a} hoặc ${x}`, `${x} hoặc ${b}`]);
  const ANN = {
    boarding() {
      const f = flight(), c = pick(CITIES), g = gate(), h = rnd(6, 11), m = pick([0, 5, 10, 15, 20, 30, 40, 45, 50]);
      return {
        en: A`Attention, please. Passengers on flight ${f} to ${c[0]}, please go to gate ${g}. Boarding will begin at ${T(h, m)}.`,
        vi: `Xin chú ý. Hành khách đi ${c[1]} trên chuyến bay ${f.d}, vui lòng đến cửa ${g.d}. Bắt đầu lên máy bay lúc ${tm(h, m)}.`,
        asks: [['Phải ra cửa (gate) số mấy?', g.d, gateAlts(g)], ['Mấy giờ bắt đầu lên máy bay?', tm(h, m), timeAlts(h, m)], ['Chuyến bay này đi đâu?', c[0], cityAlts(c)]]
      };
    },
    gateChange() {
      const f = flight(), c = pick(CITIES), g1 = gate(), n2 = numAlts(g1.n)[0], g2 = { L: g1.L, n: n2, d: g1.L + n2, s: (g1.L ? g1.L + ' ' : '') + n2 };
      return {
        en: A`Ladies and gentlemen, flight ${f} to ${c[0]} will now depart from gate ${g2} instead of gate ${g1}. We apologize for the inconvenience.`,
        vi: `Thưa quý khách, chuyến bay ${f.d} đi ${c[1]} nay sẽ khởi hành từ cửa ${g2.d} thay vì cửa ${g1.d}. Xin lỗi quý khách vì sự bất tiện.`,
        asks: [['Bây giờ phải ra cửa nào?', g2.d, [g1.d, ...gateAlts(g2)]]]
      };
    },
    delay() {
      const f = flight(), c = pick(CITIES), r = pick(REASONS), h = rnd(1, 11), m = pick([0, 10, 15, 20, 30, 40, 45, 50]);
      return {
        en: A`We regret to announce that flight ${f} to ${c[0]} has been delayed due to ${r[0]}. The new departure time is ${T(h, m)}.`,
        vi: `Chúng tôi rất tiếc phải thông báo chuyến bay ${f.d} đi ${c[1]} bị hoãn vì ${r[1]}. Giờ khởi hành mới là ${tm(h, m)}.`,
        asks: [['Vì sao chuyến bay bị trễ?', cap(r[1]), shuffle(REASONS.filter(x => x !== r)).map(x => cap(x[1]))], ['Giờ khởi hành mới là mấy giờ?', tm(h, m), timeAlts(h, m)]]
      };
    },
    finalCall() {
      const p = pick(PAX), c = pick(CITIES), f = flight(), g = gate(), mn = pick([5, 10, 15]);
      return {
        en: A`This is the final call for passenger ${p}, traveling to ${c[0]} on flight ${f}. Please go immediately to gate ${g}. The gate will close in ${mn} minutes.`,
        vi: `Đây là lần gọi cuối cùng cho hành khách ${p} đi ${c[1]} trên chuyến bay ${f.d}. Vui lòng đến ngay cửa ${g.d}. Cửa sẽ đóng sau ${mn} phút.`,
        asks: [['Hành khách nào đang được gọi?', p, shuffle(PAX.filter(x => x !== p))], ['Phải đến cửa số mấy?', g.d, gateAlts(g)], ['Bao lâu nữa cửa đóng?', mins(mn), numAlts(mn).map(mins)]]
      };
    },
    baggage() {
      const f = flight(), c = pick(CITIES), n = rnd(1, 16);
      return {
        en: A`Baggage from flight ${f} from ${c[0]} is now arriving at carousel ${n}.`,
        vi: `Hành lý của chuyến bay ${f.d} từ ${c[1]} đang được đưa ra băng chuyền số ${n}.`,
        asks: [['Lấy hành lý ở băng chuyền số mấy?', String(n), numAlts(n).map(String)], ['Đây là hành lý của chuyến bay từ đâu đến?', c[0], cityAlts(c)], ['Số hiệu chuyến bay là gì?', f.d, flightAlts(f)]]
      };
    },
    rules() {
      const v = pick([
        ['Please do not leave your baggage unattended. Unattended baggage may be removed and destroyed.', 'Vui lòng không để hành lý mà không có người trông. Hành lý bị bỏ lại có thể bị mang đi và tiêu hủy.',
          'Thông báo nhắc hành khách điều gì?', 'Luôn trông giữ hành lý của mình', ['Lấy hành lý ở băng chuyền', 'Cân hành lý trước khi gửi', 'Mang hành lý lên máy bay']],
        ['Liquids over 100 milliliters are not allowed in your hand luggage. Please put them in your checked baggage.', 'Chất lỏng trên 100 ml không được mang trong hành lý xách tay. Vui lòng để chúng trong hành lý ký gửi.',
          'Chất lỏng trên 100 ml phải để ở đâu?', 'Trong hành lý ký gửi', ['Trong hành lý xách tay', 'Trong túi áo', 'Bỏ vào thùng rác cạnh cửa']],
        ['Smoking is not allowed anywhere in the terminal, except in the smoking rooms.', 'Không được hút thuốc ở bất kỳ đâu trong nhà ga, trừ phòng hút thuốc.',
          'Được hút thuốc ở đâu?', 'Chỉ trong phòng hút thuốc', ['Ở mọi nơi trong nhà ga', 'Ở cửa ra máy bay', 'Không được hút ở đâu cả']],
        ['Passengers are reminded to keep their passports and boarding passes ready for inspection.', 'Xin nhắc hành khách chuẩn bị sẵn hộ chiếu và thẻ lên máy bay để kiểm tra.',
          'Hành khách cần chuẩn bị sẵn gì?', 'Hộ chiếu và thẻ lên máy bay', ['Vé tàu và tiền mặt', 'Hành lý ký gửi', 'Tờ khai hải quan và thẻ tín dụng']]
      ]);
      return { en: { d: v[0], s: v[0] }, vi: v[1], asks: [[v[2], v[3], v[4]]] };
    },
    landing() {
      const c = pick(CITIES), mn = pick([15, 20, 25, 30, 40]), h = rnd(1, 11), m = pick([0, 10, 15, 20, 30, 40, 45, 50]), deg = rnd(14, 34);
      return {
        en: A`Ladies and gentlemen, we will be landing in ${c[0]} in about ${mn} minutes. The local time is ${T(h, m)} and the temperature is ${deg} degrees Celsius. Please fasten your seat belts.`,
        vi: `Thưa quý khách, chúng ta sẽ hạ cánh xuống ${c[1]} trong khoảng ${mn} phút nữa. Giờ địa phương là ${tm(h, m)}, nhiệt độ ${deg} độ C. Vui lòng thắt dây an toàn.`,
        asks: [['Khoảng bao lâu nữa máy bay hạ cánh?', mins(mn), numAlts(mn).map(mins)], ['Giờ địa phương ở nơi đến là mấy giờ?', tm(h, m), timeAlts(h, m)], ['Nhiệt độ ở nơi đến là bao nhiêu?', `${deg}°C`, numAlts(deg).map(x => x + '°C')]]
      };
    },
    meal() {
      const ml = pick(MEALS), [d1, d2] = shuffle(DISHES).slice(0, 2);
      const txt = `In a few minutes, we will be serving ${ml[0]}. Today you can choose ${d1[0]} or ${d2[0]}. Vegetarian meals are also available.`;
      return {
        en: { d: txt, s: txt },
        vi: `Ít phút nữa chúng tôi sẽ phục vụ ${ml[1]}. Hôm nay quý khách có thể chọn ${d1[1]} hoặc ${d2[1]}. Có cả suất ăn chay.`,
        asks: [['Sắp được phục vụ bữa gì?', cap(ml[1]), MEALS.filter(x => x !== ml).map(x => cap(x[1]))],
          ['Hôm nay có những món nào?', cap(`${d1[1]} hoặc ${d2[1]}`), combos(d1[1], d2[1], DISHES.map(x => x[1])).map(cap)]]
      };
    },
    turbulence() {
      const txt = 'The captain has turned on the seat belt sign. We are expecting some turbulence. Please return to your seats and fasten your seat belts.';
      return {
        en: { d: txt, s: txt },
        vi: 'Cơ trưởng đã bật đèn báo thắt dây an toàn. Sắp có nhiễu động (máy bay rung lắc). Quý khách vui lòng về chỗ ngồi và thắt dây an toàn.',
        asks: [['Hành khách cần làm gì?', 'Về chỗ ngồi và thắt dây an toàn', ['Chuẩn bị hộ chiếu', 'Lấy hành lý xuống', 'Đi ra cửa sau máy bay']],
          ['Vì sao phải làm vậy?', 'Sắp có nhiễu động (rung lắc)', ['Máy bay sắp hạ cánh', 'Sắp phục vụ bữa ăn', 'Có hành khách bị ốm']]]
      };
    },
    arrivalCard() {
      const co = pick([['Australia', 'Úc'], ['Japan', 'Nhật Bản'], ['Singapore', 'Singapore'], ['Thailand', 'Thái Lan'], ['New Zealand', 'New Zealand']]);
      const txt = `Passengers who are not citizens of ${co[0]}, please fill in an arrival card before landing. You will need to show it at immigration.`;
      return {
        en: { d: txt, s: txt },
        vi: `Hành khách không phải công dân ${co[1]}, vui lòng điền tờ khai nhập cảnh trước khi hạ cánh. Quý khách sẽ cần đưa tờ này ở quầy nhập cảnh.`,
        asks: [['Hành khách cần làm gì trước khi hạ cánh?', 'Điền tờ khai nhập cảnh', ['Mua hàng miễn thuế', 'Đổi tiền', 'Tắt điện thoại']],
          ['Tờ khai này phải đưa cho ai xem?', 'Quầy kiểm tra nhập cảnh', ['Tiếp viên hàng không', 'Quầy đổi tiền', 'Tài xế taxi']]]
      };
    },
    dutyFree() {
      const pay = pick([['cash and all major credit cards', 'Tiền mặt và thẻ tín dụng'], ['credit cards only', 'Chỉ thẻ tín dụng'], ['cash only', 'Chỉ tiền mặt'], ['US dollars and credit cards', 'Đô la Mỹ và thẻ tín dụng']]);
      const txt = `Our duty-free trolley will be coming through the cabin shortly. We accept ${pay[0]}.`;
      return {
        en: { d: txt, s: txt },
        vi: `Xe đẩy hàng miễn thuế sẽ đi qua khoang khách trong ít phút nữa. Chúng tôi nhận ${pay[1].toLowerCase()}.`,
        asks: [['Có thể trả tiền bằng gì?', pay[1], shuffle(['Tiền mặt và thẻ tín dụng', 'Chỉ thẻ tín dụng', 'Chỉ tiền mặt', 'Đô la Mỹ và thẻ tín dụng', 'Chỉ chuyển khoản'])],
          ['Sắp có gì đi qua khoang khách?', 'Xe đẩy bán hàng miễn thuế', ['Xe đẩy bữa ăn', 'Tiếp viên phát tờ khai', 'Cơ trưởng']]]
      };
    },
    train() {
      const st = pick(STATIONS), p = rnd(1, 12), mn = rnd(2, 9);
      return {
        en: A`The next train to ${st} will arrive at platform ${p} in ${mn} minutes. Please stand behind the yellow line.`,
        vi: `Chuyến tàu tiếp theo đi ${st} sẽ đến sân ga số ${p} sau ${mn} phút. Vui lòng đứng sau vạch vàng.`,
        asks: [['Tàu đến ở sân ga số mấy?', String(p), numAlts(p).map(String)], ['Mấy phút nữa tàu đến?', mins(mn), numAlts(mn).map(mins)], ['Tàu này đi đến đâu?', st, shuffle(STATIONS.filter(x => x !== st))]]
      };
    },
    service() {
      const p = rnd(1, 9), h = rnd(6, 11), m = pick([5, 10, 15, 20, 25, 35, 40, 45, 50]), dest = pick(TOWNS), [a, b] = shuffle(TOWNS.filter(x => x !== dest)).slice(0, 2);
      return {
        en: A`The train now standing at platform ${p} is the ${T(h, m)} service to ${dest}, calling at ${a} and ${b}.`,
        vi: `Tàu đang đỗ ở sân ga số ${p} là chuyến ${tm(h, m)} đi ${dest}, có dừng ở ${a} và ${b}.`,
        asks: [['Tàu này khởi hành lúc mấy giờ?', tm(h, m), timeAlts(h, m)], ['Trên đường đi, tàu dừng ở những ga nào?', `${a} và ${b}`, combos(a, b, TOWNS.filter(x => x !== dest)).map(x => x.replace(' hoặc ', ' và '))],
          ['Ga cuối của tàu là ga nào?', dest, [a, b, ...shuffle(TOWNS.filter(x => x !== dest))]]]
      };
    },
    nextStop() {
      const st = pick(STATIONS), ln = pick(LINES);
      const txt = `The next stop is ${st}. Change here for the ${ln[0]} Line. Please mind the gap between the train and the platform.`;
      return {
        en: { d: txt, s: txt },
        vi: `Ga tiếp theo là ${st}. Đổi sang tuyến ${ln[1]} tại ga này. Vui lòng chú ý khoảng trống giữa tàu và sân ga.`,
        asks: [['Ga tiếp theo là ga nào?', st, shuffle(STATIONS.filter(x => x !== st))], ['Ở ga này có thể đổi sang tuyến nào?', `Tuyến ${ln[1]}`, shuffle(LINES.filter(x => x !== ln)).map(x => `Tuyến ${x[1]}`)],
          ['“Mind the gap” nghĩa là gì?', 'Chú ý khoảng trống giữa tàu và sân ga', ['Chú ý giữ đồ đạc cá nhân', 'Đừng đứng chắn cửa', 'Nhường ghế cho người già']]]
      };
    },
    tourBus() {
      const mn = pick([15, 20, 30, 40, 45, 50]), h = rnd(1, 5), m = pick([0, 15, 30, 45]), pl = pick(PLACES);
      return {
        en: A`We will stop at ${pl[0]} for ${mn} minutes. Please be back on the bus by ${T(h, m)}. Don't forget to take your belongings.`,
        vi: `Chúng ta sẽ dừng ở ${pl[1]} ${mn} phút. Vui lòng quay lại xe trước ${tm(h, m)}. Đừng quên mang theo đồ đạc.`,
        asks: [['Phải quay lại xe trước mấy giờ?', tm(h, m), timeAlts(h, m)], ['Xe dừng ở đây bao lâu?', mins(mn), numAlts(mn).map(mins)], ['Xe dừng ở đâu?', cap(pl[1]), shuffle(PLACES.filter(x => x !== pl)).map(x => cap(x[1]))]]
      };
    },
    hotel() {
      const s = rnd(6, 7), sm = pick([0, 30]), e = rnd(9, 10), em = pick([0, 30]), fl = rnd(2, 6), ph = rnd(8, 10);
      return {
        en: A`Good morning, guests. Breakfast is served from ${T(s, sm)} to ${T(e, em)} in the restaurant on the ${ORD[fl]} floor. The swimming pool is open until ${ph} p.m.`,
        vi: `Chào buổi sáng quý khách. Bữa sáng phục vụ từ ${tm(s, sm)} đến ${tm(e, em)} tại nhà hàng tầng ${fl}. Hồ bơi mở cửa đến ${ph} giờ tối.`,
        asks: [['Nhà hàng ăn sáng ở tầng mấy?', `Tầng ${fl}`, [fl + 1, fl - 1, ...shuffle([1, 2, 3, 4, 5, 6])].filter(x => x !== fl && x > 0).map(x => `Tầng ${x}`)],
          ['Bữa sáng kết thúc lúc mấy giờ?', tm(e, em), [tm(s, sm), ...timeAlts(e, em)]], ['Hồ bơi mở cửa đến mấy giờ?', `${ph} giờ tối`, shuffle([7, 8, 9, 10, 11].filter(x => x !== ph)).map(x => `${x} giờ tối`)]]
      };
    },
    closing() {
      const mn = pick([10, 15, 20, 30]), pl = pick([['museum', 'bảo tàng'], ['gallery', 'phòng tranh'], ['park', 'công viên'], ['store', 'cửa hàng']]);
      const txt = `Attention, please. The ${pl[0]} will close in ${mn} minutes. Please make your way to the nearest exit. Thank you for visiting.`;
      return {
        en: { d: txt, s: txt },
        vi: `Xin chú ý. ${cap(pl[1])} sẽ đóng cửa sau ${mn} phút nữa. Vui lòng đi ra lối ra gần nhất. Cảm ơn quý khách đã ghé thăm.`,
        asks: [[`${cap(pl[1])} đóng cửa sau bao lâu?`, mins(mn), numAlts(mn).map(mins)], ['Khách được yêu cầu làm gì?', 'Đi ra lối ra gần nhất', ['Xếp hàng mua vé', 'Đến quầy thông tin', 'Chờ hướng dẫn viên ở cửa']]]
      };
    },
    sale() {
      const pc = pick([20, 30, 40, 50]), it = pick(SALE_ITEMS), fl = rnd(1, 5);
      const txt = `Attention, shoppers. Today only, all ${it[0]} are ${pc} percent off. Visit our ${it[2]} department on the ${ORD[fl]} floor.`;
      return {
        en: { d: txt, s: txt },
        vi: `Kính chào quý khách. Chỉ hôm nay, tất cả ${it[1]} được giảm ${pc}%. Mời quý khách đến gian hàng ở tầng ${fl}.`,
        asks: [['Giảm giá bao nhiêu phần trăm?', `${pc}%`, [...numAlts(pc).slice(0, 2), ...shuffle([10, 15, 25, 60, 70])].map(x => x + '%')], ['Mặt hàng nào đang giảm giá?', cap(it[1]), shuffle(SALE_ITEMS.filter(x => x !== it)).map(x => cap(x[1]))],
          ['Gian hàng ở tầng mấy?', `Tầng ${fl}`, shuffle([1, 2, 3, 4, 5, 6].filter(x => x !== fl)).map(x => `Tầng ${x}`)]]
      };
    }
  };
  const ANN_MODES = [
    { id: 'mix', icon: '🎲', name: 'Trộn', kinds: Object.keys(ANN) },
    { id: 'airport', icon: '🛫', name: 'Sân bay', kinds: ['boarding', 'gateChange', 'delay', 'finalCall', 'baggage', 'rules'] },
    { id: 'plane', icon: '💺', name: 'Trên máy bay', kinds: ['landing', 'meal', 'turbulence', 'arrivalCard', 'dutyFree'] },
    { id: 'train', icon: '🚆', name: 'Tàu & xe', kinds: ['train', 'service', 'nextStop', 'tourBus'] },
    { id: 'place', icon: '🏨', name: 'Khách sạn & phố', kinds: ['hotel', 'closing', 'sale'] }
  ];
  function annQ(kind) {
    const a = ANN[kind](), [q, right, alts] = pick(a.asks);
    return {
      type: 'mcq', prompt: `📢 Nghe thông báo rồi trả lời:<br><span class="ann-q">${esc(q)}</span>`, audio: a.en.s,
      options: opts4(right, alts, true), correct: right,
      reveal: `<div class="ann-tx"><b>📄 Lời thông báo:</b> ${esc(a.en.d)}<div class="muted small">🇻🇳 ${esc(a.vi)}</div></div>`
    };
  }
  // n câu, xoay vòng các loại để không lặp loại liền nhau
  function rotate(kinds, n) { let bag = []; const out = []; while (out.length < n) { if (!bag.length) bag = shuffle(kinds); out.push(bag.pop()); } return out; }
  function renderAnnounce() {
    let mode = sessionStorage.getItem('annMode') || 'mix';
    if (!ANN_MODES.some(m => m.id === mode)) mode = 'mix';
    app.innerHTML = head('📢', 'Nghe thông báo', 'Loa sân bay, tiếp viên, tàu điện, hướng dẫn viên… nói nhanh và chỉ nói một lần. Luyện ở đây để ngoài đời không bị lỡ chuyến.') + `
      <div class="rv-modes ann-modes">${ANN_MODES.map(m => `<button class="rv-mode" data-m="${m.id}"><span class="rv-ic">${m.icon}</span><b>${m.name}</b></button>`).join('')}</div>
      <div class="card" id="annBox"></div>
      <p class="muted small center">💡 Mẹo: đọc câu hỏi trước để biết cần nghe thông tin gì (số cửa, giờ, sân ga…), rồi bấm 🔊 nghe lại. Bấm 🐢 để nghe chậm. Trả lời xong sẽ hiện lời thông báo kèm bản dịch.</p>`;
    const start = () => {
      ED.stopAll();
      $$('.ann-modes .rv-mode').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const m = ANN_MODES.find(x => x.id === mode);
      ED.runQuiz($('#annBox'), () => rotate(m.kinds, 8).map(annQ), (pct, after) => {
        saveTest('ann', pct);
        if (pct >= 0.5) ED.addXP(10, '📢 Luyện nghe thông báo xong!');
        after.innerHTML = '';
      }, `${m.icon} ${m.name}`);
    };
    $$('.ann-modes .rv-mode').forEach(b => b.onclick = () => { mode = b.dataset.m; sessionStorage.setItem('annMode', mode); start(); });
    start();
  }

  // ======================================================================
  // 🪧 BIỂN BÁO & GIẤY TỜ (đọc hiểu ngoài đời)
  // ======================================================================
  const SIGN_GROUPS = { way: '✈️ Sân bay & nhà ga', info: 'ℹ️ Thông tin & dịch vụ', ban: '🚫 Biển cấm', warn: '⚠️ Cảnh báo', exit: '🟩 Lối thoát', shop: '🛍️ Cửa hàng & nhà hàng', road: '🚦 Đường phố' };
  const SIGNS = [
    ['Departures', 'Khu đi (khởi hành)', 'way', '🛫'], ['Arrivals', 'Khu đến', 'way', '🛬'], ['Baggage Claim', 'Nơi nhận hành lý', 'way', '🧳'],
    ['Check-in', 'Quầy làm thủ tục', 'way', '🎫'], ['Gates 1–20', 'Các cửa ra máy bay số 1–20', 'way', '🚪'], ['Transfers', 'Nối chuyến (đổi máy bay)', 'way', '🔁'],
    ['Passport Control', 'Kiểm tra hộ chiếu', 'way', '🛂'], ['Customs', 'Hải quan', 'way', '🛃'], ['Nothing to Declare', 'Không có hàng cần khai báo', 'way', '🟢'],
    ['Goods to Declare', 'Có hàng cần khai báo', 'way', '🔴'], ['Lost Property', 'Nơi nhận đồ thất lạc', 'way', '🧤'], ['Currency Exchange', 'Đổi tiền', 'way', '💱'],
    ['Taxi Rank', 'Bến taxi (chỗ đón taxi)', 'way', '🚕'], ['Car Rental', 'Thuê xe ô tô', 'way', '🚗'], ['Toilets', 'Nhà vệ sinh', 'way', '🚻'],
    ['Security Check', 'Kiểm tra an ninh', 'way', '🛡️'], ['Platform 3', 'Sân ga số 3', 'way', '🚆'], ['Ticket Office', 'Phòng bán vé', 'way', '🎟️'], ['Lift', 'Thang máy', 'way', '🛗'],
    ['Information', 'Quầy thông tin', 'info', 'ℹ️'], ['Free Wi-Fi', 'Có Wi-Fi miễn phí', 'info', '📶'], ['Drinking Water', 'Nước uống được', 'info', '🚰'],
    ['Pharmacy', 'Nhà thuốc', 'info', '💊'], ['First Aid', 'Sơ cứu (y tế)', 'info', '⛑️'], ['Pedestrians Only', 'Chỉ dành cho người đi bộ', 'info', '🚶'],
    ['Admission Free', 'Vào cửa miễn phí', 'info', '🎫'], ['Waiting Room', 'Phòng chờ', 'info', '🪑'],
    ['No Smoking', 'Cấm hút thuốc', 'ban', '🚭'], ['No Entry', 'Cấm vào', 'ban', '⛔'], ['No Photography', 'Cấm chụp ảnh', 'ban', '📷'],
    ['Do Not Touch', 'Không được chạm vào', 'ban', '✋'], ['Staff Only', 'Chỉ dành cho nhân viên', 'ban', '🔒'], ['No Food or Drink', 'Không ăn uống ở đây', 'ban', '🍔'],
    ['Keep Off the Grass', 'Không giẫm lên cỏ', 'ban', '🌱'], ['No Swimming', 'Cấm bơi', 'ban', '🏊'], ['No Parking', 'Cấm đỗ xe', 'ban', '🅿️'],
    ['Do Not Disturb', 'Xin đừng làm phiền', 'ban', '🤫'], ['No Pets Allowed', 'Không được mang thú cưng', 'ban', '🐕'], ['No Littering', 'Không xả rác', 'ban', '🗑️'],
    ['Caution: Wet Floor', 'Cẩn thận sàn ướt', 'warn', '⚠️'], ['Mind the Gap', 'Chú ý khoảng trống giữa tàu và sân ga', 'warn', '⚠️'], ['Mind Your Head', 'Cẩn thận va đầu', 'warn', '⚠️'],
    ['Watch Your Step', 'Chú ý bước chân (có bậc)', 'warn', '⚠️'], ['Beware of the Dog', 'Coi chừng chó dữ', 'warn', '🐕'], ['Danger: Deep Water', 'Nguy hiểm: nước sâu', 'warn', '🌊'],
    ['Out of Order', 'Bị hỏng, tạm ngừng hoạt động', 'warn', '🔧'], ['Slippery When Wet', 'Trơn trượt khi ướt', 'warn', '⚠️'],
    ['Emergency Exit', 'Lối thoát hiểm', 'exit', '🏃'], ['Fire Exit', 'Lối thoát khi có cháy', 'exit', '🔥'], ['Exit', 'Lối ra', 'exit', '🚪'], ['Assembly Point', 'Điểm tập trung khi sơ tán', 'exit', '👥'],
    ['Open', 'Đang mở cửa', 'shop', ''], ['Closed', 'Đã đóng cửa', 'shop', ''], ['Push', 'Đẩy (cửa)', 'shop', ''], ['Pull', 'Kéo (cửa)', 'shop', ''],
    ['Sold Out', 'Đã bán hết', 'shop', ''], ['50% Off', 'Giảm giá 50%', 'shop', '🏷️'], ['Buy One, Get One Free', 'Mua 1 tặng 1', 'shop', '🎁'], ['Cash Only', 'Chỉ nhận tiền mặt', 'shop', '💵'],
    ['Self-Service', 'Tự phục vụ', 'shop', ''], ['Please Wait to Be Seated', 'Vui lòng chờ nhân viên xếp chỗ', 'shop', '🍽️'], ['Fitting Room', 'Phòng thử đồ', 'shop', '👕'],
    ['Queue Here', 'Xếp hàng ở đây', 'shop', '🧍'], ['Pay Here', 'Thanh toán ở đây', 'shop', '💳'], ['Reserved', 'Đã có người đặt trước', 'shop', ''],
    ['No Vacancies', 'Hết phòng', 'shop', '🏨'], ['Vacancies', 'Còn phòng trống', 'shop', '🏨'], ['Opening Soon', 'Sắp khai trương', 'shop', ''],
    ['Stop', 'Dừng lại', 'road', ''], ['One Way', 'Đường một chiều', 'road', '➡️'], ['Give Way', 'Nhường đường', 'road', ''], ['Road Closed', 'Đường bị chặn (cấm đi)', 'road', '🚧'], ['Detour', 'Đường vòng', 'road', '↪️']
  ];
  const signHTML = s => `<div class="sign-wrap"><span class="sign sg-${s[2]}">${s[3] ? `<i aria-hidden="true">${s[3]}</i>` : ''}<b>${esc(s[0])}</b></span></div>`;
  function signQ() {
    const s = pick(SIGNS), same = shuffle(SIGNS.filter(x => x[2] === s[2] && x !== s)), rest = shuffle(SIGNS.filter(x => x[2] !== s[2]));
    const pool = [...same, ...rest];
    const say = `<button class="mini" data-say="${esc(s[0])}">🔊</button>`;
    if (Math.random() < 0.6) return mcq('🪧 Biển này nghĩa là gì?', s[1], pool.map(x => x[1]), { html: signHTML(s), reveal: `${say} <b>${esc(s[0])}</b> = ${esc(s[1])}` }, true);
    return mcq(`🪧 Bạn cần tìm “${esc(s[1])}”. Đi theo biển nào?`, s[0], pool.map(x => x[0]), { reveal: `${say} <b>${esc(s[0])}</b> = ${esc(s[1])}` }, true);
  }
  // ---- Giấy tờ: thẻ lên máy bay, thực đơn, hóa đơn, xác nhận đặt phòng, vé tàu, giờ mở cửa ----
  const money = c => '$' + (c / 100).toFixed(2);
  const VN_AP = [['HAN', 'Hanoi'], ['SGN', 'Ho Chi Minh City'], ['DAD', 'Da Nang'], ['CXR', 'Nha Trang'], ['PQC', 'Phu Quoc']];
  const INTL_AP = [['NRT', 'Tokyo'], ['ICN', 'Seoul'], ['SIN', 'Singapore'], ['BKK', 'Bangkok'], ['SYD', 'Sydney'], ['TPE', 'Taipei'], ['HKG', 'Hong Kong'], ['KUL', 'Kuala Lumpur'], ['LHR', 'London'], ['CDG', 'Paris']];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const fmtEn = d => `${WD[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
  const fmtVi = d => `Ngày ${d.getDate()}/${d.getMonth() + 1}`;
  const plusMin = (h, m, add) => { const t = h * 60 + m + add; return [Math.floor(t / 60) % 24, t % 60]; };
  const MAINS = [['Chicken Noodle Soup', 'súp mì gà', 'chicken'], ['Grilled Salmon', 'cá hồi nướng', 'fish'], ['Beef Burger with Fries', 'burger bò kèm khoai chiên', 'beef'],
    ['Vegetable Curry', 'cà ri rau củ', 'veg'], ['Fish and Chips', 'cá tẩm bột chiên kèm khoai tây', 'fish'], ['Spaghetti Bolognese', 'mì Ý sốt thịt bò bằm', 'beef'],
    ['Roast Chicken', 'gà quay', 'chicken'], ['Mushroom Risotto', 'cơm Ý nấu nấm', 'veg'], ['Pork Chop', 'sườn heo nướng', 'pork']];
  const DESSERTS = [['Chocolate Cake', 'bánh sô-cô-la'], ['Ice Cream', 'kem'], ['Fruit Salad', 'salad trái cây'], ['Apple Pie', 'bánh táo']];
  const DRINKS = [['Fresh Orange Juice', 'nước cam tươi', 'ly'], ['Iced Coffee', 'cà phê đá', 'ly'], ['Hot Tea', 'trà nóng', 'tách'], ['Mineral Water', 'nước khoáng', 'chai'], ['Lemonade', 'nước chanh', 'ly']];
  const priced = (items, prices) => { const ps = shuffle(prices); return items.map((x, i) => ({ en: x[0], vi: x[1], tag: x[2], unit: x[2], p: ps[i] })); };
  const DOCS = {
    boarding() {
      const name = pick(['NGUYEN/VAN AN', 'TRAN/THI MAI', 'LE/HOANG NAM', 'PHAM/THU HA']), from = pick(VN_AP), to = pick(INTL_AP), f = flight(), g = gate();
      const bh = rnd(6, 21), bm = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), [dh, dm] = plusMin(bh, bm, pick([30, 40, 45]));
      const seat = rnd(3, 45) + pick(['A', 'B', 'C', 'D', 'E', 'F']), r = seat.slice(0, -1), L = seat.slice(-1);
      const cell = (k, v, e) => `<div><small>${k}</small><b>${v}</b>${e ? `<em>${e}</em>` : ''}</div>`;
      return {
        name: 'thẻ lên máy bay',
        html: `<div class="doc bp"><div class="bp-head"><b>✈️ BOARDING PASS</b><span>${{ LA: 'LOTUS AIR', PW: 'PACIFIC WINGS', BS: 'BLUE SKY', GL: 'GOLDEN LINE' }[f.c]}</span></div>
          <div class="bp-grid">${cell('PASSENGER', name)}${cell('FLIGHT', f.d)}${cell('DATE', `${rnd(1, 28)} ${MON[rnd(0, 11)].toUpperCase()}`)}
          ${cell('FROM', from[0], from[1])}${cell('TO', to[0], to[1])}${cell('CLASS', 'ECONOMY')}
          ${cell('GATE', g.d)}${cell('BOARDING TIME', hm(bh, bm))}${cell('DEPARTURE', hm(dh, dm))}${cell('SEAT', seat)}${cell('ZONE', rnd(1, 5))}</div>
          <div class="bp-foot">Gate closes 20 minutes before departure.</div></div>`,
        gloss: 'BOARDING TIME = giờ lên máy bay · DEPARTURE = giờ cất cánh · GATE = cửa · SEAT = ghế · FROM/TO = đi/đến',
        asks: [['Mấy giờ bắt đầu lên máy bay (boarding)?', hm(bh, bm), [hm(dh, dm), ...timeAlts(bh, bm, hm, true)]],
          ['Máy bay cất cánh (departure) lúc mấy giờ?', hm(dh, dm), [hm(bh, bm), ...timeAlts(dh, dm, hm, true)]],
          ['Ghế của bạn số mấy?', seat, [r.split('').reverse().join('') + L, r + (L === 'A' ? 'F' : 'A'), (+r + 1) + L, (+r + 10) + L].filter(x => x !== seat)],
          ['Bạn phải ra cửa (gate) nào?', g.d, gateAlts(g)], ['Bạn bay đến thành phố nào?', to[1], shuffle(INTL_AP.filter(x => x !== to)).map(x => x[1])],
          ['Cửa lên máy bay đóng lúc nào?', 'Trước giờ cất cánh 20 phút', ['Sau giờ cất cánh 20 phút', 'Trước giờ lên máy bay 20 phút', 'Lúc 20:00']]]
      };
    },
    menu() {
      const fish = pick(MAINS.filter(x => x[2] === 'fish')), veg = pick(MAINS.filter(x => x[2] === 'veg'));
      const mains = priced(shuffle([fish, veg, ...shuffle(MAINS.filter(x => x[2] !== 'fish' && x[2] !== 'veg')).slice(0, 2)]), [850, 900, 950, 1050, 1100, 1200, 1250, 1350, 1400, 1500, 1650, 1800, 1950]);
      const des = priced(shuffle(DESSERTS).slice(0, 2), [450, 500, 550, 600, 650, 750]), drinks = priced(shuffle(DRINKS).slice(0, 3), [250, 300, 350, 400, 450, 500]);
      const row = x => `<div class="mn-row"><span>${esc(x.en)}${x.tag === 'veg' ? ' <sup>(V)</sup>' : ''}</span><i></i><b>${money(x.p)}</b></div>`;
      const cheap = mains.slice().sort((a, b) => a.p - b.p)[0], any = pick([...mains, ...des]), dr = pick(drinks);
      const allPrices = [...mains, ...des, ...drinks].map(x => money(x.p));
      return {
        name: 'thực đơn',
        html: `<div class="doc menu"><div class="mn-title">🍽️ THE CORNER CAFÉ</div><div class="mn-sec">MAINS</div>${mains.map(row).join('')}
          <div class="mn-sec">DESSERTS</div>${des.map(row).join('')}<div class="mn-sec">DRINKS</div>${drinks.map(row).join('')}
          <div class="mn-note">(V) = vegetarian · All prices include tax.</div></div>`,
        gloss: 'MAINS = món chính · DESSERTS = tráng miệng · DRINKS = đồ uống · (V) vegetarian = món chay · include tax = đã gồm thuế',
        asks: [['Bạn muốn ăn cá. Gọi món nào?', mains.find(x => x.tag === 'fish').en, mains.filter(x => x.tag !== 'fish').map(x => x.en)],
          ['Bạn ăn chay. Món chính nào hợp với bạn?', mains.find(x => x.tag === 'veg').en, mains.filter(x => x.tag !== 'veg').map(x => x.en)],
          [`Món “${any.vi}” giá bao nhiêu?`, money(any.p), [money(any.p + 100), ...shuffle(allPrices)]],
          ['Món chính nào rẻ nhất?', cheap.en, mains.filter(x => x !== cheap).map(x => x.en)],
          [`Gọi 2 ${dr.unit} ${dr.vi}: hết bao nhiêu tiền?`, money(dr.p * 2), [money(dr.p), money(dr.p * 3), money(dr.p * 2 + 100), money(dr.p * 2 - 50)]],
          ['Chữ (V) cạnh tên món nghĩa là gì?', 'Món chay', ['Món đặc biệt của quán', 'Món cay', 'Món mới']]]
      };
    },
    receipt() {
      const m = priced(shuffle(MAINS).slice(0, 2), [950, 1100, 1250, 1400, 1550, 1700]), dr = priced([pick(DRINKS)], [300, 350, 400, 450])[0];
      const q = rnd(2, 3), lines = [[1, m[0]], [1, m[1]], [q, dr]];
      const sub = lines.reduce((a, [n, x]) => a + n * x.p, 0), svc = Math.random() < 0.5 ? Math.round(sub * 0.1) : 0, rate = pick([8, 10]), tax = Math.round(sub * rate / 100), total = sub + svc + tax;
      const row = (a, b, cls) => `<div class="rc-row${cls ? ' ' + cls : ''}"><span>${a}</span><b>${b}</b></div>`;
      const askSvc = svc ? ['Hóa đơn đã tính phí phục vụ (service charge) chưa?', 'Rồi, 10%', ['Chưa tính', 'Rồi, 5%', 'Rồi, 15%', 'Không ghi rõ']]
        : ['Tiền tip đã được tính vào hóa đơn chưa?', 'Chưa – “Tips are not included”', ['Rồi, đã gồm tip 10%', `Rồi, tip là ${rate}%`, 'Không cần trả tip']];
      return {
        name: 'hóa đơn',
        html: `<div class="doc rc"><div class="rc-title">SUNNY BISTRO</div><div class="rc-sub">Table ${rnd(2, 30)} · ${pad2(rnd(1, 28))}/${pad2(rnd(1, 12))} · ${hm(rnd(18, 21), rnd(0, 59))}</div>
          ${lines.map(([n, x]) => row(`${n} x ${esc(x.en)}`, (n * x.p / 100).toFixed(2))).join('')}<div class="rc-line"></div>
          ${row('Subtotal', (sub / 100).toFixed(2))}${svc ? row('Service charge (10%)', (svc / 100).toFixed(2)) : ''}${row(`Tax (${rate}%)`, (tax / 100).toFixed(2))}
          ${row('TOTAL', money(total), 'rc-total')}<div class="rc-foot">${svc ? 'Service charge included. Thank you!' : 'Tips are not included. Thank you!'}</div></div>`,
        gloss: 'Subtotal = tổng tiền món (chưa thuế, phí) · Tax = thuế · Service charge = phí phục vụ · TOTAL = tổng phải trả · Tips = tiền boa',
        asks: [['Tổng số tiền phải trả là bao nhiêu?', money(total), [money(sub), money(sub + tax), money(sub + svc), money(total + 100), money(total - 100)]],
          ['Tiền thuế (tax) là bao nhiêu?', money(tax), [svc ? money(svc) : money(Math.round(sub * (rate === 8 ? 10 : 8) / 100)), money(tax * 2), money(tax + 50), money(sub)]],
          [`Bạn đã gọi mấy ${dr.unit} ${dr.vi}?`, String(q), ['1', '2', '3', '4']], askSvc]
      };
    },
    booking() {
      const start = addDays(new Date(), rnd(14, 150)), n = rnd(2, 6), end = addDays(start, n), cancel = addDays(start, -pick([2, 3, 5, 7]));
      const room = pick([['Deluxe Double Room', '1 giường đôi lớn'], ['Twin Room', '2 giường đơn'], ['Family Room', 'Phòng gia đình (nhiều giường)'], ['Single Room', '1 giường đơn']]);
      const bf = Math.random() < 0.5, ci = pick(['2:00 PM', '3:00 PM']), co = pick(['11:00 AM', '12:00 PM', '10:00 AM']);
      const row = (a, b) => `<div class="hb-row"><span>${a}</span><b>${b}</b></div>`;
      return {
        name: 'email xác nhận đặt phòng',
        html: `<div class="doc hb"><div class="hb-head">✅ Booking confirmed<b>Harbour View Hotel</b></div>
          ${row('Check-in', `${fmtEn(start)} (from ${ci})`)}${row('Check-out', `${fmtEn(end)} (until ${co})`)}
          ${row('Room', `${room[0]} · 2 adults`)}${row('Meals', bf ? 'Breakfast included' : 'Room only (no meals)')}
          ${row('Cancellation', `Free cancellation until ${fmtEn(cancel)}`)}</div>`,
        gloss: 'Check-in = nhận phòng · Check-out = trả phòng · from = từ (giờ) · until = cho đến · Free cancellation = hủy miễn phí',
        asks: [['Bạn ở khách sạn mấy đêm?', `${n} đêm`, [n + 1, n - 1, n + 2, n * 2].filter(x => x > 0).map(x => `${x} đêm`)],
          ['Phải trả phòng (check-out) trước mấy giờ?', co, [ci, '11:00 AM', '12:00 PM', '10:00 AM', '2:00 PM']],
          ['Nhận phòng (check-in) được từ mấy giờ?', ci, [co, ...shuffle(['1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '12:00 PM'])]],
          ['Giá phòng có gồm bữa sáng không?', bf ? 'Có, đã gồm bữa sáng' : 'Không, chỉ có phòng', ['Có, đã gồm bữa sáng', 'Không, chỉ có phòng', 'Gồm cả 3 bữa', 'Chỉ gồm bữa tối']],
          ['Được hủy phòng miễn phí đến ngày nào?', fmtVi(cancel), [fmtVi(start), fmtVi(end), fmtVi(addDays(cancel, -1)), fmtVi(addDays(cancel, 1))]],
          [`Phòng “${room[0]}” là phòng thế nào?`, cap(room[1]), shuffle(['1 giường đôi lớn', '2 giường đơn', 'Phòng gia đình (nhiều giường)', '1 giường đơn', 'Phòng có bếp']).map(cap)]]
      };
    },
    train() {
      const [from, to] = shuffle(TOWNS).slice(0, 2), h = rnd(6, 18), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), [ah, am] = plusMin(h, m, rnd(13, 50) * 5);
      const coach = pick(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']), seat = rnd(1, 80), ret = Math.random() < 0.5, first = Math.random() < 0.3;
      const cell = (k, v) => `<div><small>${k}</small><b>${v}</b></div>`;
      return {
        name: 'vé tàu',
        html: `<div class="doc tk"><div class="tk-head">🚆 ${ret ? 'RETURN' : 'SINGLE'} · ${first ? 'FIRST CLASS' : 'STANDARD'}</div>
          <div class="tk-grid">${cell('FROM', from)}${cell('TO', to)}${cell('DEPART', hm(h, m))}${cell('ARRIVE', hm(ah, am))}${cell('COACH', coach)}${cell('SEAT', seat)}</div>
          <div class="bp-foot">Valid only on the train shown.</div></div>`,
        gloss: 'SINGLE = vé một chiều · RETURN = vé khứ hồi · STANDARD = hạng phổ thông · FIRST CLASS = hạng nhất · COACH = toa · DEPART/ARRIVE = đi/đến',
        asks: [['Bạn ngồi toa (coach) nào?', `Toa ${coach}`, shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']).map(x => `Toa ${x}`)], ['Ghế số mấy?', String(seat), numAlts(seat).map(String)],
          ['Tàu đến nơi lúc mấy giờ?', hm(ah, am), [hm(h, m), ...timeAlts(ah, am, hm, true)]], ['Đây là loại vé gì?', ret ? 'Vé khứ hồi' : 'Vé một chiều', ['Vé một chiều', 'Vé khứ hồi', 'Vé tháng', 'Vé đứng']],
          ['Vé hạng gì?', first ? 'Hạng nhất' : 'Hạng phổ thông', ['Hạng nhất', 'Hạng phổ thông', 'Hạng thương gia', 'Vé trẻ em']]]
      };
    },
    hours() {
      const o = pick([8, 9, 10]), c = pick([17, 18, 19, 20]);
      if (Math.random() < 0.5) {
        const s1 = pick([9, 10]), s2 = pick([14, 15, 16]);
        const row = (a, b) => `<div class="hb-row"><span>${a}</span><b>${b}</b></div>`;
        return {
          name: 'bảng giờ mở cửa',
          html: `<div class="doc oh"><div class="mn-title">🕘 OPENING HOURS</div>${row('Monday – Friday', `${hm(o, 0)} – ${hm(c, 0)}`)}${row('Saturday', `${hm(s1, 0)} – ${hm(s2, 0)}`)}${row('Sunday', 'CLOSED')}${row('Public holidays', 'CLOSED')}</div>`,
          gloss: 'OPENING HOURS = giờ mở cửa · CLOSED = đóng cửa · Public holidays = ngày lễ',
          asks: [['Thứ Bảy đóng cửa lúc mấy giờ?', hm(s2, 0), [hm(c, 0), hm(s1, 0), hm(s2 + 1, 0), hm(s2 - 1, 0)]], ['Chủ nhật có mở cửa không?', 'Không, đóng cửa cả ngày', ['Có, mở cả ngày', 'Chỉ mở buổi sáng', 'Mở giống thứ Bảy']],
            ['Thứ Tư mở cửa lúc mấy giờ?', hm(o, 0), [hm(s1, 0) === hm(o, 0) ? hm(o + 1, 0) : hm(s1, 0), hm(o + 1, 0), hm(o - 1, 0), hm(c, 0)]]]
        };
      }
      const last = c - 1, row = (a, b) => `<div class="hb-row"><span>${a}</span><b>${b}</b></div>`;
      return {
        name: 'bảng giờ mở cửa bảo tàng',
        html: `<div class="doc oh"><div class="mn-title">🏛️ CITY MUSEUM</div>${row('Monday', 'CLOSED')}${row('Tuesday – Sunday', `${hm(o, 0)} – ${hm(c, 0)}`)}${row('Last entry', hm(last, 0))}${row('Admission', 'Adults $12 · Children under 12 free')}</div>`,
        gloss: 'Last entry = giờ vào cửa muộn nhất · Admission = vé vào cửa · Adults = người lớn · Children under 12 free = trẻ dưới 12 tuổi miễn phí',
        asks: [['Bảo tàng đóng cửa ngày nào?', 'Thứ Hai', ['Chủ nhật', 'Thứ Bảy', 'Thứ Ba']], [`“Last entry ${hm(last, 0)}” nghĩa là gì?`, `Phải vào trước ${hm(last, 0)}`, [`Đóng cửa lúc ${hm(last, 0)}`, `Mở cửa lúc ${hm(last, 0)}`, `Phải mua vé trước ${hm(last, 0)} hôm trước`]],
          ['Trẻ 8 tuổi vào cửa giá bao nhiêu?', 'Miễn phí', ['$12', '$6', '$8']]]
      };
    }
  };
  const DOC_KINDS = Object.keys(DOCS);
  function docQ(kind) {
    const d = DOCS[kind || pick(DOC_KINDS)](), [q, right, alts] = pick(d.asks);
    return { type: 'mcq', prompt: `🎫 Đọc ${d.name} rồi trả lời:<br><span class="ann-q">${esc(q)}</span>`, html: d.html, options: opts4(right, alts, true), correct: right, reveal: `<div class="small">📖 ${esc(d.gloss)}</div>` };
  }
  const SIGN_MODES = [
    { id: 'signs', icon: '🪧', name: 'Biển báo', build: () => Array.from({ length: 10 }, signQ) },
    { id: 'docs', icon: '🎫', name: 'Vé, thực đơn, hóa đơn', build: () => rotate(DOC_KINDS, 8).map(docQ) },
    { id: 'mix', icon: '🎲', name: 'Trộn', build: () => shuffle([...Array.from({ length: 5 }, signQ), ...rotate(DOC_KINDS, 5).map(docQ)]) }
  ];
  function renderSigns() {
    let mode = sessionStorage.getItem('signMode') || 'signs';
    if (!SIGN_MODES.some(m => m.id === mode)) mode = 'signs';
    app.innerHTML = head('🪧', 'Biển báo & giấy tờ', 'Đọc hiểu những thứ gặp thật khi đi du lịch: biển chỉ dẫn, thẻ lên máy bay, thực đơn, hóa đơn, email đặt phòng, vé tàu.') + `
      <div class="rv-modes sign-modes">${SIGN_MODES.map(m => `<button class="rv-mode" data-m="${m.id}"><span class="rv-ic">${m.icon}</span><b>${m.name}</b></button>`).join('')}</div>
      <div class="card" id="signBox"></div>
      <details class="card sign-all"><summary><b>📖 Xem tất cả ${SIGNS.length} biển báo</b> <span class="muted small">– chạm vào biển để nghe</span></summary>
        ${Object.keys(SIGN_GROUPS).map(g => `<h3>${SIGN_GROUPS[g]}</h3><div class="sign-grid">${SIGNS.filter(s => s[2] === g).map(s => `<button class="sign-item" data-say="${esc(s[0])}">${signHTML(s)}<small>${esc(s[1])}</small></button>`).join('')}</div>`).join('')}
      </details>`;
    const start = () => {
      ED.stopAll();
      $$('.sign-modes .rv-mode').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const m = SIGN_MODES.find(x => x.id === mode);
      ED.runQuiz($('#signBox'), m.build, (pct, after) => {
        saveTest('sign', pct);
        if (pct >= 0.5) ED.addXP(10, '🪧 Luyện đọc biển báo xong!');
        after.innerHTML = '';
      }, `${m.icon} ${m.name}`);
    };
    $$('.sign-modes .rv-mode').forEach(b => b.onclick = () => { mode = b.dataset.m; sessionStorage.setItem('signMode', mode); start(); });
    start();
  }

  // ======================================================================
  // 🛂 TỜ KHAI NHẬP CẢNH (Arrival card)
  // ======================================================================
  const FIELDS = [
    ['Family name / Surname', 'Họ', 'NGUYEN', 'Ghi IN HOA, không dấu, đúng như trong hộ chiếu.'],
    ['Given name(s) / First name', 'Tên đệm và tên', 'VAN AN', 'Nguyễn Văn An → VAN AN (không ghi họ ở đây).'],
    ['Sex (M / F)', 'Giới tính: M = nam, F = nữ', 'M', 'M = Male (nam), F = Female (nữ).'],
    ['Date of birth', 'Ngày sinh', '05/03/1988', 'Đọc kỹ thứ tự: DD/MM/YYYY là ngày/tháng/năm; MM/DD/YYYY (kiểu Mỹ) là tháng trước.'],
    ['Place of birth', 'Nơi sinh', 'HANOI', ''],
    ['Nationality', 'Quốc tịch', 'VIETNAMESE', 'Ghi VIETNAMESE hoặc VIET NAM.'],
    ['Passport number', 'Số hộ chiếu', 'C1234567', 'Ở góc trên bên phải trang có ảnh của hộ chiếu.'],
    ['Date of expiry', 'Ngày hết hạn (của hộ chiếu)', '20/08/2031', ''],
    ['Occupation', 'Nghề nghiệp', 'ENGINEER', 'Ví dụ: TEACHER, OFFICE WORKER, BUSINESS OWNER, RETIRED (nghỉ hưu), HOMEMAKER (nội trợ).'],
    ['Flight number', 'Số hiệu chuyến bay', 'LA215', 'Xem trên thẻ lên máy bay (boarding pass).'],
    ['Port of embarkation', 'Nơi lên máy bay (bay từ đâu)', 'HO CHI MINH CITY', 'Có tờ ghi “Coming from” hay “Last port” – cùng nghĩa.'],
    ['Purpose of visit', 'Mục đích chuyến đi', 'HOLIDAY', 'Holiday/Tourism = du lịch · Business = công tác · Visiting relatives = thăm người thân · Transit = quá cảnh.'],
    ['Length of stay', 'Thời gian ở lại', '5 DAYS', ''],
    ['Address in country', 'Địa chỉ nơi ở tại nước đến', 'HARBOUR VIEW HOTEL', 'Ghi tên + địa chỉ khách sạn (có trong email đặt phòng).'],
    ['Country of residence', 'Nước bạn đang sống', 'VIETNAM', ''],
    ['Signature', 'Chữ ký', '', 'Ký giống chữ ký trong hộ chiếu.']
  ];
  const CUSTOMS = [
    ['Are you carrying more than US$10,000 in cash?', 'Bạn có mang hơn 10.000 đô la Mỹ tiền mặt không?'],
    ['Are you bringing any food, plants, seeds or animal products?', 'Bạn có mang thực phẩm, cây, hạt giống hoặc sản phẩm từ động vật không?'],
    ['Have you visited a farm in the last 30 days?', 'Trong 30 ngày qua bạn có đến trang trại không?'],
    ['Are you carrying goods to sell?', 'Bạn có mang hàng hóa để bán không?'],
    ['Are you carrying alcohol or tobacco over the duty-free limit?', 'Bạn có mang rượu hoặc thuốc lá vượt mức miễn thuế không?']
  ];
  const PURPOSES = ['Holiday / Tourism', 'Business', 'Visiting friends or relatives', 'Study', 'Transit'];
  const PURPOSE_Q = [['Bạn sang thăm con gái đang sống ở Úc', 'Visiting friends or relatives'], ['Bạn đi gặp đối tác, ký hợp đồng ở Nhật', 'Business'],
    ['Bạn đi chơi, ngắm cảnh, mua sắm', 'Holiday / Tourism'], ['Bạn chỉ đổi máy bay ở Singapore rồi bay tiếp sang Úc', 'Transit'],
    ['Bạn sang Úc học một khóa tiếng Anh 3 tháng', 'Study'], ['Bạn đi dự đám cưới của bạn thân ở Hàn Quốc', 'Visiting friends or relatives']];
  const OCC = [['Bạn đã nghỉ hưu', 'RETIRED'], ['Bạn là nội trợ', 'HOMEMAKER'], ['Bạn là giáo viên', 'TEACHER'], ['Bạn tự kinh doanh, có cửa hàng riêng', 'BUSINESS OWNER'],
    ['Bạn là nhân viên văn phòng', 'OFFICE WORKER'], ['Bạn là sinh viên', 'STUDENT'], ['Bạn là kỹ sư', 'ENGINEER'], ['Bạn là nông dân', 'FARMER'], ['Bạn là y tá', 'NURSE'], ['Bạn là kế toán', 'ACCOUNTANT']];
  const NAMES = [['Trần Thị Mai', 'TRAN', 'THI MAI'], ['Nguyễn Văn An', 'NGUYEN', 'VAN AN'], ['Lê Hoàng Nam', 'LE', 'HOANG NAM'], ['Phạm Thu Hà', 'PHAM', 'THU HA'], ['Đỗ Minh Tuấn', 'DO', 'MINH TUAN']];
  function arrivalQs() {
    const qs = [], fl = shuffle(FIELDS.filter(f => f[2]));
    fl.slice(0, 4).forEach(f => qs.push(mcq('🛂 Mục này trên tờ khai hỏi gì?', f[1], FIELDS.map(x => x[1]), { text: f[0], reveal: f[3] ? esc(f[3]) : '' })));
    fl.slice(4, 6).forEach(f => qs.push(mcq(`🛂 Muốn ghi “${esc(f[1])}”, bạn điền vào mục nào?`, f[0], FIELDS.map(x => x[0]), { reveal: f[3] ? esc(f[3]) : '' })));
    const pu = pick(PURPOSE_Q);
    qs.push(mcq(`🧳 ${esc(pu[0])}. Mục “Purpose of visit” chọn gì?`, pu[1], PURPOSES, { reveal: 'Holiday/Tourism = du lịch · Business = công tác · Visiting friends or relatives = thăm bạn bè, người thân · Study = đi học · Transit = quá cảnh' }));
    const oc = pick(OCC);
    qs.push(mcq(`💼 ${esc(oc[0])}. Mục “Occupation” ghi gì?`, oc[1], OCC.map(x => x[1])));
    const nm = pick(NAMES), sur = Math.random() < 0.5, last = nm[2].split(' ').pop();
    qs.push(mcq(`🪪 Tên bạn là “${esc(nm[0])}”. Mục “${sur ? 'Surname (Họ)' : 'Given names (Tên)'}” ghi gì?`, sur ? nm[1] : nm[2], [sur ? nm[2] : nm[1], last, nm[1] + ' ' + nm[2].split(' ')[0], nm[1] + ' ' + nm[2]],
      { reveal: `Họ = <b>${nm[1]}</b> · Tên đệm + tên = <b>${nm[2]}</b>. Người nước ngoài gọi bạn là “Mr./Ms. ${cap(nm[1].toLowerCase())}”.` }));
    shuffle(CUSTOMS).slice(0, 2).forEach(c => qs.push(mcq('🛃 Câu hỏi hải quan này hỏi gì?', c[1], CUSTOMS.map(x => x[1]), { text: c[0], reveal: 'Không chắc thì cứ tích <b>YES</b> để khai báo – khai thiếu có thể bị phạt nặng (nhất là Úc, New Zealand).' })));
    const d = rnd(13, 28), mo = rnd(1, 12), y = rnd(1960, 2000), us = Math.random() < 0.35;
    const vn = `${pad2(d)}/${pad2(mo)}/${y}`, en = `${pad2(mo)}/${pad2(d)}/${y}`;
    qs.push(mcq(`📅 Bạn sinh ngày ${d} tháng ${mo} năm ${y}. Mục “Date of birth (${us ? 'MM/DD/YYYY' : 'DD/MM/YYYY'})” ghi thế nào?`, us ? en : vn, [us ? vn : en, `${y}/${pad2(mo)}/${pad2(d)}`, `${pad2(d)}/${pad2(mo)}/${String(y).slice(2)}`],
      { reveal: us ? 'MM/DD/YYYY: <b>tháng trước, ngày sau</b> (kiểu Mỹ).' : 'DD/MM/YYYY: <b>ngày trước, tháng sau</b> – giống cách viết ở Việt Nam.' }));
    return shuffle(qs).slice(0, 10);
  }
  // Hồ sơ giả để luyện điền tờ khai
  const NAT = ['VIETNAMESE', 'VIETNAM', 'VIET NAM'];
  const PROFILES = [
    { story: 'Bạn là <b>Nguyễn Văn An</b>, nam, sinh ngày <b>5/3/1988</b> tại Hà Nội, quốc tịch Việt Nam, nghề <b>kỹ sư</b>. Hộ chiếu số <b>C1234567</b>. Bạn bay chuyến <b>LA215</b> từ <b>TP. Hồ Chí Minh</b> sang <b>Singapore</b> để <b>du lịch 5 ngày</b>, ở <b>Harbour View Hotel, 12 Marina Road</b>.',
      country: 'SINGAPORE', v: { sur: ['NGUYEN'], given: ['VAN AN'], sex: 'M', dob: [5, 3, 1988], nat: NAT, pass: ['C1234567'], occ: ['ENGINEER'], flight: ['LA215'], from: ['HO CHI MINH CITY', 'HO CHI MINH', 'HCMC', 'SAIGON', 'SGN'], purpose: 'holiday', stay: ['5 DAYS', '5'], addr: ['HARBOUR VIEW'] } },
    { story: 'Bạn là <b>Trần Thị Mai</b>, nữ, sinh ngày <b>22/11/1975</b>, quốc tịch Việt Nam, nghề <b>giáo viên</b>. Hộ chiếu số <b>N7654321</b>. Bạn bay chuyến <b>PW88</b> từ <b>Hà Nội</b> sang <b>Sydney (Úc)</b> để <b>thăm con gái 2 tuần</b>, ở nhà con tại <b>45 King Street, Sydney</b>.',
      country: 'AUSTRALIA', v: { sur: ['TRAN'], given: ['THI MAI'], sex: 'F', dob: [22, 11, 1975], nat: NAT, pass: ['N7654321'], occ: ['TEACHER'], flight: ['PW88'], from: ['HANOI', 'HA NOI', 'HAN'], purpose: 'relatives', stay: ['2 WEEKS', 'TWO WEEKS', '14 DAYS', '14'], addr: ['45 KING'] } },
    { story: 'Bạn là <b>Lê Hoàng Nam</b>, nam, sinh ngày <b>9/7/1992</b>, quốc tịch Việt Nam, là <b>nhân viên văn phòng</b>. Hộ chiếu số <b>P2468013</b>. Bạn bay chuyến <b>BS701</b> từ <b>Hà Nội</b> sang <b>Tokyo</b> để <b>công tác 4 ngày</b>, ở <b>Sakura Inn, 3-1 Shinjuku</b>.',
      country: 'JAPAN', v: { sur: ['LE'], given: ['HOANG NAM'], sex: 'M', dob: [9, 7, 1992], nat: NAT, pass: ['P2468013'], occ: ['OFFICE WORKER', 'OFFICE STAFF', 'EMPLOYEE', 'CLERK'], flight: ['BS701'], from: ['HANOI', 'HA NOI', 'HAN'], purpose: 'business', stay: ['4 DAYS', 'FOUR DAYS', '4'], addr: ['SAKURA'] } },
    { story: 'Bạn là <b>Phạm Thu Hà</b>, nữ, sinh ngày <b>30/1/1968</b>, quốc tịch Việt Nam, <b>đã nghỉ hưu</b>. Hộ chiếu số <b>B9753102</b>. Bạn bay chuyến <b>GL306</b> từ <b>Đà Nẵng</b> sang <b>Seoul (Hàn Quốc)</b> để <b>du lịch 1 tuần</b>, ở <b>Hanok Guesthouse, 21 Bukchon-ro</b>.',
      country: 'KOREA', v: { sur: ['PHAM'], given: ['THU HA'], sex: 'F', dob: [30, 1, 1968], nat: NAT, pass: ['B9753102'], occ: ['RETIRED', 'RETIREE'], flight: ['GL306'], from: ['DA NANG', 'DANANG', 'DAD'], purpose: 'holiday', stay: ['1 WEEK', 'ONE WEEK', '7 DAYS', 'SEVEN DAYS', '7'], addr: ['HANOK'] } }
  ];
  const FORM = [
    ['sur', 'Family name / Surname', 'Họ'], ['given', 'Given name(s)', 'Tên đệm và tên'], ['sex', 'Sex (M / F)', 'Giới tính', [['', '–'], ['M', 'M'], ['F', 'F']]],
    ['dob', 'Date of birth (DD/MM/YYYY)', 'Ngày sinh (ngày/tháng/năm)'], ['nat', 'Nationality', 'Quốc tịch'], ['pass', 'Passport number', 'Số hộ chiếu'],
    ['occ', 'Occupation', 'Nghề nghiệp'], ['flight', 'Flight number', 'Số hiệu chuyến bay'], ['from', 'Port of embarkation', 'Nơi lên máy bay'],
    ['purpose', 'Purpose of visit', 'Mục đích chuyến đi', [['', '– Select –'], ['holiday', 'Holiday / Tourism'], ['business', 'Business'], ['relatives', 'Visiting friends or relatives'], ['study', 'Study'], ['transit', 'Transit']]],
    ['stay', 'Length of stay', 'Thời gian ở lại'], ['addr', 'Address in ', 'Địa chỉ nơi ở (khách sạn)']
  ];
  const U = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
  function checkField(k, val, v) {
    const u = U(val);
    if (!u) return false;
    if (k === 'sex' || k === 'purpose') return val === v[k];
    if (k === 'dob') { const n = (String(val).match(/\d+/g) || []).map(Number); return n.length === 3 && n[0] === v.dob[0] && n[1] === v.dob[1] && n[2] === v.dob[2]; }
    if (k === 'addr') return v.addr.some(a => u.includes(U(a)));
    if (k === 'flight' || k === 'pass') return v[k].some(a => U(a).replace(/ /g, '') === u.replace(/ /g, ''));
    if (k === 'stay') return v.stay.some(a => U(a) === u || U(a) === u + 'S');
    return v[k].some(a => U(a) === u);
  }
  const expect = (k, v, labels) => k === 'dob' ? v.dob.map(pad2).join('/') : k === 'sex' ? v.sex : k === 'purpose' ? labels[v.purpose] : k === 'addr' ? v.addr[0] + '…' : v[k][0];
  function arrivalForm(box) {
    let prof = pick(PROFILES);
    const draw = () => {
      box.innerHTML = `<div class="arr-story"><b>🧑 Hồ sơ của bạn</b> <span class="muted small">(thông tin giả để luyện tập)</span><p>${prof.story}</p>
          <button class="btn small" id="arrNew">🔄 Đổi hồ sơ khác</button></div>
        <form class="doc arr-card" id="arrForm" autocomplete="off" novalidate>
          <div class="arr-title">ARRIVAL CARD · ${prof.country}<small>Please write in English, in CAPITAL LETTERS.</small></div>
          <div class="arr-grid">${FORM.map(([k, l, vi, opts]) => `<label class="arr-f${k === 'addr' || k === 'purpose' ? ' wide' : ''}" data-k="${k}">
            <small>${esc(k === 'addr' ? l + prof.country : l)}</small><em class="arr-vi">${esc(vi)}</em>
            ${opts ? `<select class="arr-in" name="${k}">${opts.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select>`
              : `<input class="arr-in" name="${k}" autocapitalize="characters" autocomplete="off" spellcheck="false"${k === 'dob' ? ' inputmode="numeric" placeholder="DD/MM/YYYY"' : ''}>`}
            <span class="arr-mark"></span></label>`).join('')}</div>
          <div class="row"><button class="btn primary" type="submit">✅ Kiểm tra</button><button class="btn" type="button" id="arrHint">💡 Hiện nghĩa tiếng Việt</button></div>
          <div id="arrRes" class="feedback"></div>
        </form>
        <p class="muted small">⚠️ Đây chỉ là bài tập: web không gửi hay lưu những gì bạn gõ. Khi đi thật, ghi đúng thông tin trong hộ chiếu của bạn.</p>`;
      $('#arrNew').onclick = () => { prof = pick(PROFILES.filter(p => p !== prof)); draw(); };
      $('#arrHint').onclick = () => $('#arrForm').classList.toggle('show-vi');
      const labels = Object.fromEntries(FORM[9][3]);
      $('#arrForm').onsubmit = e => {
        e.preventDefault();
        let ok = 0;
        FORM.forEach(([k]) => {
          const el = $(`[name="${k}"]`, box), lab = el.closest('.arr-f'), good = checkField(k, el.value, prof.v);
          if (good) ok++;
          lab.classList.toggle('ok', good); lab.classList.toggle('bad', !good);
          $('.arr-mark', lab).textContent = good ? '✓' : `✗ ${expect(k, prof.v, labels)}`;
        });
        const pct = ok / FORM.length, res = $('#arrRes');
        res.className = 'feedback ' + (pct >= 0.9 ? 'ok' : pct >= 0.6 ? 'near' : 'bad');
        res.innerHTML = `${pct === 1 ? '🎉 Điền đúng hết! Ra sân bay là tự tin rồi.' : pct >= 0.6 ? '👍 Khá lắm – xem lại các ô màu đỏ nhé.' : '💪 Chưa ổn – bấm “💡 Hiện nghĩa tiếng Việt” rồi điền lại.'} <b>${ok}/${FORM.length}</b> ô đúng.`;
        const prev = best('form');
        saveTest('form', pct);
        if (pct >= 0.7 && (prev == null || prev < Math.round(pct * 100))) ED.addXP(10, '🛂 Điền tờ khai tốt!');
      };
    };
    draw();
  }
  function renderArrival() {
    let mode = sessionStorage.getItem('arrMode') || 'learn';
    app.innerHTML = head('🛂', 'Tờ khai nhập cảnh', 'Arrival card – tờ khai phát trên máy bay, hoặc khai online trước chuyến bay (nhiều nước đã chuyển sang khai online, các mục vẫn y hệt). Hiểu từng mục để điền nhanh, đúng.') + `
      <div class="seg arr-seg"><button class="seg-btn" data-m="learn">📋 Các mục</button><button class="seg-btn" data-m="quiz">🎯 Đố nhanh</button><button class="seg-btn" data-m="form">✍️ Điền thử</button></div>
      <div class="card" id="arrBox"></div>`;
    const box = $('#arrBox');
    const learn = () => {
      box.innerHTML = `<h3>📋 Các mục thường gặp</h3><table class="vlist arr-tbl">${FIELDS.map(f => `<tr><td><b>${esc(f[0])}</b> <button class="mini" data-say="${esc(f[0].replace(/\(.*?\)/g, ''))}">🔊</button></td>
          <td>${esc(f[1])}${f[2] ? `<div class="small muted">vd: ${esc(f[2])}</div>` : ''}${f[3] ? `<div class="small">${esc(f[3])}</div>` : ''}</td></tr>`).join('')}</table>
        <h3>🛃 Câu hỏi hải quan (trả lời YES / NO)</h3><table class="vlist">${CUSTOMS.map(c => `<tr><td><b>${esc(c[0])}</b> <button class="mini" data-say="${esc(c[0])}">🔊</button></td><td>${esc(c[1])}</td></tr>`).join('')}</table>
        <p class="small">💡 Không chắc món mình mang có phải khai không (đồ ăn, bánh kẹo, khô bò, thuốc nam…)? Cứ tích <b>YES</b> rồi hỏi nhân viên – khai báo thì không sao, giấu mới bị phạt.</p>`;
    };
    const quiz = () => ED.runQuiz(box, arrivalQs, (pct, after) => {
      saveTest('arrq', pct);
      if (pct >= 0.5) ED.addXP(8, '🛂 Hiểu tờ khai rồi!');
      after.innerHTML = '<button class="btn primary" id="toForm">✍️ Điền thử tờ khai →</button>';
      $('#toForm').onclick = () => go('form');
    }, '🎯 Đố nhanh tờ khai');
    const go = m => {
      mode = m; sessionStorage.setItem('arrMode', m); ED.stopAll();
      $$('.arr-seg .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.m === m));
      (m === 'quiz' ? quiz : m === 'form' ? () => arrivalForm(box) : learn)();
    };
    $$('.arr-seg .seg-btn').forEach(b => b.onclick = () => go(b.dataset.m));
    go(['learn', 'quiz', 'form'].includes(mode) ? mode : 'learn');
  }

  // ======================================================================
  // 🧩 KHUNG CÂU VẠN NĂNG
  // ======================================================================
  const PATTERNS = [
    { id: 'canihave', en: 'Can I have ___, please?', vi: 'Cho tôi ___ nhé.', use: 'Xin hoặc gọi thứ gì đó: gọi món, xin hóa đơn, mua vé… Lịch sự và dùng được ở mọi nơi.',
      fills: [['a coffee', 'một ly cà phê'], ['the bill', 'hóa đơn tính tiền'], ['a glass of water', 'một ly nước'], ['the menu', 'xem thực đơn'], ['two tickets', 'hai vé'], ['a receipt', 'biên lai'], ['a bag', 'một cái túi'], ['the Wi-Fi password', 'mật khẩu Wi-Fi']] },
    { id: 'idlike', en: "I'd like ___.", vi: 'Tôi muốn ___.', use: '“I’d like” = I would like: nói điều mình muốn một cách lịch sự. Sau nó là một thứ (a room…) hoặc “to + việc làm” (to check in…).',
      fills: [['a room for two nights', 'một phòng cho hai đêm'], ['to check in', 'làm thủ tục nhận phòng'], ['a window seat', 'một ghế cạnh cửa sổ'], ['to pay by card', 'trả bằng thẻ'], ['to change some money', 'đổi một ít tiền'], ['a ticket to the airport', 'một vé đi sân bay'], ['the chicken', 'món gà']] },
    { id: 'whereis', en: 'Where is ___?', vi: '___ ở đâu?', use: 'Hỏi vị trí. Thêm “Excuse me,” ở đầu cho lịch sự. Nhiều thứ thì dùng “Where are…?”.',
      fills: [['the toilet', 'nhà vệ sinh'], ['the exit', 'lối ra'], ['the bus stop', 'trạm xe buýt'], ['gate 12', 'cửa số 12'], ['the nearest ATM', 'cây ATM gần nhất'], ['the train station', 'ga tàu'], ['the check-in counter', 'quầy làm thủ tục']] },
    { id: 'howmuch', en: 'How much is ___?', vi: '___ bao nhiêu tiền?', use: 'Hỏi giá. Nhiều thứ thì dùng “How much are…?”. Câu trả lời thường là “It’s … dollars.”',
      fills: [['this', 'cái này'], ['that bag', 'cái túi kia'], ['a ticket to the city center', 'vé vào trung tâm'], ['the room per night', 'phòng mỗi đêm'], ['it altogether', 'tất cả'], ['a taxi to the airport', 'taxi ra sân bay'], ['this T-shirt', 'cái áo phông này']] },
    { id: 'doyouhave', en: 'Do you have ___?', vi: 'Bạn có ___ không?', use: 'Hỏi cửa hàng, khách sạn, nhà hàng có thứ mình cần không.',
      fills: [['a smaller size', 'cỡ nhỏ hơn'], ['any vegetarian food', 'món chay'], ['free Wi-Fi', 'Wi-Fi miễn phí'], ['a map of the city', 'bản đồ thành phố'], ['this in black', 'cái này màu đen'], ['any rooms for tonight', 'phòng trống tối nay'], ['a phone charger', 'sạc điện thoại']] },
    { id: 'isthere', en: 'Is there ___ near here?', vi: 'Gần đây có ___ không?', use: 'Hỏi gần đây có chỗ nào đó không. Nhiều chỗ: “Are there any … near here?”.',
      fills: [['an ATM', 'cây ATM'], ['a pharmacy', 'nhà thuốc'], ['a supermarket', 'siêu thị'], ['a good restaurant', 'nhà hàng ngon'], ['a subway station', 'ga tàu điện ngầm'], ['a hospital', 'bệnh viện'], ['a coffee shop', 'quán cà phê']] },
    { id: 'couldyou', en: 'Could you ___, please?', vi: 'Bạn có thể ___ được không?', use: 'Nhờ ai làm gì – rất lịch sự. Sau “Could you” là động từ nguyên mẫu (speak, say, write…).',
      fills: [['speak more slowly', 'nói chậm hơn'], ['say that again', 'nói lại lần nữa'], ['write it down', 'viết ra giúp tôi'], ['take a photo of us', 'chụp giúp chúng tôi một tấm ảnh'], ['call a taxi for me', 'gọi giúp tôi một chiếc taxi'], ['show me on the map', 'chỉ cho tôi trên bản đồ'], ['help me with my bag', 'giúp tôi mang túi']] },
    { id: 'lookingfor', en: "I'm looking for ___.", vi: 'Tôi đang tìm ___.', use: 'Nói mình đang tìm gì – khi hỏi đường, hoặc khi nhân viên cửa hàng hỏi “Can I help you?”.',
      fills: [['this address', 'địa chỉ này'], ['the train station', 'ga tàu'], ['a gift for my mother', 'một món quà cho mẹ tôi'], ['my friend', 'bạn tôi'], ['a cheap hotel', 'một khách sạn rẻ'], ['the check-in counter', 'quầy làm thủ tục'], ['a pharmacy', 'nhà thuốc']] },
    { id: 'howget', en: 'How do I get to ___?', vi: 'Làm sao để đi đến ___?', use: 'Hỏi đường hoặc hỏi cách đi (đi xe gì, đi bộ được không).',
      fills: [['the airport', 'sân bay'], ['the city center', 'trung tâm thành phố'], ['this hotel', 'khách sạn này'], ['the museum', 'bảo tàng'], ['the beach', 'bãi biển'], ['the night market', 'chợ đêm'], ['platform 5', 'sân ga số 5']] },
    { id: 'whattime', en: 'What time does ___?', vi: '___ lúc mấy giờ?', use: 'Hỏi giờ giấc. Sau “does” động từ để nguyên mẫu: open, close, leave… (không thêm s).',
      fills: [['the museum open', 'bảo tàng mở cửa'], ['the store close', 'cửa hàng đóng cửa'], ['the bus leave', 'xe buýt chạy'], ['breakfast start', 'bữa sáng bắt đầu'], ['the train arrive', 'tàu đến'], ['the show begin', 'buổi diễn bắt đầu'], ['the last train leave', 'chuyến tàu cuối chạy']] },
    { id: 'cani', en: 'Can I ___?', vi: 'Tôi có thể ___ không?', use: 'Xin phép làm gì. Người ta thường đáp “Sure!” (được chứ) hoặc “Sorry, you can’t.” (xin lỗi, không được).',
      fills: [['pay by card', 'trả bằng thẻ'], ['try this on', 'mặc thử cái này'], ['sit here', 'ngồi đây'], ['leave my bags here', 'gửi túi ở đây'], ['check out late', 'trả phòng muộn'], ['take photos here', 'chụp ảnh ở đây'], ['use the bathroom', 'dùng nhà vệ sinh']] },
    { id: 'ineed', en: 'I need ___.', vi: 'Tôi cần ___.', use: 'Nói nhu cầu gấp, ngắn gọn – rất hữu ích khi khẩn cấp.',
      fills: [['a doctor', 'bác sĩ'], ['some help', 'giúp đỡ'], ['a phone charger', 'sạc điện thoại'], ['a taxi', 'một chiếc taxi'], ['more towels', 'thêm khăn tắm'], ['a receipt', 'biên lai'], ['to go to the hospital', 'đi bệnh viện']] },
    { id: 'recommend', en: 'Can you recommend ___?', vi: 'Bạn có thể gợi ý ___ không?', use: 'Nhờ lễ tân, phục vụ, người địa phương gợi ý – cách hay để tìm chỗ ngon, chỗ đẹp.',
      fills: [['a good restaurant', 'một nhà hàng ngon'], ['something local', 'món đặc sản địa phương'], ['a cheap hotel', 'một khách sạn rẻ'], ['a place to visit', 'một nơi nên tham quan'], ['a good dish', 'một món ngon'], ['a day trip', 'một chuyến đi trong ngày']] },
    { id: 'allergic', en: "I'm allergic to ___.", vi: 'Tôi bị dị ứng với ___.', use: 'Rất quan trọng khi gọi món hoặc đi khám bệnh – nói rõ cho phục vụ, bác sĩ biết.',
      fills: [['peanuts', 'đậu phộng'], ['seafood', 'hải sản'], ['milk', 'sữa'], ['eggs', 'trứng'], ['shrimp', 'tôm'], ['penicillin', 'thuốc penicillin'], ['cats', 'mèo']] },
    { id: 'howlong', en: 'How long does it take to ___?', vi: 'Mất bao lâu để ___?', use: 'Hỏi thời gian cần để làm việc gì. Người ta thường đáp: “About 20 minutes.”',
      fills: [['get to the airport', 'đến sân bay'], ['walk there', 'đi bộ đến đó'], ['get there by taxi', 'đến đó bằng taxi'], ['fix it', 'sửa nó'], ['get to the city center', 'vào trung tâm thành phố'], ['cook this dish', 'nấu món này']] },
    { id: 'isthis', en: 'Is this ___?', vi: 'Đây có phải là ___ không?', use: 'Kiểm tra lại cho chắc trước khi lên xe, ngồi ghế, xếp hàng.',
      fills: [['the right bus to the airport', 'đúng xe buýt đi sân bay'], ['the way to the beach', 'đường ra biển'], ['seat 12A', 'ghế 12A'], ['your bag', 'túi của bạn'], ['the line for check-in', 'hàng làm thủ tục'], ['the train to Kyoto', 'tàu đi Kyoto'], ['the right platform', 'đúng sân ga']] },
    { id: 'sorrydont', en: "Sorry, I don't ___.", vi: 'Xin lỗi, tôi không ___.', use: 'Từ chối hoặc nói mình không làm được gì. Sau “don’t” là động từ nguyên mẫu.',
      fills: [['understand', 'hiểu'], ['speak Japanese', 'nói được tiếng Nhật'], ['know', 'biết'], ['have any cash', 'có tiền mặt'], ['eat meat', 'ăn thịt'], ['drink alcohol', 'uống rượu bia'], ['need a bag', 'cần túi']] },
    { id: 'wouldyou', en: 'Would you like ___?', vi: 'Bạn có muốn ___ không?', use: 'Câu NGƯỜI KHÁC hay hỏi bạn (phục vụ, tiếp viên). Đáp: “Yes, please.” (vâng) / “No, thank you.” (không, cảm ơn).',
      fills: [['a bag', 'một cái túi'], ['some water', 'một ít nước'], ['a receipt', 'biên lai'], ['anything else', 'thêm gì nữa'], ['chicken or beef', 'gà hay bò'], ['to sit by the window', 'ngồi cạnh cửa sổ'], ['some dessert', 'món tráng miệng']] }
  ];
  const patById = Object.fromEntries(PATTERNS.map(p => [p.id, p]));
  const fullOf = (p, f) => p.en.replace('___', f[0]);
  const viOf = (p, f) => cap(p.vi.replace('___', f[1]));
  const frameHTML = (p, f) => esc(p.en).replace('___', f ? `<b>${esc(f[0])}</b>` : '<span class="blank">___</span>');
  function patQ(p, f, kind) {
    const full = fullOf(p, f), vi = viOf(p, f), say = `<button class="mini" data-say="${esc(full)}">🔊</button>`;
    if (kind === 'write') return { type: 'type', prompt: `✍️ Viết bằng tiếng Anh (dùng khung <b>${esc(p.en)}</b>)`, text: vi, answers: [full], ph: 'Gõ câu tiếng Anh…' };
    if (kind === 'order') return ED.orderQ({ en: full, vi });
    if (kind === 'fill') return { type: 'mcq', prompt: `🧩 Chọn cụm điền vào chỗ trống để có câu: “${esc(vi)}”`, text: p.en, options: opts4(f[0], p.fills.map(x => x[0])), correct: f[0], reveal: `<b>${esc(full)}</b> ${say}` };
    return { type: 'mcq', prompt: '🎧 Nghe câu và chọn nghĩa đúng', audio: full, options: opts4(vi, p.fills.map(x => viOf(p, x))), correct: vi, reveal: `<b>${esc(full)}</b> ${say}` };
  }
  const PAT_KINDS = ['listen', 'fill', 'order', 'write'];
  function patSay(p, box, list, done) {
    if (!ED.hasSR) {
      box.innerHTML = `<p>🎤 Trình duyệt này chưa hỗ trợ nhận giọng nói. Trên máy tính hãy dùng <b>Chrome</b>; trên iPhone hãy mở bằng <b>Safari</b> (iOS 14.5 trở lên).</p><p class="muted">Bạn vẫn có thể luyện bằng cách nghe từng câu ở trên rồi nói theo.</p>`;
      return;
    }
    let i = 0, ok = 0;
    const next = () => {
      if (i >= list.length) {
        box.innerHTML = `<div class="center"><div class="emoji">${ok >= list.length * 0.7 ? '🏆' : '💪'}</div><h3>Nói đạt ${ok}/${list.length} câu</h3>
          <p class="muted">${ok >= list.length * 0.7 ? 'Nói rất trôi chảy!' : 'Nghe mẫu (🐢 chậm) rồi thử lại nhé.'}</p><button class="btn" id="psAgain">🔁 Làm lại</button></div>`;
        if (ok >= Math.ceil(list.length / 2)) ED.addXP(8, '🎤 Luyện nói khung câu xong!');
        if (done) done(ok / list.length);
        $('#psAgain').onclick = () => patSay(p, box, shuffle(list), done);
        return;
      }
      const [pp, f] = list[i], full = fullOf(pp, f);
      let counted = false;
      box.innerHTML = `<div class="q-top"><span class="muted small">Câu ${i + 1}/${list.length}</span><div class="bar thin"><i style="width:${i / list.length * 100}%"></i></div><span class="small">✅ ${ok}</span></div>
        <p class="q-prompt center">🎤 Nói câu này bằng tiếng Anh</p><div class="srs-mean">${esc(viOf(pp, f))}</div>
        <p class="muted center small">Khung: <b>${esc(pp.en)}</b></p>
        <div class="row center"><button class="btn primary" id="psMic">🎤 Nói</button><button class="btn" id="psShow">👀 Xem câu mẫu</button></div>
        <div id="psAns" class="center hidden"><div class="q-text">${esc(full)}</div><div class="row center">${ED.sayBtns(full)}</div></div>
        <div id="psRes" class="feedback"></div>
        <div class="row end"><button class="btn hidden" id="psNext">Câu tiếp →</button></div>`;
      const res = $('#psRes'), nb = $('#psNext');
      nb.onclick = () => { i++; next(); };
      $('#psShow').onclick = () => { $('#psAns').classList.remove('hidden'); speak(full); nb.classList.remove('hidden'); };
      $('#psMic').onclick = async () => {
        const mic = $('#psMic'); mic.disabled = true; mic.textContent = '👂 Đang nghe…';
        try {
          const r = ED.scoreSpeech(await ED.recognize(), full);
          res.className = 'feedback'; res.innerHTML = ED.scoreHTML(r);
          if (r.score >= 80 && !counted) { counted = true; ok++; }
          $('#psAns').classList.remove('hidden'); nb.classList.remove('hidden');
        } catch (e) { res.className = 'feedback near'; res.textContent = ED.recErr(e); }
        mic.disabled = false; mic.textContent = '🎤 Nói lại';
      };
    };
    next();
  }
  function renderPatterns() {
    app.innerHTML = head('🧩', 'Khung câu vạn năng', 'Thuộc 1 khung câu, thay vài chữ là nói được cả chục câu. 18 khung này đủ để xoay xở hầu hết tình huống du lịch.') + `
      <div class="card"><div class="card-head"><h3>🎲 Ôn trộn tất cả khung câu</h3><button class="btn small primary" id="patMix">Bắt đầu</button></div><div id="patMixBox"></div></div>
      <div class="pat-grid">${PATTERNS.map(p => { const b = best('pat:' + p.id); return `<a class="pat-card" href="#/patterns/${p.id}"><b>${frameHTML(p)}</b><small>${esc(p.vi)}</small>${b != null ? `<span class="pat-best${b >= 80 ? ' hi' : ''}">${b}%</span>` : ''}</a>`; }).join('')}</div>`;
    $('#patMix').onclick = () => {
      const box = $('#patMixBox'); box.className = 'inner-quiz';
      ED.runQuiz(box, () => shuffle(PATTERNS).slice(0, 10).map((p, i) => patQ(p, pick(p.fills), PAT_KINDS[i % 4])), (pct, after) => {
        if (pct >= 0.5) ED.addXP(10, '🧩 Ôn khung câu xong!'); after.innerHTML = '';
      }, '🎲 Trộn khung câu');
    };
  }
  function renderPattern(p) {
    const i = PATTERNS.indexOf(p), nx = PATTERNS[i + 1];
    app.innerHTML = head('🧩', frameHTML(p), esc(p.vi), '#/patterns') + `
      <div class="card tip-card"><b>💡 Dùng khi nào?</b><p>${esc(p.use)}</p></div>
      <div class="card"><h3>👆 Chạm từng câu để nghe</h3><div class="pat-list">${p.fills.map(f => `<button class="pat-row" data-say="${esc(fullOf(p, f))}"><span>🔊</span><span class="pat-en">${frameHTML(p, f)}<small>${esc(viOf(p, f))}</small></span></button>`).join('')}</div></div>
      <div class="seg pat-seg"><button class="seg-btn active" data-m="quiz">✍️ Nghe, ghép & viết</button><button class="seg-btn" data-m="say">🎤 Luyện nói</button></div>
      <div class="card" id="patBox"></div>
      ${nx ? `<div class="row end"><a class="btn" href="#/patterns/${nx.id}">Khung tiếp: ${esc(nx.en)} →</a></div>` : ''}`;
    const box = $('#patBox');
    const quiz = () => ED.runQuiz(box, () => shuffle(p.fills).slice(0, 8).map((f, k) => patQ(p, f, PAT_KINDS[k % 4])), (pct, after) => {
      saveTest('pat:' + p.id, pct);
      if (pct >= 0.5) ED.addXP(8, '🧩 Luyện khung câu xong!'); after.innerHTML = '';
    }, '✍️ Luyện khung câu');
    $$('.pat-seg .seg-btn').forEach(b => b.onclick = () => {
      ED.stopAll();
      $$('.pat-seg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
      if (b.dataset.m === 'say') patSay(p, box, shuffle(p.fills).slice(0, 6).map(f => [p, f]), pct => saveTest('pat:' + p.id, pct));
      else quiz();
    });
    quiz();
  }

  // ======================================================================
  // 🎯 THỬ THÁCH HÔM NAY – 10 câu trộn, cả ngày giống nhau (đổi mỗi ngày)
  // ======================================================================
  function seeded(a) {
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  // Tạm thay Math.random bằng bộ số ngẫu nhiên theo ngày để mọi máy ra cùng bộ câu
  function withSeed(seed, fn) { const orig = Math.random; Math.random = seeded(seed); try { return fn(); } finally { Math.random = orig; } }
  const dailyMap = () => { const s = S(); if (!s.daily || typeof s.daily !== 'object' || Array.isArray(s.daily)) s.daily = {}; return s.daily; };
  function dailyStreak() {
    const m = dailyMap(); let n = 0; const d = new Date();
    if (m[ymd(d)] == null) d.setDate(d.getDate() - 1);
    while (m[ymd(d)] != null) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function dailyBuild(day) {
    return withSeed(hashStr('english-daily:' + day), () => {
      const s = S();
      const known = Object.keys(s.known).filter(en => s.known[en] && ED.WORDS[en]).sort();
      const pool = known.length >= 6 ? known : ED.PATH.slice(0, 3).flatMap(id => ED.byId[id].vocab.filter(w => (w.level || 1) === 1).map(w => w.en)).filter(en => ED.WORDS[en]);
      const words = shuffle(pool).slice(0, 3);
      const vq = k => words[k] ? ED.srsQuestion(ED.WORDS[words[k]].w, ED.WORDS[words[k]].t, 'mix', k) : signQ();
      const [p1, p2] = shuffle(PATTERNS);
      const gl = pick(ED.GRAMMAR.filter(g => g.quiz && g.quiz.length)), gq = pick(gl.quiz);
      return [
        vq(0), signQ(), ED.numQ ? ED.numQ() : annQ(pick(Object.keys(ANN))), patQ(p1, pick(p1.fills), pick(['fill', 'listen', 'order'])), annQ(pick(Object.keys(ANN))),
        vq(1), docQ(), { type: 'mcq', prompt: `📐 Ngữ pháp – ${esc(gl.title)}: chọn đáp án đúng`, text: gq.q, options: shuffle(gq.options), correct: gq.options[gq.a], reveal: gq.why || '' },
        patQ(p2, pick(p2.fills), 'write'), vq(2)
      ];
    });
  }
  function renderDaily() {
    const day = today(), m = dailyMap(), done = m[day];
    app.innerHTML = head('🎯', 'Thử thách hôm nay', '10 câu trộn đủ loại: từ vựng, nghe số, biển báo, thông báo, khung câu, ngữ pháp. Ngày mai sẽ có bộ câu mới.') + `
      <div class="card daily-stat"><span>🔥 Chuỗi thử thách: <b>${dailyStreak()}</b> ngày</span><span>📅 Đã làm: <b>${Object.keys(m).length}</b> ngày</span>${done != null ? `<span>✅ Hôm nay: <b>${done}%</b></span>` : ''}</div>
      <div class="card" id="dBox"></div>`;
    ED.runQuiz($('#dBox'), () => dailyBuild(day), (pct, after) => {
      const mm = dailyMap(), first = mm[day] == null, p = Math.round(pct * 100);
      mm[day] = Math.max(mm[day] || 0, p); save();
      if (first) ED.addXP(15, '🎯 Xong thử thách hôm nay!');
      after.innerHTML = '<a class="btn primary" href="#/">🏠 Về trang chủ</a>';
    }, '🎯 Thử thách hôm nay');
  }
  (ED.EXT.practice || ED.EXT.home).unshift(() => {
    const done = dailyMap()[today()], st = dailyStreak();
    return `<a class="card srs-card daily-card${done != null ? ' done' : ''}" href="#/daily"><div class="srs-ic">🎯</div>
      <div class="srs-txt"><b>${done != null ? `Đã xong thử thách hôm nay: ${done}% ✅` : 'Thử thách hôm nay – 10 câu'}</b>
        <div class="muted small">${done != null ? 'Ngày mai có bộ câu mới. Muốn nâng điểm thì làm lại.' : 'Trộn từ vựng, nghe số, biển báo, thông báo, khung câu… Khoảng 3–4 phút.'}${st ? ` · 🔥 ${st} ngày liên tiếp` : ''}</div></div>
      <span class="btn small${done != null ? '' : ' primary'}">${done != null ? 'Làm lại' : 'Bắt đầu →'}</span></a>`;
  });
  ED.EXT.merge.push((a, b, m) => {
    const o = Object.assign({}, a.daily || {});
    Object.entries(b.daily || {}).forEach(([k, v]) => { o[k] = Math.max(o[k] || 0, v || 0); });
    m.daily = o;
  });

  // ======================================================================
  // 🔠 Cỡ chữ · 🔔 Âm báo đúng/sai · ⌨️ Phím tắt
  // ======================================================================
  function applyFont() {
    const f = +((S().settings || {}).font || 1);
    document.documentElement.style.fontSize = f > 1 ? (f * 100) + '%' : '';
  }
  let ac = null;
  function fx(ok, cls) {
    if ((S().settings || {}).fx === false) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ac = ac || new AC();
      if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime + 0.01;
      const notes = ok ? (cls === 'near' ? [587, 698] : [660, 880]) : [247, 196];
      notes.forEach((hz, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), st = t0 + i * 0.11;
        o.type = ok ? 'sine' : 'triangle'; o.frequency.value = hz;
        g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(ok ? 0.16 : 0.12, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + 0.24);
        o.connect(g); g.connect(ac.destination); o.start(st); o.stop(st + 0.26);
      });
    } catch (e) { /* không có âm thanh cũng không sao */ }
  }
  if (ED.EXT.answer) ED.EXT.answer.push(fx);
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-6]$/.test(e.key)) return;
    const t = e.target, tag = (t.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable || document.querySelector('dialog[open]')) return;
    const grp = $$('.opts').find(g => g.offsetParent && $$('.opt', g).some(b => !b.disabled));
    if (!grp) return;
    const b = $$('.opt', grp)[+e.key - 1];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });
  function setupSettings() {
    const fs = $('#fontSel'), fc = $('#fxChk');
    const sync = () => { if (fs) fs.value = String((S().settings || {}).font || '1'); if (fc) fc.checked = (S().settings || {}).fx !== false; };
    $('#openSettings').addEventListener('click', sync); sync();
    if (fs) fs.onchange = () => { S().settings.font = fs.value; save(); applyFont(); };
    if (fc) fc.onchange = () => { S().settings.fx = fc.checked; save(); if (fc.checked) fx(true); };
  }
  ED.EXT.afterHome.push(applyFont);

  // ---------------- Thành tích mới ----------------
  if (ED.BADGES) ED.BADGES.push(
    { id: 'daily7', icon: '🎯', name: 'Thử thách 7 ngày', desc: 'Làm “Thử thách hôm nay” 7 ngày', v: () => [Object.keys(dailyMap()).length, 7] },
    { id: 'daily30', icon: '📆', name: 'Kiên trì cả tháng', desc: 'Làm “Thử thách hôm nay” 30 ngày', v: () => [Object.keys(dailyMap()).length, 30] },
    { id: 'ann', icon: '📢', name: 'Tai sân bay', desc: 'Đạt ≥ 80% bài nghe thông báo', v: () => [(best('ann') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'sign', icon: '🪧', name: 'Đọc hiểu ngoài đời', desc: 'Đạt ≥ 80% bài biển báo & giấy tờ', v: () => [(best('sign') || 0) >= 80 ? 1 : 0, 1] },
    { id: 'form', icon: '🛂', name: 'Nhập cảnh suôn sẻ', desc: 'Điền đúng ≥ 90% tờ khai nhập cảnh', v: () => [(best('form') || 0) >= 90 ? 1 : 0, 1] },
    { id: 'pat8', icon: '🧩', name: 'Nói thành câu', desc: 'Đạt ≥ 80% ở 8 khung câu', v: s => [Object.keys(s.tests || {}).filter(k => k.startsWith('pat:') && s.tests[k].best >= 80).length, 8] }
  );

  // ---------------- Ô “Luyện thêm” ở trang chủ ----------------
  if (ED.EXT.tools) ED.EXT.tools.push(
    () => ['#/announce', '📢', 'Nghe thông báo', best('ann') != null ? `Cao nhất: ${best('ann')}%` : 'Loa sân bay, tàu xe', 'ear'],
    () => ['#/signs', '🪧', 'Biển báo & giấy tờ', best('sign') != null ? `Cao nhất: ${best('sign')}%` : 'Vé, thực đơn, hóa đơn', 'life'],
    () => ['#/arrival', '🛂', 'Tờ khai nhập cảnh', best('form') != null ? `Điền đúng ${best('form')}%` : 'Hiểu & điền thử', 'life'],
    () => ['#/patterns', '🧩', 'Khung câu vạn năng', `${PATTERNS.length} khung, nói được trăm câu`, 'life']
  );

  // ---------------- Đăng ký trang ----------------
  Object.assign(ED.EXT.routes, {
    announce: renderAnnounce,
    signs: renderSigns,
    arrival: renderArrival,
    patterns: h => (patById[h[1]] ? renderPattern(patById[h[1]]) : renderPatterns()),
    daily: renderDaily
  });
  // Cho bài kiểm tra & chế độ chuyến đi dùng lại
  Object.assign(ED, { annQ, signQ, docQ, patQ, arrivalQs, dailyBuild, PATTERNS, ANN_KINDS: Object.keys(ANN), DOC_KINDS });
  dailyMap(); applyFont(); setupSettings();
});
