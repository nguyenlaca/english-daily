/* English Daily – Ngữ pháp dễ hiểu.
   Mỗi bài: id, icon, title (tiếng Việt), en, level (1 dễ – 3 khó hơn), topics (chủ đề có bài đọc dùng cấu trúc này),
   use (dùng khi nào), forms ([tên, công thức]), points (ghi nhớ), examples ([câu có **chỗ nhấn**, nghĩa]),
   mistakes ([sai, đúng, giải thích]), find (regex tìm câu ví dụ trong bài đọc), quiz ([{q, options, a, why}]). */
window.GRAMMAR = [
  {
    id: 'be', icon: '🟰', title: 'Động từ “to be”: am / is / are', en: 'The verb “to be”', level: 1,
    topics: ['greetings', 'family', 'home'],
    use: 'Dùng để nói ai/cái gì <b>là</b> gì, <b>ở</b> đâu, <b>như thế nào</b> (tên, tuổi, nghề, quê, tính chất…).',
    forms: [
      ['Khẳng định', 'I <b>am</b> · He / She / It <b>is</b> · You / We / They <b>are</b>'],
      ['Phủ định', 'I am <b>not</b> · He is <b>not</b> (isn\'t) · They are <b>not</b> (aren\'t)'],
      ['Câu hỏi', '<b>Is</b> he a teacher? · <b>Are</b> you tired? · Where <b>is</b> the hotel?']
    ],
    points: [
      'Tiếng Việt hay bỏ chữ “là / thì”, nhưng tiếng Anh <b>bắt buộc</b> phải có am/is/are: “Tôi mệt” = I <b>am</b> tired.',
      'Nói tuổi dùng to be, không dùng “have”: I <b>am</b> thirty years old.',
      'Viết tắt khi nói: I\'m, he\'s, she\'s, it\'s, we\'re, they\'re.'
    ],
    examples: [
      ['My name <b>is</b> Lan.', 'Tên tôi là Lan.'],
      ['I <b>am</b> thirty years old.', 'Tôi 30 tuổi.'],
      ['My husband <b>is</b> a teacher.', 'Chồng tôi là giáo viên.'],
      ['The room <b>is</b> on the fourth floor.', 'Phòng ở tầng 4.'],
      ['They <b>are</b> very friendly.', 'Họ rất thân thiện.'],
      ['<b>Is</b> it far from here?', 'Chỗ đó có xa đây không?']
    ],
    mistakes: [
      ['I tired.', 'I <b>am</b> tired.', 'Thiếu động từ to be.'],
      ['I have 30 years old.', 'I <b>am</b> 30 years old.', 'Tuổi dùng to be.'],
      ['She are a nurse.', 'She <b>is</b> a nurse.', 'He/She/It đi với is.']
    ],
    find: '\\b(am|is|are)\\b',
    quiz: [
      { q: 'My mother ___ a doctor.', options: ['am', 'is', 'are'], a: 1, why: 'My mother = she → is.' },
      { q: 'We ___ from Vietnam.', options: ['am', 'is', 'are'], a: 2, why: 'We đi với are.' },
      { q: '“Tôi 25 tuổi” là:', options: ['I have 25 years old.', 'I am 25 years old.', 'I 25 years old.'], a: 1, why: 'Nói tuổi dùng am/is/are.' },
      { q: '___ you hungry?', options: ['Is', 'Am', 'Are'], a: 2, why: 'Câu hỏi: đưa Are lên trước you.' }
    ]
  },
  {
    id: 'present', icon: '🔁', title: 'Thì hiện tại đơn (thói quen, sự thật)', en: 'Present simple', level: 1,
    topics: ['greetings', 'numbers', 'daily', 'work', 'fooddrink'],
    use: 'Dùng cho <b>thói quen</b>, việc <b>lặp lại</b> (mỗi ngày, mỗi tuần), và <b>sự thật</b> (công việc, nơi ở).',
    forms: [
      ['Khẳng định', 'I / You / We / They + <b>V</b> · He / She / It + <b>V-s/es</b>'],
      ['Phủ định', 'I <b>don\'t</b> + V · She <b>doesn\'t</b> + V (động từ trở về nguyên mẫu)'],
      ['Câu hỏi', '<b>Do</b> you + V …? · <b>Does</b> she + V …? · Where <b>does</b> she live?']
    ],
    points: [
      'He / She / It (hoặc 1 người: Minh, my mother) → động từ <b>thêm -s</b>: work → work<b>s</b>, live → live<b>s</b>.',
      'Thêm <b>-es</b> khi từ tận cùng là -o, -s, -sh, -ch, -x: go → go<b>es</b>, watch → watch<b>es</b>.',
      'Phụ âm + y → <b>-ies</b>: study → stud<b>ies</b>. Đặc biệt: have → <b>has</b>.',
      'Hay đi với: every day, on Monday, in the morning, always, usually, often…'
    ],
    examples: [
      ['I <b>work</b> in an office.', 'Tôi làm việc ở văn phòng.'],
      ['Minh <b>gets</b> up at six o\'clock.', 'Minh dậy lúc 6 giờ.'],
      ['She <b>goes</b> to school by bicycle.', 'Cô ấy đi làm ở trường bằng xe đạp.'],
      ['He <b>watches</b> movies on Sunday.', 'Anh ấy xem phim vào Chủ nhật.'],
      ['She <b>doesn\'t</b> eat meat.', 'Cô ấy không ăn thịt.'],
      ['Where <b>do</b> you <b>live</b>?', 'Bạn sống ở đâu?']
    ],
    mistakes: [
      ['She work in a bank.', 'She <b>works</b> in a bank.', 'She → thêm -s.'],
      ['He doesn\'t likes coffee.', 'He doesn\'t <b>like</b> coffee.', 'Sau doesn\'t, động từ không thêm -s.'],
      ['Where Lan lives?', 'Where <b>does</b> Lan <b>live</b>?', 'Câu hỏi cần does.']
    ],
    find: '\\b(works?|lives?|goes|gets|has|plays|watches|studies|cooks|helps|relaxes|wakes|comes|loves|likes|teaches|eats|drinks?|usually|every)\\b',
    quiz: [
      { q: 'Thu ___ jogging every morning.', options: ['go', 'goes', 'going'], a: 1, why: 'Thu = she → goes (thêm -es sau o).' },
      { q: 'My parents ___ in Hue.', options: ['live', 'lives', 'living'], a: 0, why: 'My parents = they → live.' },
      { q: 'He ___ like spicy food.', options: ['don\'t', 'doesn\'t', 'isn\'t'], a: 1, why: 'He + doesn\'t + V.' },
      { q: '___ she study English every evening?', options: ['Do', 'Is', 'Does'], a: 2, why: 'She → Does.' }
    ]
  },
  {
    id: 'freq', icon: '📊', title: 'Trạng từ tần suất: always, usually, often…', en: 'Adverbs of frequency', level: 1,
    topics: ['fooddrink', 'hobbies', 'work', 'phone'],
    use: 'Nói một việc xảy ra <b>thường xuyên tới mức nào</b>.',
    forms: [
      ['Mức độ', '<b>always</b> 100% → <b>usually</b> 80% → <b>often</b> 60% → <b>sometimes</b> 40% → <b>rarely</b> 10% → <b>never</b> 0%'],
      ['Vị trí 1', 'Đứng <b>trước</b> động từ thường: I <b>usually</b> have breakfast at seven.'],
      ['Vị trí 2', 'Đứng <b>sau</b> to be: Trains are <b>always</b> on time.']
    ],
    points: [
      'Không đặt ở cuối câu như tiếng Việt (“Tôi uống cà phê luôn luôn” ❌).',
      'Hỏi tần suất: <b>How often</b> do you…? – Trả lời: every day, twice a week, once a month…'
    ],
    examples: [
      ['I <b>usually</b> have breakfast at seven.', 'Tôi thường ăn sáng lúc 7 giờ.'],
      ['I <b>sometimes</b> have fruit in the afternoon.', 'Thỉnh thoảng tôi ăn trái cây vào buổi chiều.'],
      ['My mother <b>often</b> cooks soup.', 'Mẹ tôi hay nấu canh.'],
      ['We <b>always</b> have dinner together.', 'Chúng tôi luôn ăn tối cùng nhau.'],
      ['He is <b>never</b> late.', 'Anh ấy không bao giờ trễ.']
    ],
    mistakes: [
      ['I drink always coffee.', 'I <b>always drink</b> coffee.', 'Trạng từ đứng trước động từ thường.'],
      ['She never is late.', 'She <b>is never</b> late.', 'Đứng sau to be.']
    ],
    find: '\\b(always|usually|often|sometimes|never)\\b',
    quiz: [
      { q: 'Chọn câu đúng:', options: ['I go often to the park.', 'I often go to the park.', 'I go to the park often always.'], a: 1, why: 'often đứng trước động từ go.' },
      { q: '“Thỉnh thoảng” là:', options: ['always', 'never', 'sometimes'], a: 2, why: 'sometimes ≈ 40%.' },
      { q: 'Chọn câu đúng:', options: ['She is always happy.', 'She always is happy.', 'Always she happy is.'], a: 0, why: 'Sau to be: is always.' }
    ]
  },
  {
    id: 'timeprep', icon: '🕰️', title: 'Giới từ thời gian: at / on / in', en: 'Prepositions of time', level: 1,
    topics: ['numbers', 'hobbies', 'weather', 'hotel'],
    use: 'Nói việc xảy ra <b>lúc nào</b>: giờ, ngày, tháng, mùa…',
    forms: [
      ['AT', '<b>giờ</b> và lúc cụ thể: at 6 o\'clock, at night, at noon, at the weekend (Anh)'],
      ['ON', '<b>ngày, thứ</b>: on Monday, on Sunday morning, on May 2nd, on my birthday'],
      ['IN', '<b>buổi, tháng, mùa, năm</b>: in the morning, in May, in summer, in 2025']
    ],
    points: [
      'Mẹo nhớ: <b>AT</b> nhỏ nhất (điểm giờ) → <b>ON</b> (ngày) → <b>IN</b> lớn nhất (tháng, năm).',
      'Không dùng at/on/in trước: every, next, last, this → <b>next</b> week, <b>last</b> spring, <b>every</b> day.',
      '<b>from … to …</b> = từ … đến …: from Monday to Friday, from March to May.'
    ],
    examples: [
      ['He gets up <b>at</b> six o\'clock.', 'Anh ấy dậy lúc 6 giờ.'],
      ['<b>On</b> Saturday, he plays football.', 'Thứ Bảy anh ấy đá bóng.'],
      ['<b>In</b> the afternoon, I read a book.', 'Buổi chiều tôi đọc sách.'],
      ['The rainy season is <b>from</b> September <b>to</b> December.', 'Mùa mưa từ tháng 9 đến tháng 12.'],
      ['We check out <b>at</b> eleven o\'clock.', 'Chúng tôi trả phòng lúc 11 giờ.']
    ],
    mistakes: [
      ['in Monday', '<b>on</b> Monday', 'Thứ trong tuần dùng on.'],
      ['at the morning', '<b>in</b> the morning', 'Buổi trong ngày dùng in (trừ at night).'],
      ['in next week', '<b>next week</b>', 'Không dùng giới từ trước next/last/every.']
    ],
    find: '\\b(at|on|in|from)\\s+(\\w+\\s)?(o\'clock|half|six|seven|eleven|ten|monday|tuesday|wednesday|thursday|friday|saturday|sunday|the morning|the afternoon|the evening|morning|afternoon|evening|night|march|september|december|weekends|weekdays)',
    quiz: [
      { q: 'The museum opens ___ 9 a.m.', options: ['at', 'on', 'in'], a: 0, why: 'Giờ → at.' },
      { q: 'I have English class ___ Tuesday.', options: ['at', 'on', 'in'], a: 1, why: 'Thứ → on.' },
      { q: 'It is very hot ___ July.', options: ['at', 'on', 'in'], a: 2, why: 'Tháng → in.' },
      { q: 'Chọn câu đúng:', options: ['See you in next week.', 'See you next week.', 'See you on next week.'], a: 1, why: 'Không có giới từ trước next.' }
    ]
  },
  {
    id: 'continuous', icon: '⏳', title: 'Hiện tại tiếp diễn: đang làm / sắp làm', en: 'Present continuous', level: 2,
    topics: ['airport', 'clothes', 'smalltalk'],
    use: 'Dùng cho việc <b>đang xảy ra</b> lúc nói, và <b>kế hoạch đã sắp xếp</b> trong tương lai gần (đã đặt vé…).',
    forms: [
      ['Khẳng định', 'S + <b>am / is / are</b> + <b>V-ing</b>'],
      ['Phủ định', 'S + am / is / are + <b>not</b> + V-ing'],
      ['Câu hỏi', '<b>Are</b> you wait<b>ing</b> for a taxi? · What <b>are</b> you do<b>ing</b>?']
    ],
    points: [
      'Thêm -ing: work → work<b>ing</b>; bỏ e: come → com<b>ing</b>; gấp đôi phụ âm: swim → swim<b>ming</b>, sit → sit<b>ting</b>.',
      'Kế hoạch sắp tới: I <b>am going</b> to Da Lat next week. (Tuần sau tôi đi Đà Lạt – đã lên lịch.)',
      '<b>be going to + V</b> = dự định: I <b>am going to visit</b> my friend.',
      'Không dùng V-ing với: like, love, want, need, know, understand → I <b>want</b> (không phải I am wanting).'
    ],
    examples: [
      ['Hoa <b>is going</b> to Singapore for her holiday.', 'Hoa sắp đi Singapore nghỉ lễ.'],
      ['I <b>am learning</b> English again.', 'Tôi đang học lại tiếng Anh.'],
      ['She <b>was traveling</b> alone.', 'Cô ấy đang đi du lịch một mình (lúc đó).'],
      ['What <b>are</b> you <b>doing</b>?', 'Bạn đang làm gì vậy?'],
      ['It <b>is raining</b>. Take an umbrella.', 'Trời đang mưa. Mang ô đi.']
    ],
    mistakes: [
      ['I going to the airport.', 'I <b>am going</b> to the airport.', 'Thiếu am/is/are.'],
      ['I am understanding.', 'I <b>understand</b>.', 'understand không dùng V-ing.']
    ],
    find: '\\b(am|is|are|was|were)\\s+(\\w+ing)\\b',
    quiz: [
      { q: 'Look! The bus ___.', options: ['comes', 'is coming', 'come'], a: 1, why: 'Đang xảy ra ngay lúc nói.' },
      { q: 'We ___ to Hanoi tomorrow. We have tickets.', options: ['are flying', 'fly', 'flying'], a: 0, why: 'Kế hoạch đã sắp xếp.' },
      { q: 'Chọn câu đúng:', options: ['I am needing help.', 'I need help.', 'I needing help.'], a: 1, why: 'need không dùng V-ing.' }
    ]
  },
  {
    id: 'past', icon: '⏪', title: 'Thì quá khứ đơn: đã làm', en: 'Past simple', level: 2,
    topics: ['transport', 'emergency', 'smalltalk', 'hobbies'],
    use: 'Dùng cho việc <b>đã xảy ra và kết thúc</b> trong quá khứ (hôm qua, tuần trước, năm ngoái…).',
    forms: [
      ['Khẳng định', 'S + <b>V-ed</b> (có quy tắc) hoặc <b>V2</b> (bất quy tắc)'],
      ['Phủ định', 'S + <b>didn\'t</b> + V (nguyên mẫu)'],
      ['Câu hỏi', '<b>Did</b> you + V …? · How <b>did</b> she travel?'],
      ['To be', 'I / He / She / It <b>was</b> · You / We / They <b>were</b>']
    ],
    points: [
      'Có quy tắc: thêm <b>-ed</b>: travel → travel<b>ed</b>, wait → wait<b>ed</b>, talk → talk<b>ed</b>.',
      'Bất quy tắc phải học thuộc: go → <b>went</b>, buy → <b>bought</b>, take → <b>took</b>, feel → <b>felt</b>, meet → <b>met</b>, have → <b>had</b>, give → <b>gave</b>, tell → <b>told</b>, speak → <b>spoke</b>, leave → <b>left</b>.',
      'Tiếng Việt chỉ thêm “đã”, tiếng Anh phải <b>đổi dạng động từ</b>.',
      'Dấu hiệu: yesterday, last week, last spring, two days ago, in 2020.'
    ],
    examples: [
      ['Last spring, Hanh <b>traveled</b> from Tokyo to Kyoto.', 'Mùa xuân năm ngoái, Hạnh đi từ Tokyo đến Kyoto.'],
      ['She <b>bought</b> a one-way ticket.', 'Cô ấy đã mua vé một chiều.'],
      ['Khoa <b>felt</b> sick and <b>went</b> to a pharmacy.', 'Khoa thấy mệt và đã đến nhà thuốc.'],
      ['It <b>was</b> her first time in Vietnam.', 'Đó là lần đầu cô ấy đến Việt Nam.'],
      ['I <b>didn\'t</b> sleep well last night.', 'Tối qua tôi ngủ không ngon.'],
      ['<b>Did</b> you <b>enjoy</b> your trip?', 'Chuyến đi của bạn vui chứ?']
    ],
    mistakes: [
      ['Yesterday I go to the market.', 'Yesterday I <b>went</b> to the market.', 'Quá khứ phải đổi động từ.'],
      ['I didn\'t went.', 'I didn\'t <b>go</b>.', 'Sau didn\'t dùng nguyên mẫu.'],
      ['She buyed a bag.', 'She <b>bought</b> a bag.', 'buy là động từ bất quy tắc.']
    ],
    find: '\\b(\\w+ed|bought|took|felt|went|had|gave|told|spoke|met|was|were|left|did)\\b',
    quiz: [
      { q: 'Last year, we ___ to Thailand.', options: ['go', 'went', 'goed'], a: 1, why: 'go → went (bất quy tắc).' },
      { q: 'She ___ a nice hat at the market.', options: ['buyed', 'bought', 'buys'], a: 1, why: 'buy → bought.' },
      { q: '___ you see the museum yesterday?', options: ['Do', 'Did', 'Were'], a: 1, why: 'Câu hỏi quá khứ dùng Did + V.' },
      { q: 'The hotel ___ very clean.', options: ['were', 'was', 'did'], a: 1, why: 'The hotel = it → was.' }
    ]
  },
  {
    id: 'future', icon: '⏩', title: 'Tương lai: will, want to, be going to', en: 'Talking about the future', level: 2,
    topics: ['clothes', 'numbers'],
    use: 'Nói về việc <b>sẽ</b> làm, <b>muốn</b> làm và <b>dự định</b> làm.',
    forms: [
      ['will', 'S + <b>will</b> + V: I <b>will take</b> a light jacket. (quyết định, dự đoán, lời hứa)'],
      ['want to', 'S + <b>want(s) to</b> + V: I <b>want to visit</b> Australia. (mong muốn)'],
      ['be going to', 'S + am/is/are <b>going to</b> + V: I <b>am going to rent</b> a car. (dự định đã tính trước)']
    ],
    points: [
      'Sau will / want to / going to luôn là <b>động từ nguyên mẫu</b> (không -s, không -ed).',
      'Phủ định: will not = <b>won\'t</b>: I <b>won\'t</b> forget.',
      'Lời đề nghị, hứa giúp ngay lúc nói: “I <b>will</b> help you!”, “I\'ll call a taxi.”'
    ],
    examples: [
      ['Next month, he <b>will go</b> to Bangkok.', 'Tháng sau anh ấy sẽ đi Bangkok.'],
      ['I <b>will take</b> two pairs of pants.', 'Tôi sẽ mang hai cái quần.'],
      ['Next year, I <b>want to visit</b> Australia.', 'Năm sau tôi muốn đi Úc.'],
      ['I <b>want to rent</b> a bigger apartment.', 'Tôi muốn thuê căn hộ lớn hơn.'],
      ['It <b>is going to</b> rain. Look at the sky!', 'Trời sắp mưa. Nhìn trời kìa!']
    ],
    mistakes: [
      ['I will goes.', 'I will <b>go</b>.', 'Sau will dùng nguyên mẫu.'],
      ['She wants visit Paris.', 'She wants <b>to</b> visit Paris.', 'want + to + V.']
    ],
    find: '\\b(will \\w+|want(s)? to \\w+|going to (visit|rent|buy|take|travel|go|see|stay|book|rain|eat|study|learn|pack)\\b)',
    quiz: [
      { q: 'Don\'t worry, I ___ you tomorrow.', options: ['call', 'will call', 'calling'], a: 1, why: 'Lời hứa → will + V.' },
      { q: 'She wants ___ a new phone.', options: ['buy', 'to buy', 'buying'], a: 1, why: 'want + to + V.' },
      { q: 'Chọn câu đúng:', options: ['We will to travel.', 'We will travel.', 'We will traveling.'], a: 1, why: 'will + V nguyên mẫu.' }
    ]
  },
  {
    id: 'there', icon: '📍', title: 'There is / There are: Có…', en: 'There is / There are', level: 1,
    topics: ['home', 'family', 'shopping', 'phone', 'weather'],
    use: 'Nói <b>có</b> cái gì đó ở một nơi (giới thiệu sự tồn tại).',
    forms: [
      ['Số ít / không đếm được', '<b>There is</b> (There\'s) + a/an + N: There is a bank near here.'],
      ['Số nhiều', '<b>There are</b> + N-s: There are many shops.'],
      ['Phủ định', 'There <b>isn\'t</b> any… · There <b>aren\'t</b> any…'],
      ['Câu hỏi', '<b>Is there</b> a pharmacy near here? · <b>Are there</b> any buses?']
    ],
    points: [
      '“Có” trong tiếng Việt có 2 nghĩa: <b>sở hữu</b> → have/has (Tôi có xe = I have a car); <b>tồn tại</b> → there is/are (Ở đây có ATM = There is an ATM here).',
      'Quá khứ: There <b>was</b> / There <b>were</b>.'
    ],
    examples: [
      ['<b>There are</b> five people in my family.', 'Nhà tôi có năm người.'],
      ['<b>There is</b> a living room, a kitchen and a bathroom.', 'Có phòng khách, bếp và phòng tắm.'],
      ['<b>There are</b> many stalls selling clothes.', 'Có nhiều sạp bán quần áo.'],
      ['<b>Is there</b> free Wi-Fi here?', 'Ở đây có Wi-Fi miễn phí không?'],
      ['<b>There isn\'t</b> any hot water.', 'Không có nước nóng.']
    ],
    mistakes: [
      ['Here have a bank.', '<b>There is</b> a bank here.', 'Không dùng have để nói “ở đây có”.'],
      ['There is many people.', 'There <b>are</b> many people.', 'Danh từ số nhiều → there are.']
    ],
    find: '\\bthere (is|are|was|were|can be)\\b',
    quiz: [
      { q: '___ a supermarket near my house.', options: ['There is', 'There are', 'It has'], a: 0, why: 'a supermarket (số ít) → there is.' },
      { q: '___ any taxis at the airport?', options: ['Is there', 'Are there', 'Have'], a: 1, why: 'taxis (số nhiều) → Are there.' },
      { q: '“Ở đây có nhà vệ sinh không?”', options: ['Do you have here a toilet?', 'Is there a toilet here?', 'Here is toilet?'], a: 1, why: 'Hỏi sự tồn tại → Is there…?' }
    ]
  },
  {
    id: 'imperative', icon: '👉', title: 'Câu mệnh lệnh: chỉ đường, dặn dò', en: 'Imperatives', level: 1,
    topics: ['directions', 'clarify', 'sightseeing'],
    use: 'Dùng để <b>chỉ đường, hướng dẫn, khuyên, dặn dò</b>.',
    forms: [
      ['Khẳng định', '<b>V</b> (nguyên mẫu, không có chủ ngữ): Go straight. Turn left.'],
      ['Phủ định', '<b>Don\'t</b> + V: Don\'t be shy. Don\'t forget your camera.'],
      ['Lịch sự hơn', 'Please + V · V + please: <b>Please</b> wait here. Sit down, <b>please</b>.']
    ],
    points: [
      'Câu không có “you”, bắt đầu bằng động từ luôn.',
      'Chỉ đường hay dùng: go straight (đi thẳng), turn left/right (rẽ trái/phải), take the second street (đi đường thứ hai), cross the road (băng qua đường).',
      'Muốn nhờ thật lịch sự với người lạ, dùng <b>Could you…?</b> thay vì mệnh lệnh.'
    ],
    examples: [
      ['<b>Go</b> straight for two blocks, then <b>turn</b> left.', 'Đi thẳng hai dãy nhà, rồi rẽ trái.'],
      ['<b>Don\'t be</b> shy.', 'Đừng ngại.'],
      ['<b>Don\'t forget</b> your camera!', 'Đừng quên máy ảnh nhé!'],
      ['<b>Remember</b>, every conversation makes your English better.', 'Hãy nhớ, mỗi cuộc trò chuyện làm tiếng Anh của bạn tốt hơn.'],
      ['Please <b>call</b> an ambulance!', 'Làm ơn gọi xe cấp cứu!']
    ],
    mistakes: [
      ['You go straight and you turn left.', '<b>Go</b> straight and <b>turn</b> left.', 'Câu mệnh lệnh không cần you (không sai nhưng nghe không tự nhiên).'],
      ['No forget your passport.', '<b>Don\'t</b> forget your passport.', 'Phủ định dùng Don\'t.']
    ],
    find: '(^|[.!?"]\\s*)(go|turn|don\'t|remember|please|just say|take|call)\\b',
    quiz: [
      { q: '“Đừng lo” là:', options: ['No worry.', 'Don\'t worry.', 'Not worry.'], a: 1, why: 'Don\'t + V.' },
      { q: '___ right at the bank.', options: ['Turn', 'Turning', 'You turning'], a: 0, why: 'Mệnh lệnh: động từ nguyên mẫu.' },
      { q: 'Chọn câu lịch sự nhất khi nhờ người lạ:', options: ['Speak slowly!', 'Could you speak more slowly, please?', 'You speak slowly.'], a: 1, why: 'Could you…, please? lịch sự hơn.' }
    ]
  },
  {
    id: 'can', icon: '🙏', title: 'Can / Could: có thể, nhờ vả lịch sự', en: 'Can and could', level: 1,
    topics: ['clarify', 'phone', 'sightseeing', 'restaurant', 'money'],
    use: 'Nói <b>khả năng</b> (có thể làm gì), <b>xin phép</b> và <b>nhờ vả</b>.',
    forms: [
      ['Khả năng', 'S + <b>can</b> + V: You <b>can swim</b> in the bay. · S + <b>can\'t</b> + V'],
      ['Xin phép', '<b>Can I</b> + V …? <b>Can I pay</b> by card?'],
      ['Nhờ vả lịch sự', '<b>Could you</b> + V …, please? <b>Could you say</b> that again?']
    ],
    points: [
      'Sau can/could luôn là <b>động từ nguyên mẫu</b>; can không thêm -s: She <b>can</b> speak English.',
      '<b>Could</b> lịch sự hơn <b>can</b> – nên dùng khi nói với người lạ, nhân viên.',
      '<b>Could</b> cũng là quá khứ của can: When I was young, I <b>could</b> run fast.'
    ],
    examples: [
      ['On the tour, you <b>can swim</b> and go kayaking.', 'Trong tour, bạn có thể bơi và chèo thuyền kayak.'],
      ['With mobile data, I <b>can use</b> maps.', 'Có dữ liệu di động, tôi có thể dùng bản đồ.'],
      ['Sorry, <b>could you speak</b> more slowly?', 'Xin lỗi, bạn nói chậm hơn được không?'],
      ['<b>Can I pay</b> by card?', 'Tôi trả bằng thẻ được không?'],
      ['Mai <b>can\'t finish</b> the pizza.', 'Mai không ăn hết được cái pizza.']
    ],
    mistakes: [
      ['She cans speak English.', 'She <b>can</b> speak English.', 'can không thêm -s.'],
      ['Can I to pay by card?', 'Can I <b>pay</b> by card?', 'Không có to sau can.']
    ],
    find: '\\b(can|can\'t|could)\\b',
    quiz: [
      { q: '___ you help me, please?', options: ['Could', 'Do', 'Are'], a: 0, why: 'Nhờ vả lịch sự: Could you…?' },
      { q: 'I can ___ a little English.', options: ['speak', 'to speak', 'speaks'], a: 0, why: 'can + V nguyên mẫu.' },
      { q: '“Tôi ngồi đây được không?”', options: ['Can I sit here?', 'I can sit here?', 'Can I sitting here?'], a: 0, why: 'Xin phép: Can I + V?' }
    ]
  },
  {
    id: 'compare', icon: '⚖️', title: 'So sánh hơn & so sánh nhất', en: 'Comparatives and superlatives', level: 2,
    topics: ['sightseeing', 'home', 'emergency', 'shopping'],
    use: 'So sánh 2 thứ (<b>hơn</b>) hoặc 1 thứ với cả nhóm (<b>nhất</b>).',
    forms: [
      ['Tính từ ngắn', 'cheap → cheap<b>er</b> (than) → the cheap<b>est</b> · big → bi<b>gger</b> → the bi<b>ggest</b>'],
      ['Tính từ dài', 'expensive → <b>more</b> expensive (than) → <b>the most</b> expensive'],
      ['Bất quy tắc', 'good → <b>better</b> → <b>the best</b> · bad → <b>worse</b> → <b>the worst</b> · far → farther → the farthest']
    ],
    points: [
      'So sánh hơn có <b>than</b>: Hanoi is <b>colder than</b> Saigon.',
      'So sánh nhất có <b>the</b>: Ha Long Bay is one of <b>the most famous</b> places.',
      '<b>too</b> + tính từ = quá (không tốt): It is <b>too expensive</b>. Khác với <b>very</b> = rất.',
      '<b>much</b> + so sánh hơn = hơn nhiều: He felt <b>much better</b>.'
    ],
    examples: [
      ['Ha Long Bay is one of <b>the most famous</b> places in Vietnam.', 'Vịnh Hạ Long là một trong những nơi nổi tiếng nhất Việt Nam.'],
      ['<b>The best</b> time to visit is from March to May.', 'Thời gian đẹp nhất để đến là tháng 3 – 5.'],
      ['I want to rent a <b>bigger</b> apartment.', 'Tôi muốn thuê căn hộ lớn hơn.'],
      ['After two days, Khoa felt <b>much better</b>.', 'Sau hai ngày, Khoa thấy khỏe hơn nhiều.'],
      ['This one is <b>cheaper than</b> that one.', 'Cái này rẻ hơn cái kia.']
    ],
    mistakes: [
      ['more cheap', '<b>cheaper</b>', 'Tính từ ngắn thêm -er.'],
      ['the most good', '<b>the best</b>', 'good là bất quy tắc.'],
      ['She is taller me.', 'She is taller <b>than</b> me.', 'Thiếu than.']
    ],
    find: '\\b(\\w+er than|the most \\w+|the best|better|bigger|cheaper|too \\w+|much \\w+er)\\b',
    quiz: [
      { q: 'A taxi is ___ than a bus.', options: ['expensiver', 'more expensive', 'most expensive'], a: 1, why: 'Tính từ dài: more + adj + than.' },
      { q: 'This is ___ restaurant in town.', options: ['the best', 'the goodest', 'better'], a: 0, why: 'good → the best.' },
      { q: 'Da Lat is ___ than Ho Chi Minh City.', options: ['cooler', 'more cool', 'coolest'], a: 0, why: 'cool → cooler.' }
    ]
  },
  {
    id: 'connect', icon: '🔗', title: 'Nối câu: and, but, so, because', en: 'Linking words', level: 1,
    topics: ['restaurant', 'airport', 'weather', 'clarify', 'hobbies'],
    use: 'Nối 2 ý thành câu dài, nói <b>lý do</b> và <b>kết quả</b> cho tự nhiên.',
    forms: [
      ['and', 'và (thêm ý): I drink coffee <b>and</b> read a book.'],
      ['but', 'nhưng (ý trái ngược): The food is delicious, <b>but</b> the pizza is very big.'],
      ['because', 'vì (đứng trước <b>lý do</b>): I need warm clothes <b>because</b> it is cool.'],
      ['so', 'nên (đứng trước <b>kết quả</b>): It is cool, <b>so</b> I need warm clothes.']
    ],
    points: [
      'Tiếng Việt hay nói “Vì… nên…” trong một câu, tiếng Anh chỉ dùng <b>MỘT</b> từ: because <b>hoặc</b> so, không dùng cả hai.',
      'Thường có dấu phẩy trước so và but.',
      'Trang trọng hơn: <b>However,</b> (Tuy nhiên) đứng đầu câu mới.'
    ],
    examples: [
      ['Her flight is delayed, <b>so</b> she buys a coffee.', 'Chuyến bay bị trễ nên cô ấy mua cà phê.'],
      ['Mai orders a mushroom pizza <b>because</b> she is vegetarian.', 'Mai gọi pizza nấm vì cô ấy ăn chay.'],
      ['My job is hard, <b>but</b> I love helping people.', 'Công việc vất vả nhưng tôi thích giúp mọi người.'],
      ['Native speakers often talk fast, <b>so</b> don\'t be shy.', 'Người bản xứ hay nói nhanh, nên đừng ngại.'],
      ['Cash is common. <b>However,</b> many shops accept cards.', 'Tiền mặt phổ biến. Tuy nhiên, nhiều cửa hàng nhận thẻ.']
    ],
    mistakes: [
      ['Because it rained, so we stayed home.', '<b>Because</b> it rained, we stayed home.', 'Không dùng cả because và so.'],
      ['I was tired, because I went to bed.', 'I was tired, <b>so</b> I went to bed.', 'Đi ngủ là kết quả → so.']
    ],
    find: '\\b(because|so|but|however)\\b',
    quiz: [
      { q: 'It was raining, ___ we took a taxi.', options: ['because', 'so', 'but'], a: 1, why: 'Đi taxi là kết quả → so.' },
      { q: 'I like Da Lat ___ the weather is cool.', options: ['because', 'so', 'and'], a: 0, why: 'Thời tiết mát là lý do → because.' },
      { q: 'The hotel is old, ___ it is very clean.', options: ['so', 'because', 'but'], a: 2, why: 'Ý trái ngược → but.' }
    ]
  },
  {
    id: 'possessive', icon: '👪', title: 'Sở hữu: my, his, her… và ’s', en: 'Possessives', level: 1,
    topics: ['family', 'hotel', 'work'],
    use: 'Nói cái gì là <b>của ai</b>.',
    forms: [
      ['Tính từ sở hữu', 'I → <b>my</b> · you → <b>your</b> · he → <b>his</b> · she → <b>her</b> · it → <b>its</b> · we → <b>our</b> · they → <b>their</b>'],
      ['Sở hữu cách', 'Người + <b>’s</b> + vật: my brother<b>\'s</b> family, Hoa<b>\'s</b> job'],
      ['Số nhiều có s', 'my parents<b>\'</b> house (chỉ thêm dấu \')']
    ],
    points: [
      'Thứ tự ngược tiếng Việt: “gia đình <b>của anh trai tôi</b>” = <b>my brother\'s</b> family.',
      'Phân biệt <b>his</b> (của anh ấy) và <b>her</b> (của cô ấy) theo <b>người sở hữu</b>, không theo đồ vật.',
      '<b>its</b> (của nó) khác <b>it\'s</b> (= it is).'
    ],
    examples: [
      ['<b>My</b> husband is a teacher.', 'Chồng tôi là giáo viên.'],
      ['<b>Their</b> room is on the fourth floor.', 'Phòng của họ ở tầng 4.'],
      ['We have lunch with <b>my brother\'s</b> family.', 'Chúng tôi ăn trưa với gia đình anh trai tôi.'],
      ['What is <b>her husband\'s</b> job?', 'Chồng cô ấy làm nghề gì?'],
      ['She helps <b>her</b> son with <b>his</b> homework.', 'Cô ấy giúp con trai làm bài tập của nó.']
    ],
    mistakes: [
      ['the family of my brother', '<b>my brother\'s family</b>', 'Với người, dùng ’s tự nhiên hơn.'],
      ['Nam and her wife', 'Nam and <b>his</b> wife', 'Nam là nam → his.']
    ],
    find: '\\b(my|his|her|their|our|its|\\w+\'s)\\b',
    quiz: [
      { q: 'Tuan bought a bag for ___ mother.', options: ['her', 'his', 'their'], a: 1, why: 'Tuấn là nam → his.' },
      { q: '“Điện thoại của chị tôi” là:', options: ['my sister\'s phone', 'phone my sister', 'my phone sister'], a: 0, why: 'Người + \'s + vật.' },
      { q: 'We love ___ new apartment.', options: ['our', 'us', 'we'], a: 0, why: 'we → our.' }
    ]
  },
  {
    id: 'adjective', icon: '🎨', title: 'Tính từ đứng trước danh từ (và thứ tự tính từ)', en: 'Adjectives before nouns', level: 1,
    topics: ['clothes', 'hotel', 'family', 'sightseeing', 'shopping', 'transport', 'home'],
    use: 'Miêu tả người, đồ vật, nơi chốn: <b>áo khoác xanh</b>, <b>khách sạn nhỏ</b>, <b>chùa cổ đẹp</b>…',
    forms: [
      ['Quy tắc vàng', 'Tiếng Việt: danh từ + tính từ (áo <b>xanh</b>) → Tiếng Anh <b>đảo ngược</b>: tính từ + danh từ (a <b>green</b> jacket)'],
      ['Sau to be', 'S + am/is/are (look, feel…) + <b>tính từ</b>: The jacket <b>is green</b>. You <b>look tired</b>.'],
      ['Danh từ làm tính từ', 'Từ <b>cuối cùng</b> là “cái gì”, từ đứng trước bổ nghĩa: chicken <b>soup</b> (canh gà), bus <b>stop</b> (trạm xe buýt)'],
      ['Nhiều tính từ', '<b>O</b>pinion – <b>S</b>ize – <b>A</b>ge – <b>S</b>hape – <b>C</b>olor – <b>O</b>rigin – <b>M</b>aterial – <b>P</b>urpose + danh từ']
    ],
    points: [
      '<b>Mẹo 1 – “Nói ngược”:</b> nghĩ câu tiếng Việt rồi đọc ngược từ cuối lên: “túi <b>nhỏ</b>” → “<b>small</b> bag”; “nhà hàng <b>Ý</b>” → “<b>Italian</b> restaurant”.',
      '<b>Mẹo 2 – Thần chú thứ tự “Ông Sáu Ăn Súp Cua Ông Mập Phì”</b> (OSASCOMP): <b>Ô</b>ng = Opinion (ý kiến: nice, beautiful) · <b>S</b>áu = Size (cỡ: big, small) · <b>Ă</b>n = Age (tuổi, mới cũ: old, new) · <b>S</b>úp = Shape (hình dáng: round) · <b>C</b>ua = Color (màu: green) · <b>Ô</b>ng = Origin (xuất xứ: Italian, Vietnamese) · <b>M</b>ập = Material (chất liệu: leather, silk) · <b>P</b>hì = Purpose (mục đích: running shoes).',
      '<b>Mẹo 3 – Tính từ không có số nhiều:</b> green jacket<b>s</b> (không phải greens jackets).',
      '<b>Mẹo 4 – a hay an theo âm của TÍNH TỪ:</b> an <b>o</b>ld temple, a <b>b</b>ig apple, an <b>e</b>xpensive hotel.',
      'Thực tế người bản xứ thường chỉ dùng 1–2 tính từ. Hai tính từ cùng loại ý kiến thì thêm dấu phẩy hoặc and: a big, noisy family · The room is clean <b>and</b> quiet.',
      'Màu đậm/nhạt: <b>dark</b> green (xanh đậm), <b>light</b> blue (xanh nhạt) – dark/light đứng trước màu.'
    ],
    examples: [
      ['I will take a <b>light</b> jacket.', 'Tôi sẽ mang một áo khoác mỏng.'],
      ['My favorite is a <b>dark green</b> jacket.', 'Tôi thích nhất cái áo khoác xanh đậm.'],
      ['They stay at a <b>small</b> hotel near the beach.', 'Họ ở một khách sạn nhỏ gần biển.'],
      ['She visited <b>old</b> temples in Kyoto.', 'Cô ấy thăm các ngôi chùa cổ ở Kyoto.'],
      ['It is a <b>beautiful old</b> house. (Ý kiến → Tuổi)', 'Đó là một ngôi nhà cổ đẹp.'],
      ['I bought a <b>small black leather</b> bag. (Cỡ → Màu → Chất liệu)', 'Tôi mua một cái túi da nhỏ màu đen.'],
      ['We had dinner at a <b>nice Italian</b> restaurant. (Ý kiến → Xuất xứ)', 'Chúng tôi ăn tối ở một nhà hàng Ý ngon.'],
      ['The hotel is <b>clean</b> and <b>quiet</b>.', 'Khách sạn sạch sẽ và yên tĩnh.']
    ],
    mistakes: [
      ['a jacket green', 'a <b>green jacket</b>', 'Tính từ đứng trước danh từ.'],
      ['a restaurant Italian', 'an <b>Italian restaurant</b>', 'Xuất xứ cũng là tính từ → đứng trước; “Italian” bắt đầu bằng nguyên âm → an.'],
      ['two greens shirts', 'two <b>green</b> shirts', 'Tính từ không thêm -s.'],
      ['a leather black bag', 'a <b>black leather</b> bag', 'Màu (Cua) đứng trước chất liệu (Mập).'],
      ['soup chicken', '<b>chicken soup</b>', 'Từ chính (soup) đứng cuối.']
    ],
    find: "\\b(?:(?:small|big|beautiful|dark|green|light|warm|comfortable|nice|old|fresh|local|famous|cozy|noisy|bigger|limestone|italian|mushroom|chocolate|elephant|one-way|one-day|bullet|street|night|rainy|dry|grilled|part-time|translation|native|mobile|power|tourist|sea|air|delicious|special|bus) )+(?!(?:and|or|but|to|in|at|for|on|with|from|so|because|is|are|was|stop|the)\\b)[a-z]+",
    quiz: [
      { q: '“Một chiếc vali lớn” là:', options: ['a suitcase big', 'a big suitcase', 'a bigs suitcase'], a: 1, why: 'Tính từ (big) đứng trước danh từ.' },
      { q: '“Hai đôi giày mới” là:', options: ['two pairs of new shoes', 'two pairs of shoes new', 'two pairs of news shoes'], a: 0, why: 'new đứng trước shoes và không thêm -s.' },
      { q: 'Chọn thứ tự đúng:', options: ['a red beautiful dress', 'a beautiful red dress', 'a dress beautiful red'], a: 1, why: 'Ý kiến (Ông) → Màu (Cua).' },
      { q: 'Chọn thứ tự đúng:', options: ['an old small house', 'a small old house', 'a house small old'], a: 1, why: 'Cỡ (Sáu) → Tuổi (Ăn).' },
      { q: '“Canh gà” là:', options: ['soup chicken', 'chicken soup', 'chickens soup'], a: 1, why: 'Từ chính (soup) đứng cuối.' },
      { q: '___ expensive hotel', options: ['a', 'an', 'the an'], a: 1, why: 'expensive bắt đầu bằng âm nguyên âm → an.' }
    ]
  },
  {
    id: 'count', icon: '🔢', title: 'Đếm được / không đếm được: many, much, some', en: 'Countable and uncountable nouns', level: 2,
    topics: ['money', 'fooddrink', 'shopping', 'restaurant'],
    use: 'Biết khi nào dùng <b>many / much</b>, <b>a / some</b>, hỏi <b>how many / how much</b>.',
    forms: [
      ['Đếm được', 'a ticket, two tickets → <b>many</b> tickets · <b>How many</b> tickets?'],
      ['Không đếm được', 'water, money, rice, luggage, information → <b>much</b> water · <b>How much</b> money?'],
      ['Dùng cho cả hai', '<b>some</b> (câu khẳng định, lời mời), <b>any</b> (câu hỏi, phủ định), <b>a lot of / lots of</b> (nhiều)']
    ],
    points: [
      'Hỏi giá luôn dùng <b>How much</b>: How much is it? How much does it cost?',
      'Không đếm được thì không có -s và không có a/an: <b>luggage</b> (không phải luggages), <b>some water</b>.',
      'Muốn đếm thì thêm đơn vị: a <b>cup</b> of coffee, a <b>bowl</b> of pho, a <b>glass</b> of juice, a <b>bottle</b> of water.'
    ],
    examples: [
      ['<b>A bowl of</b> pho costs about fifty thousand dong.', 'Một tô phở giá khoảng 50.000 đồng.'],
      ['<b>Many</b> shops accept cards.', 'Nhiều cửa hàng nhận thẻ.'],
      ['I try to drink <b>a lot of</b> water.', 'Tôi cố uống nhiều nước.'],
      ['The waiter gives them <b>some</b> water.', 'Người phục vụ đưa họ ít nước.'],
      ['<b>How much</b> is this bag?', 'Cái túi này bao nhiêu tiền?'],
      ['Do you have <b>any</b> rooms?', 'Bạn còn phòng nào không?']
    ],
    mistakes: [
      ['How many money?', 'How <b>much</b> money?', 'money không đếm được.'],
      ['two luggages', 'two <b>pieces of</b> luggage / two <b>bags</b>', 'luggage không đếm được.'],
      ['a coffee milk', 'a <b>cup of</b> coffee with milk', 'Thêm đơn vị đếm.']
    ],
    find: '\\b(many|much|some|any|a lot of|lots of|a bowl of|a cup of|a glass of|how much|how many)\\b',
    quiz: [
      { q: 'How ___ people are in your group?', options: ['much', 'many', 'lot'], a: 1, why: 'people đếm được → many.' },
      { q: 'How ___ is a ticket to Hue?', options: ['much', 'many', 'any'], a: 0, why: 'Hỏi giá → How much.' },
      { q: 'Could I have ___ water, please?', options: ['a', 'many', 'some'], a: 2, why: 'water không đếm được → some.' },
      { q: 'Chọn câu đúng:', options: ['I have two luggages.', 'I have two bags.', 'I have two luggage.'], a: 1, why: 'luggage không đếm được; dùng bags.' }
    ]
  },
  {
    id: 'transportprep', icon: '🚌', title: 'by bus, on foot, in cash: cách đi & cách trả', en: 'by / on / in for transport and payment', level: 1,
    topics: ['transport', 'daily', 'restaurant', 'shopping'],
    use: 'Nói <b>đi bằng gì</b> và <b>trả tiền bằng gì</b>.',
    forms: [
      ['Đi bằng', '<b>by</b> + phương tiện (không có a/the): by bus, by train, by plane, by taxi, by bicycle'],
      ['Đi bộ', '<b>on foot</b> (không nói by foot)'],
      ['Trả tiền', 'pay <b>by card</b> / <b>by credit card</b> · pay <b>in cash</b> · pay <b>by phone</b> / <b>with</b> a QR code']
    ],
    points: [
      'Nếu có a/the/my thì đổi giới từ: <b>on the bus</b>, <b>in a taxi</b>, <b>in my car</b>.',
      'Hỏi cách đi: <b>How</b> do you go to work? – <b>By</b> motorbike.',
      'Hỏi cách trả: Can I pay <b>by card</b>? Do you accept <b>cash</b>?'
    ],
    examples: [
      ['She goes to school <b>by bicycle</b>.', 'Cô ấy đi đến trường bằng xe đạp.'],
      ['Hanh traveled to Kyoto <b>by Shinkansen</b>.', 'Hạnh đi Kyoto bằng tàu Shinkansen.'],
      ['They pay <b>by card</b>.', 'Họ trả bằng thẻ.'],
      ['He pays <b>in cash</b>.', 'Anh ấy trả tiền mặt.'],
      ['It is ten minutes <b>on foot</b>.', 'Đi bộ mất 10 phút.']
    ],
    mistakes: [
      ['by foot', '<b>on foot</b>', 'Đi bộ là on foot.'],
      ['pay by cash', 'pay <b>in cash</b>', 'Tiền mặt dùng in.'],
      ['by the bus', 'by bus / <b>on the bus</b>', 'by không đi với the.']
    ],
    find: '\\b(by (bus|bicycle|card|plane|taxi|train|shinkansen|phone)|on foot|in cash)\\b',
    quiz: [
      { q: 'I go to work ___ motorbike.', options: ['by', 'on', 'in'], a: 0, why: 'by + phương tiện.' },
      { q: 'It\'s close. Let\'s go ___.', options: ['by foot', 'on foot', 'in foot'], a: 1, why: 'Đi bộ = on foot.' },
      { q: 'Can I pay ___ cash?', options: ['by', 'in', 'with the'], a: 1, why: 'pay in cash.' }
    ]
  },
  {
    id: 'advice', icon: '💡', title: 'Lời khuyên: should, it\'s a good idea to', en: 'Giving advice', level: 2,
    topics: ['money', 'weather', 'emergency', 'clarify'],
    use: 'Đưa ra <b>lời khuyên</b>, nhắc nhở nên / không nên làm gì.',
    forms: [
      ['should', 'S + <b>should</b> + V: You <b>should</b> carry small change.'],
      ['shouldn\'t', 'S + <b>shouldn\'t</b> + V: You <b>shouldn\'t</b> drink tap water.'],
      ['good idea', '<b>It is a good idea to</b> + V: It is a good idea to check the forecast.'],
      ['Hỏi ý kiến', '<b>What should I</b> do? · <b>Should I</b> book a taxi?']
    ],
    points: [
      'should không thêm -s và sau nó là động từ nguyên mẫu: She <b>should rest</b>.',
      'Nhẹ nhàng hơn nữa: <b>You might want to</b> + V, <b>Why don\'t you</b> + V?'
    ],
    examples: [
      ['It is <b>a good idea to</b> carry small change.', 'Nên mang theo tiền lẻ.'],
      ['You <b>should</b> always check the forecast.', 'Bạn nên luôn xem dự báo thời tiết.'],
      ['She told him to drink lots of water and rest.', 'Cô ấy dặn anh uống nhiều nước và nghỉ ngơi.'],
      ['You <b>shouldn\'t</b> walk alone at night.', 'Bạn không nên đi bộ một mình ban đêm.'],
      ['What <b>should</b> I do?', 'Tôi nên làm gì?']
    ],
    mistakes: [
      ['You should to rest.', 'You should <b>rest</b>.', 'Không có to sau should.'],
      ['He shoulds go.', 'He <b>should</b> go.', 'should không thêm -s.']
    ],
    find: '\\b(should|good idea to|told him to|always check)\\b',
    quiz: [
      { q: 'You look tired. You ___ go to bed early.', options: ['should', 'should to', 'shoulds'], a: 0, why: 'should + V.' },
      { q: 'It\'s a good idea ___ your passport.', options: ['copy', 'to copy', 'copying'], a: 1, why: 'a good idea to + V.' },
      { q: 'What ___ I wear in Da Lat?', options: ['should', 'do should', 'am'], a: 0, why: 'Hỏi lời khuyên: What should I…?' }
    ]
  },
  {
    id: 'questions', icon: '❓', title: 'Câu hỏi Wh-: What, Where, When, How…', en: 'Wh- questions', level: 1,
    topics: ['greetings', 'directions', 'numbers', 'hotel'],
    use: 'Đặt câu hỏi để <b>hỏi thông tin</b> (không trả lời yes/no).',
    forms: [
      ['Từ để hỏi', '<b>What</b> (gì) · <b>Where</b> (đâu) · <b>When</b> (khi nào) · <b>Who</b> (ai) · <b>Why</b> (tại sao) · <b>How</b> (thế nào) · <b>How long</b> (bao lâu) · <b>How much</b> (bao nhiêu tiền) · <b>What time</b> (mấy giờ)'],
      ['Với to be', 'Wh- + <b>am/is/are</b> + S? → Where <b>is</b> the station?'],
      ['Với động từ thường', 'Wh- + <b>do/does/did</b> + S + V? → Where <b>do</b> you <b>live</b>?']
    ],
    points: [
      'Tiếng Việt để từ hỏi ở cuối (“Bạn sống ở <b>đâu</b>?”), tiếng Anh đưa từ hỏi lên <b>đầu câu</b>.',
      'Đừng quên trợ động từ do/does/did.',
      '<b>How long have you been here?</b> = Bạn đến đây bao lâu rồi?'
    ],
    examples: [
      ['<b>Where does</b> Lan <b>live</b>?', 'Lan sống ở đâu?'],
      ['<b>What time does</b> Minh <b>get</b> up?', 'Minh dậy lúc mấy giờ?'],
      ['<b>How did</b> Hanh <b>travel</b> to Kyoto?', 'Hạnh đi Kyoto bằng gì?'],
      ['<b>Why is</b> Lan <b>learning</b> English?', 'Tại sao Lan học tiếng Anh?'],
      ['<b>How long have</b> you <b>been</b> here?', 'Bạn ở đây bao lâu rồi?']
    ],
    mistakes: [
      ['You live where?', '<b>Where do</b> you live?', 'Từ hỏi đứng đầu câu (cách cũ chỉ dùng khi ngạc nhiên).'],
      ['What time Minh gets up?', 'What time <b>does</b> Minh <b>get</b> up?', 'Thiếu does.']
    ],
    find: '^(what|where|when|who|why|how)\\b',
    quiz: [
      { q: '___ is the bathroom? – Over there.', options: ['What', 'Where', 'When'], a: 1, why: 'Hỏi nơi chốn → Where.' },
      { q: 'Where ___ you work?', options: ['are', 'do', 'does'], a: 1, why: 'you + work → do.' },
      { q: '___ is this? – 50,000 dong.', options: ['How many', 'How much', 'What time'], a: 1, why: 'Hỏi giá → How much.' }
    ]
  }
];
