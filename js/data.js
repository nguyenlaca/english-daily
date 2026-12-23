/*
 * Nội dung bài học. Muốn thêm chủ đề mới: copy một khối { ... } và sửa lại.
 * group: 'travel' (du lịch) hoặc 'basic' (nền tảng)
 * vocab: từ vựng, mỗi từ có level: 1 (Cơ bản), 2 (Mở rộng, A2), 3 (Nâng cao, B1); thiếu level = cấp 1
 * phrases: câu thông dụng (dùng cho Nghe/Nói/Viết)
 * dialogue: hội thoại | reading: bài đọc + câu hỏi (a = vị trí đáp án đúng, bắt đầu từ 0)
 * writing: câu tiếng Việt cần dịch, en = các đáp án chấp nhận được
 * journal: đề bài viết tự do
 */
window.TOPICS = [
  // ===================== NỀN TẢNG =====================
  {
    id: 'greetings', group: 'basic', icon: '👋', name: 'Chào hỏi & Làm quen', en: 'Greetings & Introductions',
    vocab: [
      { en: 'hello', ipa: '/həˈloʊ/', vi: 'xin chào', level: 1 },
      { en: 'name', ipa: '/neɪm/', vi: 'tên', level: 1 },
      { en: 'meet', ipa: '/miːt/', vi: 'gặp', level: 1 },
      { en: 'nice', ipa: '/naɪs/', vi: 'tốt, dễ chịu', level: 1 },
      { en: 'country', ipa: '/ˈkʌntri/', vi: 'đất nước', level: 1 },
      { en: 'friend', ipa: '/frend/', vi: 'bạn bè', level: 1 },
      { en: 'job', ipa: '/dʒɑːb/', vi: 'công việc', level: 1 },
      { en: 'thank you', ipa: '/ˈθæŋk juː/', vi: 'cảm ơn', level: 1 },
      { en: 'sorry', ipa: '/ˈsɑːri/', vi: 'xin lỗi', level: 1 },
      { en: 'goodbye', ipa: '/ɡʊdˈbaɪ/', vi: 'tạm biệt', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'introduce', ipa: '/ˌɪntrəˈduːs/', vi: 'giới thiệu', level: 2 },
      { en: 'surname', ipa: '/ˈsɜːrneɪm/', vi: 'họ', level: 2 },
      { en: 'age', ipa: '/eɪdʒ/', vi: 'tuổi', level: 2 },
      { en: 'hometown', ipa: '/ˈhoʊmtaʊn/', vi: 'quê nhà', level: 2 },
      { en: 'married', ipa: '/ˈmærid/', vi: 'đã kết hôn', level: 2 },
      { en: 'single', ipa: '/ˈsɪŋɡəl/', vi: 'độc thân', level: 2 },
      { en: 'hobby', ipa: '/ˈhɑːbi/', vi: 'sở thích', level: 2 },
      { en: 'neighbor', ipa: '/ˈneɪbər/', vi: 'hàng xóm', level: 2 },
      { en: 'colleague', ipa: '/ˈkɑːliːɡ/', vi: 'đồng nghiệp', level: 2 },
      { en: 'welcome', ipa: '/ˈwelkəm/', vi: 'chào mừng', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: "How's it going?", ipa: '/haʊz ɪt ˈɡoʊɪŋ/', vi: 'Dạo này thế nào?', level: 3 },
      { en: 'get to know', ipa: '/ɡet tə noʊ/', vi: 'làm quen, tìm hiểu (ai đó)', level: 3 },
      { en: 'keep in touch', ipa: '/kiːp ɪn tʌtʃ/', vi: 'giữ liên lạc', level: 3 },
      { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'hàn huyên, kể chuyện cho nhau nghe', level: 3 },
      { en: 'grow up', ipa: '/ɡroʊ ʌp/', vi: 'lớn lên', level: 3 },
      { en: 'be into', ipa: '/bi ˈɪntuː/', vi: 'thích, mê (cái gì)', level: 3 },
      { en: 'make friends', ipa: '/meɪk frendz/', vi: 'kết bạn', level: 3 },
      { en: 'small talk', ipa: '/ˈsmɔːl tɔːk/', vi: 'chuyện xã giao', level: 3 },
      { en: 'long time no see', ipa: '/lɔːŋ taɪm noʊ siː/', vi: 'lâu rồi không gặp', level: 3 },
      { en: 'run into', ipa: '/rʌn ˈɪntuː/', vi: 'tình cờ gặp', level: 3 }
    ],
    phrases: [
      { en: 'Hello, my name is Lan.', vi: 'Xin chào, tên tôi là Lan.' },
      { en: 'Nice to meet you.', vi: 'Rất vui được gặp bạn.' },
      { en: 'Where are you from?', vi: 'Bạn đến từ đâu?' },
      { en: "I'm from Vietnam.", vi: 'Tôi đến từ Việt Nam.' },
      { en: 'How are you today?', vi: 'Hôm nay bạn thế nào?' },
      { en: "I'm fine, thank you. And you?", vi: 'Tôi khỏe, cảm ơn. Còn bạn?' },
      { en: 'What do you do?', vi: 'Bạn làm nghề gì?' },
      { en: 'See you later!', vi: 'Hẹn gặp lại!' },
      { en: "Long time no see! How's it going?", vi: 'Lâu rồi không gặp! Dạo này thế nào?' },
      { en: 'Let me introduce my colleague, Minh.', vi: 'Để tôi giới thiệu đồng nghiệp của tôi, Minh.' },
      { en: "Let's keep in touch!", vi: 'Mình giữ liên lạc nhé!' }
    ],
    dialogue: [
      { s: 'Tom', en: "Hi! I'm Tom. What's your name?", vi: 'Chào! Tôi là Tom. Bạn tên gì?' },
      { s: 'Lan', en: 'Hello, Tom. My name is Lan.', vi: 'Chào Tom. Tên tôi là Lan.' },
      { s: 'Tom', en: 'Nice to meet you, Lan. Where are you from?', vi: 'Rất vui được gặp bạn, Lan. Bạn đến từ đâu?' },
      { s: 'Lan', en: "I'm from Vietnam. And you?", vi: 'Tôi đến từ Việt Nam. Còn bạn?' },
      { s: 'Tom', en: "I'm from Australia. What do you do?", vi: 'Tôi đến từ Úc. Bạn làm nghề gì?' },
      { s: 'Lan', en: "I'm an office worker. Nice to meet you too!", vi: 'Tôi là nhân viên văn phòng. Tôi cũng rất vui được gặp bạn!' }
    ],
    reading: {
      title: 'About me',
      text: 'My name is Lan. I am thirty years old and I live in Da Nang, Vietnam. I work in an office. I am learning English again because I love traveling. Next year, I want to visit Australia. My friend Tom lives in Sydney. He is very friendly. Every evening, I study English for twenty minutes.',
      vi: 'Tôi tên là Lan. Tôi ba mươi tuổi và sống ở Đà Nẵng, Việt Nam. Tôi làm việc trong văn phòng. Tôi đang học lại tiếng Anh vì tôi yêu du lịch. Năm sau, tôi muốn đi Úc. Bạn tôi là Tom sống ở Sydney. Anh ấy rất thân thiện. Mỗi tối, tôi học tiếng Anh hai mươi phút.',
      questions: [
        { q: 'Where does Lan live?', options: ['Hanoi', 'Da Nang', 'Sydney'], a: 1, qv: 'Lan sống ở đâu?', ov: ['Hà Nội', 'Đà Nẵng', 'Sydney (Úc)'], h: [1] },
        { q: 'Why is Lan learning English?', options: ['For her job', 'Because she loves traveling', 'For school'], a: 1, qv: 'Vì sao Lan học tiếng Anh?', ov: ['Vì công việc', 'Vì cô ấy thích đi du lịch', 'Để đi học ở trường'], h: [3] },
        { q: 'How long does she study every evening?', options: ['Ten minutes', 'Twenty minutes', 'One hour'], a: 1, qv: 'Mỗi tối cô ấy học bao lâu?', ov: ['Mười phút', 'Hai mươi phút', 'Một tiếng'], h: [7] }
      ]
    },
    writing: [
      { vi: 'Rất vui được gặp bạn.', en: ['Nice to meet you.'] },
      { vi: 'Bạn đến từ đâu?', en: ['Where are you from?', 'Where do you come from?'] },
      { vi: 'Tôi đến từ Việt Nam.', en: ["I'm from Vietnam.", 'I come from Vietnam.'] },
      { vi: 'Tên tôi là Lan.', en: ['My name is Lan.', "I'm Lan."] }
    ],
    journal: 'Viết 3–5 câu giới thiệu bản thân: tên, quê, công việc, vì sao học tiếng Anh.'
  },
  {
    id: 'numbers', group: 'basic', icon: '🔢', name: 'Số, giờ & ngày', en: 'Numbers, Time & Days',
    vocab: [
      { en: 'number', ipa: '/ˈnʌmbər/', vi: 'số', level: 1 },
      { en: 'time', ipa: '/taɪm/', vi: 'thời gian, giờ', level: 1 },
      { en: "o'clock", ipa: '/əˈklɑːk/', vi: 'giờ đúng', level: 1 },
      { en: 'half past', ipa: '/hæf pæst/', vi: 'rưỡi (… giờ 30)', level: 1 },
      { en: 'minute', ipa: '/ˈmɪnɪt/', vi: 'phút', level: 1 },
      { en: 'today', ipa: '/təˈdeɪ/', vi: 'hôm nay', level: 1 },
      { en: 'tomorrow', ipa: '/təˈmɑːroʊ/', vi: 'ngày mai', level: 1 },
      { en: 'yesterday', ipa: '/ˈjestərdeɪ/', vi: 'hôm qua', level: 1 },
      { en: 'week', ipa: '/wiːk/', vi: 'tuần', level: 1 },
      { en: 'month', ipa: '/mʌnθ/', vi: 'tháng', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'hour', ipa: '/ˈaʊər/', vi: 'giờ, tiếng đồng hồ', level: 2 },
      { en: 'quarter', ipa: '/ˈkwɔːrtər/', vi: 'mười lăm phút; một phần tư', level: 2 },
      { en: 'weekend', ipa: '/ˈwiːkend/', vi: 'cuối tuần', level: 2 },
      { en: 'morning', ipa: '/ˈmɔːrnɪŋ/', vi: 'buổi sáng', level: 2 },
      { en: 'afternoon', ipa: '/ˌæftərˈnuːn/', vi: 'buổi chiều', level: 2 },
      { en: 'evening', ipa: '/ˈiːvnɪŋ/', vi: 'buổi tối', level: 2 },
      { en: 'date', ipa: '/deɪt/', vi: 'ngày (trong tháng)', level: 2 },
      { en: 'year', ipa: '/jɪr/', vi: 'năm', level: 2 },
      { en: 'early', ipa: '/ˈɜːrli/', vi: 'sớm', level: 2 },
      { en: 'late', ipa: '/leɪt/', vi: 'muộn, trễ', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'on time', ipa: '/ɑːn taɪm/', vi: 'đúng giờ', level: 3 },
      { en: 'in advance', ipa: '/ɪn ədˈvæns/', vi: 'trước (đặt trước, báo trước)', level: 3 },
      { en: 'the day after tomorrow', ipa: '/ðə deɪ ˈæftər təˈmɑːroʊ/', vi: 'ngày kia', level: 3 },
      { en: 'a quarter to', ipa: '/ə ˈkwɔːrtər tuː/', vi: 'kém mười lăm (… giờ)', level: 3 },
      { en: 'run late', ipa: '/rʌn leɪt/', vi: 'bị trễ', level: 3 },
      { en: 'make an appointment', ipa: '/meɪk ən əˈpɔɪntmənt/', vi: 'đặt lịch hẹn', level: 3 },
      { en: 'reschedule', ipa: '/ˌriːˈskedʒuːl/', vi: 'dời lịch', level: 3 },
      { en: 'in a hurry', ipa: '/ɪn ə ˈhɜːri/', vi: 'đang vội', level: 3 },
      { en: 'time zone', ipa: '/ˈtaɪm zoʊn/', vi: 'múi giờ', level: 3 },
      { en: 'from time to time', ipa: '/frəm taɪm tə taɪm/', vi: 'thỉnh thoảng', level: 3 }
    ],
    phrases: [
      { en: 'What time is it?', vi: 'Mấy giờ rồi?' },
      { en: "It's seven o'clock.", vi: 'Bây giờ là bảy giờ.' },
      { en: "It's half past nine.", vi: 'Bây giờ là chín giờ rưỡi.' },
      { en: 'What day is it today?', vi: 'Hôm nay là thứ mấy?' },
      { en: 'Today is Monday.', vi: 'Hôm nay là thứ Hai.' },
      { en: 'How old are you?', vi: 'Bạn bao nhiêu tuổi?' },
      { en: "I'm thirty years old.", vi: 'Tôi ba mươi tuổi.' },
      { en: 'See you tomorrow.', vi: 'Hẹn gặp bạn ngày mai.' },
      { en: "Sorry, I'm running late.", vi: 'Xin lỗi, tôi đang bị trễ.' },
      { en: "I'd like to make an appointment for the day after tomorrow.", vi: 'Tôi muốn đặt lịch hẹn vào ngày kia.' },
      { en: 'We should book in advance.', vi: 'Chúng ta nên đặt trước.' }
    ],
    dialogue: [
      { s: 'Anna', en: 'Excuse me, what time is it?', vi: 'Xin lỗi, mấy giờ rồi ạ?' },
      { s: 'Minh', en: "It's half past two.", vi: 'Hai giờ rưỡi.' },
      { s: 'Anna', en: 'Thank you. And what day is it today?', vi: 'Cảm ơn. Thế hôm nay là thứ mấy?' },
      { s: 'Minh', en: "It's Friday.", vi: 'Thứ Sáu.' },
      { s: 'Anna', en: 'Great! The weekend starts tomorrow.', vi: 'Tuyệt! Ngày mai là cuối tuần rồi.' },
      { s: 'Minh', en: 'Yes. Have a nice weekend!', vi: 'Đúng vậy. Chúc cuối tuần vui vẻ!' }
    ],
    reading: {
      title: "Minh's week",
      text: "Every day, Minh gets up at six o'clock. He has breakfast at half past six and goes to work at seven. He works from Monday to Friday. On Saturday, he plays football with his friends. On Sunday, he stays at home and watches movies. Next month, he will go to Bangkok for one week.",
      vi: 'Mỗi ngày, Minh dậy lúc sáu giờ. Anh ấy ăn sáng lúc sáu giờ rưỡi và đi làm lúc bảy giờ. Anh làm việc từ thứ Hai đến thứ Sáu. Thứ Bảy, anh đá bóng với bạn bè. Chủ nhật, anh ở nhà xem phim. Tháng sau, anh sẽ đi Bangkok một tuần.',
      questions: [
        { q: 'What time does Minh get up?', options: ['6:00', '6:30', '7:00'], a: 0, qv: 'Minh thức dậy lúc mấy giờ?', ov: ['6 giờ', '6 giờ rưỡi', '7 giờ'], h: [0] },
        { q: 'What does he do on Saturday?', options: ['He works', 'He plays football', 'He watches movies'], a: 1, qv: 'Thứ Bảy anh ấy làm gì?', ov: ['Anh ấy đi làm', 'Anh ấy chơi bóng đá', 'Anh ấy xem phim'], h: [3] },
        { q: 'How long will he stay in Bangkok?', options: ['One day', 'One week', 'One month'], a: 1, qv: 'Anh ấy sẽ ở Bangkok bao lâu?', ov: ['Một ngày', 'Một tuần', 'Một tháng'], h: [5] }
      ]
    },
    writing: [
      { vi: 'Mấy giờ rồi?', en: ['What time is it?', "What's the time?"] },
      { vi: 'Bây giờ là bảy giờ.', en: ["It's seven o'clock.", "It's seven.", "It's 7 o'clock."] },
      { vi: 'Hôm nay là thứ Hai.', en: ['Today is Monday.', "It's Monday today.", "It's Monday."] },
      { vi: 'Hẹn gặp bạn ngày mai.', en: ['See you tomorrow.'] }
    ],
    journal: 'Viết về một ngày của bạn: mấy giờ dậy, mấy giờ đi làm, mấy giờ đi ngủ.'
  },
  {
    id: 'daily', group: 'basic', icon: '☀️', name: 'Sinh hoạt hằng ngày', en: 'Daily Routine',
    vocab: [
      { en: 'wake up', ipa: '/weɪk ʌp/', vi: 'thức dậy', level: 1 },
      { en: 'brush teeth', ipa: '/brʌʃ tiːθ/', vi: 'đánh răng', level: 1 },
      { en: 'take a shower', ipa: '/teɪk ə ˈʃaʊər/', vi: 'tắm (vòi sen)', level: 1 },
      { en: 'cook', ipa: '/kʊk/', vi: 'nấu ăn', level: 1 },
      { en: 'go to work', ipa: '/ɡoʊ tə wɜːrk/', vi: 'đi làm', level: 1 },
      { en: 'lunch', ipa: '/lʌntʃ/', vi: 'bữa trưa', level: 1 },
      { en: 'dinner', ipa: '/ˈdɪnər/', vi: 'bữa tối', level: 1 },
      { en: 'exercise', ipa: '/ˈeksərsaɪz/', vi: 'tập thể dục', level: 1 },
      { en: 'relax', ipa: '/rɪˈlæks/', vi: 'thư giãn', level: 1 },
      { en: 'go to bed', ipa: '/ɡoʊ tə bed/', vi: 'đi ngủ', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'get dressed', ipa: '/ɡet drest/', vi: 'mặc quần áo', level: 2 },
      { en: 'have breakfast', ipa: '/hæv ˈbrekfəst/', vi: 'ăn sáng', level: 2 },
      { en: 'do the laundry', ipa: '/duː ðə ˈlɔːndri/', vi: 'giặt đồ', level: 2 },
      { en: 'clean the house', ipa: '/kliːn ðə haʊs/', vi: 'dọn nhà', level: 2 },
      { en: 'go shopping', ipa: '/ɡoʊ ˈʃɑːpɪŋ/', vi: 'đi mua sắm', level: 2 },
      { en: 'take a nap', ipa: '/teɪk ə næp/', vi: 'chợp mắt, ngủ trưa', level: 2 },
      { en: 'watch TV', ipa: '/wɑːtʃ ˌtiːˈviː/', vi: 'xem tivi', level: 2 },
      { en: 'wash the dishes', ipa: '/wɑːʃ ðə ˈdɪʃɪz/', vi: 'rửa bát', level: 2 },
      { en: 'usually', ipa: '/ˈjuːʒuəli/', vi: 'thường thường', level: 2 },
      { en: 'free time', ipa: '/friː taɪm/', vi: 'thời gian rảnh', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'get up', ipa: '/ɡet ʌp/', vi: 'ra khỏi giường, dậy', level: 3 },
      { en: 'stay up late', ipa: '/steɪ ʌp leɪt/', vi: 'thức khuya', level: 3 },
      { en: 'sleep in', ipa: '/sliːp ɪn/', vi: 'ngủ nướng', level: 3 },
      { en: 'grab a bite', ipa: '/ɡræb ə baɪt/', vi: 'ăn vội chút gì đó', level: 3 },
      { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'đi lại (đi làm) hằng ngày', level: 3 },
      { en: 'run errands', ipa: '/rʌn ˈerəndz/', vi: 'chạy việc vặt', level: 3 },
      { en: 'take out the trash', ipa: '/teɪk aʊt ðə træʃ/', vi: 'đổ rác', level: 3 },
      { en: 'work out', ipa: '/wɜːrk aʊt/', vi: 'tập thể hình', level: 3 },
      { en: 'daily routine', ipa: '/ˈdeɪli ruːˈtiːn/', vi: 'thói quen hằng ngày', level: 3 },
      { en: 'chill out', ipa: '/tʃɪl aʊt/', vi: 'thư giãn, xả hơi', level: 3 }
    ],
    phrases: [
      { en: 'I usually wake up at six.', vi: 'Tôi thường thức dậy lúc sáu giờ.' },
      { en: 'I go to work by motorbike.', vi: 'Tôi đi làm bằng xe máy.' },
      { en: 'What do you do in your free time?', vi: 'Bạn làm gì lúc rảnh?' },
      { en: 'I like listening to music.', vi: 'Tôi thích nghe nhạc.' },
      { en: "I'm tired today.", vi: 'Hôm nay tôi mệt.' },
      { en: 'I go to bed at eleven.', vi: 'Tôi đi ngủ lúc mười một giờ.' },
      { en: 'I usually get dressed after breakfast.', vi: 'Tôi thường mặc quần áo sau bữa sáng.' },
      { en: 'I sometimes stay up late on the weekend.', vi: 'Thỉnh thoảng cuối tuần tôi thức khuya.' },
      { en: 'I work out three times a week.', vi: 'Tôi tập thể hình ba lần một tuần.' }
    ],
    dialogue: [
      { s: 'Jack', en: 'What do you usually do in the morning?', vi: 'Buổi sáng bạn thường làm gì?' },
      { s: 'Thu', en: 'I wake up at six and do some exercise.', vi: 'Tôi dậy lúc sáu giờ và tập thể dục một chút.' },
      { s: 'Jack', en: "Wow, that's healthy! Do you cook breakfast?", vi: 'Ồ, lành mạnh quá! Bạn có nấu bữa sáng không?' },
      { s: 'Thu', en: 'Sometimes. But usually I eat bread and drink coffee.', vi: 'Thỉnh thoảng thôi. Thường thì tôi ăn bánh mì và uống cà phê.' },
      { s: 'Jack', en: 'What do you do in your free time?', vi: 'Lúc rảnh bạn làm gì?' },
      { s: 'Thu', en: 'I like watching movies and learning English.', vi: 'Tôi thích xem phim và học tiếng Anh.' }
    ],
    reading: {
      title: "Thu's day",
      text: "Thu is a teacher in Can Tho. On weekdays, she wakes up at half past five. She goes jogging in the park and then has breakfast with her family. She goes to school by bicycle. In the afternoon, she comes home, cooks dinner and helps her son with his homework. In the evening, she relaxes and studies English for thirty minutes. She goes to bed at ten o'clock.",
      vi: 'Thu là giáo viên ở Cần Thơ. Vào ngày thường, cô dậy lúc năm giờ rưỡi. Cô chạy bộ trong công viên rồi ăn sáng cùng gia đình. Cô đến trường bằng xe đạp. Buổi chiều, cô về nhà, nấu bữa tối và giúp con trai làm bài tập. Buổi tối, cô thư giãn và học tiếng Anh ba mươi phút. Cô đi ngủ lúc mười giờ.',
      questions: [
        { q: 'How does Thu go to school?', options: ['By bus', 'By bicycle', 'On foot'], a: 1, qv: 'Thu đến trường bằng gì?', ov: ['Bằng xe buýt', 'Bằng xe đạp', 'Đi bộ'], h: [3] },
        { q: 'What does she do after she wakes up?', options: ['She cooks dinner', 'She goes jogging', 'She studies English'], a: 1, qv: 'Cô ấy làm gì sau khi thức dậy?', ov: ['Cô ấy nấu bữa tối', 'Cô ấy đi chạy bộ', 'Cô ấy học tiếng Anh'], h: [1, 2] },
        { q: 'What time does she go to bed?', options: ['9:30', '10:00', '11:00'], a: 1, qv: 'Cô ấy đi ngủ lúc mấy giờ?', ov: ['9 giờ rưỡi', '10 giờ', '11 giờ'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Tôi thường thức dậy lúc sáu giờ.', en: ['I usually wake up at six.', 'I usually get up at six.', "I usually wake up at six o'clock."] },
      { vi: 'Tôi đi làm bằng xe máy.', en: ['I go to work by motorbike.', 'I go to work by motorcycle.'] },
      { vi: 'Hôm nay tôi mệt.', en: ["I'm tired today.", "Today I'm tired."] },
      { vi: 'Tôi thích nghe nhạc.', en: ['I like listening to music.', 'I like to listen to music.'] }
    ],
    journal: 'Viết về thói quen buổi sáng và buổi tối của bạn (dùng "I usually…").'
  },

  // ===================== DU LỊCH =====================
  {
    id: 'airport', group: 'travel', icon: '✈️', name: 'Ở sân bay', en: 'At the Airport',
    vocab: [
      { en: 'passport', ipa: '/ˈpæspɔːrt/', vi: 'hộ chiếu', level: 1 },
      { en: 'flight', ipa: '/flaɪt/', vi: 'chuyến bay', level: 1 },
      { en: 'ticket', ipa: '/ˈtɪkɪt/', vi: 'vé', level: 1 },
      { en: 'luggage', ipa: '/ˈlʌɡɪdʒ/', vi: 'hành lý', level: 1 },
      { en: 'gate', ipa: '/ɡeɪt/', vi: 'cổng ra máy bay', level: 1 },
      { en: 'boarding pass', ipa: '/ˈbɔːrdɪŋ pæs/', vi: 'thẻ lên máy bay', level: 1 },
      { en: 'check in', ipa: '/tʃek ɪn/', vi: 'làm thủ tục', level: 1 },
      { en: 'delayed', ipa: '/dɪˈleɪd/', vi: 'bị hoãn, bị trễ', level: 1 },
      { en: 'window seat', ipa: '/ˈwɪndoʊ siːt/', vi: 'ghế cạnh cửa sổ', level: 1 },
      { en: 'customs', ipa: '/ˈkʌstəmz/', vi: 'hải quan', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'departure', ipa: '/dɪˈpɑːrtʃər/', vi: 'sự khởi hành, chuyến đi', level: 2 },
      { en: 'arrival', ipa: '/əˈraɪvəl/', vi: 'sự đến nơi, chuyến đến', level: 2 },
      { en: 'terminal', ipa: '/ˈtɜːrmɪnəl/', vi: 'nhà ga (sân bay)', level: 2 },
      { en: 'carry-on bag', ipa: '/ˈkæri ɑːn bæɡ/', vi: 'hành lý xách tay', level: 2 },
      { en: 'aisle seat', ipa: '/aɪl siːt/', vi: 'ghế cạnh lối đi', level: 2 },
      { en: 'security check', ipa: '/sɪˈkjʊrəti tʃek/', vi: 'kiểm tra an ninh', level: 2 },
      { en: 'baggage claim', ipa: '/ˈbæɡɪdʒ kleɪm/', vi: 'khu nhận hành lý', level: 2 },
      { en: 'visa', ipa: '/ˈviːzə/', vi: 'thị thực (visa)', level: 2 },
      { en: 'passenger', ipa: '/ˈpæsɪndʒər/', vi: 'hành khách', level: 2 },
      { en: 'cancel', ipa: '/ˈkænsəl/', vi: 'hủy', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'take off', ipa: '/teɪk ɔːf/', vi: 'cất cánh', level: 3 },
      { en: 'land', ipa: '/lænd/', vi: 'hạ cánh', level: 3 },
      { en: 'layover', ipa: '/ˈleɪoʊvər/', vi: 'chặng dừng chờ nối chuyến', level: 3 },
      { en: 'connecting flight', ipa: '/kəˈnektɪŋ flaɪt/', vi: 'chuyến bay nối', level: 3 },
      { en: 'miss a flight', ipa: '/mɪs ə flaɪt/', vi: 'lỡ chuyến bay', level: 3 },
      { en: 'overweight baggage', ipa: '/ˌoʊvərˈweɪt ˈbæɡɪdʒ/', vi: 'hành lý quá cân', level: 3 },
      { en: 'duty-free', ipa: '/ˌduːti ˈfriː/', vi: 'miễn thuế', level: 3 },
      { en: 'jet lag', ipa: '/ˈdʒet læɡ/', vi: 'mệt do lệch múi giờ', level: 3 },
      { en: 'fasten your seatbelt', ipa: '/ˈfæsən jʊr ˈsiːtbelt/', vi: 'thắt dây an toàn', level: 3 },
      { en: 'pick someone up', ipa: '/pɪk ˈsʌmwʌn ʌp/', vi: 'đón ai đó', level: 3 }
    ],
    phrases: [
      { en: 'Can I see your passport, please?', vi: 'Cho tôi xem hộ chiếu của bạn được không?' },
      { en: "I'd like a window seat, please.", vi: 'Tôi muốn ghế cạnh cửa sổ.' },
      { en: 'Where is gate twelve?', vi: 'Cổng 12 ở đâu?' },
      { en: 'Is the flight on time?', vi: 'Chuyến bay có đúng giờ không?' },
      { en: 'I have one bag to check in.', vi: 'Tôi có một túi cần ký gửi.' },
      { en: 'How long will you stay here?', vi: 'Bạn sẽ ở đây bao lâu?' },
      { en: "I'm staying for five days.", vi: 'Tôi sẽ ở năm ngày.' },
      { en: "I'm here on holiday.", vi: 'Tôi đến đây để đi nghỉ.' },
      { en: 'Where is the baggage claim?', vi: 'Khu nhận hành lý ở đâu?' },
      { en: 'I have a layover in Singapore.', vi: 'Tôi có một chặng dừng nối chuyến ở Singapore.' },
      { en: 'Can I take this carry-on bag on the plane?', vi: 'Tôi có thể mang túi xách tay này lên máy bay không?' }
    ],
    dialogue: [
      { s: 'Staff', en: 'Good morning. Can I see your passport and ticket, please?', vi: 'Chào buổi sáng. Cho tôi xem hộ chiếu và vé của bạn nhé.' },
      { s: 'You', en: 'Sure, here you are.', vi: 'Vâng, của bạn đây.' },
      { s: 'Staff', en: 'Thank you. Do you have any luggage to check in?', vi: 'Cảm ơn. Bạn có hành lý ký gửi không?' },
      { s: 'You', en: 'Yes, just one suitcase.', vi: 'Có, chỉ một vali thôi.' },
      { s: 'Staff', en: 'Would you like a window seat or an aisle seat?', vi: 'Bạn muốn ghế cạnh cửa sổ hay ghế cạnh lối đi?' },
      { s: 'You', en: 'A window seat, please.', vi: 'Cho tôi ghế cạnh cửa sổ.' },
      { s: 'Staff', en: 'Here is your boarding pass. Your gate is B12. Boarding starts at nine fifteen.', vi: 'Đây là thẻ lên máy bay. Cổng của bạn là B12. Bắt đầu lên máy bay lúc 9 giờ 15.' },
      { s: 'You', en: 'Thank you very much!', vi: 'Cảm ơn bạn rất nhiều!' }
    ],
    reading: {
      title: 'First trip abroad',
      text: 'Hoa is going to Singapore for her holiday. She arrives at the airport two hours early. First, she goes to the check-in counter and shows her passport. She checks in one suitcase and keeps a small backpack. Then she goes through security. Her flight is delayed for thirty minutes, so she buys a coffee and reads a book near gate five. At last, the flight is ready and she gets on the plane. She is very excited!',
      vi: 'Hoa đi Singapore nghỉ lễ. Cô đến sân bay sớm hai tiếng. Đầu tiên, cô đến quầy làm thủ tục và đưa hộ chiếu. Cô ký gửi một vali và giữ lại một ba lô nhỏ. Sau đó cô qua cửa an ninh. Chuyến bay bị hoãn ba mươi phút, nên cô mua cà phê và đọc sách gần cổng số năm. Cuối cùng, chuyến bay sẵn sàng và cô lên máy bay. Cô rất háo hức!',
      questions: [
        { q: 'When does Hoa arrive at the airport?', options: ['Just on time', 'Two hours early', 'Thirty minutes late'], a: 1, qv: 'Hoa đến sân bay lúc nào?', ov: ['Vừa đúng giờ', 'Sớm hai tiếng', 'Trễ ba mươi phút'], h: [1] },
        { q: 'How many suitcases does she check in?', options: ['None', 'One', 'Two'], a: 1, qv: 'Cô ấy ký gửi mấy chiếc vali?', ov: ['Không chiếc nào', 'Một chiếc', 'Hai chiếc'], h: [3] },
        { q: 'What does she do while she is waiting?', options: ['She sleeps', 'She buys coffee and reads', 'She goes shopping'], a: 1, qv: 'Trong lúc chờ, cô ấy làm gì?', ov: ['Cô ấy ngủ', 'Cô ấy mua cà phê và đọc sách', 'Cô ấy đi mua sắm'], h: [5] }
      ]
    },
    writing: [
      { vi: 'Đây là hộ chiếu của tôi.', en: ['Here is my passport.', 'This is my passport.', "Here's my passport."] },
      { vi: 'Cổng 5 ở đâu?', en: ['Where is gate 5?', 'Where is gate five?'] },
      { vi: 'Chuyến bay bị hoãn.', en: ['The flight is delayed.', 'The flight has been delayed.'] },
      { vi: 'Tôi muốn ghế cạnh cửa sổ.', en: ["I'd like a window seat.", 'I want a window seat.'] }
    ],
    journal: 'Tưởng tượng bạn sắp bay đi nước ngoài. Viết bạn đi đâu, mang theo gì, làm gì ở sân bay.'
  },
  {
    id: 'hotel', group: 'travel', icon: '🏨', name: 'Ở khách sạn', en: 'At the Hotel',
    vocab: [
      { en: 'reservation', ipa: '/ˌrezərˈveɪʃn/', vi: 'sự đặt phòng (trước)', level: 1 },
      { en: 'single room', ipa: '/ˈsɪŋɡl ruːm/', vi: 'phòng đơn', level: 1 },
      { en: 'double room', ipa: '/ˈdʌbl ruːm/', vi: 'phòng đôi', level: 1 },
      { en: 'key', ipa: '/kiː/', vi: 'chìa khóa', level: 1 },
      { en: 'reception', ipa: '/rɪˈsepʃn/', vi: 'quầy lễ tân', level: 1 },
      { en: 'breakfast', ipa: '/ˈbrekfəst/', vi: 'bữa sáng', level: 1 },
      { en: 'towel', ipa: '/ˈtaʊəl/', vi: 'khăn tắm', level: 1 },
      { en: 'check out', ipa: '/tʃek aʊt/', vi: 'trả phòng', level: 1 },
      { en: 'floor', ipa: '/flɔːr/', vi: 'tầng', level: 1 },
      { en: 'air conditioner', ipa: '/ˈer kənˌdɪʃənər/', vi: 'máy lạnh, điều hòa', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'available', ipa: '/əˈveɪləbəl/', vi: 'còn trống, có sẵn', level: 2 },
      { en: 'book', ipa: '/bʊk/', vi: 'đặt (phòng, vé)', level: 2 },
      { en: 'lobby', ipa: '/ˈlɑːbi/', vi: 'sảnh', level: 2 },
      { en: 'elevator', ipa: '/ˈeləveɪtər/', vi: 'thang máy', level: 2 },
      { en: 'pillow', ipa: '/ˈpɪloʊ/', vi: 'gối', level: 2 },
      { en: 'blanket', ipa: '/ˈblæŋkɪt/', vi: 'chăn', level: 2 },
      { en: 'deposit', ipa: '/dɪˈpɑːzɪt/', vi: 'tiền đặt cọc', level: 2 },
      { en: 'room service', ipa: '/ˈruːm ˌsɜːrvɪs/', vi: 'dịch vụ phục vụ tại phòng', level: 2 },
      { en: 'swimming pool', ipa: '/ˈswɪmɪŋ puːl/', vi: 'hồ bơi', level: 2 },
      { en: 'hair dryer', ipa: '/ˈher ˌdraɪər/', vi: 'máy sấy tóc', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'fully booked', ipa: '/ˈfʊli bʊkt/', vi: 'hết phòng', level: 3 },
      { en: 'wake-up call', ipa: '/ˈweɪk ʌp kɔːl/', vi: 'cuộc gọi báo thức', level: 3 },
      { en: 'late check-out', ipa: '/leɪt ˈtʃek aʊt/', vi: 'trả phòng muộn', level: 3 },
      { en: 'out of order', ipa: '/aʊt əv ˈɔːrdər/', vi: 'bị hỏng', level: 3 },
      { en: 'complimentary', ipa: '/ˌkɑːmplɪˈmentəri/', vi: 'miễn phí (đi kèm)', level: 3 },
      { en: 'amenities', ipa: '/əˈmenətiz/', vi: 'tiện nghi', level: 3 },
      { en: 'upgrade', ipa: '/ˈʌpɡreɪd/', vi: 'nâng hạng (phòng)', level: 3 },
      { en: 'settle in', ipa: '/ˈsetəl ɪn/', vi: 'ổn định chỗ ở', level: 3 },
      { en: 'housekeeping', ipa: '/ˈhaʊskiːpɪŋ/', vi: 'bộ phận dọn phòng', level: 3 },
      { en: 'extend my stay', ipa: '/ɪkˈstend maɪ steɪ/', vi: 'ở thêm (gia hạn phòng)', level: 3 }
    ],
    phrases: [
      { en: 'I have a reservation under the name Nguyen.', vi: 'Tôi đã đặt phòng dưới tên Nguyễn.' },
      { en: 'Do you have a room for tonight?', vi: 'Bạn còn phòng cho tối nay không?' },
      { en: 'What time is breakfast?', vi: 'Mấy giờ ăn sáng?' },
      { en: "What's the Wi-Fi password?", vi: 'Mật khẩu Wi-Fi là gì?' },
      { en: 'Could I have an extra towel, please?', vi: 'Cho tôi xin thêm một khăn tắm được không?' },
      { en: "The air conditioner doesn't work.", vi: 'Máy lạnh không hoạt động.' },
      { en: 'What time is check-out?', vi: 'Mấy giờ phải trả phòng?' },
      { en: 'Can I leave my luggage here?', vi: 'Tôi có thể gửi hành lý ở đây không?' },
      { en: 'Do you have any rooms available?', vi: 'Bạn còn phòng trống không?' },
      { en: 'Could I have a wake-up call at six?', vi: 'Cho tôi cuộc gọi báo thức lúc sáu giờ được không?' },
      { en: 'The elevator is out of order.', vi: 'Thang máy bị hỏng rồi.' }
    ],
    dialogue: [
      { s: 'Receptionist', en: 'Good evening. Welcome to Sea View Hotel.', vi: 'Chào buổi tối. Chào mừng đến khách sạn Sea View.' },
      { s: 'You', en: 'Hi. I have a reservation under the name Nguyen.', vi: 'Chào bạn. Tôi đã đặt phòng tên Nguyễn.' },
      { s: 'Receptionist', en: 'Let me check. Yes, a double room for three nights.', vi: 'Để tôi kiểm tra. Vâng, một phòng đôi ba đêm.' },
      { s: 'You', en: "That's right. What time is breakfast?", vi: 'Đúng rồi. Mấy giờ ăn sáng vậy?' },
      { s: 'Receptionist', en: 'From six thirty to ten, on the second floor.', vi: 'Từ 6 giờ 30 đến 10 giờ, ở tầng hai.' },
      { s: 'You', en: "Great. And what's the Wi-Fi password?", vi: 'Tuyệt. Còn mật khẩu Wi-Fi là gì?' },
      { s: 'Receptionist', en: "It's on your key card. Here is your key. Room three oh five.", vi: 'Nó ở trên thẻ phòng. Chìa khóa của bạn đây. Phòng 305.' },
      { s: 'You', en: 'Thank you!', vi: 'Cảm ơn bạn!' }
    ],
    reading: {
      title: 'A hotel by the sea',
      text: "Nam and his wife stay at a small hotel near the beach. Their room is on the fourth floor and it has a beautiful sea view. Breakfast is free, and they love the fresh fruit. On the second night, the air conditioner stops working. Nam calls reception, and a man comes to fix it in ten minutes. On the last day, they check out at eleven o'clock and leave their luggage at the hotel until the evening.",
      vi: 'Nam và vợ ở một khách sạn nhỏ gần biển. Phòng của họ ở tầng bốn và có view biển rất đẹp. Bữa sáng miễn phí, và họ rất thích trái cây tươi. Đêm thứ hai, máy lạnh ngừng chạy. Nam gọi lễ tân, và một người đàn ông đến sửa trong mười phút. Ngày cuối, họ trả phòng lúc mười một giờ và gửi hành lý ở khách sạn đến tối.',
      questions: [
        { q: 'What is special about their room?', options: ['It is very big', 'It has a sea view', 'It is very cheap'], a: 1, qv: 'Phòng của họ có gì đặc biệt?', ov: ['Phòng rất rộng', 'Phòng nhìn ra biển', 'Phòng rất rẻ'], h: [1] },
        { q: 'What problem do they have?', options: ['There is no hot water', 'The air conditioner stops working', 'The Wi-Fi is slow'], a: 1, qv: 'Họ gặp vấn đề gì?', ov: ['Không có nước nóng', 'Máy lạnh bị hỏng', 'Wi-Fi chậm'], h: [3] },
        { q: 'What do they do on the last day?', options: ['Leave their luggage at the hotel', 'Stay one more night', 'Change their room'], a: 0, qv: 'Ngày cuối họ làm gì?', ov: ['Gửi hành lý lại khách sạn', 'Ở thêm một đêm', 'Đổi phòng'], h: [5] }
      ]
    },
    writing: [
      { vi: 'Tôi có đặt phòng trước.', en: ['I have a reservation.', 'I have a booking.'] },
      { vi: 'Mấy giờ ăn sáng?', en: ['What time is breakfast?', 'When is breakfast?'] },
      { vi: 'Cho tôi xin thêm một khăn tắm.', en: ['Could I have an extra towel?', 'Can I have an extra towel?', 'Could I have another towel?', 'Can I have another towel?'] },
      { vi: 'Mấy giờ trả phòng?', en: ['What time is check-out?', 'What time is checkout?', 'When is check-out?'] }
    ],
    journal: 'Viết về khách sạn trong mơ của bạn: ở đâu, phòng thế nào, có gì đặc biệt.'
  },
  {
    id: 'directions', group: 'travel', icon: '🗺️', name: 'Hỏi đường', en: 'Asking for Directions',
    vocab: [
      { en: 'turn left', ipa: '/tɜːrn left/', vi: 'rẽ trái', level: 1 },
      { en: 'turn right', ipa: '/tɜːrn raɪt/', vi: 'rẽ phải', level: 1 },
      { en: 'go straight', ipa: '/ɡoʊ streɪt/', vi: 'đi thẳng', level: 1 },
      { en: 'corner', ipa: '/ˈkɔːrnər/', vi: 'góc đường', level: 1 },
      { en: 'near', ipa: '/nɪr/', vi: 'gần', level: 1 },
      { en: 'far', ipa: '/fɑːr/', vi: 'xa', level: 1 },
      { en: 'opposite', ipa: '/ˈɑːpəzɪt/', vi: 'đối diện', level: 1 },
      { en: 'next to', ipa: '/nekst tə/', vi: 'bên cạnh', level: 1 },
      { en: 'traffic lights', ipa: '/ˈtræfɪk laɪts/', vi: 'đèn giao thông', level: 1 },
      { en: 'map', ipa: '/mæp/', vi: 'bản đồ', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'street', ipa: '/striːt/', vi: 'con phố, con đường', level: 2 },
      { en: 'intersection', ipa: '/ˈɪntərsekʃən/', vi: 'ngã tư', level: 2 },
      { en: 'block', ipa: '/blɑːk/', vi: 'dãy nhà (khoảng giữa hai ngã tư)', level: 2 },
      { en: 'behind', ipa: '/bɪˈhaɪnd/', vi: 'phía sau', level: 2 },
      { en: 'in front of', ipa: '/ɪn ˈfrʌnt əv/', vi: 'phía trước', level: 2 },
      { en: 'between', ipa: '/bɪˈtwiːn/', vi: 'ở giữa', level: 2 },
      { en: 'bridge', ipa: '/brɪdʒ/', vi: 'cây cầu', level: 2 },
      { en: 'square', ipa: '/skwer/', vi: 'quảng trường', level: 2 },
      { en: 'address', ipa: '/ˈædres/', vi: 'địa chỉ', level: 2 },
      { en: 'north', ipa: '/nɔːrθ/', vi: 'phía bắc', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'get lost', ipa: '/ɡet lɔːst/', vi: 'bị lạc', level: 3 },
      { en: 'head towards', ipa: '/hed tɔːrdz/', vi: 'đi về phía', level: 3 },
      { en: 'take the second left', ipa: '/teɪk ðə ˈsekənd left/', vi: 'rẽ trái ở ngã thứ hai', level: 3 },
      { en: 'across from', ipa: '/əˈkrɔːs frəm/', vi: 'ở bên kia đường, đối diện', level: 3 },
      { en: 'walking distance', ipa: '/ˈwɔːkɪŋ ˌdɪstəns/', vi: 'khoảng cách đi bộ được', level: 3 },
      { en: 'landmark', ipa: '/ˈlændmɑːrk/', vi: 'địa điểm dễ nhận ra', level: 3 },
      { en: 'go past', ipa: '/ɡoʊ pæst/', vi: 'đi qua (khỏi)', level: 3 },
      { en: 'around the corner', ipa: '/əˈraʊnd ðə ˈkɔːrnər/', vi: 'ngay gần, ngay khúc quanh', level: 3 },
      { en: 'dead end', ipa: '/ˌded ˈend/', vi: 'ngõ cụt', level: 3 },
      { en: 'shortcut', ipa: '/ˈʃɔːrtkʌt/', vi: 'đường tắt', level: 3 }
    ],
    phrases: [
      { en: 'Excuse me, how do I get to the train station?', vi: 'Xin lỗi, làm sao để đến ga tàu?' },
      { en: 'Is it far from here?', vi: 'Nó có xa đây không?' },
      { en: 'Go straight and turn left at the corner.', vi: 'Đi thẳng rồi rẽ trái ở góc đường.' },
      { en: "It's next to the bank.", vi: 'Nó ở cạnh ngân hàng.' },
      { en: 'Can you show me on the map?', vi: 'Bạn chỉ giúp tôi trên bản đồ được không?' },
      { en: 'Is there a pharmacy near here?', vi: 'Gần đây có hiệu thuốc không?' },
      { en: "I'm lost.", vi: 'Tôi bị lạc.' },
      { en: 'Is it within walking distance?', vi: 'Có đi bộ tới được không?' },
      { en: 'Go past the bridge and turn right.', vi: 'Đi qua cây cầu rồi rẽ phải.' },
      { en: "It's just around the corner.", vi: 'Nó ở ngay gần đây thôi.' }
    ],
    dialogue: [
      { s: 'You', en: 'Excuse me, how do I get to the museum?', vi: 'Xin lỗi, làm sao để đến bảo tàng ạ?' },
      { s: 'Local', en: 'Go straight on this street, then turn right at the traffic lights.', vi: 'Đi thẳng đường này, rồi rẽ phải ở đèn giao thông.' },
      { s: 'You', en: 'Is it far from here?', vi: 'Có xa đây không ạ?' },
      { s: 'Local', en: "No, it's about ten minutes on foot.", vi: 'Không, đi bộ khoảng mười phút.' },
      { s: 'You', en: 'Can you show me on the map?', vi: 'Bạn chỉ giúp tôi trên bản đồ được không?' },
      { s: 'Local', en: 'Sure. We are here, and the museum is here, opposite the park.', vi: 'Được chứ. Chúng ta ở đây, và bảo tàng ở đây, đối diện công viên.' },
      { s: 'You', en: 'Thank you so much!', vi: 'Cảm ơn bạn nhiều lắm!' },
      { s: 'Local', en: "You're welcome. Enjoy your day!", vi: 'Không có gì. Chúc bạn một ngày vui!' }
    ],
    reading: {
      title: 'Lost in London',
      text: 'Linh is in London for the first time. She wants to visit the British Museum, but she has no internet on her phone. She asks a woman at the bus stop for help. The woman says, "Go straight for two blocks, then turn left. The museum is next to a big bookshop." Linh follows the directions and finds the museum in fifteen minutes. She thinks people in London are very helpful.',
      vi: 'Linh đến London lần đầu. Cô muốn tham quan Bảo tàng Anh, nhưng điện thoại không có mạng. Cô nhờ một người phụ nữ ở trạm xe buýt giúp. Người phụ nữ nói: "Đi thẳng hai dãy nhà, rồi rẽ trái. Bảo tàng ở cạnh một hiệu sách lớn." Linh đi theo chỉ dẫn và tìm thấy bảo tàng sau mười lăm phút. Cô thấy người London rất nhiệt tình.',
      questions: [
        { q: 'Why does Linh ask for help?', options: ['Her phone is broken', 'She has no internet', 'She lost her map'], a: 1, qv: 'Vì sao Linh phải nhờ người giúp?', ov: ['Điện thoại cô ấy bị hỏng', 'Cô ấy không có Internet', 'Cô ấy làm mất bản đồ'], h: [1] },
        { q: 'What is next to the museum?', options: ['A bus stop', 'A bookshop', 'A park'], a: 1, qv: 'Bên cạnh bảo tàng có gì?', ov: ['Một trạm xe buýt', 'Một hiệu sách', 'Một công viên'], h: [4] },
        { q: 'How long does it take her to find the museum?', options: ['Five minutes', 'Fifteen minutes', 'One hour'], a: 1, qv: 'Cô ấy mất bao lâu để tìm thấy bảo tàng?', ov: ['Năm phút', 'Mười lăm phút', 'Một tiếng'], h: [5] }
      ]
    },
    writing: [
      { vi: 'Rẽ trái ở góc đường.', en: ['Turn left at the corner.'] },
      { vi: 'Nó có xa đây không?', en: ['Is it far from here?', 'Is it far?'] },
      { vi: 'Gần đây có hiệu thuốc không?', en: ['Is there a pharmacy near here?', 'Is there a pharmacy nearby?'] },
      { vi: 'Tôi bị lạc.', en: ["I'm lost.", 'I am lost.'] }
    ],
    journal: 'Chỉ đường từ nhà bạn đến một quán cà phê gần đó bằng tiếng Anh.'
  },
  {
    id: 'transport', group: 'travel', icon: '🚕', name: 'Phương tiện đi lại', en: 'Getting Around',
    vocab: [
      { en: 'taxi', ipa: '/ˈtæksi/', vi: 'xe taxi', level: 1 },
      { en: 'bus stop', ipa: '/ˈbʌs stɑːp/', vi: 'trạm xe buýt', level: 1 },
      { en: 'train', ipa: '/treɪn/', vi: 'tàu hỏa', level: 1 },
      { en: 'platform', ipa: '/ˈplætfɔːrm/', vi: 'sân ga', level: 1 },
      { en: 'one-way ticket', ipa: '/ˌwʌn weɪ ˈtɪkɪt/', vi: 'vé một chiều', level: 1 },
      { en: 'return ticket', ipa: '/rɪˈtɜːrn ˈtɪkɪt/', vi: 'vé khứ hồi', level: 1 },
      { en: 'fare', ipa: '/fer/', vi: 'giá vé, cước xe', level: 1 },
      { en: 'driver', ipa: '/ˈdraɪvər/', vi: 'tài xế', level: 1 },
      { en: 'rent', ipa: '/rent/', vi: 'thuê', level: 1 },
      { en: 'traffic', ipa: '/ˈtræfɪk/', vi: 'giao thông, kẹt xe', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'ticket office', ipa: '/ˈtɪkɪt ˌɔːfɪs/', vi: 'phòng vé', level: 2 },
      { en: 'motorbike', ipa: '/ˈmoʊtərbaɪk/', vi: 'xe máy', level: 2 },
      { en: 'station', ipa: '/ˈsteɪʃən/', vi: 'nhà ga, bến', level: 2 },
      { en: 'schedule', ipa: '/ˈskedʒuːl/', vi: 'lịch chạy, lịch trình', level: 2 },
      { en: 'seat', ipa: '/siːt/', vi: 'chỗ ngồi', level: 2 },
      { en: 'get on', ipa: '/ɡet ɑːn/', vi: 'lên (xe, tàu)', level: 2 },
      { en: 'get off', ipa: '/ɡet ɔːf/', vi: 'xuống (xe, tàu)', level: 2 },
      { en: 'ferry', ipa: '/ˈferi/', vi: 'phà', level: 2 },
      { en: 'helmet', ipa: '/ˈhelmɪt/', vi: 'mũ bảo hiểm', level: 2 },
      { en: 'subway', ipa: '/ˈsʌbweɪ/', vi: 'tàu điện ngầm', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'rush hour', ipa: '/ˈrʌʃ ˌaʊər/', vi: 'giờ cao điểm', level: 3 },
      { en: 'traffic jam', ipa: '/ˈtræfɪk dʒæm/', vi: 'kẹt xe', level: 3 },
      { en: 'catch the bus', ipa: '/kætʃ ðə bʌs/', vi: 'bắt (kịp) xe buýt', level: 3 },
      { en: 'miss the train', ipa: '/mɪs ðə treɪn/', vi: 'lỡ tàu', level: 3 },
      { en: 'pull over', ipa: '/pʊl ˈoʊvər/', vi: 'tấp vào lề', level: 3 },
      { en: 'drop off', ipa: '/drɑːp ɔːf/', vi: 'thả (khách) xuống', level: 3 },
      { en: 'keep the change', ipa: '/kiːp ðə tʃeɪndʒ/', vi: 'khỏi thối lại', level: 3 },
      { en: 'ride-hailing app', ipa: '/ˈraɪd ˌheɪlɪŋ æp/', vi: 'ứng dụng gọi xe', level: 3 },
      { en: 'fill up the tank', ipa: '/fɪl ʌp ðə tæŋk/', vi: 'đổ đầy bình xăng', level: 3 },
      { en: 'give someone a ride', ipa: '/ɡɪv ˈsʌmwʌn ə raɪd/', vi: 'cho ai đó đi nhờ', level: 3 }
    ],
    phrases: [
      { en: 'Please take me to this address.', vi: 'Làm ơn đưa tôi đến địa chỉ này.' },
      { en: 'How much is it to the city center?', vi: 'Đến trung tâm thành phố bao nhiêu tiền?' },
      { en: 'Which bus goes to the beach?', vi: 'Xe buýt nào đi ra biển?' },
      { en: 'A return ticket to Hue, please.', vi: 'Cho tôi một vé khứ hồi đi Huế.' },
      { en: 'Which platform does the train leave from?', vi: 'Tàu khởi hành ở sân ga nào?' },
      { en: 'Where can I rent a motorbike?', vi: 'Tôi có thể thuê xe máy ở đâu?' },
      { en: 'Could you stop here, please?', vi: 'Làm ơn dừng ở đây.' },
      { en: 'Where do I get off for the old town?', vi: 'Tôi xuống ở đâu để đến phố cổ?' },
      { en: 'Could you pull over here, please?', vi: 'Anh tấp vào lề ở đây giúp tôi được không?' },
      { en: 'Keep the change.', vi: 'Khỏi thối lại nhé.' }
    ],
    dialogue: [
      { s: 'You', en: 'Hello. Please take me to the Grand Hotel.', vi: 'Xin chào. Làm ơn đưa tôi đến khách sạn Grand.' },
      { s: 'Driver', en: 'Sure. Is this your first time here?', vi: 'Được thôi. Đây là lần đầu bạn đến đây à?' },
      { s: 'You', en: 'Yes, it is. How long does it take?', vi: 'Vâng. Đi mất bao lâu ạ?' },
      { s: 'Driver', en: "About twenty minutes, if there's no traffic.", vi: 'Khoảng hai mươi phút, nếu không kẹt xe.' },
      { s: 'You', en: 'How much will it be?', vi: 'Hết bao nhiêu tiền ạ?' },
      { s: 'Driver', en: 'Around twelve dollars.', vi: 'Khoảng mười hai đô.' },
      { s: 'You', en: 'Could you stop here, please?', vi: 'Làm ơn dừng ở đây.' },
      { s: 'Driver', en: "Here we are. That's eleven dollars.", vi: 'Đến rồi. Mười một đô nhé.' },
      { s: 'You', en: 'Here you are. Keep the change!', vi: 'Gửi bạn. Không cần thối lại đâu!' }
    ],
    reading: {
      title: 'Trains in Japan',
      text: 'In Japan, trains are fast and almost always on time. Last spring, Hanh traveled from Tokyo to Kyoto by Shinkansen, the bullet train. The trip took only about two hours and fifteen minutes. She bought a one-way ticket at a ticket machine and waited on the platform. In Kyoto, she used buses to visit old temples. A one-day bus pass was cheap and very useful.',
      vi: 'Ở Nhật, tàu rất nhanh và hầu như luôn đúng giờ. Mùa xuân năm ngoái, Hạnh đi từ Tokyo đến Kyoto bằng Shinkansen, tàu cao tốc. Chuyến đi chỉ mất khoảng hai tiếng mười lăm phút. Cô mua vé một chiều ở máy bán vé và chờ ở sân ga. Ở Kyoto, cô đi xe buýt để thăm các ngôi chùa cổ. Vé xe buýt một ngày rẻ và rất tiện.',
      questions: [
        { q: 'How did Hanh travel to Kyoto?', options: ['By plane', 'By bullet train', 'By bus'], a: 1, qv: 'Hạnh đi đến Kyoto bằng gì?', ov: ['Bằng máy bay', 'Bằng tàu cao tốc', 'Bằng xe buýt'], h: [1] },
        { q: 'What kind of ticket did she buy?', options: ['A one-way ticket', 'A return ticket', 'A monthly ticket'], a: 0, qv: 'Cô ấy đã mua loại vé nào?', ov: ['Vé một chiều', 'Vé khứ hồi', 'Vé tháng'], h: [3] },
        { q: 'How did she get around Kyoto?', options: ['By taxi', 'By bus', 'On foot'], a: 1, qv: 'Cô ấy đi lại ở Kyoto bằng gì?', ov: ['Bằng taxi', 'Bằng xe buýt', 'Đi bộ'], h: [4, 5] }
      ]
    },
    writing: [
      { vi: 'Làm ơn đưa tôi đến địa chỉ này.', en: ['Please take me to this address.', 'Take me to this address.'] },
      { vi: 'Trạm xe buýt ở đâu?', en: ['Where is the bus stop?', "Where's the bus stop?"] },
      { vi: 'Một vé khứ hồi đi Huế.', en: ['A return ticket to Hue.', 'One return ticket to Hue.'] },
      { vi: 'Tôi có thể thuê xe máy ở đâu?', en: ['Where can I rent a motorbike?', 'Where can I rent a motorcycle?'] }
    ],
    journal: 'Bạn thích đi du lịch bằng gì nhất (máy bay, tàu, xe buýt, xe máy)? Vì sao?'
  },
  {
    id: 'restaurant', group: 'travel', icon: '🍜', name: 'Nhà hàng & Quán ăn', en: 'Eating Out',
    vocab: [
      { en: 'menu', ipa: '/ˈmenjuː/', vi: 'thực đơn', level: 1 },
      { en: 'order', ipa: '/ˈɔːrdər/', vi: 'gọi món', level: 1 },
      { en: 'bill', ipa: '/bɪl/', vi: 'hóa đơn tính tiền', level: 1 },
      { en: 'table', ipa: '/ˈteɪbl/', vi: 'bàn', level: 1 },
      { en: 'spicy', ipa: '/ˈspaɪsi/', vi: 'cay', level: 1 },
      { en: 'vegetarian', ipa: '/ˌvedʒəˈteriən/', vi: 'ăn chay, món chay', level: 1 },
      { en: 'delicious', ipa: '/dɪˈlɪʃəs/', vi: 'ngon', level: 1 },
      { en: 'waiter', ipa: '/ˈweɪtər/', vi: 'người phục vụ', level: 1 },
      { en: 'dessert', ipa: '/dɪˈzɜːrt/', vi: 'món tráng miệng', level: 1 },
      { en: 'drink', ipa: '/drɪŋk/', vi: 'đồ uống; uống', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'appetizer', ipa: '/ˈæpɪtaɪzər/', vi: 'món khai vị', level: 2 },
      { en: 'main course', ipa: '/ˌmeɪn ˈkɔːrs/', vi: 'món chính', level: 2 },
      { en: 'fork', ipa: '/fɔːrk/', vi: 'cái nĩa', level: 2 },
      { en: 'spoon', ipa: '/spuːn/', vi: 'cái thìa', level: 2 },
      { en: 'chopsticks', ipa: '/ˈtʃɑːpstɪks/', vi: 'đôi đũa', level: 2 },
      { en: 'napkin', ipa: '/ˈnæpkɪn/', vi: 'khăn ăn', level: 2 },
      { en: 'salty', ipa: '/ˈsɔːlti/', vi: 'mặn', level: 2 },
      { en: 'sweet', ipa: '/swiːt/', vi: 'ngọt', level: 2 },
      { en: 'tip', ipa: '/tɪp/', vi: 'tiền boa', level: 2 },
      { en: 'glass', ipa: '/ɡlæs/', vi: 'cái ly', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'book a table', ipa: '/bʊk ə ˈteɪbəl/', vi: 'đặt bàn', level: 3 },
      { en: 'takeout', ipa: '/ˈteɪkaʊt/', vi: 'đồ ăn mang về', level: 3 },
      { en: 'allergic to', ipa: '/əˈlɜːrdʒɪk tuː/', vi: 'dị ứng với', level: 3 },
      { en: 'well-done', ipa: '/ˌwel ˈdʌn/', vi: 'chín kỹ (thịt)', level: 3 },
      { en: 'split the bill', ipa: '/splɪt ðə bɪl/', vi: 'chia tiền', level: 3 },
      { en: "It's on me", ipa: '/ɪts ɑːn miː/', vi: 'để tôi trả', level: 3 },
      { en: 'house special', ipa: '/ˈhaʊs ˌspeʃəl/', vi: 'món đặc biệt của quán', level: 3 },
      { en: 'go easy on', ipa: '/ɡoʊ ˈiːzi ɑːn/', vi: 'cho ít (gia vị…)', level: 3 },
      { en: 'leave out', ipa: '/liːv aʊt/', vi: 'bỏ ra, đừng cho vào', level: 3 },
      { en: 'service charge', ipa: '/ˈsɜːrvɪs tʃɑːrdʒ/', vi: 'phí phục vụ', level: 3 }
    ],
    phrases: [
      { en: 'A table for two, please.', vi: 'Cho một bàn hai người.' },
      { en: 'Can I see the menu, please?', vi: 'Cho tôi xem thực đơn được không?' },
      { en: "I'd like the chicken salad.", vi: 'Tôi muốn món salad gà.' },
      { en: 'Is this dish spicy?', vi: 'Món này có cay không?' },
      { en: 'What do you recommend?', vi: 'Bạn gợi ý món gì?' },
      { en: 'Could we have the bill, please?', vi: 'Cho chúng tôi tính tiền.' },
      { en: 'Can I pay by card?', vi: 'Tôi trả bằng thẻ được không?' },
      { en: 'Can I book a table for tonight?', vi: 'Tôi có thể đặt bàn cho tối nay không?' },
      { en: "I'm allergic to peanuts.", vi: 'Tôi bị dị ứng với đậu phộng.' },
      { en: "Let's split the bill.", vi: 'Mình chia tiền nhé.' }
    ],
    dialogue: [
      { s: 'Waiter', en: 'Good evening. A table for two?', vi: 'Chào buổi tối. Bàn cho hai người phải không ạ?' },
      { s: 'You', en: 'Yes, please.', vi: 'Vâng.' },
      { s: 'Waiter', en: 'Here is the menu. Are you ready to order?', vi: 'Thực đơn đây ạ. Anh chị gọi món chưa?' },
      { s: 'You', en: "I'd like the beef noodle soup, please. Is it spicy?", vi: 'Cho tôi phở bò. Món đó có cay không?' },
      { s: 'Waiter', en: 'A little. I can make it not spicy.', vi: 'Hơi cay. Tôi có thể làm không cay.' },
      { s: 'You', en: 'Yes, please. And a glass of orange juice.', vi: 'Vâng, làm ơn. Và một ly nước cam.' },
      { s: 'Waiter', en: 'Sure. Anything else?', vi: 'Vâng. Còn gì nữa không ạ?' },
      { s: 'You', en: "No, thank you. That's all.", vi: 'Không, cảm ơn. Vậy thôi.' }
    ],
    reading: {
      title: 'Dinner with a friend',
      text: "On Saturday evening, Mai and her friend go to an Italian restaurant. The waiter gives them the menu and some water. Mai orders a mushroom pizza because she is vegetarian. Her friend orders spaghetti with chicken. The food is delicious, but the pizza is very big, so Mai can't finish it. For dessert, they share a chocolate cake. Finally, they ask for the bill and pay by card.",
      vi: 'Tối thứ Bảy, Mai và bạn đi ăn ở một nhà hàng Ý. Người phục vụ đưa thực đơn và nước. Mai gọi pizza nấm vì cô ăn chay. Bạn cô gọi mì spaghetti gà. Đồ ăn rất ngon, nhưng pizza quá to nên Mai ăn không hết. Tráng miệng, họ ăn chung một bánh sô-cô-la. Cuối cùng, họ gọi tính tiền và trả bằng thẻ.',
      questions: [
        { q: 'Why does Mai order a mushroom pizza?', options: ['She is vegetarian', 'It is cheap', 'The waiter recommends it'], a: 0, qv: 'Vì sao Mai gọi pizza nấm?', ov: ['Cô ấy ăn chay', 'Vì nó rẻ', 'Vì người phục vụ gợi ý'], h: [2] },
        { q: 'What is the problem with the pizza?', options: ['It is cold', 'It is too big', 'It is too spicy'], a: 1, qv: 'Chiếc pizza có vấn đề gì?', ov: ['Nó bị nguội', 'Nó quá to', 'Nó quá cay'], h: [4] },
        { q: 'How do they pay?', options: ['In cash', 'By card', 'By phone'], a: 1, qv: 'Họ trả tiền bằng cách nào?', ov: ['Bằng tiền mặt', 'Bằng thẻ', 'Bằng điện thoại'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Cho tôi xem thực đơn.', en: ['Can I see the menu?', 'Could I see the menu?', 'Can I have the menu?', 'The menu, please.'] },
      { vi: 'Món này có cay không?', en: ['Is this dish spicy?', 'Is this spicy?', 'Is it spicy?'] },
      { vi: 'Cho chúng tôi tính tiền.', en: ['Could we have the bill?', 'Can we have the bill?', 'The bill, please.', 'Can I have the bill?'] },
      { vi: 'Tôi trả bằng thẻ được không?', en: ['Can I pay by card?', 'Could I pay by card?'] }
    ],
    journal: 'Kể về món ăn Việt Nam bạn thích nhất và giới thiệu nó cho một du khách nước ngoài.'
  },
  {
    id: 'shopping', group: 'travel', icon: '🛍️', name: 'Mua sắm', en: 'Shopping',
    vocab: [
      { en: 'price', ipa: '/praɪs/', vi: 'giá', level: 1 },
      { en: 'cheap', ipa: '/tʃiːp/', vi: 'rẻ', level: 1 },
      { en: 'expensive', ipa: '/ɪkˈspensɪv/', vi: 'đắt', level: 1 },
      { en: 'size', ipa: '/saɪz/', vi: 'kích cỡ', level: 1 },
      { en: 'try on', ipa: '/traɪ ɑːn/', vi: 'mặc thử', level: 1 },
      { en: 'discount', ipa: '/ˈdɪskaʊnt/', vi: 'giảm giá', level: 1 },
      { en: 'cash', ipa: '/kæʃ/', vi: 'tiền mặt', level: 1 },
      { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'biên lai, hóa đơn', level: 1 },
      { en: 'souvenir', ipa: '/ˌsuːvəˈnɪr/', vi: 'quà lưu niệm', level: 1 },
      { en: 'fitting room', ipa: '/ˈfɪtɪŋ ruːm/', vi: 'phòng thử đồ', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'market', ipa: '/ˈmɑːrkɪt/', vi: 'chợ', level: 2 },
      { en: 'salesperson', ipa: '/ˈseɪlzpɜːrsən/', vi: 'nhân viên bán hàng', level: 2 },
      { en: 'color', ipa: '/ˈkʌlər/', vi: 'màu sắc', level: 2 },
      { en: 'medium', ipa: '/ˈmiːdiəm/', vi: 'cỡ vừa', level: 2 },
      { en: 'bag', ipa: '/bæɡ/', vi: 'cái túi', level: 2 },
      { en: 'credit card', ipa: '/ˈkredɪt kɑːrd/', vi: 'thẻ tín dụng', level: 2 },
      { en: 'change', ipa: '/tʃeɪndʒ/', vi: 'tiền thối lại', level: 2 },
      { en: 'sale', ipa: '/seɪl/', vi: 'đợt giảm giá', level: 2 },
      { en: 'gift', ipa: '/ɡɪft/', vi: 'quà tặng', level: 2 },
      { en: 'shopping mall', ipa: '/ˈʃɑːpɪŋ mɔːl/', vi: 'trung tâm thương mại', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'bargain', ipa: '/ˈbɑːrɡən/', vi: 'mặc cả; món hời', level: 3 },
      { en: 'rip-off', ipa: '/ˈrɪp ɔːf/', vi: 'giá cắt cổ', level: 3 },
      { en: 'out of stock', ipa: '/aʊt əv stɑːk/', vi: 'hết hàng', level: 3 },
      { en: 'refund', ipa: '/ˈriːfʌnd/', vi: 'hoàn tiền', level: 3 },
      { en: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', vi: 'đổi (hàng)', level: 3 },
      { en: 'look for', ipa: '/lʊk fɔːr/', vi: 'tìm kiếm', level: 3 },
      { en: 'it suits you', ipa: '/ɪt suːts juː/', vi: 'hợp với bạn đấy', level: 3 },
      { en: 'window shopping', ipa: '/ˈwɪndoʊ ˌʃɑːpɪŋ/', vi: 'ngắm đồ (không mua)', level: 3 },
      { en: 'gift wrap', ipa: '/ˈɡɪft ræp/', vi: 'gói quà', level: 3 },
      { en: 'buy one get one free', ipa: '/baɪ wʌn ɡet wʌn friː/', vi: 'mua một tặng một', level: 3 }
    ],
    phrases: [
      { en: 'How much is this?', vi: 'Cái này bao nhiêu tiền?' },
      { en: 'Can I try it on?', vi: 'Tôi mặc thử được không?' },
      { en: 'Do you have a bigger size?', vi: 'Bạn có cỡ lớn hơn không?' },
      { en: "It's too expensive.", vi: 'Đắt quá.' },
      { en: 'Can you give me a discount?', vi: 'Bạn bớt giá cho tôi được không?' },
      { en: "I'm just looking, thanks.", vi: 'Tôi chỉ xem thôi, cảm ơn.' },
      { en: "I'll take it.", vi: 'Tôi lấy cái này.' },
      { en: 'Can I get a refund?', vi: 'Tôi có được hoàn tiền không?' },
      { en: 'Sorry, this one is out of stock.', vi: 'Xin lỗi, mẫu này hết hàng rồi.' },
      { en: 'Do you accept credit cards?', vi: 'Ở đây có nhận thẻ tín dụng không?' }
    ],
    dialogue: [
      { s: 'Seller', en: 'Hi! Can I help you?', vi: 'Chào bạn! Tôi giúp gì được không?' },
      { s: 'You', en: 'Yes. How much is this T-shirt?', vi: 'Vâng. Cái áo phông này bao nhiêu tiền?' },
      { s: 'Seller', en: "It's fifteen dollars.", vi: 'Mười lăm đô.' },
      { s: 'You', en: 'Can I try it on?', vi: 'Tôi mặc thử được không?' },
      { s: 'Seller', en: 'Of course. The fitting room is over there.', vi: 'Tất nhiên. Phòng thử đồ ở đằng kia.' },
      { s: 'You', en: "It's a bit small. Do you have a bigger size?", vi: 'Hơi chật. Bạn có cỡ lớn hơn không?' },
      { s: 'Seller', en: 'Yes, here is a large one.', vi: 'Có, đây là cỡ L.' },
      { s: 'You', en: "Perfect. I'll take it. Can I pay in cash?", vi: 'Vừa lắm. Tôi lấy cái này. Trả tiền mặt được không?' },
      { s: 'Seller', en: 'Sure. Here is your receipt.', vi: 'Được ạ. Biên lai của bạn đây.' }
    ],
    reading: {
      title: 'A night market',
      text: 'Tuan visits a night market in Bangkok. There are many stalls selling clothes, food and souvenirs. He wants to buy gifts for his family. He finds a nice bag for his mother. The price is five hundred baht, but Tuan thinks it is too expensive. He asks for a discount, and the seller agrees to four hundred baht. He also buys three small elephant keychains for his friends. He pays in cash and keeps the receipt.',
      vi: 'Tuấn đi chợ đêm ở Bangkok. Có rất nhiều sạp bán quần áo, đồ ăn và quà lưu niệm. Anh muốn mua quà cho gia đình. Anh tìm được một chiếc túi đẹp cho mẹ. Giá là năm trăm baht, nhưng Tuấn thấy đắt quá. Anh xin bớt giá, và người bán đồng ý bán bốn trăm baht. Anh cũng mua ba móc khóa hình con voi nhỏ cho bạn bè. Anh trả tiền mặt và giữ lại biên lai.',
      questions: [
        { q: 'Who is the bag for?', options: ['His friend', 'His mother', 'Himself'], a: 1, qv: 'Cái túi là để tặng ai?', ov: ['Bạn của anh ấy', 'Mẹ của anh ấy', 'Cho chính anh ấy'], h: [3] },
        { q: 'How much does he finally pay for the bag?', options: ['500 baht', '400 baht', '300 baht'], a: 1, qv: 'Cuối cùng anh ấy trả bao nhiêu cho cái túi?', ov: ['500 baht', '400 baht', '300 baht'], h: [4, 5] },
        { q: 'What does he buy for his friends?', options: ['T-shirts', 'Keychains', 'Food'], a: 1, qv: 'Anh ấy mua gì cho bạn bè?', ov: ['Áo thun', 'Móc khóa', 'Đồ ăn'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Cái này bao nhiêu tiền?', en: ['How much is this?', 'How much is it?', 'How much does this cost?', 'How much is this one?'] },
      { vi: 'Tôi mặc thử được không?', en: ['Can I try it on?', 'Could I try it on?', 'Can I try this on?'] },
      { vi: 'Đắt quá.', en: ["It's too expensive.", 'Too expensive.', "That's too expensive."] },
      { vi: 'Tôi lấy cái này.', en: ["I'll take it.", "I'll take this.", "I'll take this one."] }
    ],
    journal: 'Bạn muốn mua quà lưu niệm gì khi đi du lịch? Viết đoạn hội thoại ngắn khi mặc cả.'
  },
  {
    id: 'sightseeing', group: 'travel', icon: '📸', name: 'Tham quan', en: 'Sightseeing',
    vocab: [
      { en: 'museum', ipa: '/mjuˈziːəm/', vi: 'bảo tàng', level: 1 },
      { en: 'beach', ipa: '/biːtʃ/', vi: 'bãi biển', level: 1 },
      { en: 'temple', ipa: '/ˈtempl/', vi: 'đền, chùa', level: 1 },
      { en: 'tour', ipa: '/tʊr/', vi: 'chuyến tham quan', level: 1 },
      { en: 'guide', ipa: '/ɡaɪd/', vi: 'hướng dẫn viên', level: 1 },
      { en: 'view', ipa: '/vjuː/', vi: 'quang cảnh', level: 1 },
      { en: 'entrance fee', ipa: '/ˈentrəns fiː/', vi: 'phí vào cửa', level: 1 },
      { en: 'take a photo', ipa: '/teɪk ə ˈfoʊtoʊ/', vi: 'chụp ảnh', level: 1 },
      { en: 'open', ipa: '/ˈoʊpən/', vi: 'mở cửa', level: 1 },
      { en: 'closed', ipa: '/kloʊzd/', vi: 'đóng cửa', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'pagoda', ipa: '/pəˈɡoʊdə/', vi: 'chùa', level: 2 },
      { en: 'old town', ipa: '/ˌoʊld ˈtaʊn/', vi: 'phố cổ', level: 2 },
      { en: 'waterfall', ipa: '/ˈwɔːtərfɔːl/', vi: 'thác nước', level: 2 },
      { en: 'island', ipa: '/ˈaɪlənd/', vi: 'hòn đảo', level: 2 },
      { en: 'mountain', ipa: '/ˈmaʊntən/', vi: 'núi', level: 2 },
      { en: 'statue', ipa: '/ˈstætʃuː/', vi: 'bức tượng', level: 2 },
      { en: 'palace', ipa: '/ˈpæləs/', vi: 'cung điện', level: 2 },
      { en: 'tourist', ipa: '/ˈtʊrɪst/', vi: 'khách du lịch', level: 2 },
      { en: 'opening hours', ipa: '/ˈoʊpənɪŋ ˌaʊərz/', vi: 'giờ mở cửa', level: 2 },
      { en: 'camera', ipa: '/ˈkæmərə/', vi: 'máy ảnh', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'sightseeing', ipa: '/ˈsaɪtsiːɪŋ/', vi: 'việc tham quan', level: 3 },
      { en: 'must-see', ipa: '/ˈmʌst siː/', vi: 'nơi nhất định phải đến xem', level: 3 },
      { en: 'tourist trap', ipa: '/ˈtʊrɪst træp/', vi: 'chỗ chặt chém khách du lịch', level: 3 },
      { en: 'off the beaten track', ipa: '/ɔːf ðə ˈbiːtən træk/', vi: 'ít người biết, hoang sơ', level: 3 },
      { en: 'breathtaking', ipa: '/ˈbreθteɪkɪŋ/', vi: 'đẹp ngoạn mục', level: 3 },
      { en: 'day trip', ipa: '/ˈdeɪ trɪp/', vi: 'chuyến đi trong ngày', level: 3 },
      { en: 'dress code', ipa: '/ˈdres koʊd/', vi: 'quy định trang phục', level: 3 },
      { en: 'guided tour', ipa: '/ˌɡaɪdɪd ˈtʊr/', vi: 'tour có hướng dẫn viên', level: 3 },
      { en: 'look around', ipa: '/lʊk əˈraʊnd/', vi: 'đi xem quanh', level: 3 },
      { en: 'historic site', ipa: '/hɪˈstɔːrɪk saɪt/', vi: 'di tích lịch sử', level: 3 }
    ],
    phrases: [
      { en: 'What time does the museum open?', vi: 'Bảo tàng mấy giờ mở cửa?' },
      { en: 'How much is the entrance fee?', vi: 'Phí vào cửa bao nhiêu?' },
      { en: 'Could you take a photo of us?', vi: 'Bạn chụp giúp chúng tôi một tấm ảnh được không?' },
      { en: 'Can I take photos here?', vi: 'Tôi chụp ảnh ở đây được không?' },
      { en: 'What do you recommend to see here?', vi: 'Ở đây bạn gợi ý nên xem gì?' },
      { en: 'Is there a tour in English?', vi: 'Có tour bằng tiếng Anh không?' },
      { en: 'The view is amazing!', vi: 'Cảnh đẹp tuyệt vời!' },
      { en: 'Is there a dress code for the pagoda?', vi: 'Vào chùa có quy định trang phục không?' },
      { en: 'What are the must-see places here?', vi: 'Ở đây có những nơi nào nhất định phải đi?' },
      { en: 'The view from the mountain is breathtaking.', vi: 'Cảnh nhìn từ trên núi đẹp ngoạn mục.' }
    ],
    dialogue: [
      { s: 'You', en: 'Hi. What time does the museum close?', vi: 'Chào bạn. Bảo tàng mấy giờ đóng cửa?' },
      { s: 'Staff', en: 'It closes at five p.m.', vi: 'Năm giờ chiều đóng cửa.' },
      { s: 'You', en: 'How much is the entrance fee?', vi: 'Phí vào cửa bao nhiêu?' },
      { s: 'Staff', en: 'Ten dollars for adults.', vi: 'Mười đô cho người lớn.' },
      { s: 'You', en: 'Is there a tour in English?', vi: 'Có tour bằng tiếng Anh không?' },
      { s: 'Staff', en: "Yes, at two o'clock. It's free with your ticket.", vi: 'Có, lúc hai giờ. Miễn phí khi có vé.' },
      { s: 'You', en: 'Great! Can I take photos inside?', vi: 'Tuyệt! Tôi chụp ảnh bên trong được không?' },
      { s: 'Staff', en: 'Yes, but no flash, please.', vi: 'Được, nhưng vui lòng không dùng đèn flash.' }
    ],
    reading: {
      title: 'Ha Long Bay',
      text: "Ha Long Bay is one of the most famous places in Vietnam. Every year, millions of tourists come to see its beautiful limestone islands. Most visitors take a boat tour. On the tour, you can swim, go kayaking and visit caves. The best time to visit is from March to May or from September to November, when the weather is nice. Don't forget your camera, because the view is amazing!",
      vi: 'Vịnh Hạ Long là một trong những nơi nổi tiếng nhất Việt Nam. Mỗi năm, hàng triệu du khách đến ngắm những hòn đảo đá vôi tuyệt đẹp. Hầu hết du khách đi tour bằng thuyền. Trong tour, bạn có thể bơi, chèo thuyền kayak và thăm hang động. Thời điểm đẹp nhất để đến là từ tháng Ba đến tháng Năm hoặc từ tháng Chín đến tháng Mười Một, khi thời tiết dễ chịu. Đừng quên máy ảnh, vì cảnh ở đây tuyệt đẹp!',
      questions: [
        { q: 'What do most visitors do?', options: ['Take a boat tour', 'Climb mountains', 'Go shopping'], a: 0, qv: 'Phần lớn du khách làm gì?', ov: ['Đi tour bằng thuyền', 'Leo núi', 'Đi mua sắm'], h: [2] },
        { q: 'Which activity is NOT mentioned?', options: ['Kayaking', 'Swimming', 'Fishing'], a: 2, qv: 'Hoạt động nào KHÔNG được nhắc đến trong bài?', ov: ['Chèo thuyền kayak', 'Bơi', 'Câu cá'], h: [3] },
        { q: 'Which month is a good time to visit?', options: ['January', 'April', 'July'], a: 1, qv: 'Tháng nào là thời điểm đẹp để đến chơi?', ov: ['Tháng Một', 'Tháng Tư', 'Tháng Bảy'], h: [4] }
      ]
    },
    writing: [
      { vi: 'Bảo tàng mấy giờ mở cửa?', en: ['What time does the museum open?', 'When does the museum open?'] },
      { vi: 'Bạn chụp giúp chúng tôi một tấm ảnh được không?', en: ['Could you take a photo of us?', 'Can you take a photo of us?', 'Could you take a picture of us?', 'Can you take a picture of us?'] },
      { vi: 'Phí vào cửa bao nhiêu?', en: ['How much is the entrance fee?', 'How much is the ticket?'] },
      { vi: 'Cảnh đẹp quá!', en: ['The view is amazing!', 'The view is beautiful!', 'What a beautiful view!'] }
    ],
    journal: 'Giới thiệu một địa điểm du lịch ở Việt Nam mà bạn yêu thích (ở đâu, có gì đẹp, nên làm gì).'
  },
  {
    id: 'emergency', group: 'travel', icon: '🆘', name: 'Tình huống khẩn cấp', en: 'Problems & Emergencies',
    vocab: [
      { en: 'help', ipa: '/help/', vi: 'giúp đỡ', level: 1 },
      { en: 'police', ipa: '/pəˈliːs/', vi: 'cảnh sát', level: 1 },
      { en: 'hospital', ipa: '/ˈhɑːspɪtl/', vi: 'bệnh viện', level: 1 },
      { en: 'pharmacy', ipa: '/ˈfɑːrməsi/', vi: 'hiệu thuốc', level: 1 },
      { en: 'lost', ipa: '/lɔːst/', vi: 'bị mất; bị lạc', level: 1 },
      { en: 'stolen', ipa: '/ˈstoʊlən/', vi: 'bị đánh cắp', level: 1 },
      { en: 'sick', ipa: '/sɪk/', vi: 'ốm, bệnh', level: 1 },
      { en: 'headache', ipa: '/ˈhedeɪk/', vi: 'đau đầu', level: 1 },
      { en: 'embassy', ipa: '/ˈembəsi/', vi: 'đại sứ quán', level: 1 },
      { en: 'insurance', ipa: '/ɪnˈʃʊrəns/', vi: 'bảo hiểm', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'doctor', ipa: '/ˈdɑːktər/', vi: 'bác sĩ', level: 2 },
      { en: 'ambulance', ipa: '/ˈæmbjələns/', vi: 'xe cứu thương', level: 2 },
      { en: 'fever', ipa: '/ˈfiːvər/', vi: 'sốt', level: 2 },
      { en: 'medicine', ipa: '/ˈmedəsən/', vi: 'thuốc', level: 2 },
      { en: 'hurt', ipa: '/hɜːrt/', vi: 'đau, bị thương', level: 2 },
      { en: 'accident', ipa: '/ˈæksɪdənt/', vi: 'tai nạn', level: 2 },
      { en: 'wallet', ipa: '/ˈwɑːlɪt/', vi: 'cái ví', level: 2 },
      { en: 'fire', ipa: '/ˈfaɪər/', vi: 'đám cháy, lửa', level: 2 },
      { en: 'dangerous', ipa: '/ˈdeɪndʒərəs/', vi: 'nguy hiểm', level: 2 },
      { en: 'stomachache', ipa: '/ˈstʌməkeɪk/', vi: 'đau bụng', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'emergency exit', ipa: '/ɪˈmɜːrdʒənsi ˈeɡzɪt/', vi: 'lối thoát hiểm', level: 3 },
      { en: 'feel dizzy', ipa: '/fiːl ˈdɪzi/', vi: 'thấy chóng mặt', level: 3 },
      { en: 'food poisoning', ipa: '/ˈfuːd ˌpɔɪzənɪŋ/', vi: 'ngộ độc thực phẩm', level: 3 },
      { en: 'prescription', ipa: '/prɪˈskrɪpʃən/', vi: 'đơn thuốc', level: 3 },
      { en: 'break down', ipa: '/breɪk daʊn/', vi: '(xe) bị hỏng, chết máy', level: 3 },
      { en: 'file a report', ipa: '/faɪl ə rɪˈpɔːrt/', vi: 'làm đơn trình báo', level: 3 },
      { en: 'pass out', ipa: '/pæs aʊt/', vi: 'ngất xỉu', level: 3 },
      { en: 'sprain my ankle', ipa: '/spreɪn maɪ ˈæŋkəl/', vi: 'bị bong gân mắt cá chân', level: 3 },
      { en: 'pickpocket', ipa: '/ˈpɪkpɑːkɪt/', vi: 'kẻ móc túi', level: 3 },
      { en: 'run out of', ipa: '/rʌn aʊt əv/', vi: 'hết, cạn (tiền, pin…)', level: 3 }
    ],
    phrases: [
      { en: 'Help! Please call the police!', vi: 'Cứu với! Làm ơn gọi cảnh sát!' },
      { en: 'I lost my passport.', vi: 'Tôi bị mất hộ chiếu.' },
      { en: 'My wallet was stolen.', vi: 'Ví của tôi bị lấy cắp.' },
      { en: "I don't feel well.", vi: 'Tôi thấy không khỏe.' },
      { en: 'Where is the nearest hospital?', vi: 'Bệnh viện gần nhất ở đâu?' },
      { en: 'I need a doctor.', vi: 'Tôi cần bác sĩ.' },
      { en: 'Can you speak more slowly, please?', vi: 'Bạn nói chậm hơn được không?' },
      { en: 'Please call an ambulance!', vi: 'Làm ơn gọi xe cứu thương!' },
      { en: 'I think I have food poisoning.', vi: 'Tôi nghĩ mình bị ngộ độc thực phẩm.' },
      { en: 'I feel dizzy and I have a fever.', vi: 'Tôi thấy chóng mặt và bị sốt.' }
    ],
    dialogue: [
      { s: 'You', en: 'Excuse me, can you help me? I lost my bag.', vi: 'Xin lỗi, bạn giúp tôi được không? Tôi bị mất túi.' },
      { s: 'Officer', en: 'OK. Where did you lose it?', vi: 'Được. Bạn làm mất ở đâu?' },
      { s: 'You', en: 'I think I left it in a taxi.', vi: 'Tôi nghĩ tôi để quên trên taxi.' },
      { s: 'Officer', en: "What's in the bag?", vi: 'Trong túi có gì?' },
      { s: 'You', en: 'My wallet and my phone. My passport is at the hotel.', vi: 'Ví và điện thoại. Hộ chiếu tôi để ở khách sạn.' },
      { s: 'Officer', en: 'Good. Please fill in this form. We will call you if we find it.', vi: 'Tốt. Vui lòng điền vào mẫu này. Chúng tôi sẽ gọi nếu tìm thấy.' },
      { s: 'You', en: 'Thank you for your help.', vi: 'Cảm ơn sự giúp đỡ của bạn.' }
    ],
    reading: {
      title: 'Sick in Paris',
      text: 'During his trip to Paris, Khoa felt sick. He had a headache and a fever. He went to a pharmacy near his hotel. The pharmacist spoke English and was very kind. She gave him some medicine and told him to drink lots of water and rest. After two days, Khoa felt much better and continued his trip. Now he always carries travel insurance and the phone number of the Vietnamese Embassy.',
      vi: 'Trong chuyến đi Paris, Khoa bị ốm. Anh bị đau đầu và sốt. Anh đến một hiệu thuốc gần khách sạn. Dược sĩ nói được tiếng Anh và rất tử tế. Cô đưa anh thuốc và dặn uống nhiều nước, nghỉ ngơi. Sau hai ngày, Khoa thấy khỏe hơn nhiều và tiếp tục chuyến đi. Giờ anh luôn mua bảo hiểm du lịch và mang theo số điện thoại của Đại sứ quán Việt Nam.',
      questions: [
        { q: 'What was wrong with Khoa?', options: ['He lost his passport', 'He felt sick', 'He missed his flight'], a: 1, qv: 'Khoa bị làm sao?', ov: ['Anh ấy mất hộ chiếu', 'Anh ấy bị ốm', 'Anh ấy lỡ chuyến bay'], h: [0] },
        { q: 'Where did he go for help?', options: ['To a hospital', 'To a pharmacy', 'To the police'], a: 1, qv: 'Anh ấy đã đến đâu để được giúp?', ov: ['Đến bệnh viện', 'Đến hiệu thuốc', 'Đến đồn cảnh sát'], h: [2] },
        { q: 'What does he always carry now?', options: ['Extra money', 'Travel insurance', 'A big map'], a: 1, qv: 'Bây giờ anh ấy luôn mang theo gì?', ov: ['Thêm tiền', 'Bảo hiểm du lịch', 'Một tấm bản đồ lớn'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Tôi bị mất hộ chiếu.', en: ['I lost my passport.', "I've lost my passport."] },
      { vi: 'Làm ơn giúp tôi!', en: ['Please help me!', 'Help me!', 'Can you help me?'] },
      { vi: 'Bệnh viện gần nhất ở đâu?', en: ['Where is the nearest hospital?', "Where's the nearest hospital?"] },
      { vi: 'Bạn nói chậm hơn được không?', en: ['Can you speak more slowly?', 'Could you speak more slowly?', 'Can you speak slowly?', 'Could you speak slower?', 'Can you speak slower?'] }
    ],
    journal: 'Viết danh sách những thứ cần mang khi đi du lịch nước ngoài và giải thích vì sao.'
  },

  // ===================== DU LỊCH – CHỦ ĐỀ MỚI =====================
  {
    id: 'smalltalk', group: 'travel', icon: '💬', name: 'Trò chuyện với người nước ngoài', en: 'Chatting with Foreigners',
    vocab: [
      { en: 'first time', ipa: '/fɜːrst taɪm/', vi: 'lần đầu', level: 1 },
      { en: 'visit', ipa: '/ˈvɪzɪt/', vi: 'đến thăm', level: 1 },
      { en: 'stay', ipa: '/steɪ/', vi: 'ở lại', level: 1 },
      { en: 'trip', ipa: '/trɪp/', vi: 'chuyến đi', level: 1 },
      { en: 'travel', ipa: '/ˈtrævəl/', vi: 'đi du lịch', level: 1 },
      { en: 'language', ipa: '/ˈlæŋɡwɪdʒ/', vi: 'ngôn ngữ', level: 1 },
      { en: 'food', ipa: '/fuːd/', vi: 'đồ ăn', level: 1 },
      { en: 'like', ipa: '/laɪk/', vi: 'thích', level: 1 },
      { en: 'beautiful', ipa: '/ˈbjuːtɪfəl/', vi: 'đẹp', level: 1 },
      { en: 'family', ipa: '/ˈfæməli/', vi: 'gia đình', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'holiday', ipa: '/ˈhɑːlədeɪ/', vi: 'kỳ nghỉ', level: 2 },
      { en: 'abroad', ipa: '/əˈbrɔːd/', vi: 'ở nước ngoài', level: 2 },
      { en: 'culture', ipa: '/ˈkʌltʃər/', vi: 'văn hóa', level: 2 },
      { en: 'local', ipa: '/ˈloʊkəl/', vi: 'người địa phương; thuộc địa phương', level: 2 },
      { en: 'favorite', ipa: '/ˈfeɪvərɪt/', vi: 'yêu thích nhất', level: 2 },
      { en: 'recommend', ipa: '/ˌrekəˈmend/', vi: 'gợi ý, giới thiệu', level: 2 },
      { en: 'experience', ipa: '/ɪkˈspɪriəns/', vi: 'trải nghiệm', level: 2 },
      { en: 'plan', ipa: '/plæn/', vi: 'kế hoạch', level: 2 },
      { en: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', vi: 'thích thú, tận hưởng', level: 2 },
      { en: 'amazing', ipa: '/əˈmeɪzɪŋ/', vi: 'tuyệt vời', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'How long have you been here?', ipa: '/haʊ lɔːŋ hæv juː bɪn hɪr/', vi: 'Bạn đến đây bao lâu rồi?', level: 3 },
      { en: 'so far', ipa: '/soʊ fɑːr/', vi: 'cho đến giờ', level: 3 },
      { en: 'have a great time', ipa: '/hæv ə ɡreɪt taɪm/', vi: 'chơi thật vui', level: 3 },
      { en: 'get used to', ipa: '/ɡet juːst tuː/', vi: 'quen với', level: 3 },
      { en: 'feel at home', ipa: '/fiːl æt hoʊm/', vi: 'thấy thoải mái như ở nhà', level: 3 },
      { en: 'on business', ipa: '/ɑːn ˈbɪznəs/', vi: 'đi công tác', level: 3 },
      { en: 'backpacking', ipa: '/ˈbækpækɪŋ/', vi: 'du lịch bụi', level: 3 },
      { en: 'Enjoy your stay!', ipa: '/ɪnˈdʒɔɪ jʊr steɪ/', vi: 'Chúc bạn có kỳ nghỉ vui vẻ!', level: 3 },
      { en: 'Where are you headed?', ipa: '/wer ɑːr juː ˈhedɪd/', vi: 'Bạn định đi đâu tiếp?', level: 3 },
      { en: 'It was nice talking to you.', ipa: '/ɪt wʌz naɪs ˈtɔːkɪŋ tə juː/', vi: 'Rất vui được nói chuyện với bạn.', level: 3 }
    ],
    phrases: [
      { en: 'Is this your first time in Vietnam?', vi: 'Đây là lần đầu bạn đến Việt Nam à?' },
      { en: 'How long have you been here?', vi: 'Bạn đến đây bao lâu rồi?' },
      { en: "I've been here for three days.", vi: 'Tôi đến đây được ba ngày rồi.' },
      { en: 'How long are you staying?', vi: 'Bạn sẽ ở lại bao lâu?' },
      { en: 'Are you traveling alone?', vi: 'Bạn đi du lịch một mình à?' },
      { en: 'What do you think of Vietnamese food?', vi: 'Bạn thấy đồ ăn Việt Nam thế nào?' },
      { en: 'Where have you been so far?', vi: 'Cho đến giờ bạn đã đi những đâu rồi?' },
      { en: 'Where are you headed next?', vi: 'Tiếp theo bạn định đi đâu?' },
      { en: 'Are you here on business or on holiday?', vi: 'Bạn đến đây đi công tác hay đi nghỉ?' },
      { en: 'It was nice talking to you. Enjoy your stay!', vi: 'Rất vui được nói chuyện với bạn. Chúc bạn chơi vui!' }
    ],
    dialogue: [
      { s: 'You', en: 'Hi! Is this your first time in Vietnam?', vi: 'Chào bạn! Đây là lần đầu bạn đến Việt Nam à?' },
      { s: 'Emma', en: "Yes, it is. I'm from Canada.", vi: 'Đúng vậy. Mình đến từ Canada.' },
      { s: 'You', en: 'How long have you been here?', vi: 'Bạn đến đây bao lâu rồi?' },
      { s: 'Emma', en: 'About a week. I arrived in Hanoi last Monday.', vi: 'Khoảng một tuần. Mình đến Hà Nội hôm thứ Hai tuần trước.' },
      { s: 'You', en: 'What do you think of Vietnamese food?', vi: 'Bạn thấy đồ ăn Việt Nam thế nào?' },
      { s: 'Emma', en: 'I love it! Pho is my favorite.', vi: 'Mình rất thích! Phở là món mình thích nhất.' },
      { s: 'You', en: 'Where are you headed next?', vi: 'Tiếp theo bạn định đi đâu?' },
      { s: 'Emma', en: 'Hoi An, and then Ho Chi Minh City.', vi: 'Hội An, rồi sau đó là TP. Hồ Chí Minh.' },
      { s: 'You', en: 'Sounds great! Enjoy your stay!', vi: 'Nghe tuyệt quá! Chúc bạn chơi vui nhé!' }
    ],
    reading: {
      title: 'Meeting Emma',
      text: 'Last weekend, I met a tourist at a coffee shop in Hanoi. Her name was Emma, and she was from Canada. It was her first time in Vietnam. She had been here for a week, and she was traveling alone. She told me she loved the street food, especially pho and banh mi. We talked for an hour about culture, food and travel. Before she left, we took a photo together and promised to keep in touch.',
      vi: 'Cuối tuần trước, tôi gặp một du khách ở một quán cà phê tại Hà Nội. Cô ấy tên là Emma, đến từ Canada. Đó là lần đầu cô ấy đến Việt Nam. Cô ấy đã ở đây được một tuần và đi du lịch một mình. Cô ấy kể rằng mình rất thích đồ ăn đường phố, nhất là phở và bánh mì. Chúng tôi nói chuyện cả tiếng đồng hồ về văn hóa, ẩm thực và du lịch. Trước khi đi, chúng tôi chụp ảnh chung và hứa sẽ giữ liên lạc.',
      questions: [
        { q: 'Where did the writer meet Emma?', options: ['At a hotel', 'At a coffee shop', 'At the airport'], a: 1, qv: 'Tác giả gặp Emma ở đâu?', ov: ['Ở khách sạn', 'Ở quán cà phê', 'Ở sân bay'], h: [0] },
        { q: 'How long had Emma been in Vietnam?', options: ['A day', 'A week', 'A month'], a: 1, qv: 'Emma đã ở Việt Nam được bao lâu?', ov: ['Một ngày', 'Một tuần', 'Một tháng'], h: [3] },
        { q: 'What did they promise?', options: ['To keep in touch', 'To travel together', 'To cook pho'], a: 0, qv: 'Họ đã hứa với nhau điều gì?', ov: ['Giữ liên lạc', 'Đi du lịch cùng nhau', 'Nấu phở'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Bạn đến đây bao lâu rồi?', en: ['How long have you been here?'] },
      { vi: 'Đây là lần đầu bạn đến Việt Nam à?', en: ['Is this your first time in Vietnam?', 'Is it your first time in Vietnam?'] },
      { vi: 'Bạn sẽ ở lại bao lâu?', en: ['How long are you staying?', 'How long will you stay?', 'How long are you staying here?', 'How long will you stay here?'] },
      { vi: 'Chúc bạn có kỳ nghỉ vui vẻ!', en: ['Enjoy your stay!', 'Have a nice trip!', 'Have a great trip!', 'Have a nice holiday!', 'Enjoy your trip!'] }
    ],
    journal: 'Viết 3–5 câu hỏi bạn muốn hỏi một du khách nước ngoài, rồi tự trả lời như thể bạn là họ.'
  },
  {
    id: 'clarify', group: 'travel', icon: '🙋', name: 'Khi không hiểu – Nhờ nói lại', en: "When You Don't Understand",
    vocab: [
      { en: 'understand', ipa: '/ˌʌndərˈstænd/', vi: 'hiểu', level: 1 },
      { en: 'repeat', ipa: '/rɪˈpiːt/', vi: 'nhắc lại', level: 1 },
      { en: 'slowly', ipa: '/ˈsloʊli/', vi: 'chậm rãi', level: 1 },
      { en: 'again', ipa: '/əˈɡen/', vi: 'lại, lần nữa', level: 1 },
      { en: 'word', ipa: '/wɜːrd/', vi: 'từ', level: 1 },
      { en: 'mean', ipa: '/miːn/', vi: 'có nghĩa là', level: 1 },
      { en: 'speak', ipa: '/spiːk/', vi: 'nói', level: 1 },
      { en: 'English', ipa: '/ˈɪŋɡlɪʃ/', vi: 'tiếng Anh', level: 1 },
      { en: 'a little', ipa: '/ə ˈlɪtəl/', vi: 'một chút', level: 1 },
      { en: 'pardon', ipa: '/ˈpɑːrdən/', vi: 'xin lỗi, gì cơ? (nhờ nhắc lại)', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'spell', ipa: '/spel/', vi: 'đánh vần', level: 2 },
      { en: 'write down', ipa: '/raɪt daʊn/', vi: 'ghi ra, viết ra', level: 2 },
      { en: 'loud', ipa: '/laʊd/', vi: 'to (âm thanh)', level: 2 },
      { en: 'quiet', ipa: '/ˈkwaɪət/', vi: 'nhỏ, yên lặng', level: 2 },
      { en: 'sure', ipa: '/ʃʊr/', vi: 'chắc chắn', level: 2 },
      { en: 'question', ipa: '/ˈkwestʃən/', vi: 'câu hỏi', level: 2 },
      { en: 'answer', ipa: '/ˈænsər/', vi: 'câu trả lời', level: 2 },
      { en: 'example', ipa: '/ɪɡˈzæmpəl/', vi: 'ví dụ', level: 2 },
      { en: 'translate', ipa: '/trænzˈleɪt/', vi: 'dịch', level: 2 },
      { en: 'explain', ipa: '/ɪkˈspleɪn/', vi: 'giải thích', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'Could you say that again?', ipa: '/kʊd juː seɪ ðæt əˈɡen/', vi: 'Bạn nói lại lần nữa được không?', level: 3 },
      { en: "I didn't catch that.", ipa: '/aɪ ˈdɪdənt kætʃ ðæt/', vi: 'Tôi nghe không kịp.', level: 3 },
      { en: 'What do you mean?', ipa: '/wʌt duː juː miːn/', vi: 'Ý bạn là sao?', level: 3 },
      { en: 'Do you mean…?', ipa: '/duː juː miːn/', vi: 'Ý bạn là…?', level: 3 },
      { en: 'translation app', ipa: '/trænzˈleɪʃən æp/', vi: 'ứng dụng dịch', level: 3 },
      { en: 'point to', ipa: '/pɔɪnt tuː/', vi: 'chỉ vào', level: 3 },
      { en: 'in other words', ipa: '/ɪn ˈʌðər wɜːrdz/', vi: 'nói cách khác', level: 3 },
      { en: 'make sense', ipa: '/meɪk sens/', vi: 'hợp lý, dễ hiểu', level: 3 },
      { en: 'figure out', ipa: '/ˈfɪɡjər aʊt/', vi: 'hiểu ra, tìm ra', level: 3 },
      { en: 'body language', ipa: '/ˈbɑːdi ˌlæŋɡwɪdʒ/', vi: 'ngôn ngữ cơ thể', level: 3 }
    ],
    phrases: [
      { en: "Sorry, I don't understand.", vi: 'Xin lỗi, tôi không hiểu.' },
      { en: 'Could you speak a little more slowly?', vi: 'Bạn nói chậm hơn một chút được không?' },
      { en: 'Could you say that again, please?', vi: 'Bạn nói lại lần nữa được không?' },
      { en: "Sorry, I didn't catch that.", vi: 'Xin lỗi, tôi nghe không kịp.' },
      { en: 'What does this word mean?', vi: 'Từ này nghĩa là gì?' },
      { en: 'How do you spell that?', vi: 'Từ đó đánh vần thế nào?' },
      { en: 'Could you write it down for me?', vi: 'Bạn viết ra giúp tôi được không?' },
      { en: 'My English is not very good.', vi: 'Tiếng Anh của tôi không giỏi lắm.' },
      { en: 'Do you mean the train station?', vi: 'Ý bạn là nhà ga tàu hỏa à?' },
      { en: 'Can you show me on your phone?', vi: 'Bạn chỉ cho tôi trên điện thoại được không?' }
    ],
    dialogue: [
      { s: 'Mark', en: 'The airport bus leaves from Gate B at six fifteen.', vi: 'Xe buýt ra sân bay chạy từ cổng B lúc sáu giờ mười lăm.' },
      { s: 'You', en: "Sorry, I didn't catch that. Could you speak more slowly?", vi: 'Xin lỗi, tôi nghe không kịp. Bạn nói chậm hơn được không?' },
      { s: 'Mark', en: 'Of course. The bus leaves at six fifteen.', vi: 'Tất nhiên rồi. Xe buýt chạy lúc sáu giờ mười lăm.' },
      { s: 'You', en: 'Six fifteen. And where does it leave from?', vi: 'Sáu giờ mười lăm. Thế xe chạy từ đâu?' },
      { s: 'Mark', en: 'From Gate B.', vi: 'Từ cổng B.' },
      { s: 'You', en: 'Sorry, was that B or D?', vi: 'Xin lỗi, là B hay D vậy?' },
      { s: 'Mark', en: 'B, as in boy. Let me write it down for you.', vi: 'B, như trong chữ “boy”. Để tôi viết ra cho bạn.' },
      { s: 'You', en: 'Thank you so much!', vi: 'Cảm ơn bạn rất nhiều!' }
    ],
    reading: {
      title: "Don't be afraid to ask",
      text: "When you travel abroad, you will not understand everything. That is normal. Native speakers often talk fast, so don't be shy. Just say: \"Sorry, could you speak more slowly?\" or \"Could you say that again?\" Most people are happy to help. If you still don't understand, ask them to write it down, or use a translation app on your phone. Smiling and body language also help a lot. Remember, every conversation makes your English better.",
      vi: 'Khi đi du lịch nước ngoài, bạn sẽ không hiểu hết mọi thứ. Điều đó là bình thường. Người bản xứ thường nói nhanh, nên đừng ngại. Cứ nói: “Xin lỗi, bạn nói chậm hơn được không?” hoặc “Bạn nói lại được không?” Hầu hết mọi người đều sẵn lòng giúp. Nếu vẫn chưa hiểu, hãy nhờ họ viết ra, hoặc dùng ứng dụng dịch trên điện thoại. Mỉm cười và ngôn ngữ cơ thể cũng giúp ích rất nhiều. Hãy nhớ, mỗi cuộc trò chuyện đều giúp tiếng Anh của bạn tốt hơn.',
      questions: [
        { q: 'What should you do when people talk fast?', options: ['Walk away', 'Ask them to speak more slowly', 'Stop talking'], a: 1, qv: 'Khi người ta nói nhanh, bạn nên làm gì?', ov: ['Bỏ đi', 'Nhờ họ nói chậm hơn', 'Thôi không nói nữa'], h: [2, 3] },
        { q: "What can help if you still don't understand?", options: ['A translation app', 'A map', 'A taxi'], a: 0, qv: 'Nếu vẫn không hiểu thì cái gì có thể giúp bạn?', ov: ['Ứng dụng dịch', 'Bản đồ', 'Taxi'], h: [6] },
        { q: 'What makes your English better?', options: ['Watching TV', 'Every conversation', 'Sleeping more'], a: 1, qv: 'Điều gì giúp tiếng Anh của bạn tốt hơn?', ov: ['Xem TV', 'Mỗi cuộc trò chuyện', 'Ngủ nhiều hơn'], h: [8] }
      ]
    },
    writing: [
      { vi: 'Xin lỗi, tôi không hiểu.', en: ["Sorry, I don't understand.", "I'm sorry, I don't understand.", 'Sorry, I do not understand.'] },
      { vi: 'Bạn nói lại lần nữa được không?', en: ['Could you say that again?', 'Can you say that again?', 'Could you repeat that?', 'Can you repeat that?', 'Could you say it again?', 'Can you say it again?'] },
      { vi: 'Từ này nghĩa là gì?', en: ['What does this word mean?', 'What is the meaning of this word?'] },
      { vi: 'Từ đó đánh vần thế nào?', en: ['How do you spell that?', 'How do you spell it?', 'How do you spell that word?'] }
    ],
    journal: 'Kể lại một lần bạn không hiểu người nước ngoài nói gì. Lúc đó bạn đã làm gì? Lần sau bạn sẽ nói câu nào?'
  },
  {
    id: 'money', group: 'travel', icon: '💱', name: 'Đổi tiền & Thanh toán', en: 'Money & Payments',
    vocab: [
      { en: 'money', ipa: '/ˈmʌni/', vi: 'tiền', level: 1 },
      { en: 'dollar', ipa: '/ˈdɑːlər/', vi: 'đô la', level: 1 },
      { en: 'pay', ipa: '/peɪ/', vi: 'trả tiền', level: 1 },
      { en: 'card', ipa: '/kɑːrd/', vi: 'thẻ', level: 1 },
      { en: 'coin', ipa: '/kɔɪn/', vi: 'đồng xu', level: 1 },
      { en: 'bank', ipa: '/bæŋk/', vi: 'ngân hàng', level: 1 },
      { en: 'ATM', ipa: '/ˌeɪ tiː ˈem/', vi: 'cây rút tiền (ATM)', level: 1 },
      { en: 'cost', ipa: '/kɔːst/', vi: 'có giá, tốn', level: 1 },
      { en: 'total', ipa: '/ˈtoʊtəl/', vi: 'tổng cộng', level: 1 },
      { en: 'fee', ipa: '/fiː/', vi: 'phí', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'exchange rate', ipa: '/ɪksˈtʃeɪndʒ reɪt/', vi: 'tỷ giá', level: 2 },
      { en: 'currency', ipa: '/ˈkɜːrənsi/', vi: 'tiền tệ', level: 2 },
      { en: 'withdraw', ipa: '/wɪðˈdrɔː/', vi: 'rút (tiền)', level: 2 },
      { en: 'PIN', ipa: '/pɪn/', vi: 'mã PIN', level: 2 },
      { en: 'banknote', ipa: '/ˈbæŋknoʊt/', vi: 'tiền giấy', level: 2 },
      { en: 'account', ipa: '/əˈkaʊnt/', vi: 'tài khoản', level: 2 },
      { en: 'transfer', ipa: '/trænsˈfɜːr/', vi: 'chuyển khoản', level: 2 },
      { en: 'QR code', ipa: '/ˌkjuː ˈɑːr koʊd/', vi: 'mã QR', level: 2 },
      { en: 'commission', ipa: '/kəˈmɪʃən/', vi: 'phí hoa hồng, phí dịch vụ', level: 2 },
      { en: 'budget', ipa: '/ˈbʌdʒɪt/', vi: 'ngân sách', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'exchange money', ipa: '/ɪksˈtʃeɪndʒ ˈmʌni/', vi: 'đổi tiền', level: 3 },
      { en: 'small change', ipa: '/smɔːl tʃeɪndʒ/', vi: 'tiền lẻ', level: 3 },
      { en: 'break a bill', ipa: '/breɪk ə bɪl/', vi: 'đổi tờ tiền lớn ra tiền lẻ', level: 3 },
      { en: 'card declined', ipa: '/kɑːrd dɪˈklaɪnd/', vi: 'thẻ bị từ chối', level: 3 },
      { en: 'contactless payment', ipa: '/ˈkɑːntæktləs ˈpeɪmənt/', vi: 'thanh toán chạm (không tiếp xúc)', level: 3 },
      { en: 'overcharge', ipa: '/ˌoʊvərˈtʃɑːrdʒ/', vi: 'tính dư tiền', level: 3 },
      { en: 'cash only', ipa: '/kæʃ ˈoʊnli/', vi: 'chỉ nhận tiền mặt', level: 3 },
      { en: 'transaction fee', ipa: '/trænˈzækʃən fiː/', vi: 'phí giao dịch', level: 3 },
      { en: 'spend money on', ipa: '/spend ˈmʌni ɑːn/', vi: 'tiêu tiền vào', level: 3 },
      { en: 'save money', ipa: '/seɪv ˈmʌni/', vi: 'tiết kiệm tiền', level: 3 }
    ],
    phrases: [
      { en: 'Where can I exchange money?', vi: 'Tôi có thể đổi tiền ở đâu?' },
      { en: "What's the exchange rate today?", vi: 'Tỷ giá hôm nay là bao nhiêu?' },
      { en: 'Is there an ATM near here?', vi: 'Gần đây có cây ATM không?' },
      { en: "I'd like to change two hundred dollars.", vi: 'Tôi muốn đổi hai trăm đô.' },
      { en: 'Do you take cards?', vi: 'Ở đây có nhận thẻ không?' },
      { en: 'Can I pay by QR code?', vi: 'Tôi trả bằng mã QR được không?' },
      { en: 'Sorry, my card was declined.', vi: 'Xin lỗi, thẻ của tôi bị từ chối.' },
      { en: 'Do you have small change?', vi: 'Bạn có tiền lẻ không?' },
      { en: 'I think you overcharged me.', vi: 'Tôi nghĩ bạn tính dư tiền của tôi.' },
      { en: 'Is there a fee?', vi: 'Có mất phí không?' }
    ],
    dialogue: [
      { s: 'You', en: "Hi, I'd like to change some US dollars.", vi: 'Chào bạn, tôi muốn đổi một ít đô la Mỹ.' },
      { s: 'Clerk', en: 'Sure. How much would you like to change?', vi: 'Vâng. Anh/chị muốn đổi bao nhiêu?' },
      { s: 'You', en: "Two hundred dollars. What's the exchange rate today?", vi: 'Hai trăm đô. Tỷ giá hôm nay là bao nhiêu?' },
      { s: 'Clerk', en: "It's twenty-five thousand dong to one dollar.", vi: 'Một đô đổi được hai mươi lăm nghìn đồng.' },
      { s: 'You', en: 'Is there a fee?', vi: 'Có mất phí không?' },
      { s: 'Clerk', en: "No, there's no fee. Can I see your passport, please?", vi: 'Không mất phí. Cho tôi xem hộ chiếu được không?' },
      { s: 'You', en: 'Here you are. Could I have some small change, too?', vi: 'Đây ạ. Cho tôi xin thêm ít tiền lẻ được không?' },
      { s: 'Clerk', en: "Of course. Here's your money and your receipt.", vi: 'Tất nhiên. Tiền và biên lai của anh/chị đây.' }
    ],
    reading: {
      title: 'Paying in Vietnam',
      text: 'In Vietnam, the currency is the dong. Many visitors are surprised by the big numbers on the banknotes. A bowl of pho costs about fifty thousand dong. Cash is still very common, especially at markets and street food stalls. However, many shops and cafes now accept cards and QR codes. You can find ATMs in every city, but some charge a fee. It is a good idea to carry small change for taxis and tips.',
      vi: 'Ở Việt Nam, đơn vị tiền tệ là đồng. Nhiều du khách ngạc nhiên vì những con số lớn trên tờ tiền. Một tô phở giá khoảng năm mươi nghìn đồng. Tiền mặt vẫn rất phổ biến, nhất là ở chợ và quán ăn đường phố. Tuy nhiên, giờ nhiều cửa hàng và quán cà phê đã nhận thẻ và mã QR. Ở thành phố nào cũng có cây ATM, nhưng một số cây có thu phí. Nên mang theo tiền lẻ để trả taxi và tiền boa.',
      questions: [
        { q: 'What is the currency of Vietnam?', options: ['The dollar', 'The dong', 'The baht'], a: 1, qv: 'Tiền của Việt Nam là gì?', ov: ['Đô la', 'Đồng', 'Baht (tiền Thái)'], h: [0] },
        { q: 'Where is cash very common?', options: ['At markets and street food stalls', 'At banks', 'At hotels'], a: 0, qv: 'Tiền mặt được dùng nhiều ở đâu?', ov: ['Ở chợ và quán ăn đường phố', 'Ở ngân hàng', 'Ở khách sạn'], h: [3] },
        { q: 'Why should you carry small change?', options: ['For taxis and tips', 'For the ATM', 'For the passport'], a: 0, qv: 'Vì sao bạn nên mang theo tiền lẻ?', ov: ['Để đi taxi và tiền tip', 'Để dùng ở cây ATM', 'Để làm hộ chiếu'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Tôi có thể đổi tiền ở đâu?', en: ['Where can I exchange money?', 'Where can I change money?'] },
      { vi: 'Gần đây có cây ATM không?', en: ['Is there an ATM near here?', 'Is there an ATM nearby?', 'Is there an ATM around here?'] },
      { vi: 'Ở đây có nhận thẻ không?', en: ['Do you take cards?', 'Do you accept cards?', 'Can I pay by card?', 'Do you take card?'] },
      { vi: 'Tỷ giá hôm nay là bao nhiêu?', en: ["What's the exchange rate today?", "What's today's exchange rate?"] }
    ],
    journal: 'Lên ngân sách cho một chuyến du lịch 3 ngày: bạn sẽ tiêu bao nhiêu tiền cho khách sạn, ăn uống và đi lại?'
  },
  {
    id: 'phone', group: 'travel', icon: '📱', name: 'Điện thoại, SIM & Wi-Fi', en: 'Phone, SIM & Wi-Fi',
    vocab: [
      { en: 'phone', ipa: '/foʊn/', vi: 'điện thoại', level: 1 },
      { en: 'call', ipa: '/kɔːl/', vi: 'gọi điện; cuộc gọi', level: 1 },
      { en: 'message', ipa: '/ˈmesɪdʒ/', vi: 'tin nhắn', level: 1 },
      { en: 'Wi-Fi', ipa: '/ˈwaɪ faɪ/', vi: 'mạng Wi-Fi', level: 1 },
      { en: 'password', ipa: '/ˈpæswɜːrd/', vi: 'mật khẩu', level: 1 },
      { en: 'battery', ipa: '/ˈbætəri/', vi: 'pin', level: 1 },
      { en: 'charger', ipa: '/ˈtʃɑːrdʒər/', vi: 'cục sạc', level: 1 },
      { en: 'SIM card', ipa: '/ˈsɪm kɑːrd/', vi: 'thẻ SIM', level: 1 },
      { en: 'internet', ipa: '/ˈɪntərnet/', vi: 'mạng internet', level: 1 },
      { en: 'app', ipa: '/æp/', vi: 'ứng dụng', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'data', ipa: '/ˈdeɪtə/', vi: 'dữ liệu di động (3G/4G)', level: 2 },
      { en: 'signal', ipa: '/ˈsɪɡnəl/', vi: 'sóng (điện thoại)', level: 2 },
      { en: 'plug', ipa: '/plʌɡ/', vi: 'phích cắm', level: 2 },
      { en: 'outlet', ipa: '/ˈaʊtlet/', vi: 'ổ điện', level: 2 },
      { en: 'adapter', ipa: '/əˈdæptər/', vi: 'đầu chuyển (ổ cắm)', level: 2 },
      { en: 'phone number', ipa: '/ˈfoʊn ˌnʌmbər/', vi: 'số điện thoại', level: 2 },
      { en: 'email', ipa: '/ˈiːmeɪl/', vi: 'thư điện tử', level: 2 },
      { en: 'screen', ipa: '/skriːn/', vi: 'màn hình', level: 2 },
      { en: 'connect', ipa: '/kəˈnekt/', vi: 'kết nối', level: 2 },
      { en: 'download', ipa: '/ˈdaʊnloʊd/', vi: 'tải xuống', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'top up', ipa: '/tɑːp ʌp/', vi: 'nạp tiền (điện thoại)', level: 3 },
      { en: 'power bank', ipa: '/ˈpaʊər bæŋk/', vi: 'sạc dự phòng', level: 3 },
      { en: 'unlimited data', ipa: '/ʌnˈlɪmɪtɪd ˈdeɪtə/', vi: 'dữ liệu không giới hạn', level: 3 },
      { en: 'call back', ipa: '/kɔːl bæk/', vi: 'gọi lại', level: 3 },
      { en: 'hang up', ipa: '/hæŋ ʌp/', vi: 'cúp máy', level: 3 },
      { en: 'pick up the phone', ipa: '/pɪk ʌp ðə foʊn/', vi: 'nghe máy', level: 3 },
      { en: 'the line is busy', ipa: '/ðə laɪn ɪz ˈbɪzi/', vi: 'máy đang bận', level: 3 },
      { en: 'dead battery', ipa: '/ded ˈbætəri/', vi: 'hết sạch pin', level: 3 },
      { en: 'video call', ipa: '/ˈvɪdioʊ kɔːl/', vi: 'cuộc gọi video', level: 3 },
      { en: 'roaming', ipa: '/ˈroʊmɪŋ/', vi: 'chuyển vùng quốc tế', level: 3 }
    ],
    phrases: [
      { en: 'Where can I buy a SIM card?', vi: 'Tôi mua thẻ SIM ở đâu?' },
      { en: "I'd like a SIM card with unlimited data.", vi: 'Tôi muốn một thẻ SIM có data không giới hạn.' },
      { en: 'Can I charge my phone here?', vi: 'Tôi sạc điện thoại ở đây được không?' },
      { en: 'My phone battery is dead.', vi: 'Điện thoại của tôi hết pin rồi.' },
      { en: 'Do you have a power bank?', vi: 'Bạn có sạc dự phòng không?' },
      { en: "The Wi-Fi isn't working.", vi: 'Wi-Fi không vào được.' },
      { en: 'Can I have your phone number?', vi: 'Cho tôi xin số điện thoại của bạn được không?' },
      { en: "I'll call you back later.", vi: 'Tôi sẽ gọi lại cho bạn sau.' },
      { en: "There's no signal here.", vi: 'Ở đây không có sóng.' },
      { en: 'Do you have an adapter for this plug?', vi: 'Bạn có đầu chuyển cho phích cắm này không?' }
    ],
    dialogue: [
      { s: 'You', en: "Hi, I'd like to buy a SIM card.", vi: 'Chào bạn, tôi muốn mua một thẻ SIM.' },
      { s: 'Seller', en: 'Sure. Do you need data?', vi: 'Vâng. Anh/chị có cần data không?' },
      { s: 'You', en: 'Yes, I need data for maps and messages.', vi: 'Có, tôi cần data để xem bản đồ và nhắn tin.' },
      { s: 'Seller', en: 'This one has unlimited data for thirty days.', vi: 'Gói này có data không giới hạn trong ba mươi ngày.' },
      { s: 'You', en: 'How much is it?', vi: 'Giá bao nhiêu?' },
      { s: 'Seller', en: 'Two hundred thousand dong. Can I see your passport?', vi: 'Hai trăm nghìn đồng. Cho tôi xem hộ chiếu nhé?' },
      { s: 'You', en: 'Here you are. Can you help me set it up?', vi: 'Đây ạ. Bạn cài đặt giúp tôi được không?' },
      { s: 'Seller', en: 'Of course. Just a minute.', vi: 'Tất nhiên. Chờ một chút nhé.' }
    ],
    reading: {
      title: 'Staying connected',
      text: 'When I travel, the first thing I do is buy a local SIM card. It is cheap and easy. At the airport, there are many small shops that sell tourist SIM cards. You just need your passport. With mobile data, I can use maps, book taxis and translate signs. Most hotels and cafes also have free Wi-Fi, so I just ask for the password. I always carry a power bank, because my phone battery dies quickly when I use maps all day.',
      vi: 'Khi đi du lịch, việc đầu tiên tôi làm là mua một thẻ SIM địa phương. Vừa rẻ vừa dễ. Ở sân bay có nhiều quầy nhỏ bán SIM du lịch. Bạn chỉ cần hộ chiếu. Có data di động, tôi có thể dùng bản đồ, đặt taxi và dịch biển hiệu. Hầu hết khách sạn và quán cà phê cũng có Wi-Fi miễn phí, nên tôi chỉ cần hỏi mật khẩu. Tôi luôn mang theo sạc dự phòng, vì điện thoại hết pin rất nhanh khi tôi dùng bản đồ cả ngày.',
      questions: [
        { q: 'What do you need to buy a SIM card?', options: ['Your passport', 'A credit card', 'A photo'], a: 0, qv: 'Bạn cần gì để mua SIM điện thoại?', ov: ['Hộ chiếu của bạn', 'Thẻ tín dụng', 'Một tấm ảnh'], h: [2, 3] },
        { q: 'What does the writer use mobile data for?', options: ['Watching movies', 'Maps, taxis and translation', 'Playing games'], a: 1, qv: 'Tác giả dùng dữ liệu di động (4G) để làm gì?', ov: ['Xem phim', 'Xem bản đồ, gọi taxi và dịch', 'Chơi game'], h: [4] },
        { q: 'Why does the writer carry a power bank?', options: ['The battery dies quickly', 'Hotels have no Wi-Fi', 'It is cheap'], a: 0, qv: 'Vì sao tác giả mang theo sạc dự phòng?', ov: ['Pin điện thoại nhanh hết', 'Khách sạn không có Wi-Fi', 'Vì nó rẻ'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Tôi mua thẻ SIM ở đâu?', en: ['Where can I buy a SIM card?', 'Where can I buy a SIM?'] },
      { vi: 'Mật khẩu Wi-Fi là gì?', en: ["What's the Wi-Fi password?", 'What is the Wi-Fi password?'] },
      { vi: 'Điện thoại của tôi hết pin rồi.', en: ['My phone battery is dead.', 'My phone is dead.', 'My battery is dead.', 'My phone is out of battery.'] },
      { vi: 'Tôi sẽ gọi lại cho bạn sau.', en: ["I'll call you back later.", "I'll call you later.", "I'll call you back."] }
    ],
    journal: 'Bạn dùng điện thoại thế nào khi đi du lịch? Ứng dụng nào hữu ích nhất với bạn và vì sao?'
  },
  {
    id: 'weather', group: 'travel', icon: '⛅', name: 'Thời tiết & Mùa', en: 'Weather & Seasons',
    vocab: [
      { en: 'weather', ipa: '/ˈweðər/', vi: 'thời tiết', level: 1 },
      { en: 'hot', ipa: '/hɑːt/', vi: 'nóng', level: 1 },
      { en: 'cold', ipa: '/koʊld/', vi: 'lạnh', level: 1 },
      { en: 'warm', ipa: '/wɔːrm/', vi: 'ấm áp', level: 1 },
      { en: 'rain', ipa: '/reɪn/', vi: 'mưa; trời mưa', level: 1 },
      { en: 'sunny', ipa: '/ˈsʌni/', vi: 'có nắng', level: 1 },
      { en: 'windy', ipa: '/ˈwɪndi/', vi: 'có gió', level: 1 },
      { en: 'cloudy', ipa: '/ˈklaʊdi/', vi: 'nhiều mây', level: 1 },
      { en: 'umbrella', ipa: '/ʌmˈbrelə/', vi: 'cái ô', level: 1 },
      { en: 'season', ipa: '/ˈsiːzən/', vi: 'mùa', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'humid', ipa: '/ˈhjuːmɪd/', vi: 'ẩm, oi', level: 2 },
      { en: 'storm', ipa: '/stɔːrm/', vi: 'cơn bão, dông', level: 2 },
      { en: 'temperature', ipa: '/ˈtemprətʃər/', vi: 'nhiệt độ', level: 2 },
      { en: 'degree', ipa: '/dɪˈɡriː/', vi: 'độ', level: 2 },
      { en: 'forecast', ipa: '/ˈfɔːrkæst/', vi: 'dự báo', level: 2 },
      { en: 'raincoat', ipa: '/ˈreɪnkoʊt/', vi: 'áo mưa', level: 2 },
      { en: 'sunscreen', ipa: '/ˈsʌnskriːn/', vi: 'kem chống nắng', level: 2 },
      { en: 'summer', ipa: '/ˈsʌmər/', vi: 'mùa hè', level: 2 },
      { en: 'winter', ipa: '/ˈwɪntər/', vi: 'mùa đông', level: 2 },
      { en: 'foggy', ipa: '/ˈfɑːɡi/', vi: 'có sương mù', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'rainy season', ipa: '/ˈreɪni ˌsiːzən/', vi: 'mùa mưa', level: 3 },
      { en: 'dry season', ipa: '/ˈdraɪ ˌsiːzən/', vi: 'mùa khô', level: 3 },
      { en: 'pouring rain', ipa: '/ˈpɔːrɪŋ reɪn/', vi: 'mưa như trút nước', level: 3 },
      { en: 'get sunburned', ipa: '/ɡet ˈsʌnbɜːrnd/', vi: 'bị cháy nắng', level: 3 },
      { en: 'cool down', ipa: '/kuːl daʊn/', vi: 'mát dần, hạ nhiệt', level: 3 },
      { en: 'heat wave', ipa: '/ˈhiːt weɪv/', vi: 'đợt nắng nóng', level: 3 },
      { en: 'clear up', ipa: '/klɪr ʌp/', vi: '(trời) tạnh, quang đãng', level: 3 },
      { en: 'freezing', ipa: '/ˈfriːzɪŋ/', vi: 'lạnh cóng', level: 3 },
      { en: 'typhoon', ipa: '/taɪˈfuːn/', vi: 'bão nhiệt đới', level: 3 },
      { en: 'boiling hot', ipa: '/ˈbɔɪlɪŋ hɑːt/', vi: 'nóng như thiêu', level: 3 }
    ],
    phrases: [
      { en: "What's the weather like today?", vi: 'Hôm nay thời tiết thế nào?' },
      { en: "It's really hot and humid.", vi: 'Trời rất nóng và oi.' },
      { en: 'Is it going to rain tomorrow?', vi: 'Ngày mai trời có mưa không?' },
      { en: "What's the best time to visit Sapa?", vi: 'Thời điểm nào đẹp nhất để đi Sa Pa?' },
      { en: "Don't forget your umbrella.", vi: 'Đừng quên mang ô nhé.' },
      { en: "It's freezing in the mountains at night.", vi: 'Ban đêm trên núi lạnh cóng.' },
      { en: 'The boat tour was canceled because of the storm.', vi: 'Tour thuyền bị hủy vì bão.' },
      { en: 'I hope it clears up this afternoon.', vi: 'Mong là chiều nay trời tạnh.' },
      { en: "Wear sunscreen, or you'll get sunburned.", vi: 'Bôi kem chống nắng đi, không là bị cháy nắng đấy.' }
    ],
    dialogue: [
      { s: 'You', en: "What's the weather like in Da Lat this week?", vi: 'Tuần này thời tiết Đà Lạt thế nào?' },
      { s: 'Guide', en: "It's cool and sunny during the day.", vi: 'Ban ngày trời mát và có nắng.' },
      { s: 'You', en: 'And at night?', vi: 'Còn ban đêm thì sao?' },
      { s: 'Guide', en: 'It can be quite cold, about twelve degrees. Bring a jacket.', vi: 'Có thể khá lạnh, khoảng mười hai độ. Mang theo áo khoác nhé.' },
      { s: 'You', en: 'Is it going to rain?', vi: 'Trời có mưa không?' },
      { s: 'Guide', en: 'The forecast says it might rain on Thursday afternoon.', vi: 'Dự báo nói chiều thứ Năm có thể mưa.' },
      { s: 'You', en: "OK, I'll take an umbrella too. Thanks!", vi: 'Vậy tôi sẽ mang thêm ô. Cảm ơn bạn!' },
      { s: 'Guide', en: "You're welcome. Have a great trip!", vi: 'Không có gì. Chúc bạn chuyến đi vui vẻ!' }
    ],
    reading: {
      title: 'When to visit Vietnam',
      text: 'Vietnam is a long country, so the weather is different in each region. In the north, winter is cool and sometimes cold, while summer is hot and humid. The center has a rainy season from September to December, and there can be typhoons. In the south, it is warm all year, with a dry season from December to April. So, before you pack, always check the forecast for the place you are visiting.',
      vi: 'Việt Nam là một đất nước trải dài, nên mỗi miền có thời tiết khác nhau. Ở miền Bắc, mùa đông mát và đôi khi lạnh, còn mùa hè thì nóng và oi. Miền Trung có mùa mưa từ tháng Chín đến tháng Mười Hai, và có thể có bão. Ở miền Nam, trời ấm quanh năm, mùa khô từ tháng Mười Hai đến tháng Tư. Vì vậy, trước khi xếp hành lý, hãy luôn xem dự báo thời tiết của nơi bạn sắp đến.',
      questions: [
        { q: 'What is summer like in the north?', options: ['Cool and dry', 'Hot and humid', 'Cold and windy'], a: 1, qv: 'Mùa hè ở miền Bắc thế nào?', ov: ['Mát và khô', 'Nóng và ẩm', 'Lạnh và nhiều gió'], h: [1] },
        { q: 'When is the rainy season in the center?', options: ['September to December', 'December to April', 'June to August'], a: 0, qv: 'Mùa mưa ở miền Trung vào lúc nào?', ov: ['Từ tháng Chín đến tháng Mười Hai', 'Từ tháng Mười Hai đến tháng Tư', 'Từ tháng Sáu đến tháng Tám'], h: [2] },
        { q: 'What should you do before you pack?', options: ['Buy an umbrella', 'Check the forecast', 'Book a tour'], a: 1, qv: 'Trước khi soạn hành lý, bạn nên làm gì?', ov: ['Mua ô (dù)', 'Xem dự báo thời tiết', 'Đặt tour'], h: [4] }
      ]
    },
    writing: [
      { vi: 'Hôm nay thời tiết thế nào?', en: ["What's the weather like today?", "How's the weather today?"] },
      { vi: 'Ngày mai trời có mưa không?', en: ['Is it going to rain tomorrow?', 'Will it rain tomorrow?'] },
      { vi: 'Trời rất nóng.', en: ["It's very hot.", "It's really hot.", "It's so hot."] },
      { vi: 'Đừng quên mang ô nhé.', en: ["Don't forget your umbrella.", "Don't forget to bring an umbrella.", "Don't forget to bring your umbrella.", "Don't forget to take an umbrella."] }
    ],
    journal: 'Mô tả thời tiết ở quê bạn theo từng mùa, và khuyên du khách nên đến vào lúc nào.'
  },

  // ===================== NỀN TẢNG – CHỦ ĐỀ MỚI =====================
  {
    id: 'family', group: 'basic', icon: '👨‍👩‍👧', name: 'Gia đình', en: 'Family',
    vocab: [
      { en: 'father', ipa: '/ˈfɑːðər/', vi: 'bố', level: 1 },
      { en: 'mother', ipa: '/ˈmʌðər/', vi: 'mẹ', level: 1 },
      { en: 'brother', ipa: '/ˈbrʌðər/', vi: 'anh trai, em trai', level: 1 },
      { en: 'sister', ipa: '/ˈsɪstər/', vi: 'chị gái, em gái', level: 1 },
      { en: 'son', ipa: '/sʌn/', vi: 'con trai', level: 1 },
      { en: 'daughter', ipa: '/ˈdɔːtər/', vi: 'con gái', level: 1 },
      { en: 'husband', ipa: '/ˈhʌzbənd/', vi: 'chồng', level: 1 },
      { en: 'wife', ipa: '/waɪf/', vi: 'vợ', level: 1 },
      { en: 'child', ipa: '/tʃaɪld/', vi: 'đứa trẻ, đứa con', level: 1 },
      { en: 'parents', ipa: '/ˈperənts/', vi: 'bố mẹ', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'grandmother', ipa: '/ˈɡrænmʌðər/', vi: 'bà', level: 2 },
      { en: 'grandfather', ipa: '/ˈɡrænfɑːðər/', vi: 'ông', level: 2 },
      { en: 'uncle', ipa: '/ˈʌŋkəl/', vi: 'chú, bác, cậu', level: 2 },
      { en: 'aunt', ipa: '/ænt/', vi: 'cô, dì, bác gái', level: 2 },
      { en: 'cousin', ipa: '/ˈkʌzən/', vi: 'anh chị em họ', level: 2 },
      { en: 'baby', ipa: '/ˈbeɪbi/', vi: 'em bé', level: 2 },
      { en: 'older', ipa: '/ˈoʊldər/', vi: 'lớn tuổi hơn', level: 2 },
      { en: 'younger', ipa: '/ˈjʌŋɡər/', vi: 'nhỏ tuổi hơn', level: 2 },
      { en: 'only child', ipa: '/ˈoʊnli tʃaɪld/', vi: 'con một', level: 2 },
      { en: 'relatives', ipa: '/ˈrelətɪvz/', vi: 'họ hàng', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'take after', ipa: '/teɪk ˈæftər/', vi: 'giống (bố, mẹ…)', level: 3 },
      { en: 'look after', ipa: '/lʊk ˈæftər/', vi: 'chăm sóc, trông nom', level: 3 },
      { en: 'bring up', ipa: '/brɪŋ ʌp/', vi: 'nuôi nấng', level: 3 },
      { en: 'get along with', ipa: '/ɡet əˈlɔːŋ wɪð/', vi: 'hòa hợp với', level: 3 },
      { en: 'get married', ipa: '/ɡet ˈmærid/', vi: 'kết hôn', level: 3 },
      { en: 'in-laws', ipa: '/ˈɪn lɔːz/', vi: 'gia đình bên chồng / bên vợ', level: 3 },
      { en: 'extended family', ipa: '/ɪkˈstendɪd ˈfæməli/', vi: 'đại gia đình', level: 3 },
      { en: 'close to', ipa: '/kloʊs tuː/', vi: 'thân thiết với', level: 3 },
      { en: 'family reunion', ipa: '/ˈfæməli riˈjuːnjən/', vi: 'buổi họp mặt gia đình', level: 3 },
      { en: 'raise a family', ipa: '/reɪz ə ˈfæməli/', vi: 'lập gia đình và nuôi con', level: 3 }
    ],
    phrases: [
      { en: 'How many people are there in your family?', vi: 'Gia đình bạn có mấy người?' },
      { en: 'There are four people in my family.', vi: 'Gia đình tôi có bốn người.' },
      { en: 'I have one brother and two sisters.', vi: 'Tôi có một anh (em) trai và hai chị (em) gái.' },
      { en: 'Do you have any children?', vi: 'Bạn có con chưa?' },
      { en: 'I have a son and a daughter.', vi: 'Tôi có một con trai và một con gái.' },
      { en: 'My parents live in Hue.', vi: 'Bố mẹ tôi sống ở Huế.' },
      { en: "I'm an only child.", vi: 'Tôi là con một.' },
      { en: 'I take after my mother.', vi: 'Tôi giống mẹ.' },
      { en: 'I get along well with my sister.', vi: 'Tôi rất hợp với chị (em) gái tôi.' },
      { en: 'My grandmother looks after my kids.', vi: 'Bà tôi trông các con tôi.' }
    ],
    dialogue: [
      { s: 'Anna', en: 'Is this a photo of your family?', vi: 'Đây là ảnh gia đình bạn à?' },
      { s: 'You', en: 'Yes. This is my husband, and these are our kids.', vi: 'Đúng rồi. Đây là chồng tôi, còn đây là các con chúng tôi.' },
      { s: 'Anna', en: 'How old are they?', vi: 'Các cháu bao nhiêu tuổi?' },
      { s: 'You', en: 'My son is eight and my daughter is five.', vi: 'Con trai tôi tám tuổi, con gái năm tuổi.' },
      { s: 'Anna', en: "They're so cute! Who's this?", vi: 'Dễ thương quá! Còn đây là ai?' },
      { s: 'You', en: "That's my mother. She lives with us.", vi: 'Đó là mẹ tôi. Bà sống cùng chúng tôi.' },
      { s: 'Anna', en: 'You look just like her!', vi: 'Bạn trông giống bà y hệt!' },
      { s: 'You', en: 'Yes, everyone says I take after my mother.', vi: 'Ừ, ai cũng bảo tôi giống mẹ.' }
    ],
    reading: {
      title: 'My family',
      text: "There are five people in my family: my husband, our two children, my mother and me. We live in a small house in Hue. My husband is a teacher, and I work in a bank. Our son, Minh, is ten years old. He loves football. Our daughter, Mai, is six, and she likes drawing. My mother looks after the kids when we are at work. Every Sunday, we have lunch with my brother's family. I love my big, noisy family!",
      vi: 'Gia đình tôi có năm người: chồng tôi, hai con, mẹ tôi và tôi. Chúng tôi sống trong một ngôi nhà nhỏ ở Huế. Chồng tôi là giáo viên, còn tôi làm ở ngân hàng. Con trai chúng tôi, Minh, mười tuổi. Cháu rất mê bóng đá. Con gái chúng tôi, Mai, sáu tuổi và thích vẽ. Mẹ tôi trông các cháu khi chúng tôi đi làm. Chủ nhật nào chúng tôi cũng ăn trưa với gia đình anh trai tôi. Tôi yêu đại gia đình đông vui, ồn ào của mình!',
      questions: [
        { q: 'How many people are there in the family?', options: ['Four', 'Five', 'Six'], a: 1, qv: 'Gia đình có mấy người?', ov: ['Bốn', 'Năm', 'Sáu'], h: [0] },
        { q: 'What does the husband do?', options: ['He is a teacher', 'He works in a bank', 'He is a doctor'], a: 0, qv: 'Người chồng làm nghề gì?', ov: ['Anh ấy là giáo viên', 'Anh ấy làm ở ngân hàng', 'Anh ấy là bác sĩ'], h: [2] },
        { q: 'Who looks after the kids?', options: ['Her brother', 'Her mother', 'A neighbor'], a: 1, qv: 'Ai trông bọn trẻ?', ov: ['Anh trai cô ấy', 'Mẹ cô ấy', 'Một người hàng xóm'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Gia đình bạn có mấy người?', en: ['How many people are there in your family?', 'How many people are in your family?'] },
      { vi: 'Tôi có một anh trai.', en: ['I have a brother.', 'I have one brother.', 'I have an older brother.', 'I have one older brother.'] },
      { vi: 'Bố mẹ tôi sống ở Huế.', en: ['My parents live in Hue.'] },
      { vi: 'Bạn có con chưa?', en: ['Do you have any children?', 'Do you have children?', 'Do you have any kids?', 'Do you have kids?'] }
    ],
    journal: 'Giới thiệu gia đình bạn: có mấy người, mỗi người làm gì, bạn thân với ai nhất.'
  },
  {
    id: 'fooddrink', group: 'basic', icon: '🍲', name: 'Đồ ăn & Đồ uống', en: 'Food & Drinks',
    vocab: [
      { en: 'rice', ipa: '/raɪs/', vi: 'cơm, gạo', level: 1 },
      { en: 'bread', ipa: '/bred/', vi: 'bánh mì', level: 1 },
      { en: 'egg', ipa: '/eɡ/', vi: 'quả trứng', level: 1 },
      { en: 'chicken', ipa: '/ˈtʃɪkɪn/', vi: 'thịt gà', level: 1 },
      { en: 'beef', ipa: '/biːf/', vi: 'thịt bò', level: 1 },
      { en: 'pork', ipa: '/pɔːrk/', vi: 'thịt lợn', level: 1 },
      { en: 'fish', ipa: '/fɪʃ/', vi: 'cá', level: 1 },
      { en: 'vegetables', ipa: '/ˈvedʒtəbəlz/', vi: 'rau', level: 1 },
      { en: 'fruit', ipa: '/fruːt/', vi: 'trái cây', level: 1 },
      { en: 'water', ipa: '/ˈwɔːtər/', vi: 'nước', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'noodles', ipa: '/ˈnuːdəlz/', vi: 'mì, bún, phở', level: 2 },
      { en: 'soup', ipa: '/suːp/', vi: 'canh, súp', level: 2 },
      { en: 'seafood', ipa: '/ˈsiːfuːd/', vi: 'hải sản', level: 2 },
      { en: 'tea', ipa: '/tiː/', vi: 'trà', level: 2 },
      { en: 'coffee', ipa: '/ˈkɔːfi/', vi: 'cà phê', level: 2 },
      { en: 'milk', ipa: '/mɪlk/', vi: 'sữa', level: 2 },
      { en: 'juice', ipa: '/dʒuːs/', vi: 'nước ép', level: 2 },
      { en: 'sugar', ipa: '/ˈʃʊɡər/', vi: 'đường', level: 2 },
      { en: 'ice', ipa: '/aɪs/', vi: 'đá (lạnh)', level: 2 },
      { en: 'hungry', ipa: '/ˈhʌŋɡri/', vi: 'đói', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'street food', ipa: '/ˈstriːt fuːd/', vi: 'đồ ăn đường phố', level: 3 },
      { en: 'stir-fried', ipa: '/ˈstɜːr fraɪd/', vi: 'xào', level: 3 },
      { en: 'grilled', ipa: '/ɡrɪld/', vi: 'nướng', level: 3 },
      { en: 'steamed', ipa: '/stiːmd/', vi: 'hấp', level: 3 },
      { en: 'deep-fried', ipa: '/ˌdiːp ˈfraɪd/', vi: 'chiên giòn', level: 3 },
      { en: 'less sugar', ipa: '/les ˈʃʊɡər/', vi: 'ít đường', level: 3 },
      { en: 'no ice', ipa: '/noʊ aɪs/', vi: 'không đá', level: 3 },
      { en: 'have a sweet tooth', ipa: '/hæv ə swiːt tuːθ/', vi: 'hảo ngọt, thích đồ ngọt', level: 3 },
      { en: "I'm starving", ipa: '/aɪm ˈstɑːrvɪŋ/', vi: 'tôi đói lả', level: 3 },
      { en: "I'm full", ipa: '/aɪm fʊl/', vi: 'tôi no rồi', level: 3 }
    ],
    phrases: [
      { en: "I'm hungry. Let's eat!", vi: 'Tôi đói rồi. Đi ăn thôi!' },
      { en: 'What do you usually have for breakfast?', vi: 'Bạn thường ăn sáng món gì?' },
      { en: 'I usually have bread and eggs.', vi: 'Tôi thường ăn bánh mì và trứng.' },
      { en: "I don't eat beef.", vi: 'Tôi không ăn thịt bò.' },
      { en: 'Can I have an iced coffee, please?', vi: 'Cho tôi một ly cà phê đá.' },
      { en: 'Less sugar, please.', vi: 'Cho tôi ít đường.' },
      { en: "I'd like grilled fish with rice.", vi: 'Tôi muốn cá nướng với cơm.' },
      { en: 'I love Vietnamese street food.', vi: 'Tôi rất thích đồ ăn đường phố Việt Nam.' },
      { en: "No more, thanks. I'm full.", vi: 'Thôi, cảm ơn. Tôi no rồi.' },
      { en: 'I have a sweet tooth.', vi: 'Tôi là người hảo ngọt.' }
    ],
    dialogue: [
      { s: 'Seller', en: 'Hi! What would you like?', vi: 'Chào bạn! Bạn muốn dùng gì?' },
      { s: 'You', en: 'Can I have an iced coffee with milk, please?', vi: 'Cho tôi một ly cà phê sữa đá.' },
      { s: 'Seller', en: 'Sure. Anything to eat?', vi: 'Vâng. Bạn có ăn gì không?' },
      { s: 'You', en: 'Yes, a chicken sandwich.', vi: 'Có, một bánh mì kẹp thịt gà.' },
      { s: 'Seller', en: 'Do you want it spicy?', vi: 'Bạn có muốn cay không?' },
      { s: 'You', en: 'Just a little, please. And less sugar in the coffee.', vi: 'Cay một chút thôi. Và cho cà phê ít đường nhé.' },
      { s: 'Seller', en: "No problem. That's sixty thousand dong.", vi: 'Không vấn đề gì. Tổng cộng sáu mươi nghìn đồng.' },
      { s: 'You', en: 'Here you are. Thank you!', vi: 'Gửi bạn. Cảm ơn nhé!' }
    ],
    reading: {
      title: 'What I eat in a day',
      text: 'I usually have breakfast at seven. I like bread with eggs and a cup of coffee with milk. For lunch, I eat rice with fish or chicken and some vegetables. In the afternoon, I sometimes have fruit or a glass of juice. Dinner is my favorite meal, because I eat with my family. My mother often cooks soup and grilled pork. I try to drink a lot of water and eat less sugar.',
      vi: 'Tôi thường ăn sáng lúc bảy giờ. Tôi thích bánh mì với trứng và một ly cà phê sữa. Bữa trưa, tôi ăn cơm với cá hoặc gà và ít rau. Buổi chiều, thỉnh thoảng tôi ăn trái cây hoặc uống một ly nước ép. Bữa tối là bữa tôi thích nhất, vì tôi được ăn cùng gia đình. Mẹ tôi hay nấu canh và thịt lợn nướng. Tôi cố gắng uống nhiều nước và ăn ít đường.',
      questions: [
        { q: 'What does the writer drink for breakfast?', options: ['Tea', 'Coffee with milk', 'Orange juice'], a: 1, qv: 'Bữa sáng tác giả uống gì?', ov: ['Trà', 'Cà phê sữa', 'Nước cam'], h: [1] },
        { q: 'Why is dinner the favorite meal?', options: ['It is cheap', 'The writer eats with family', 'There is dessert'], a: 1, qv: 'Vì sao bữa tối là bữa tác giả thích nhất?', ov: ['Vì nó rẻ', 'Vì tác giả được ăn cùng gia đình', 'Vì có món tráng miệng'], h: [4] },
        { q: 'What does the writer try to do?', options: ['Eat more meat', 'Drink a lot of water', 'Skip breakfast'], a: 1, qv: 'Tác giả cố gắng làm gì?', ov: ['Ăn nhiều thịt hơn', 'Uống nhiều nước', 'Bỏ bữa sáng'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Tôi đói rồi.', en: ["I'm hungry."] },
      { vi: 'Cho tôi một ly cà phê đá.', en: ['Can I have an iced coffee, please?', 'Could I have an iced coffee, please?', "I'd like an iced coffee, please.", 'An iced coffee, please.'] },
      { vi: 'Tôi không ăn thịt bò.', en: ["I don't eat beef."] },
      { vi: 'Tôi no rồi.', en: ["I'm full."] }
    ],
    journal: 'Kể lại hôm qua bạn ăn gì vào bữa sáng, trưa và tối. Món nào ngon nhất?'
  },
  {
    id: 'clothes', group: 'basic', icon: '👕', name: 'Màu sắc & Quần áo', en: 'Colors & Clothes',
    vocab: [
      { en: 'red', ipa: '/red/', vi: 'màu đỏ', level: 1 },
      { en: 'blue', ipa: '/bluː/', vi: 'màu xanh dương', level: 1 },
      { en: 'green', ipa: '/ɡriːn/', vi: 'màu xanh lá', level: 1 },
      { en: 'yellow', ipa: '/ˈjeloʊ/', vi: 'màu vàng', level: 1 },
      { en: 'black', ipa: '/blæk/', vi: 'màu đen', level: 1 },
      { en: 'white', ipa: '/waɪt/', vi: 'màu trắng', level: 1 },
      { en: 'shirt', ipa: '/ʃɜːrt/', vi: 'áo sơ mi', level: 1 },
      { en: 'T-shirt', ipa: '/ˈtiː ʃɜːrt/', vi: 'áo phông', level: 1 },
      { en: 'pants', ipa: '/pænts/', vi: 'quần dài', level: 1 },
      { en: 'shoes', ipa: '/ʃuːz/', vi: 'đôi giày', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'dress', ipa: '/dres/', vi: 'váy liền', level: 2 },
      { en: 'skirt', ipa: '/skɜːrt/', vi: 'chân váy', level: 2 },
      { en: 'jacket', ipa: '/ˈdʒækɪt/', vi: 'áo khoác', level: 2 },
      { en: 'hat', ipa: '/hæt/', vi: 'cái mũ', level: 2 },
      { en: 'socks', ipa: '/sɑːks/', vi: 'đôi tất', level: 2 },
      { en: 'glasses', ipa: '/ˈɡlæsɪz/', vi: 'kính đeo mắt', level: 2 },
      { en: 'sandals', ipa: '/ˈsændəlz/', vi: 'dép xăng-đan', level: 2 },
      { en: 'shorts', ipa: '/ʃɔːrts/', vi: 'quần đùi, quần soóc', level: 2 },
      { en: 'pink', ipa: '/pɪŋk/', vi: 'màu hồng', level: 2 },
      { en: 'brown', ipa: '/braʊn/', vi: 'màu nâu', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'put on', ipa: '/pʊt ɑːn/', vi: 'mặc vào, đội vào', level: 3 },
      { en: 'dress up', ipa: '/dres ʌp/', vi: 'ăn mặc chỉnh tề', level: 3 },
      { en: 'casual', ipa: '/ˈkæʒuəl/', vi: 'thường ngày, thoải mái', level: 3 },
      { en: 'formal', ipa: '/ˈfɔːrməl/', vi: 'trang trọng', level: 3 },
      { en: 'match', ipa: '/mætʃ/', vi: 'hợp (màu, kiểu)', level: 3 },
      { en: 'too tight', ipa: '/tuː taɪt/', vi: 'chật quá', level: 3 },
      { en: 'loose', ipa: '/luːs/', vi: 'rộng, lỏng', level: 3 },
      { en: 'light blue', ipa: '/laɪt bluː/', vi: 'xanh nhạt', level: 3 },
      { en: 'dark green', ipa: '/dɑːrk ɡriːn/', vi: 'xanh lá đậm', level: 3 },
      { en: 'striped', ipa: '/straɪpt/', vi: 'kẻ sọc', level: 3 }
    ],
    phrases: [
      { en: "What's your favorite color?", vi: 'Bạn thích màu gì nhất?' },
      { en: 'My favorite color is blue.', vi: 'Màu tôi thích nhất là màu xanh dương.' },
      { en: "I'm wearing a white shirt and black pants.", vi: 'Tôi đang mặc áo sơ mi trắng và quần đen.' },
      { en: "Put on your jacket. It's cold.", vi: 'Mặc áo khoác vào. Trời lạnh đấy.' },
      { en: 'Do you have this in red?', vi: 'Cái này có màu đỏ không?' },
      { en: 'These shoes are too tight.', vi: 'Đôi giày này chật quá.' },
      { en: 'Does this shirt match my pants?', vi: 'Áo này có hợp với quần của tôi không?' },
      { en: 'I usually wear casual clothes.', vi: 'Tôi thường mặc đồ thoải mái.' },
      { en: 'You look great in that dress!', vi: 'Bạn mặc chiếc váy đó đẹp lắm!' }
    ],
    dialogue: [
      { s: 'You', en: 'What should I wear to the party tonight?', vi: 'Tối nay đi tiệc tôi nên mặc gì?' },
      { s: 'Lisa', en: 'Is it formal or casual?', vi: 'Tiệc trang trọng hay bình thường?' },
      { s: 'You', en: "It's casual, I think.", vi: 'Tôi nghĩ là bình thường thôi.' },
      { s: 'Lisa', en: 'Then wear your blue dress. You look great in it.', vi: 'Thế thì mặc váy xanh đi. Bạn mặc nó đẹp lắm.' },
      { s: 'You', en: 'Does it match my brown sandals?', vi: 'Nó có hợp với đôi xăng-đan nâu không?' },
      { s: 'Lisa', en: "Yes, perfectly. And put on a jacket. It's windy.", vi: 'Có, rất hợp. Và mặc thêm áo khoác nhé. Trời có gió đấy.' },
      { s: 'You', en: 'Good idea. Thanks, Lisa!', vi: 'Ý hay đấy. Cảm ơn Lisa!' }
    ],
    reading: {
      title: 'Packing for Da Lat',
      text: "Next week, I am going to Da Lat. It is cool there, so I need to pack some warm clothes. I will take two pairs of pants, three T-shirts and a light jacket. My favorite is a dark green jacket that my sister gave me. I will also bring comfortable shoes, because I want to walk around the lake. For the evening, I will pack one nice dress in case we go to a restaurant. I don't need shorts or sandals this time.",
      vi: 'Tuần sau tôi đi Đà Lạt. Ở đó trời mát, nên tôi cần mang ít quần áo ấm. Tôi sẽ mang hai chiếc quần dài, ba áo phông và một áo khoác mỏng. Tôi thích nhất chiếc áo khoác xanh lá đậm mà chị gái tặng. Tôi cũng sẽ mang giày thoải mái, vì tôi muốn đi bộ quanh hồ. Cho buổi tối, tôi sẽ mang một chiếc váy đẹp phòng khi đi nhà hàng. Lần này tôi không cần quần soóc hay dép xăng-đan.',
      questions: [
        { q: 'Why does the writer need warm clothes?', options: ['Da Lat is cool', 'It is raining', 'She is going to a party'], a: 0, qv: 'Vì sao tác giả cần quần áo ấm?', ov: ['Vì Đà Lạt trời mát', 'Vì trời đang mưa', 'Vì cô ấy sắp đi dự tiệc'], h: [0, 1] },
        { q: 'Who gave the writer the green jacket?', options: ['Her mother', 'Her sister', 'Her friend'], a: 1, qv: 'Ai đã tặng tác giả chiếc áo khoác xanh lá?', ov: ['Mẹ cô ấy', 'Chị (em) gái cô ấy', 'Bạn cô ấy'], h: [3] },
        { q: 'What will the writer NOT bring?', options: ['A dress', 'Comfortable shoes', 'Shorts'], a: 2, qv: 'Tác giả sẽ KHÔNG mang theo gì?', ov: ['Một chiếc váy', 'Giày đi thoải mái', 'Quần short'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Bạn thích màu gì nhất?', en: ["What's your favorite color?"] },
      { vi: 'Cái này có màu đỏ không?', en: ['Do you have this in red?', 'Do you have it in red?', 'Is there a red one?', 'Do you have a red one?'] },
      { vi: 'Đôi giày này chật quá.', en: ['These shoes are too tight.'] },
      { vi: 'Mặc áo khoác vào.', en: ['Put on your jacket.', 'Put your jacket on.', 'Wear your jacket.'] }
    ],
    journal: 'Tả bộ quần áo bạn đang mặc hôm nay (màu gì, kiểu gì) và bộ đồ bạn thích nhất.'
  },
  {
    id: 'home', group: 'basic', icon: '🏠', name: 'Nhà cửa & Đồ đạc', en: 'Home & Furniture',
    vocab: [
      { en: 'house', ipa: '/haʊs/', vi: 'ngôi nhà', level: 1 },
      { en: 'room', ipa: '/ruːm/', vi: 'căn phòng', level: 1 },
      { en: 'bedroom', ipa: '/ˈbedruːm/', vi: 'phòng ngủ', level: 1 },
      { en: 'kitchen', ipa: '/ˈkɪtʃɪn/', vi: 'nhà bếp', level: 1 },
      { en: 'bathroom', ipa: '/ˈbæθruːm/', vi: 'phòng tắm, nhà vệ sinh', level: 1 },
      { en: 'living room', ipa: '/ˈlɪvɪŋ ruːm/', vi: 'phòng khách', level: 1 },
      { en: 'door', ipa: '/dɔːr/', vi: 'cửa ra vào', level: 1 },
      { en: 'window', ipa: '/ˈwɪndoʊ/', vi: 'cửa sổ', level: 1 },
      { en: 'bed', ipa: '/bed/', vi: 'cái giường', level: 1 },
      { en: 'chair', ipa: '/tʃer/', vi: 'cái ghế', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'sofa', ipa: '/ˈsoʊfə/', vi: 'ghế sofa', level: 2 },
      { en: 'fridge', ipa: '/frɪdʒ/', vi: 'tủ lạnh', level: 2 },
      { en: 'stairs', ipa: '/sterz/', vi: 'cầu thang', level: 2 },
      { en: 'apartment', ipa: '/əˈpɑːrtmənt/', vi: 'căn hộ', level: 2 },
      { en: 'garden', ipa: '/ˈɡɑːrdən/', vi: 'khu vườn', level: 2 },
      { en: 'light', ipa: '/laɪt/', vi: 'cái đèn', level: 2 },
      { en: 'fan', ipa: '/fæn/', vi: 'cái quạt', level: 2 },
      { en: 'mirror', ipa: '/ˈmɪrər/', vi: 'cái gương', level: 2 },
      { en: 'closet', ipa: '/ˈklɑːzɪt/', vi: 'tủ quần áo', level: 2 },
      { en: 'balcony', ipa: '/ˈbælkəni/', vi: 'ban công', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'turn on', ipa: '/tɜːrn ɑːn/', vi: 'bật', level: 3 },
      { en: 'turn off', ipa: '/tɜːrn ɔːf/', vi: 'tắt', level: 3 },
      { en: 'move in', ipa: '/muːv ɪn/', vi: 'chuyển đến ở', level: 3 },
      { en: 'rent an apartment', ipa: '/rent ən əˈpɑːrtmənt/', vi: 'thuê căn hộ', level: 3 },
      { en: 'tidy up', ipa: '/ˈtaɪdi ʌp/', vi: 'dọn dẹp gọn gàng', level: 3 },
      { en: 'cozy', ipa: '/ˈkoʊzi/', vi: 'ấm cúng', level: 3 },
      { en: 'spacious', ipa: '/ˈspeɪʃəs/', vi: 'rộng rãi', level: 3 },
      { en: 'downstairs', ipa: '/ˌdaʊnˈsterz/', vi: 'tầng dưới', level: 3 },
      { en: 'upstairs', ipa: '/ˌʌpˈsterz/', vi: 'tầng trên', level: 3 },
      { en: 'make the bed', ipa: '/meɪk ðə bed/', vi: 'dọn giường', level: 3 }
    ],
    phrases: [
      { en: 'I live in a small apartment.', vi: 'Tôi sống trong một căn hộ nhỏ.' },
      { en: 'My house has three bedrooms.', vi: 'Nhà tôi có ba phòng ngủ.' },
      { en: 'Where is the bathroom?', vi: 'Nhà vệ sinh ở đâu?' },
      { en: 'The kitchen is downstairs.', vi: 'Nhà bếp ở tầng dưới.' },
      { en: 'Can you turn on the fan?', vi: 'Bạn bật quạt giúp tôi được không?' },
      { en: 'Please turn off the lights.', vi: 'Làm ơn tắt đèn.' },
      { en: 'Your home is so cozy!', vi: 'Nhà bạn ấm cúng quá!' },
      { en: 'I tidy up my room every weekend.', vi: 'Cuối tuần nào tôi cũng dọn phòng.' },
      { en: 'We moved in last year.', vi: 'Chúng tôi chuyển đến năm ngoái.' }
    ],
    dialogue: [
      { s: 'Ben', en: 'Wow, your home is so cozy!', vi: 'Ồ, nhà bạn ấm cúng quá!' },
      { s: 'You', en: 'Thank you! Come in and sit on the sofa.', vi: 'Cảm ơn bạn! Vào đi, ngồi sofa nhé.' },
      { s: 'Ben', en: 'How long have you lived here?', vi: 'Bạn sống ở đây bao lâu rồi?' },
      { s: 'You', en: 'We moved in two years ago.', vi: 'Chúng tôi chuyển đến hai năm trước.' },
      { s: 'Ben', en: 'How many bedrooms are there?', vi: 'Nhà có mấy phòng ngủ vậy?' },
      { s: 'You', en: 'Three. Two upstairs and one downstairs.', vi: 'Ba phòng. Hai phòng trên lầu và một phòng ở tầng dưới.' },
      { s: 'Ben', en: "It's hot today. Can you turn on the fan?", vi: 'Hôm nay nóng quá. Bạn bật quạt được không?' },
      { s: 'You', en: 'Sure. Would you like something cold from the fridge?', vi: 'Được chứ. Bạn có muốn uống gì lạnh trong tủ lạnh không?' }
    ],
    reading: {
      title: 'My apartment',
      text: 'I live in an apartment on the fifth floor of a building in Da Nang. It is not very big, but it is cozy. There is a living room, a kitchen, one bedroom and a bathroom. My favorite place is the balcony, because I can see the river from there. In the morning, I drink coffee on the balcony. I tidy up the apartment every Saturday. Next year, I want to rent a bigger apartment with a garden.',
      vi: 'Tôi sống trong một căn hộ ở tầng năm của một tòa nhà ở Đà Nẵng. Căn hộ không lớn lắm nhưng ấm cúng. Có một phòng khách, một nhà bếp, một phòng ngủ và một phòng tắm. Chỗ tôi thích nhất là ban công, vì từ đó tôi nhìn thấy dòng sông. Buổi sáng, tôi uống cà phê ngoài ban công. Thứ Bảy nào tôi cũng dọn dẹp căn hộ. Năm sau, tôi muốn thuê một căn hộ rộng hơn có vườn.',
      questions: [
        { q: 'Which floor is the apartment on?', options: ['The second floor', 'The fifth floor', 'The tenth floor'], a: 1, qv: 'Căn hộ ở tầng mấy?', ov: ['Tầng hai', 'Tầng năm', 'Tầng mười'], h: [0] },
        { q: 'What can the writer see from the balcony?', options: ['The sea', 'The river', 'A park'], a: 1, qv: 'Từ ban công, tác giả nhìn thấy gì?', ov: ['Biển', 'Dòng sông', 'Một công viên'], h: [3] },
        { q: 'What does the writer want next year?', options: ['A bigger apartment', 'A new car', 'A dog'], a: 0, qv: 'Năm sau tác giả muốn có gì?', ov: ['Một căn hộ rộng hơn', 'Một chiếc ô tô mới', 'Một con chó'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Tôi sống trong một căn hộ nhỏ.', en: ['I live in a small apartment.', 'I live in a small flat.'] },
      { vi: 'Nhà vệ sinh ở đâu?', en: ['Where is the bathroom?', 'Where is the toilet?', 'Where is the restroom?'] },
      { vi: 'Làm ơn tắt đèn.', en: ['Please turn off the lights.', 'Please turn off the light.', 'Turn off the lights, please.', 'Turn off the light, please.'] },
      { vi: 'Nhà bạn ấm cúng quá!', en: ['Your home is so cozy!', 'Your house is so cozy!', 'Your home is very cozy!', 'Your house is very cozy!'] }
    ],
    journal: 'Tả ngôi nhà hoặc căn hộ của bạn: có mấy phòng, bạn thích chỗ nào nhất và vì sao.'
  },
  {
    id: 'work', group: 'basic', icon: '💼', name: 'Nghề nghiệp & Công việc', en: 'Jobs & Work',
    vocab: [
      { en: 'teacher', ipa: '/ˈtiːtʃər/', vi: 'giáo viên', level: 1 },
      { en: 'nurse', ipa: '/nɜːrs/', vi: 'y tá', level: 1 },
      { en: 'engineer', ipa: '/ˌendʒɪˈnɪr/', vi: 'kỹ sư', level: 1 },
      { en: 'student', ipa: '/ˈstuːdənt/', vi: 'học sinh, sinh viên', level: 1 },
      { en: 'farmer', ipa: '/ˈfɑːrmər/', vi: 'nông dân', level: 1 },
      { en: 'office', ipa: '/ˈɔːfɪs/', vi: 'văn phòng', level: 1 },
      { en: 'work', ipa: '/wɜːrk/', vi: 'làm việc; công việc', level: 1 },
      { en: 'boss', ipa: '/bɔːs/', vi: 'sếp', level: 1 },
      { en: 'company', ipa: '/ˈkʌmpəni/', vi: 'công ty', level: 1 },
      { en: 'salary', ipa: '/ˈsæləri/', vi: 'tiền lương', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'accountant', ipa: '/əˈkaʊntənt/', vi: 'kế toán', level: 2 },
      { en: 'chef', ipa: '/ʃef/', vi: 'đầu bếp', level: 2 },
      { en: 'shop owner', ipa: '/ʃɑːp ˈoʊnər/', vi: 'chủ cửa hàng', level: 2 },
      { en: 'meeting', ipa: '/ˈmiːtɪŋ/', vi: 'cuộc họp', level: 2 },
      { en: 'customer', ipa: '/ˈkʌstəmər/', vi: 'khách hàng', level: 2 },
      { en: 'busy', ipa: '/ˈbɪzi/', vi: 'bận rộn', level: 2 },
      { en: 'full-time', ipa: '/ˌfʊl ˈtaɪm/', vi: 'toàn thời gian', level: 2 },
      { en: 'part-time', ipa: '/ˌpɑːrt ˈtaɪm/', vi: 'bán thời gian', level: 2 },
      { en: 'retired', ipa: '/rɪˈtaɪərd/', vi: 'đã nghỉ hưu', level: 2 },
      { en: 'factory', ipa: '/ˈfæktəri/', vi: 'nhà máy', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'work from home', ipa: '/wɜːrk frəm hoʊm/', vi: 'làm việc tại nhà', level: 3 },
      { en: 'day off', ipa: '/ˌdeɪ ˈɔːf/', vi: 'ngày nghỉ', level: 3 },
      { en: 'work overtime', ipa: '/wɜːrk ˈoʊvərtaɪm/', vi: 'làm thêm giờ', level: 3 },
      { en: 'run a business', ipa: '/rʌn ə ˈbɪznəs/', vi: 'kinh doanh, điều hành công việc làm ăn', level: 3 },
      { en: 'be in charge of', ipa: '/bi ɪn tʃɑːrdʒ əv/', vi: 'phụ trách', level: 3 },
      { en: 'deadline', ipa: '/ˈdedlaɪn/', vi: 'hạn chót', level: 3 },
      { en: 'get a promotion', ipa: '/ɡet ə prəˈmoʊʃən/', vi: 'được thăng chức', level: 3 },
      { en: 'apply for a job', ipa: '/əˈplaɪ fɔːr ə dʒɑːb/', vi: 'nộp đơn xin việc', level: 3 },
      { en: 'self-employed', ipa: '/ˌself ɪmˈplɔɪd/', vi: 'tự kinh doanh, làm tự do', level: 3 },
      { en: 'call it a day', ipa: '/kɔːl ɪt ə deɪ/', vi: 'nghỉ tay, xong việc hôm nay', level: 3 }
    ],
    phrases: [
      { en: 'What do you do for a living?', vi: 'Bạn làm nghề gì để kiếm sống?' },
      { en: "I'm a teacher.", vi: 'Tôi là giáo viên.' },
      { en: 'I work for a travel company.', vi: 'Tôi làm việc cho một công ty du lịch.' },
      { en: 'I work in an office in Hanoi.', vi: 'Tôi làm việc trong một văn phòng ở Hà Nội.' },
      { en: 'I work from home on Fridays.', vi: 'Thứ Sáu tôi làm việc ở nhà.' },
      { en: "I'm very busy this week.", vi: 'Tuần này tôi rất bận.' },
      { en: 'Tomorrow is my day off.', vi: 'Ngày mai là ngày nghỉ của tôi.' },
      { en: 'My father is retired.', vi: 'Bố tôi đã nghỉ hưu.' },
      { en: 'I run a small coffee shop.', vi: 'Tôi kinh doanh một quán cà phê nhỏ.' },
      { en: 'Do you like your job?', vi: 'Bạn có thích công việc của mình không?' }
    ],
    dialogue: [
      { s: 'David', en: 'So, what do you do for a living?', vi: 'Vậy bạn làm nghề gì?' },
      { s: 'You', en: "I'm an accountant. I work for a big company in Saigon.", vi: 'Tôi là kế toán. Tôi làm cho một công ty lớn ở Sài Gòn.' },
      { s: 'David', en: 'Do you like your job?', vi: 'Bạn có thích công việc không?' },
      { s: 'You', en: "Yes, but I'm very busy. I sometimes work overtime.", vi: 'Có, nhưng tôi rất bận. Đôi khi tôi phải làm thêm giờ.' },
      { s: 'David', en: 'That sounds tiring. Can you work from home?', vi: 'Nghe mệt nhỉ. Bạn có làm việc ở nhà được không?' },
      { s: 'You', en: 'Yes, on Fridays. What about you?', vi: 'Có, vào thứ Sáu. Còn bạn thì sao?' },
      { s: 'David', en: "I'm self-employed. I write a travel blog.", vi: 'Tôi làm tự do. Tôi viết blog du lịch.' },
      { s: 'You', en: 'Wow, that sounds fun!', vi: 'Ồ, nghe vui thế!' }
    ],
    reading: {
      title: 'Two jobs',
      text: 'My name is Hoa. I am a nurse at a hospital in Can Tho. I work full-time, from seven in the morning to four in the afternoon. My job is hard, but I love helping people. On weekends, I have a part-time job: I teach English to children. My husband is a chef. He works in a hotel restaurant and often comes home late. We are both busy, but we always have dinner together on our day off.',
      vi: 'Tôi tên là Hoa. Tôi là y tá ở một bệnh viện tại Cần Thơ. Tôi làm toàn thời gian, từ bảy giờ sáng đến bốn giờ chiều. Công việc vất vả nhưng tôi thích được giúp đỡ mọi người. Cuối tuần, tôi làm thêm bán thời gian: dạy tiếng Anh cho trẻ em. Chồng tôi là đầu bếp. Anh ấy làm ở nhà hàng của một khách sạn và hay về nhà muộn. Cả hai chúng tôi đều bận, nhưng vào ngày nghỉ chúng tôi luôn ăn tối cùng nhau.',
      questions: [
        { q: 'Where does Hoa work?', options: ['At a school', 'At a hospital', 'At a hotel'], a: 1, qv: 'Hoa làm việc ở đâu?', ov: ['Ở trường học', 'Ở bệnh viện', 'Ở khách sạn'], h: [1] },
        { q: 'What does Hoa do on weekends?', options: ['She teaches English', 'She cooks in a restaurant', 'She sleeps all day'], a: 0, qv: 'Cuối tuần Hoa làm gì?', ov: ['Cô ấy dạy tiếng Anh', 'Cô ấy nấu ăn ở nhà hàng', 'Cô ấy ngủ cả ngày'], h: [4] },
        { q: "What is her husband's job?", options: ['A nurse', 'A teacher', 'A chef'], a: 2, qv: 'Chồng cô ấy làm nghề gì?', ov: ['Y tá', 'Giáo viên', 'Đầu bếp'], h: [5] }
      ]
    },
    writing: [
      { vi: 'Bạn làm nghề gì?', en: ['What do you do?', 'What do you do for a living?', "What's your job?"] },
      { vi: 'Tôi là giáo viên.', en: ["I'm a teacher."] },
      { vi: 'Tuần này tôi rất bận.', en: ["I'm very busy this week.", "I'm really busy this week.", "I'm so busy this week."] },
      { vi: 'Ngày mai là ngày nghỉ của tôi.', en: ['Tomorrow is my day off.'] }
    ],
    journal: 'Viết về công việc của bạn (hoặc công việc mơ ước): làm gì, ở đâu, bạn thích và không thích điều gì.'
  },
  {
    id: 'hobbies', group: 'basic', icon: '🎨', name: 'Sở thích & Thời gian rảnh', en: 'Hobbies & Free Time',
    vocab: [
      { en: 'music', ipa: '/ˈmjuːzɪk/', vi: 'âm nhạc', level: 1 },
      { en: 'movie', ipa: '/ˈmuːvi/', vi: 'bộ phim', level: 1 },
      { en: 'reading', ipa: '/ˈriːdɪŋ/', vi: 'việc đọc sách', level: 1 },
      { en: 'sing', ipa: '/sɪŋ/', vi: 'hát', level: 1 },
      { en: 'dance', ipa: '/dæns/', vi: 'nhảy, múa', level: 1 },
      { en: 'swim', ipa: '/swɪm/', vi: 'bơi', level: 1 },
      { en: 'play', ipa: '/pleɪ/', vi: 'chơi', level: 1 },
      { en: 'game', ipa: '/ɡeɪm/', vi: 'trò chơi', level: 1 },
      { en: 'sport', ipa: '/spɔːrt/', vi: 'thể thao', level: 1 },
      { en: 'football', ipa: '/ˈfʊtbɔːl/', vi: 'bóng đá', level: 1 },
      // Cấp 2 – Mở rộng (A2)
      { en: 'listen to music', ipa: '/ˈlɪsən tə ˈmjuːzɪk/', vi: 'nghe nhạc', level: 2 },
      { en: 'draw', ipa: '/drɔː/', vi: 'vẽ', level: 2 },
      { en: 'camping', ipa: '/ˈkæmpɪŋ/', vi: 'cắm trại', level: 2 },
      { en: 'hiking', ipa: '/ˈhaɪkɪŋ/', vi: 'đi bộ đường dài, leo núi', level: 2 },
      { en: 'fishing', ipa: '/ˈfɪʃɪŋ/', vi: 'câu cá', level: 2 },
      { en: 'gardening', ipa: '/ˈɡɑːrdənɪŋ/', vi: 'làm vườn', level: 2 },
      { en: 'badminton', ipa: '/ˈbædmɪntən/', vi: 'cầu lông', level: 2 },
      { en: 'yoga', ipa: '/ˈjoʊɡə/', vi: 'yoga', level: 2 },
      { en: 'karaoke', ipa: '/ˌkæriˈoʊki/', vi: 'hát karaoke', level: 2 },
      { en: 'instrument', ipa: '/ˈɪnstrəmənt/', vi: 'nhạc cụ', level: 2 },
      // Cấp 3 – Nâng cao (B1)
      { en: 'be keen on', ipa: '/bi kiːn ɑːn/', vi: 'say mê, rất thích', level: 3 },
      { en: 'take up', ipa: '/teɪk ʌp/', vi: 'bắt đầu (một sở thích)', level: 3 },
      { en: 'hang out with friends', ipa: '/hæŋ aʊt wɪð frendz/', vi: 'đi chơi với bạn bè', level: 3 },
      { en: 'binge-watch', ipa: '/ˈbɪndʒ wɑːtʃ/', vi: 'cày phim (xem liền nhiều tập)', level: 3 },
      { en: 'kill time', ipa: '/kɪl taɪm/', vi: 'giết thời gian', level: 3 },
      { en: 'be good at', ipa: '/bi ɡʊd æt/', vi: 'giỏi về', level: 3 },
      { en: 'join a club', ipa: '/dʒɔɪn ə klʌb/', vi: 'tham gia câu lạc bộ', level: 3 },
      { en: 'go for a walk', ipa: '/ɡoʊ fɔːr ə wɔːk/', vi: 'đi dạo', level: 3 },
      { en: 'on weekends', ipa: '/ɑːn ˈwiːkendz/', vi: 'vào các ngày cuối tuần', level: 3 },
      { en: 'get bored', ipa: '/ɡet bɔːrd/', vi: 'thấy chán', level: 3 }
    ],
    phrases: [
      { en: 'What do you like doing in your free time?', vi: 'Lúc rảnh bạn thích làm gì?' },
      { en: 'I like listening to music and reading.', vi: 'Tôi thích nghe nhạc và đọc sách.' },
      { en: 'I play badminton twice a week.', vi: 'Tôi chơi cầu lông hai lần một tuần.' },
      { en: 'Do you like sports?', vi: 'Bạn có thích thể thao không?' },
      { en: "I'm not very good at singing.", vi: 'Tôi hát không hay lắm.' },
      { en: 'I go hiking on weekends.', vi: 'Cuối tuần tôi đi leo núi.' },
      { en: 'I want to take up yoga.', vi: 'Tôi muốn bắt đầu tập yoga.' },
      { en: "Let's go for a walk after dinner.", vi: 'Ăn tối xong mình đi dạo nhé.' },
      { en: 'I usually hang out with friends on Saturday night.', vi: 'Tối thứ Bảy tôi thường đi chơi với bạn bè.' },
      { en: "I'm really keen on photography.", vi: 'Tôi rất mê nhiếp ảnh.' }
    ],
    dialogue: [
      { s: 'Sam', en: 'What do you like doing in your free time?', vi: 'Lúc rảnh bạn thích làm gì?' },
      { s: 'You', en: 'I love music. I sing karaoke with my friends every weekend.', vi: 'Tôi mê âm nhạc. Cuối tuần nào tôi cũng hát karaoke với bạn bè.' },
      { s: 'Sam', en: 'Fun! Are you good at singing?', vi: 'Vui thế! Bạn hát có hay không?' },
      { s: 'You', en: 'Not really, but I enjoy it. What about you?', vi: 'Không hay lắm, nhưng tôi thích. Còn bạn?' },
      { s: 'Sam', en: "I'm keen on sports. I play football and go hiking.", vi: 'Tôi mê thể thao. Tôi chơi bóng đá và đi leo núi.' },
      { s: 'You', en: 'Hiking sounds great. I want to take it up.', vi: 'Leo núi nghe hay đấy. Tôi muốn thử bắt đầu.' },
      { s: 'Sam', en: 'Join us next Sunday!', vi: 'Chủ nhật tới đi cùng bọn tôi nhé!' },
      { s: 'You', en: "Sure, I'd love to!", vi: 'Được chứ, tôi rất muốn!' }
    ],
    reading: {
      title: 'My free time',
      text: "I work from Monday to Friday, so I love my weekends. On Saturday morning, I play badminton with my colleagues. In the afternoon, I usually read a book or listen to music at home. On Saturday night, I hang out with friends. We often go to a cafe or sing karaoke. On Sunday, I go for a walk in the park and do some gardening. Last month, I took up drawing. I'm not very good at it yet, but it helps me relax.",
      vi: 'Tôi làm việc từ thứ Hai đến thứ Sáu, nên tôi rất thích cuối tuần. Sáng thứ Bảy, tôi chơi cầu lông với đồng nghiệp. Buổi chiều, tôi thường đọc sách hoặc nghe nhạc ở nhà. Tối thứ Bảy, tôi đi chơi với bạn bè. Chúng tôi hay đi cà phê hoặc hát karaoke. Chủ nhật, tôi đi dạo trong công viên và làm vườn một chút. Tháng trước, tôi bắt đầu học vẽ. Tôi vẽ chưa đẹp lắm, nhưng nó giúp tôi thư giãn.',
      questions: [
        { q: 'Who does the writer play badminton with?', options: ['Family', 'Colleagues', 'Neighbors'], a: 1, qv: 'Tác giả chơi cầu lông với ai?', ov: ['Gia đình', 'Đồng nghiệp', 'Hàng xóm'], h: [1] },
        { q: 'What does the writer do on Saturday night?', options: ['Hangs out with friends', 'Works overtime', 'Watches TV alone'], a: 0, qv: 'Tối thứ Bảy tác giả làm gì?', ov: ['Đi chơi với bạn bè', 'Làm thêm giờ', 'Xem TV một mình'], h: [3] },
        { q: 'What new hobby did the writer take up?', options: ['Yoga', 'Drawing', 'Fishing'], a: 1, qv: 'Tác giả bắt đầu sở thích mới nào?', ov: ['Yoga', 'Vẽ', 'Câu cá'], h: [6] }
      ]
    },
    writing: [
      { vi: 'Lúc rảnh bạn thích làm gì?', en: ['What do you like doing in your free time?', 'What do you like to do in your free time?', 'What do you do in your free time?'] },
      { vi: 'Tôi thích nghe nhạc.', en: ['I like listening to music.', 'I like to listen to music.', 'I love listening to music.'] },
      { vi: 'Bạn có thích thể thao không?', en: ['Do you like sports?', 'Do you like sport?'] },
      { vi: 'Cuối tuần tôi đi leo núi.', en: ['I go hiking on weekends.', 'I go hiking on the weekend.', 'I go hiking at the weekend.'] }
    ],
    journal: 'Viết về 2–3 sở thích của bạn: bạn làm khi nào, với ai, và vì sao bạn thích.'
  }
];

/*
 * Bảng chữ cái: [chữ, phiên âm tên chữ, từ ví dụ, biểu tượng, nghĩa của từ ví dụ]
 */
window.ALPHABET = [
  ['A', '/eɪ/', 'apple', '🍎', 'quả táo'],
  ['B', '/biː/', 'bus', '🚌', 'xe buýt'],
  ['C', '/siː/', 'coffee', '☕', 'cà phê'],
  ['D', '/diː/', 'dog', '🐶', 'con chó'],
  ['E', '/iː/', 'egg', '🥚', 'quả trứng'],
  ['F', '/ef/', 'fish', '🐟', 'con cá'],
  ['G', '/dʒiː/', 'guitar', '🎸', 'đàn ghi-ta'],
  ['H', '/eɪtʃ/', 'hotel', '🏨', 'khách sạn'],
  ['I', '/aɪ/', 'ice cream', '🍦', 'kem'],
  ['J', '/dʒeɪ/', 'juice', '🧃', 'nước ép'],
  ['K', '/keɪ/', 'key', '🔑', 'chìa khóa'],
  ['L', '/el/', 'lemon', '🍋', 'quả chanh'],
  ['M', '/em/', 'map', '🗺️', 'bản đồ'],
  ['N', '/en/', 'noodles', '🍜', 'mì, bún'],
  ['O', '/oʊ/', 'orange', '🍊', 'quả cam'],
  ['P', '/piː/', 'passport', '🛂', 'hộ chiếu'],
  ['Q', '/kjuː/', 'queen', '👑', 'nữ hoàng'],
  ['R', '/ɑːr/', 'rice', '🍚', 'cơm, gạo'],
  ['S', '/es/', 'sun', '☀️', 'mặt trời'],
  ['T', '/tiː/', 'taxi', '🚕', 'xe taxi'],
  ['U', '/juː/', 'umbrella', '☂️', 'cái ô'],
  ['V', '/viː/', 'violin', '🎻', 'đàn vi-ô-lông'],
  ['W', '/ˈdʌbəl juː/', 'water', '💧', 'nước'],
  ['X', '/eks/', 'box', '📦', 'cái hộp'],
  ['Y', '/waɪ/', 'yellow', '💛', 'màu vàng'],
  ['Z', '/ziː/', 'zoo', '🦁', 'sở thú']
];

// ---------------- Sổ tay du lịch: câu bổ sung ----------------
// Chỉ dùng trong trang "🔎 Sổ tay" (tra nhanh), không nằm trong bài học.
// tag = id chủ đề gần nhất (để hiện biểu tượng). Không trùng với câu trong các chủ đề.
window.PHRASEBOOK = [
  { tag: 'emergency', en: "I have a stomachache.", vi: "Tôi bị đau bụng." },
  { tag: 'emergency', en: "I have a headache.", vi: "Tôi bị đau đầu." },
  { tag: 'emergency', en: "I have a toothache.", vi: "Tôi bị đau răng." },
  { tag: 'emergency', en: "I have a sore throat.", vi: "Tôi bị đau họng." },
  { tag: 'emergency', en: "I have diarrhea.", vi: "Tôi bị tiêu chảy." },
  { tag: 'emergency', en: "I'm allergic to seafood.", vi: "Tôi bị dị ứng hải sản." },
  { tag: 'emergency', en: "I need some medicine for a cold.", vi: "Tôi cần thuốc cảm." },
  { tag: 'emergency', en: "I cut my finger.", vi: "Tôi bị đứt tay." },
  { tag: 'emergency', en: "I lost my phone.", vi: "Tôi bị mất điện thoại." },
  { tag: 'emergency', en: "I left my bag in the taxi.", vi: "Tôi để quên túi trên taxi." },
  { tag: 'emergency', en: "Where is the Vietnamese embassy?", vi: "Đại sứ quán Việt Nam ở đâu?" },
  { tag: 'emergency', en: "Please help me.", vi: "Làm ơn giúp tôi với." },
  { tag: 'phone', en: "Where can I charge my phone?", vi: "Tôi có thể sạc điện thoại ở đâu?" },
  { tag: 'phone', en: "My phone is almost out of battery.", vi: "Điện thoại tôi sắp hết pin." },
  { tag: 'phone', en: "Do you have a phone charger?", vi: "Bạn có cục sạc điện thoại không?" },
  { tag: 'phone', en: "Is there free Wi-Fi here?", vi: "Ở đây có Wi-Fi miễn phí không?" },
  { tag: 'phone', en: "The Wi-Fi doesn't work.", vi: "Wi-Fi không vào được." },
  { tag: 'phone', en: "Can I use your phone?", vi: "Tôi mượn điện thoại của bạn được không?" },
  { tag: 'directions', en: "Can I walk there?", vi: "Tôi đi bộ tới đó được không?" },
  { tag: 'transport', en: "Please stop here.", vi: "Làm ơn dừng ở đây." },
  { tag: 'transport', en: "Please turn on the meter.", vi: "Làm ơn bật đồng hồ tính tiền." },
  { tag: 'transport', en: "Does this bus go to the airport?", vi: "Xe buýt này có đi sân bay không?" },
  { tag: 'restaurant', en: "I'm vegetarian.", vi: "Tôi ăn chay." },
  { tag: 'restaurant', en: "Not spicy, please.", vi: "Làm ơn đừng cho cay." },
  { tag: 'restaurant', en: "No ice, please.", vi: "Làm ơn không cho đá." },
  { tag: 'restaurant', en: "Can I have some water, please?", vi: "Cho tôi xin ít nước." },
  { tag: 'restaurant', en: "Can I get this to go?", vi: "Cho tôi mang món này về." },
  { tag: 'money', en: "Where is the nearest ATM?", vi: "Cây ATM gần nhất ở đâu?" },
  { tag: 'money', en: "Can I pay in cash?", vi: "Tôi trả tiền mặt được không?" },
  { tag: 'money', en: "I think there's a mistake on the bill.", vi: "Tôi nghĩ hóa đơn bị tính nhầm." },
  { tag: 'hotel', en: "Can I check in early?", vi: "Tôi nhận phòng sớm được không?" },
  { tag: 'hotel', en: "I locked myself out of my room.", vi: "Tôi bị khóa ngoài phòng (quên chìa)." },
  { tag: 'hotel', en: "The room is too noisy.", vi: "Phòng ồn quá." },
  { tag: 'airport', en: "My luggage is lost.", vi: "Hành lý của tôi bị thất lạc." },
  { tag: 'airport', en: "I missed my flight.", vi: "Tôi bị lỡ chuyến bay." },
  { tag: 'airport', en: "Where is the transfer desk?", vi: "Quầy nối chuyến ở đâu?" },
  { tag: 'sightseeing', en: "What time does it open?", vi: "Mấy giờ chỗ này mở cửa?" },
  { tag: 'clarify', en: "Can you write it down, please?", vi: "Bạn viết ra giúp tôi được không?" },
  { tag: 'clarify', en: "I don't speak English very well.", vi: "Tôi nói tiếng Anh không giỏi lắm." },
  { tag: 'clarify', en: "Wait a moment, please.", vi: "Làm ơn đợi một chút." },
  { tag: 'smalltalk', en: "Thank you so much for your help.", vi: "Cảm ơn bạn rất nhiều vì đã giúp tôi." }
];
