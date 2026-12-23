/* English Daily – ✅ Chấm bài nhật ký (chạy ngay trên máy, không cần mạng hay AI).
   JOURNAL.check(text, topicId) → { issues, items, words, level }
     issues: các lỗi hay gặp của người Việt (ngữ pháp, giờ giấc, viết hoa, chính tả…)
             { i, len, bad, fix, msg, kind: 'err' | 'warn' | 'spell' }
     items:  đề bài cần những ý nào, bài đã có chưa { vi, ok, frame }
     level:  'good' | 'ok' | 'near' | 'bad' | 'empty'
   JOURNAL.HELP[topicId] = { items: [{ vi, t: RegExp | (text) => bool, frame }], model: { en, vi } }
   Máy chỉ bắt được những lỗi hay gặp, không thay được giáo viên – nên luôn kèm bài mẫu để tự so sánh. */
(function () {
  'use strict';

  // ---------- từ vựng nền ----------
  const BASE = ('go get work eat drink like love live want have play study watch cook read sleep travel visit buy wake need make take come see do ' +
    'speak listen walk drive ride swim run teach learn write leave stay use help call meet try start finish open close wash clean relax arrive ' +
    'return pay ask book order rent sing dance feel think know say tell give find wear plan enjoy hate miss move sit stand wait spend bring carry shop talk').split(' ');
  const third = v => (v === 'have' ? 'has' : /(s|x|z|ch|sh|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's');
  const ing = v => (v === 'be' ? 'being' : /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^e]e$/.test(v) ? v.slice(0, -1) + 'ing'
    : ['get', 'run', 'swim', 'sit', 'shop', 'plan', 'stop', 'put'].includes(v) ? v + v.slice(-1) + 'ing' : v + 'ing');
  const THIRD = {}; BASE.forEach(v => { THIRD[third(v)] = v; });
  const PAST = {
    go: 'went', get: 'got', eat: 'ate', drink: 'drank', have: 'had', buy: 'bought', see: 'saw', make: 'made', take: 'took', come: 'came',
    sleep: 'slept', wake: 'woke', do: 'did', meet: 'met', write: 'wrote', swim: 'swam', sit: 'sat', leave: 'left', find: 'found',
    give: 'gave', tell: 'told', think: 'thought', pay: 'paid', spend: 'spent', feel: 'felt', speak: 'spoke', drive: 'drove', ride: 'rode', run: 'ran',
    teach: 'taught', know: 'knew', say: 'said', wear: 'wore', bring: 'brought', stand: 'stood', sing: 'sang',
    cook: 'cooked', play: 'played', watch: 'watched', visit: 'visited', like: 'liked', love: 'loved', want: 'wanted', work: 'worked',
    travel: 'traveled', stay: 'stayed', walk: 'walked', talk: 'talked', study: 'studied', try: 'tried', live: 'lived', arrive: 'arrived',
    enjoy: 'enjoyed', clean: 'cleaned', relax: 'relaxed', call: 'called', ask: 'asked', order: 'ordered', start: 'started', finish: 'finished',
    return: 'returned', wait: 'waited', rent: 'rented', dance: 'danced', need: 'needed', help: 'helped', use: 'used', open: 'opened',
    close: 'closed', wash: 'washed', book: 'booked', plan: 'planned', shop: 'shopped', miss: 'missed', move: 'moved', listen: 'listened',
    learn: 'learned', carry: 'carried', hate: 'hated'
  };
  const BE_PAST = { am: 'was', is: 'was', are: 'were' };
  const AUX = new Set(['can', 'could', 'will', 'would', 'should', 'may', 'might', 'must', 'does', 'did', 'do', "doesn't", "didn't", "don't",
    'doesnt', 'didnt', 'dont', 'let', 'make', 'makes', 'made', 'help', 'helps', 'to', "can't", 'cant', "won't", "wouldn't", 'see', 'watch', 'hear', 'saw']);
  const TIME = "\\d{1,2}(?::\\d{2})?(?:\\s*(?:am|pm|a\\.m\\.|p\\.m\\.|o'clock))?";
  const TIME_AMPM = "\\d{1,2}(?::\\d{2})?\\s*(?:am|pm|a\\.m\\.|p\\.m\\.|o'clock)";
  const DAYS = 'monday tuesday wednesday thursday friday saturday sunday'.split(' ');
  const MONTHS = 'january february march april may june july august september october november december'.split(' ');
  const PROPER = DAYS.concat(MONTHS.filter(m => m !== 'may' && m !== 'march'), ['english', 'vietnam', 'vietnamese', 'hanoi', 'saigon', 'japan', 'japanese',
    'korea', 'korean', 'thailand', 'thai', 'china', 'chinese', 'france', 'french', 'america', 'american', 'australia', 'singapore', 'bangkok', 'tokyo',
    'paris', 'london', 'seoul', 'malaysia', 'laos', 'cambodia', 'canada', 'england', 'hue', 'sapa', 'facebook', 'google', 'youtube', 'tet']);
  const MULTI_PROPER = ['da nang', 'ho chi minh', 'hoi an', 'ha long', 'da lat', 'nha trang', 'phu quoc', 'can tho', 'vung tau', 'quy nhon', 'hai phong', 'ninh binh'];
  const CONTR = {
    im: "I'm", ive: "I've", dont: "don't", doesnt: "doesn't", didnt: "didn't", cant: "can't", couldnt: "couldn't", wouldnt: "wouldn't",
    shouldnt: "shouldn't", isnt: "isn't", arent: "aren't", wasnt: "wasn't", werent: "weren't", havent: "haven't", hasnt: "hasn't",
    thats: "that's", whats: "what's", youre: "you're", theyre: "they're", shes: "she's", wont: "won't", theres: "there's", wheres: "where's",
    heres: "here's", lets: null
  };
  const CONTR_FULL = { "I'm": 'I am', "I've": 'I have', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'cannot',
    "couldn't": 'could not', "wouldn't": 'would not', "shouldn't": 'should not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not',
    "weren't": 'were not', "haven't": 'have not', "hasn't": 'has not', "that's": 'that is', "what's": 'what is', "you're": 'you are',
    "they're": 'they are', "she's": 'she is', "won't": 'will not', "there's": 'there is', "where's": 'where is', "here's": 'here is' };
  const U_AS_YOU = /^(uni|use|usu|ute|uro|eu|ewe|one\b|once\b|ubiq|uk)/;
  const H_SILENT = /^(hour|honest|honou?r|heir)/;
  const COMMON = (
    'a about above across after afternoon again age ago air all almost alone along already also always am among an and angry animal another answer any anyone anything ' +
    'anywhere apartment app apple apps april are area arm around arrive art as ask at aunt autumn away baby back bad bag bake bakery ball banana bank bar ' +
    'bathroom be beach beautiful because become bed bedroom beef been before begin behind believe best better between big bike bill bird birthday bit black ' +
    'blue boat body book bored boring borrow boss both bottle bowl box boy bread break breakfast bring brother brown build building bus business busy but ' +
    'buy by cafe cake call camera can car card care careful carry case cash cat center chair change cheap check chicken child children choose city class ' +
    'clean clear clock close clothes cloud coat coffee cold colleague color come comfortable company computer cook cool corner cost could country course ' +
    'cousin cream cup customer cut dad daily dance dark daughter day dear decide delicious dentist desk dessert dinner dirty do doctor does dog dollar ' +
    'door down dress drink drive driver dry during each early easy eat egg eight else email end enjoy enough evening ever every everyone everything ' +
    'exam example excited exciting expensive eye face fall family famous far farm fast father favorite feel few fifteen film find fine finish fire first ' +
    'fish five floor flower fly follow food foot for forget fork four free fresh friend friendly from front fruit full fun funny game garden get gift ' +
    'girl give glad glass go good grandfather grandmother great green group grow guest guide guitar hair half hand happen happy hard has hat hate have ' +
    'he head healthy hear heavy hello help her here high hill him his history hobby holiday home homework hope hospital hot hotel hour house how hungry ' +
    'hurry husband ice idea if ill important in inside interesting internet into is island it its job join juice just keep key kid kind kitchen know ' +
    'lake language large last late later learn leave left leg less lesson let letter library life light like line list listen little live living local ' +
    'long look lose lot loud love lovely low lunch machine make man many map market married meal mean meat medicine meet meeting menu message middle ' +
    'milk minute miss mobile money month more morning most mother motorbike mountain mouth move movie much mum museum music must my name near need ' +
    'never new news next nice night nine no noodle noon not nothing now number nurse office often oh old on once one only open or orange other our out ' +
    'outside over own pack page paint pair paper parent park part party pass passport past pay pen people perfect person phone photo picture piece pink ' +
    'place plan plane plate play please pool poor pork post pot price problem pupil put question quick quiet quite rain rainy read ready really reason ' +
    'red relax remember rent rest restaurant rice rich ride right river road room run sad safe salad salt same sandwich say school sea season seat second ' +
    'see sell send seven she shirt shoe shoes shop shopping short should show shower shy sick side simple sing sister sit six size sky sleep slow ' +
    'slowly small smile snow so some someone something sometimes son song soon sorry soup speak special spend spicy sport spring stairs stand start ' +
    'station stay still stop store story street strong student study subject sugar summer sun sunny supermarket sure sweet swim table take talk tall ' +
    'taxi tea teach teacher team tell ten test than thank thanks that the their them then there these they thing think thirsty this those three ' +
    'through ticket time tired to today together toilet tomorrow tonight too tooth tour tourist town toy traffic train travel tree trip true try ' +
    'turn twelve twenty two uncle under understand until up us use useful usually vacation vegetable very view village visit wait waiter wake walk ' +
    'wall want warm wash watch water way we wear weather week weekend welcome well were wet what when where which while white who whole why wife wind ' +
    'window winter wish with without woman wonderful word work worker world worried would write wrong year yellow yes yesterday yet you young your ' +
    'yours myself yourself himself herself ourselves themselves usually normally sometimes often never always rarely around o\'clock am pm ' +
    'i\'m i\'ve i\'ll i\'d don\'t doesn\'t didn\'t can\'t won\'t isn\'t aren\'t wasn\'t weren\'t haven\'t hasn\'t that\'s what\'s it\'s there\'s let\'s ' +
    'okay ok wifi wi-fi online laptop tablet email selfie instagram tiktok zalo grab app apps homestay resort hostel luggage suitcase backpack ' +
    'souvenir souvenirs keychain discount bargain cheaper receipt traditional street stall pho banh mi bun com rolls herbs lemongrass chili ' +
    'accountant engineer farmer manager secretary salesman saleswoman housewife retired programmer designer police officer pharmacist chef ' +
    'badminton football volleyball jogging yoga gym fishing drawing gardening karaoke camping hiking cycling reading cooking swimming photography ' +
    'humid typhoon foggy windy snowy chilly freezing forecast umbrella raincoat jacket sweater shorts sandals sneakers jeans skirt dress scarf ' +
    'lantern lanterns pagoda temple cave caves waterfall countryside rice fields bay islands kayak kayaking scenery sunrise sunset')
    .split(/\s+/);

  // ---------- từ điển chính tả: từ nền + mọi chữ tiếng Anh trong web ----------
  let DICT = null;
  const addWords = (...texts) => {
    if (!DICT) DICT = new Set();
    texts.forEach(s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' -]/g, ' ').split(/[\s-]+/)
      .forEach(w => { w = w.replace(/^'+|'+$/g, ''); if (w) DICT.add(w); }));
  };
  function buildDict() {
    DICT = new Set();
    addWords(COMMON.join(' '), BASE.join(' '), Object.keys(THIRD).join(' '), Object.values(PAST).join(' '), BASE.map(ing).join(' '));
    const T = window.TOPICS || [];
    T.forEach(t => {
      (t.vocab || []).forEach(w => addWords(w.en));
      (t.phrases || []).forEach(p => addWords(p.en));
      (t.dialogue || []).forEach(l => addWords(l.en));
      if (t.reading) { addWords(t.reading.text, t.reading.title); (t.reading.questions || []).forEach(q => addWords(q.q, ...(q.options || []))); }
      (t.writing || []).forEach(w => addWords(...(w.en || [])));
    });
    Object.keys(window.GLOSS || {}).forEach(k => addWords(k));
    Object.values(HELP).forEach(h => addWords(h.model.en, ...h.items.map(x => x.frame || '')));
  }
  const stems = w => {
    const out = [w];
    if (/'s$/.test(w)) out.push(w.slice(0, -2));
    if (/n't$/.test(w)) out.push(w.slice(0, -3));
    if (/ies$/.test(w)) out.push(w.slice(0, -3) + 'y');
    if (/es$/.test(w)) out.push(w.slice(0, -2));
    if (/s$/.test(w)) out.push(w.slice(0, -1));
    if (/ied$/.test(w)) out.push(w.slice(0, -3) + 'y');
    if (/ed$/.test(w)) { out.push(w.slice(0, -2), w.slice(0, -1)); if (/(.)\1ed$/.test(w)) out.push(w.slice(0, -3)); }
    if (/ing$/.test(w)) { const s = w.slice(0, -3); out.push(s, s + 'e'); if (/(.)\1$/.test(s)) out.push(s.slice(0, -1)); }
    if (/ly$/.test(w)) { out.push(w.slice(0, -2)); if (/ily$/.test(w)) out.push(w.slice(0, -3) + 'y'); }
    if (/er$/.test(w)) { out.push(w.slice(0, -2), w.slice(0, -1)); if (/ier$/.test(w)) out.push(w.slice(0, -3) + 'y'); }
    if (/est$/.test(w)) { out.push(w.slice(0, -3), w.slice(0, -2)); if (/iest$/.test(w)) out.push(w.slice(0, -4) + 'y'); }
    return out;
  };
  const known = w => stems(w).some(s => DICT.has(s));
  function dist(a, b, max) { // Damerau–Levenshtein có cắt sớm
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = [];
    for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      let rowMin = Infinity;
      for (let j = 1; j <= b.length; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        rowMin = Math.min(rowMin, d[i][j]);
      }
      if (rowMin > max) return max + 1;
    }
    return d[a.length][b.length];
  }
  function nearest(w) {
    const max = w.length >= 7 ? 2 : 1;
    let best = null, bd = max + 1;
    DICT.forEach(x => {
      if (x.length < 3 || x.includes("'")) return;
      const k = dist(w, x, Math.min(max, bd));
      if (k < bd || (k === bd && best && x[0] === w[0] && best[0] !== w[0])) { bd = k; best = x; }
    });
    return bd <= max ? best : null;
  }

  // ---------- quy tắc ----------
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const keepCase = (orig, rep) => (/^[A-Z]/.test(orig) ? cap(rep) : rep);
  const b = s => `<b>${s}</b>`;
  function fixTime(t) { // 23 pm → 11 pm
    const m = t.match(/^(\d{1,2})(:\d{2})?\s*(am|pm|a\.m\.|p\.m\.)?/i);
    if (m && m[3] && +m[1] > 12 && +m[1] < 24) return { t: `${+m[1] - 12}${m[2] || ''} pm`, conv: `${m[1]} giờ = ${+m[1] - 12} pm` };
    return { t: t.trim(), conv: '' };
  }
  const PLACE = { work: 'go to work', school: 'go to school', bed: 'go to bed', sleep: 'go to bed', home: 'go home', office: 'go to the office', 'the office': 'go to the office' };

  function check(text, topicId) {
    if (!DICT) buildDict();
    const src = String(text || '').replace(/[’‘]/g, "'");
    const cands = [];
    const add = (i, len, fix, msg, kind = 'err', pr = 5) => cands.push({ i, len, bad: src.slice(i, i + len), fix, msg, kind, pr });
    const each = (re, fn) => { for (const m of src.matchAll(re)) fn(m); };
    const prevWord = i => { const m = src.slice(0, i).match(/([A-Za-z']+)\W*$/); return m ? m[1].toLowerCase() : ''; };
    const baseRe = BASE.join('|'), thirdRe = Object.keys(THIRD).join('|');

    // chữ tiếng Việt
    if (/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(src)) {
      const m = src.match(/\S*[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]\S*/i);
      add(m.index, m[0].length, null, 'Có chữ tiếng Việt – hãy thử viết bằng tiếng Anh nhé (không biết từ nào thì tra ở 🔍).', 'warn', 9);
    }
    // 1) I'm + động từ thường: "Im get" → "I get"
    each(new RegExp(`\\b(I'm|I am|Im|i'm|i am|im)\\s+(${baseRe})\\b`, 'gi'), m => {
      const v = m[2].toLowerCase();
      add(m.index, m[1].length, 'I', `Không dùng “${m[1]}” trước động từ thường “${v}”. Viết ${b('I ' + v + '…')} (việc thường làm) hoặc ${b("I'm " + ing(v) + '…')} (việc đang làm).`, 'err', 1);
    });
    // 2) giờ + đi làm/đi ngủ mà thiếu chủ ngữ, động từ: "10 am to work" → "I go to work at 10 am"
    each(new RegExp(`(^|[,.;!?\\n]\\s*|\\band\\s+|\\bthen\\s+)(${TIME})\\s+(to|go to|get|go)\\s+(work|school|bed|sleep|home|the office|office)\\b`, 'gi'), m => {
      const i = m.index + m[1].length, ft = fixTime(m[2]), place = m[4].toLowerCase();
      if (!/\d/.test(m[2])) return;
      add(i, m[0].length - m[1].length, `I ${PLACE[place]} at ${ft.t}`,
        `Câu tiếng Anh cần ${b('chủ ngữ + động từ')}, giờ để ở cuối: ${b(`I ${PLACE[place]} at ${ft.t}`)}.` + (ft.conv ? ` (${ft.conv})` : '') + (place === 'sleep' || place === 'bed' ? ' “Đi ngủ” là go to bed.' : ''), 'err', 1);
    });
    // 3) get/wake + giờ (thiếu "up" và "at"): "get 9 am" → "get up at 9 am"
    each(new RegExp(`\\b(get|gets|got|wake|wakes|woke)\\s+(?!up\\b)(at\\s+)?(${TIME})(?=\\W|$)`, 'gi'), m => {
      if (!/\d/.test(m[3])) return;
      const ft = fixTime(m[3]);
      add(m.index, m[0].length, `${m[1]} up at ${ft.t}`, `“Thức dậy” là ${b('get up')} / ${b('wake up')} (cần có “up”), trước giờ dùng ${b('at')}: ${b(`${m[1]} up at ${ft.t}`)}.` + (ft.conv ? ` (${ft.conv})` : ''), 'err', 2);
    });
    // 4) thiếu "at" trước giờ: "go to bed 11 pm" → "go to bed at 11 pm"
    each(new RegExp(`\\b(get up|wake up|gets up|wakes up|got up|woke up|go to work|goes to work|went to work|go to school|goes to school|went to school|go to bed|goes to bed|went to bed|go home|goes home|went home|have breakfast|has breakfast|had breakfast|have lunch|has lunch|had lunch|have dinner|has dinner|had dinner|start work|starts work|started work|finish work|finishes work|finished work|leave home|leaves home|left home|arrive|arrives|arrived|come home|comes home|came home)\\s+(${TIME})(?=\\W|$)`, 'gi'), m => {
      if (!/\d/.test(m[2])) return;
      const ft = fixTime(m[2]);
      add(m.index, m[0].length, `${m[1]} at ${ft.t}`, `Trước giờ cụ thể cần ${b('at')}: ${b(`${m[1]} at ${ft.t}`)}.` + (ft.conv ? ` (${ft.conv})` : ''), 'err', 3);
    });
    // 5) giờ 24 tiếng đi kèm am/pm: "23 pm" → "11 pm"
    each(/\b(1[3-9]|2[0-3])(:\d{2})?\s*(am|pm|a\.m\.|p\.m\.)/gi, m => {
      const h = +m[1] - 12;
      add(m.index, m[0].length, `${h}${m[2] || ''} pm`, `Có am/pm thì ghi giờ kiểu 12 tiếng: ${m[1]} giờ = ${b(h + (m[2] || '') + ' pm')} (hoặc bỏ pm, viết ${m[1]}:00).`, 'err', 4);
    });
    // 6) "get sleep" → "go to bed"
    each(/\b(get|gets|got|go|goes|went)\s+sleep\b/gi, m => {
      const v = m[1].toLowerCase(), fix = /got|went/.test(v) ? 'went to bed' : /s$/.test(v) ? 'goes to bed' : 'go to bed';
      add(m.index, m[0].length, keepCase(m[1], fix), `“Đi ngủ” nói là ${b('go to bed')} hoặc ${b('go to sleep')}.`, 'err', 4);
    });
    // 7) giới từ chỉ thời gian
    each(new RegExp(`\\b(in|on)\\s+(${TIME_AMPM})`, 'gi'), m => add(m.index, m[1].length, keepCase(m[1], 'at'), `Với giờ cụ thể dùng ${b('at')}: at 7 am.`, 'err', 4));
    each(new RegExp(`\\b(in|at)\\s+((?:${DAYS.join('|')})s?)\\b`, 'gi'), m => add(m.index, m[1].length, keepCase(m[1], 'on'), `Với thứ trong tuần dùng ${b('on')}: on Monday.`, 'err', 4));
    each(new RegExp(`\\b(on|at)\\s+(${MONTHS.join('|')})\\b(?!\\s*\\d)`, 'gi'), m => add(m.index, m[1].length, keepCase(m[1], 'in'), `Với tháng dùng ${b('in')}: in April.`, 'err', 4));
    each(/\bat\s+the\s+(morning|afternoon|evening)\b/gi, m => add(m.index, 2, 'in', `Buổi trong ngày dùng ${b('in the ' + m[1].toLowerCase())}. (Riêng ban đêm: at night.)`, 'err', 4));
    each(/\b(in|on)\s+(the\s+)?night\b/gi, m => add(m.index, m[0].length, keepCase(m[1], 'at night'), `“Ban đêm” nói là ${b('at night')}.`, 'err', 4));
    // 8) ngôi thứ 3 số ít: "she go" → "she goes", "he don't" → "he doesn't"
    const SUBJ3 = "he|she|it|my (?:mother|father|mom|mum|dad|wife|husband|son|daughter|brother|sister|friend|boss|teacher|grandmother|grandfather|family|cat|dog|baby|city|hometown|house|apartment)";
    each(new RegExp(`\\b(${SUBJ3})\\s+(${baseRe})\\b`, 'gi'), m => {
      if (AUX.has(prevWord(m.index))) return;
      const v = m[2].toLowerCase(), i = m.index + m[0].length - m[2].length;
      add(i, m[2].length, third(v), `Chủ ngữ “${m[1]}” là ngôi thứ 3 số ít nên động từ thêm -s/-es: ${b(m[1] + ' ' + third(v))}.`, 'err', 5);
    });
    each(new RegExp(`\\b(${SUBJ3})\\s+(don't|dont)\\b`, 'gi'), m => {
      const i = m.index + m[0].length - m[2].length;
      add(i, m[2].length, "doesn't", `Với he/she/it dùng ${b("doesn't")} (does not), không dùng don't.`, 'err', 5);
    });
    // 9) I/you/we/they + động từ thêm -s: "I likes" → "I like"
    each(new RegExp(`\\b(I|you|we|they)\\s+(${thirdRe})\\b`, 'gi'), m => {
      const w = m[2].toLowerCase(), i = m.index + m[0].length - m[2].length;
      add(i, m[2].length, THIRD[w], `Với “${m[1]}” động từ giữ nguyên, không thêm -s: ${b(m[1] + ' ' + THIRD[w])}.`, 'err', 5);
    });
    // 10) động từ to be
    each(/\b(I)\s+(is|are)\b/gi, m => add(m.index + m[0].length - m[2].length, m[2].length, 'am', `Với I dùng ${b('am')}: I am (I'm).`, 'err', 5));
    each(/\b(he|she|it)\s+(are|am)\b/gi, m => add(m.index + m[0].length - m[2].length, m[2].length, 'is', `Với he/she/it dùng ${b('is')}.`, 'err', 5));
    each(/\b(we|they|you)\s+(is|am)\b/gi, m => add(m.index + m[0].length - m[2].length, m[2].length, 'are', `Với we/they/you dùng ${b('are')}.`, 'err', 5));
    // 11) very like, more better
    each(/\bvery\s+(like|likes|love|loves|want|wants|enjoy|enjoys)\b/gi, m => add(m.index, 4, keepCase(m[0], 'really'), `Không nói “very ${m[1].toLowerCase()}”. Dùng ${b('really ' + m[1].toLowerCase())} hoặc ${b(m[1].toLowerCase() + ' … very much')}.`, 'err', 5));
    each(/\bmore\s+(better|worse|bigger|cheaper|smaller|faster|easier|happier|hotter|colder|older|younger|nicer|larger|longer|higher|cooler|warmer|good|bad)\b/gi, m => {
      const w = m[1].toLowerCase(), fix = w === 'good' ? 'better' : w === 'bad' ? 'worse' : w;
      add(m.index, m[0].length, keepCase(m[0], fix), `So sánh hơn: ${b(fix)} (đã có nghĩa “hơn”, không thêm more).`, 'err', 5);
    });
    // 12) a / an
    each(/\b(a|an)\s+([A-Za-z]+)/gi, m => {
      const art = m[1].toLowerCase(), w = m[2], lw = w.toLowerCase();
      if (/^[A-Z]{2,}$/.test(w)) return; // viết tắt (SIM, ATM…)
      if (/^[A-Z]/.test(m[1]) && !/(^\s*|[.!?:]\s+|\n\s*)$/.test(src.slice(0, m.index))) return; // tên riêng: Hoi An
      const vowel = (/^[aeiou]/.test(lw) && !U_AS_YOU.test(lw)) || H_SILENT.test(lw);
      if (art === 'a' && vowel) add(m.index, 1, keepCase(m[1], 'an'), `Trước từ bắt đầu bằng ${b('âm nguyên âm')} dùng ${b('an')}: ${b('an ' + lw)}.`, 'err', 6);
      if (art === 'an' && !vowel) add(m.index, 2, keepCase(m[1], 'a'), `Trước từ bắt đầu bằng ${b('âm phụ âm')} dùng ${b('a')}: ${b('a ' + lw)}.`, 'err', 6);
    });
    // 13) viết tắt thiếu dấu nháy: "dont" → "don't"
    each(/\b([A-Za-z]+)\b/g, m => {
      const w = m[1], lw = w.toLowerCase();
      if (!CONTR[lw]) return;
      const fix = lw === 'im' || lw === 'ive' ? CONTR[lw] : keepCase(w, CONTR[lw]);
      add(m.index, w.length, fix, `Viết tắt cần dấu nháy ('): ${b(fix)} = ${CONTR_FULL[CONTR[lw]] || ''}.`, 'err', 6);
    });
    // 14) "i" viết thường
    each(/(^|[^A-Za-z.])(i)(?=$|[^A-Za-z.])/g, m => add(m.index + m[1].length, 1, 'I', `Đại từ ${b('I')} (tôi) luôn viết hoa.`, 'err', 6));
    // 15) tên riêng viết thường
    each(new RegExp(`\\b(${PROPER.join('|')})\\b`, 'g'), m => add(m.index, m[0].length, cap(m[0]), `Tên riêng (thứ, tháng, nước, thành phố, ngôn ngữ) viết hoa: ${b(cap(m[0]))}.`, 'err', 7));
    each(new RegExp(`\\b(${MULTI_PROPER.join('|')})\\b`, 'gi'), m => {
      const fix = m[0].split(' ').map(cap).join(' ');
      if (fix !== m[0]) add(m.index, m[0].length, fix, `Tên địa danh viết hoa từng chữ: ${b(fix)}.`, 'err', 7);
    });
    // 16) đầu câu viết hoa
    each(/(^\s*|[.!?]\s+|\n\s*(?:[-–•*]\s*)?|:\s+["“]?)([a-z])/g, m => {
      const before = src.slice(0, m.index + 1);
      if (/(a\.m|p\.m|e\.g|i\.e|etc)\.$/i.test(before.trim())) return;
      if (/^:/.test(m[1]) && !/["“]/.test(m[1])) return; // sau dấu hai chấm không bắt buộc viết hoa
      const i = m.index + m[0].length - 1;
      add(i, 1, m[2].toUpperCase(), 'Chữ đầu câu viết hoa.', 'err', 8);
    });
    // 17) lặp từ
    each(/\b([A-Za-z]+)\s+\1\b/gi, m => { if (!/^(that|had)$/i.test(m[1])) add(m.index, m[0].length, m[1], `Bị lặp từ “${m[1]}”.`, 'err', 8); });
    // 18) câu kể chuyện đã qua mà động từ ở hiện tại (gợi ý)
    const PASTCUE = /\b(yesterday|last\s+(?:night|week|weekend|month|year|summer|winter|spring|time|sunday|monday|tuesday|wednesday|thursday|friday|saturday)|ago)\b/i;
    for (const sm of src.matchAll(/[^.!?\n]+[.!?]?/g)) {
      const cue = sm[0].match(PASTCUE); if (!cue) continue;
      const presRe = new RegExp(`\\b(I|we|they|you|he|she|it|my \\w+)\\s+(${Object.keys(PAST).concat(Object.keys(THIRD), ['am', 'is', 'are', "don't", 'dont', "doesn't", 'doesnt']).join('|')})\\b`, 'gi');
      for (const m of sm[0].matchAll(presRe)) {
        const w = m[2].toLowerCase();
        const base = THIRD[w] || w;
        const past = BE_PAST[w] || (/^(don'?t|doesn'?t)$/.test(w) ? "didn't" : PAST[base]);
        if (!past) continue;
        const i = sm.index + m.index + m[0].length - m[2].length;
        add(i, m[2].length, past, `Có “${cue[0]}” (chuyện đã qua) nên động từ chia ${b('quá khứ')}: ${m[2]} → ${b(past)}.`, 'warn', 9);
      }
    }
    // 19) chính tả (gợi ý)
    each(/[A-Za-z]+(?:'[A-Za-z]+)?/g, m => {
      const w = m[0], lw = w.toLowerCase();
      if (lw.length < 4 || CONTR[lw] !== undefined) return;
      const sentStart = /(^\s*|[.!?:]\s+|\n\s*)$/.test(src.slice(0, m.index));
      if (/^[A-Z]/.test(w) && !sentStart) return; // tên riêng
      if (known(lw) || PROPER.includes(lw)) return;
      const sug = nearest(lw);
      if (sug && sug !== lw) add(m.index, w.length, keepCase(w, sug), `Có thể sai chính tả: “${w}” → ${b(keepCase(w, sug))}?`, 'spell', 10);
    });
    // 20) dấu chấm cuối bài
    const trimmed = src.replace(/\s+$/, '');
    if (trimmed && /[A-Za-z0-9)]$/.test(trimmed)) add(trimmed.length, 0, '.', 'Cuối câu nhớ có dấu chấm (.) hoặc dấu hỏi (?).', 'err', 9);

    // chọn lỗi: ưu tiên quy tắc cụ thể hơn, không chồng lên nhau
    cands.sort((x, y) => x.pr - y.pr || x.i - y.i);
    const taken = [], issues = [];
    cands.forEach(c => {
      const a = c.i, z = c.i + Math.max(c.len, 1);
      if (taken.some(([p, q]) => a < q && p < z)) return;
      if (c.fix != null && c.fix === c.bad) return;
      taken.push([a, z]); issues.push(c);
    });
    issues.sort((x, y) => x.i - y.i);

    const words = (src.match(/[A-Za-z']+/g) || []).length;
    const help = HELP[topicId];
    const items = help ? help.items.map(it => ({ vi: it.vi, frame: it.frame, ok: typeof it.t === 'function' ? !!it.t(src) : it.t.test(src) })) : [];
    const errs = issues.filter(x => x.kind === 'err').length, soft = issues.length - errs;
    const cover = items.length ? items.filter(x => x.ok).length / items.length : 1;
    const level = !words ? 'empty' : errs === 0 && soft === 0 && cover === 1 ? 'good' : errs === 0 && cover >= 0.5 ? 'ok' : errs <= 2 && cover >= 0.5 ? 'near' : 'bad';
    return { issues, items, words, errs, soft, cover, level };
  }
  // sửa 1 lỗi (hoặc nhiều lỗi, từ cuối lên đầu để không lệch vị trí)
  function apply(text, list) {
    let s = String(text || '').replace(/[’‘]/g, "'");
    list.filter(x => x.fix != null).sort((x, y) => y.i - x.i).forEach(x => { s = s.slice(0, x.i) + x.fix + s.slice(x.i + x.len); });
    return s;
  }

  // ---------- đề bài: các ý cần có, khung câu, bài mẫu ----------
  const qn = s => (s.match(/\?/g) || []).length;
  const HELP = {
    greetings: {
      items: [
        { vi: 'tên', t: /\b(my name|name is|call me)\b|\bI'?m [A-Z][a-z]+/i, frame: 'My name is ___.' },
        { vi: 'quê', t: /\b(from|hometown|born|live in)\b/i, frame: "I'm from ___." },
        { vi: 'công việc', t: /\b(work|job|I am an? |I'm an? |student|teacher|engineer|accountant|nurse|doctor|retired|housewife)\b/i, frame: "I'm a ___." },
        { vi: 'vì sao học tiếng Anh', t: /\bbecause\b|\b(want to|so that|for my)\b/i, frame: "I'm learning English because ___." }
      ],
      model: {
        en: "My name is Nam. I'm from Hue, but now I live in Ho Chi Minh City. I am an accountant at a small company. I'm learning English because I want to travel to Japan and talk with people there.",
        vi: 'Tôi tên là Nam. Tôi quê ở Huế, nhưng giờ tôi sống ở TP. Hồ Chí Minh. Tôi là kế toán ở một công ty nhỏ. Tôi học tiếng Anh vì tôi muốn đi Nhật và nói chuyện với người ở đó.'
      }
    },
    numbers: {
      items: [
        { vi: 'mấy giờ dậy', t: /\b(get|gets|got|wake|wakes|woke)\b/i, frame: 'I get up at ___.' },
        { vi: 'mấy giờ đi làm', t: /\b(work|office|school|job)\b/i, frame: 'I go to work at ___.' },
        { vi: 'mấy giờ đi ngủ', t: /\b(bed|sleep)\b/i, frame: 'I go to bed at ___.' }
      ],
      model: {
        en: 'I get up at 6 am every day. I have breakfast at 6:30, and I go to work at 7:30. I finish work at 5 pm. In the evening, I cook dinner and watch TV. I go to bed at 11 pm.',
        vi: 'Ngày nào tôi cũng dậy lúc 6 giờ sáng. Tôi ăn sáng lúc 6 giờ 30 và đi làm lúc 7 giờ 30. Tôi tan làm lúc 5 giờ chiều. Buổi tối, tôi nấu cơm và xem TV. Tôi đi ngủ lúc 11 giờ đêm.'
      }
    },
    daily: {
      items: [
        { vi: 'buổi sáng', t: /\b(morning|breakfast|get up|wake up)\b/i, frame: 'In the morning, I usually ___.' },
        { vi: 'buổi tối', t: /\b(evening|night|dinner|bed)\b/i, frame: 'In the evening, I usually ___.' },
        { vi: 'dùng “I usually…”', t: /\busually\b/i, frame: 'I usually ___.' }
      ],
      model: {
        en: 'In the morning, I usually get up at six. I drink a cup of coffee and read the news. Then I go to work by motorbike. In the evening, I usually cook dinner with my family. After dinner, I take a walk and go to bed at ten thirty.',
        vi: 'Buổi sáng, tôi thường dậy lúc sáu giờ. Tôi uống một ly cà phê và đọc tin tức. Sau đó tôi đi làm bằng xe máy. Buổi tối, tôi thường nấu cơm với gia đình. Ăn tối xong, tôi đi dạo rồi đi ngủ lúc mười giờ rưỡi.'
      }
    },
    airport: {
      items: [
        { vi: 'đi đâu', t: /\b(fly|flying|go|going|travel|traveling|visit|trip)\b[^.!?]*\bto\b|\bvisit\b/i, frame: "I'm going to fly to ___." },
        { vi: 'mang theo gì', t: /\b(bring|take|pack|carry|suitcase|bag|backpack|passport|luggage)\b/i, frame: 'I will bring ___.' },
        { vi: 'làm gì ở sân bay', t: /\b(airport|check in|check-in|gate|boarding|security|flight)\b/i, frame: 'At the airport, I will ___.' }
      ],
      model: {
        en: "Next month, I'm going to fly to Singapore. I will bring a small suitcase, my passport and a power bank. At the airport, I will check in two hours early. After security, I will buy a coffee and wait at the gate.",
        vi: 'Tháng sau, tôi sẽ bay đi Singapore. Tôi sẽ mang một vali nhỏ, hộ chiếu và sạc dự phòng. Ở sân bay, tôi sẽ làm thủ tục sớm hai tiếng. Qua cửa an ninh xong, tôi sẽ mua một ly cà phê và chờ ở cửa ra máy bay.'
      }
    },
    hotel: {
      items: [
        { vi: 'ở đâu', t: /\b(is|are)\b[^.!?]*\b(in|near|next to|by|on)\b|\blocated\b/i, frame: 'My dream hotel is in ___.' },
        { vi: 'phòng thế nào', t: /\broom\b/i, frame: 'The room is ___.' },
        { vi: 'có gì đặc biệt', t: /\b(special|pool|view|beach|garden|spa|balcony|free|rooftop)\b/i, frame: 'The special thing is ___.' }
      ],
      model: {
        en: 'My dream hotel is near the beach in Phu Quoc. The room is big and quiet, with a large bed and a balcony. From the balcony, I can see the sea. The special thing is a swimming pool on the roof. Breakfast is free every morning.',
        vi: 'Khách sạn trong mơ của tôi ở gần biển tại Phú Quốc. Phòng rộng và yên tĩnh, có giường lớn và ban công. Từ ban công, tôi có thể nhìn thấy biển. Điều đặc biệt là có hồ bơi trên sân thượng. Bữa sáng miễn phí mỗi ngày.'
      }
    },
    directions: {
      items: [
        { vi: 'đi thẳng / rẽ', t: /\b(straight|turn|left|right)\b/i, frame: 'Go straight and turn ___.' },
        { vi: 'mốc để nhận ra', t: /\b(next to|opposite|corner|cross|traffic lights?|on your (left|right)|near|between)\b/i, frame: 'The café is next to ___.' },
        { vi: 'quán cà phê', t: /caf[eé]|\bcoffee\b/i, frame: 'The café is on your ___.' }
      ],
      model: {
        en: 'Go out of my house and turn left. Go straight for about 200 meters. At the traffic lights, turn right. The café is on your left, next to a small bookshop. It takes about five minutes on foot.',
        vi: 'Ra khỏi nhà tôi thì rẽ trái. Đi thẳng khoảng 200 mét. Đến đèn giao thông thì rẽ phải. Quán cà phê ở bên tay trái, cạnh một hiệu sách nhỏ. Đi bộ mất khoảng năm phút.'
      }
    },
    transport: {
      items: [
        { vi: 'thích đi bằng gì', t: /\b(plane|train|bus|motorbike|motorcycle|car|boat|taxi|bike|bicycle|fly|flying)\b/i, frame: 'I like traveling by ___ best.' },
        { vi: 'vì sao', t: /\b(because|so|since)\b/i, frame: 'I like it because ___.' }
      ],
      model: {
        en: 'I like traveling by train best. It is cheaper than a plane, and the seats are comfortable. I can look out of the window and see the countryside. I also like it because I can read a book or sleep on the way.',
        vi: 'Tôi thích đi du lịch bằng tàu hỏa nhất. Đi tàu rẻ hơn máy bay và ghế ngồi thoải mái. Tôi có thể nhìn ra cửa sổ ngắm cảnh đồng quê. Tôi còn thích vì có thể đọc sách hoặc ngủ trên đường đi.'
      }
    },
    restaurant: {
      items: [
        { vi: 'món ăn gì', t: /\b(pho|bun|banh|com|noodles?|soup|rice|rolls?|dish|food)\b/i, frame: 'My favorite Vietnamese dish is ___.' },
        { vi: 'món đó thế nào', t: /\b(delicious|tasty|made|with|taste|spicy|sweet|fresh|beef|pork|chicken|herbs)\b/i, frame: 'It is made with ___.' },
        { vi: 'giới thiệu cho du khách', t: /\b(should|try|recommend|must|you can)\b/i, frame: 'You should try it at ___.' }
      ],
      model: {
        en: 'My favorite Vietnamese dish is pho. It is a noodle soup with beef or chicken and fresh herbs. The soup is hot and very tasty. You should try it for breakfast at a small street stall. It costs only about forty thousand dong.',
        vi: 'Món Việt tôi thích nhất là phở. Đó là món bún nước (phở) với thịt bò hoặc gà và rau thơm. Nước dùng nóng và rất ngon. Bạn nên ăn thử vào bữa sáng ở một quán nhỏ ven đường. Chỉ khoảng bốn mươi nghìn đồng thôi.'
      }
    },
    shopping: {
      items: [
        { vi: 'muốn mua quà gì', t: /\b(souvenirs?|gifts?|buy|keychains?|t-shirts?|magnets?|bags?|hats?)\b/i, frame: 'I want to buy ___ for ___.' },
        { vi: 'hỏi giá', t: /\b(how much|price|cost|dollars?|baht|dong|yen)\b/i, frame: 'How much is this?' },
        { vi: 'mặc cả', t: /\b(discount|cheaper|lower|too expensive|best price)\b/i, frame: "It's too expensive. Can you give me a discount?" }
      ],
      model: {
        en: "I want to buy a hat for my mother.\nMe: How much is this hat?\nSeller: It's 300 baht.\nMe: It's too expensive. Can you give me a discount?\nSeller: OK, 250 baht.\nMe: Great, I'll take it.",
        vi: 'Tôi muốn mua một cái mũ cho mẹ.\nTôi: Cái mũ này bao nhiêu tiền?\nNgười bán: 300 baht.\nTôi: Đắt quá. Bớt cho tôi được không?\nNgười bán: Được, 250 baht.\nTôi: Tuyệt, tôi lấy cái này.'
      }
    },
    sightseeing: {
      items: [
        { vi: 'địa điểm, ở đâu', t: /\b(is in|is near|located|in the (north|south|center|centre))\b/i, frame: 'My favorite place in Vietnam is ___. It is in ___.' },
        { vi: 'có gì đẹp', t: /\b(beautiful|famous|amazing|nice|view|beach|mountains?|old|lovely)\b/i, frame: 'It is famous for ___.' },
        { vi: 'nên làm gì', t: /\b(should|can|try|must)\b/i, frame: 'You should ___ there.' }
      ],
      model: {
        en: 'My favorite place in Vietnam is Hoi An. It is in the center of Vietnam, near Da Nang. The old town is very beautiful, with yellow houses and colorful lanterns. You should walk around the old town at night and try cao lau.',
        vi: 'Nơi tôi thích nhất ở Việt Nam là Hội An. Hội An ở miền Trung, gần Đà Nẵng. Phố cổ rất đẹp, có những ngôi nhà vàng và đèn lồng nhiều màu. Bạn nên dạo phố cổ vào buổi tối và ăn thử cao lầu.'
      }
    },
    emergency: {
      items: [
        { vi: 'những thứ cần mang', t: /\b(passport|money|cash|phone|insurance|medicine|charger|power bank|clothes|card)\b/i, frame: 'I always bring ___.' },
        { vi: 'giải thích vì sao', t: /\b(because|so|in case)\b/i, frame: '___ is important because ___.' }
      ],
      model: {
        en: 'When I travel abroad, I always bring my passport, some cash and a credit card. I also take some medicine because I sometimes feel sick. I carry a power bank, so my phone never dies. Travel insurance is important in case I need a doctor.',
        vi: 'Khi đi nước ngoài, tôi luôn mang hộ chiếu, ít tiền mặt và thẻ tín dụng. Tôi cũng mang theo thuốc vì thỉnh thoảng tôi bị ốm. Tôi mang sạc dự phòng để điện thoại không bao giờ hết pin. Bảo hiểm du lịch rất quan trọng phòng khi tôi cần gặp bác sĩ.'
      }
    },
    smalltalk: {
      items: [
        { vi: 'ít nhất 3 câu hỏi (có dấu ?)', t: s => qn(s) >= 3, frame: 'Where are you from?' },
        { vi: 'có câu trả lời', t: s => (s.match(/[^?\n]+[.!]/g) || []).length >= 2 || /[–-]\s*\w|\banswer\b|:\s*\w/.test(s), frame: "– I'm from ___." }
      ],
      model: {
        en: "Where are you from? – I'm from Canada.\nHow long have you been in Vietnam? – For two weeks.\nWhat do you like most here? – I love the food and the friendly people.\nWhere are you going next? – I'm going to Hoi An tomorrow.",
        vi: 'Bạn từ đâu đến? – Tôi đến từ Canada.\nBạn ở Việt Nam bao lâu rồi? – Được hai tuần.\nỞ đây bạn thích gì nhất? – Tôi mê đồ ăn và người dân thân thiện.\nTiếp theo bạn đi đâu? – Mai tôi đi Hội An.'
      }
    },
    clarify: {
      items: [
        { vi: 'kể lại chuyện đã xảy ra', t: /\b(was|were|didn't|did|went|said|asked|talked|met|spoke|understood)\b/i, frame: "Last year, I met ___, but I didn't understand ___." },
        { vi: 'lúc đó bạn đã làm gì', t: /\b(asked|said|smiled|used|showed|wrote|tried|pointed)\b/i, frame: 'I asked: “Could you speak more slowly?”' },
        { vi: 'lần sau sẽ nói gì', t: /\b(next time|will|I'll)\b/i, frame: 'Next time, I will say: “___”' }
      ],
      model: {
        en: "Last year in Bangkok, a taxi driver asked me a question, but I didn't understand him. He spoke very fast. I just smiled and said “Yes”. It was the wrong answer! Next time, I will say: “Sorry, could you say that again more slowly?”",
        vi: 'Năm ngoái ở Bangkok, một tài xế taxi hỏi tôi một câu nhưng tôi không hiểu. Anh ấy nói rất nhanh. Tôi chỉ cười và nói “Yes”. Đó là câu trả lời sai! Lần sau, tôi sẽ nói: “Xin lỗi, anh nói lại chậm hơn được không?”'
      }
    },
    money: {
      items: [
        { vi: 'tiền khách sạn', t: /\b(hotel|room|stay|homestay|hostel)\b/i, frame: 'For the hotel, I will spend ___.' },
        { vi: 'tiền ăn uống', t: /\b(food|eat|meals?|drinks?|restaurant)\b/i, frame: 'For food and drinks, I will spend ___.' },
        { vi: 'tiền đi lại', t: /\b(transport|taxi|bus|train|plane|tickets?|grab|motorbike)\b/i, frame: 'For transport, I will spend ___.' },
        { vi: 'có số tiền', t: /\d|\b(hundred|thousand|million|dollars?|dong)\b/i, frame: 'In total, I need ___.' }
      ],
      model: {
        en: 'I am planning a three-day trip to Da Lat. For the hotel, I will spend about 1,500,000 dong. For food and drinks, I will spend about 900,000 dong. For transport, the bus ticket costs 600,000 dong. In total, I need about 3,000,000 dong.',
        vi: 'Tôi đang lên kế hoạch đi Đà Lạt 3 ngày. Tiền khách sạn khoảng 1.500.000 đồng. Ăn uống khoảng 900.000 đồng. Đi lại thì vé xe khách hết 600.000 đồng. Tổng cộng tôi cần khoảng 3.000.000 đồng.'
      }
    },
    phone: {
      items: [
        { vi: 'dùng điện thoại làm gì', t: /\b(use|maps?|photos?|call|book|translate|internet|wi-?fi|sim)\b/i, frame: 'When I travel, I use my phone to ___.' },
        { vi: 'ứng dụng hữu ích nhất', t: /\b(app|apps|google|grab|whatsapp|zalo|messenger|booking|maps)\b/i, frame: 'The most useful app is ___.' },
        { vi: 'vì sao', t: /\b(because|so|helps?)\b/i, frame: 'It is useful because ___.' }
      ],
      model: {
        en: 'When I travel, I use my phone to take photos, find places and book hotels. I always buy a local SIM card for mobile data. The most useful app for me is Google Maps, because it shows me the way and I never get lost. I also use a translation app to read menus.',
        vi: 'Khi đi du lịch, tôi dùng điện thoại để chụp ảnh, tìm đường và đặt khách sạn. Tôi luôn mua SIM địa phương để dùng 4G. Ứng dụng hữu ích nhất với tôi là Google Maps, vì nó chỉ đường và tôi không bao giờ bị lạc. Tôi cũng dùng ứng dụng dịch để đọc thực đơn.'
      }
    },
    weather: {
      items: [
        { vi: 'các mùa (ít nhất 2)', t: s => new Set((s.toLowerCase().match(/\b(spring|summer|autumn|fall|winter|rainy season|dry season)\b/g) || [])).size >= 2, frame: 'In summer, it is ___ in my hometown.' },
        { vi: 'thời tiết thế nào', t: /\b(hot|cold|cool|warm|rain|rainy|sunny|humid|windy|dry)\b/i, frame: 'In winter, it is ___.' },
        { vi: 'khuyên nên đến lúc nào', t: /\b(should|best time|good time|come in|visit in)\b/i, frame: 'The best time to visit is ___.' }
      ],
      model: {
        en: 'My hometown is Hue. In summer, it is very hot and sunny. From September to December, it is the rainy season, and there are sometimes floods. In winter, it is cool and often rainy. The best time to visit is from February to April, when the weather is warm and nice.',
        vi: 'Quê tôi ở Huế. Mùa hè rất nóng và nắng. Từ tháng Chín đến tháng Mười Hai là mùa mưa, thỉnh thoảng có lũ. Mùa đông mát và hay mưa. Thời điểm đẹp nhất để đến là từ tháng Hai đến tháng Tư, khi thời tiết ấm áp, dễ chịu.'
      }
    },
    family: {
      items: [
        { vi: 'có mấy người', t: /\b(there are|people in my family|members)\b|\b(two|three|four|five|six|seven|eight|\d)\s+people\b/i, frame: 'There are ___ people in my family.' },
        { vi: 'mỗi người làm gì', t: /\b(is an? |works?|teacher|doctor|nurse|farmer|worker|driver|student|retired|housewife|engineer)\b/i, frame: 'My father is a ___.' },
        { vi: 'thân với ai nhất', t: /\b(close to|closest|best friend|most)\b/i, frame: 'I am closest to ___ because ___.' }
      ],
      model: {
        en: 'There are four people in my family: my parents, my younger sister and me. My father is a driver, and my mother is a teacher. My sister is a student at university. I am closest to my mother because she always listens to me.',
        vi: 'Gia đình tôi có bốn người: bố mẹ, em gái và tôi. Bố tôi là tài xế, còn mẹ tôi là giáo viên. Em gái tôi là sinh viên đại học. Tôi thân với mẹ nhất vì mẹ luôn lắng nghe tôi.'
      }
    },
    fooddrink: {
      items: [
        { vi: 'bữa sáng', t: /\bbreakfast\b/i, frame: 'Yesterday, I had ___ for breakfast.' },
        { vi: 'bữa trưa', t: /\blunch\b/i, frame: 'For lunch, I ate ___.' },
        { vi: 'bữa tối', t: /\b(dinner|supper)\b/i, frame: 'For dinner, I had ___.' },
        { vi: 'món nào ngon nhất', t: /\b(best|most delicious|favorite|tastiest)\b/i, frame: 'The best dish was ___.' }
      ],
      model: {
        en: 'Yesterday, I had a bowl of pho for breakfast. For lunch, I ate rice with grilled pork and vegetables at work. For dinner, my mother cooked fish soup. The best dish was the fish soup, because it was hot and very tasty.',
        vi: 'Hôm qua, bữa sáng tôi ăn một tô phở. Bữa trưa tôi ăn cơm với thịt heo nướng và rau ở chỗ làm. Bữa tối mẹ tôi nấu canh cá. Món ngon nhất là canh cá, vì nó nóng và rất ngon.'
      }
    },
    clothes: {
      items: [
        { vi: 'đang mặc gì', t: /\b(wearing|wear|have on)\b/i, frame: "Today, I'm wearing ___." },
        { vi: 'màu sắc', t: /\b(red|blue|green|yellow|black|white|brown|gray|grey|pink|purple|orange|beige|dark|light)\b/i, frame: 'My ___ is ___.' },
        { vi: 'bộ đồ thích nhất', t: /\b(favou?rite|best|love)\b/i, frame: 'My favorite clothes are ___ because ___.' }
      ],
      model: {
        en: "Today, I'm wearing a white shirt and black pants. My shoes are brown and very comfortable. My favorite clothes are a blue dress that my husband gave me. I wear it to parties because it is beautiful and not too tight.",
        vi: 'Hôm nay tôi mặc áo sơ mi trắng và quần đen. Giày của tôi màu nâu và rất thoải mái. Bộ đồ tôi thích nhất là chiếc váy xanh dương chồng tôi tặng. Tôi mặc nó đi tiệc vì nó đẹp và không quá chật.'
      }
    },
    home: {
      items: [
        { vi: 'có mấy phòng', t: /\brooms?\b|\b(bedroom|kitchen|bathroom|living room)\b/i, frame: 'My house has ___ rooms: ___.' },
        { vi: 'thích chỗ nào nhất', t: /\b(favou?rite|best|like|love)\b/i, frame: 'My favorite place is ___.' },
        { vi: 'vì sao', t: /\b(because|so)\b/i, frame: 'I like it because ___.' }
      ],
      model: {
        en: 'I live in a small house with my family. It has five rooms: a living room, a kitchen, two bedrooms and a bathroom. My favorite place is the kitchen, because it is big and bright. Every evening, we cook and eat dinner together there.',
        vi: 'Tôi sống cùng gia đình trong một ngôi nhà nhỏ. Nhà có năm phòng: phòng khách, bếp, hai phòng ngủ và một phòng tắm. Chỗ tôi thích nhất là bếp, vì bếp rộng và sáng. Tối nào cả nhà cũng nấu và ăn cơm cùng nhau ở đó.'
      }
    },
    work: {
      items: [
        { vi: 'làm gì', t: /\b(I am an? |I'm an? |work as|my job|teacher|nurse|engineer|accountant|driver|worker|manager|doctor|chef|student|sell)\b/i, frame: "I'm a ___." },
        { vi: 'ở đâu', t: /\b(work (at|in|for)|company|office|hospital|school|factory|shop|restaurant|hotel|bank)\b/i, frame: 'I work at ___.' },
        { vi: 'thích điều gì', t: /\b(like|love|enjoy)\b/i, frame: 'I like my job because ___.' },
        { vi: 'không thích điều gì', t: /\b(don'?t like|do not like|hate|not like|doesn'?t like|dislike|but)\b/i, frame: "I don't like ___." }
      ],
      model: {
        en: "I am a nurse, and I work at a hospital in Can Tho. I take care of patients and help the doctors. I like my job because I can help people every day. But I don't like the night shifts, because I am always tired the next day.",
        vi: 'Tôi là y tá và làm việc ở một bệnh viện tại Cần Thơ. Tôi chăm sóc bệnh nhân và hỗ trợ bác sĩ. Tôi thích công việc vì ngày nào cũng giúp được người khác. Nhưng tôi không thích ca đêm, vì hôm sau lúc nào tôi cũng mệt.'
      }
    },
    hobbies: {
      items: [
        { vi: 'sở thích gì', t: /\b(like|love|enjoy|hobby|hobbies)\b/i, frame: 'I like ___ and ___.' },
        { vi: 'làm khi nào', t: /\b(every|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?|weekends?|morning|evening|night|after work|sometimes|usually)\b/i, frame: 'I ___ every ___.' },
        { vi: 'với ai', t: /\b(with|alone|by myself)\b/i, frame: 'I usually do it with ___.' },
        { vi: 'vì sao thích', t: /\b(because|so|helps?|makes? me)\b/i, frame: 'I like it because ___.' }
      ],
      model: {
        en: 'I have two hobbies: badminton and cooking. I play badminton with my colleagues every Saturday morning. It helps me stay healthy. On Sunday, I cook a special meal for my family, because I love to see them happy.',
        vi: 'Tôi có hai sở thích: cầu lông và nấu ăn. Sáng thứ Bảy nào tôi cũng chơi cầu lông với đồng nghiệp. Nó giúp tôi khỏe mạnh. Chủ nhật, tôi nấu một bữa đặc biệt cho gia đình, vì tôi thích thấy mọi người vui.'
      }
    }
  };

  window.JOURNAL = { check, apply, HELP, addWords, _known: w => { if (!DICT) buildDict(); return known(w); } };
})();
