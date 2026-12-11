/*
 * Nội dung bài học. Muốn thêm chủ đề mới: copy một khối { ... } và sửa lại.
 * group: 'travel' (du lịch) hoặc 'basic' (nền tảng)
 * vocab: từ vựng | phrases: câu thông dụng (dùng cho Nghe/Nói/Viết)
 * dialogue: hội thoại | reading: bài đọc + câu hỏi (a = vị trí đáp án đúng, bắt đầu từ 0)
 * writing: câu tiếng Việt cần dịch, en = các đáp án chấp nhận được
 * journal: đề bài viết tự do
 */
window.TOPICS = [
  // ===================== NỀN TẢNG =====================
  {
    id: 'greetings', group: 'basic', icon: '👋', name: 'Chào hỏi & Làm quen', en: 'Greetings & Introductions',
    vocab: [
      { en: 'hello', ipa: '/həˈloʊ/', vi: 'xin chào' },
      { en: 'name', ipa: '/neɪm/', vi: 'tên' },
      { en: 'meet', ipa: '/miːt/', vi: 'gặp' },
      { en: 'nice', ipa: '/naɪs/', vi: 'tốt, dễ chịu' },
      { en: 'country', ipa: '/ˈkʌntri/', vi: 'đất nước' },
      { en: 'friend', ipa: '/frend/', vi: 'bạn bè' },
      { en: 'job', ipa: '/dʒɑːb/', vi: 'công việc' },
      { en: 'thank you', ipa: '/ˈθæŋk juː/', vi: 'cảm ơn' },
      { en: 'sorry', ipa: '/ˈsɑːri/', vi: 'xin lỗi' },
      { en: 'goodbye', ipa: '/ɡʊdˈbaɪ/', vi: 'tạm biệt' }
    ],
    phrases: [
      { en: 'Hello, my name is Lan.', vi: 'Xin chào, tên tôi là Lan.' },
      { en: 'Nice to meet you.', vi: 'Rất vui được gặp bạn.' },
      { en: 'Where are you from?', vi: 'Bạn đến từ đâu?' },
      { en: "I'm from Vietnam.", vi: 'Tôi đến từ Việt Nam.' },
      { en: 'How are you today?', vi: 'Hôm nay bạn thế nào?' },
      { en: "I'm fine, thank you. And you?", vi: 'Tôi khỏe, cảm ơn. Còn bạn?' },
      { en: 'What do you do?', vi: 'Bạn làm nghề gì?' },
      { en: 'See you later!', vi: 'Hẹn gặp lại!' }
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
        { q: 'Where does Lan live?', options: ['Hanoi', 'Da Nang', 'Sydney'], a: 1 },
        { q: 'Why is Lan learning English?', options: ['For her job', 'Because she loves traveling', 'For school'], a: 1 },
        { q: 'How long does she study every evening?', options: ['Ten minutes', 'Twenty minutes', 'One hour'], a: 1 }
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
      { en: 'number', ipa: '/ˈnʌmbər/', vi: 'số' },
      { en: 'time', ipa: '/taɪm/', vi: 'thời gian, giờ' },
      { en: "o'clock", ipa: '/əˈklɑːk/', vi: 'giờ đúng' },
      { en: 'half past', ipa: '/hæf pæst/', vi: 'rưỡi (… giờ 30)' },
      { en: 'minute', ipa: '/ˈmɪnɪt/', vi: 'phút' },
      { en: 'today', ipa: '/təˈdeɪ/', vi: 'hôm nay' },
      { en: 'tomorrow', ipa: '/təˈmɑːroʊ/', vi: 'ngày mai' },
      { en: 'yesterday', ipa: '/ˈjestərdeɪ/', vi: 'hôm qua' },
      { en: 'week', ipa: '/wiːk/', vi: 'tuần' },
      { en: 'month', ipa: '/mʌnθ/', vi: 'tháng' }
    ],
    phrases: [
      { en: 'What time is it?', vi: 'Mấy giờ rồi?' },
      { en: "It's seven o'clock.", vi: 'Bây giờ là bảy giờ.' },
      { en: "It's half past nine.", vi: 'Bây giờ là chín giờ rưỡi.' },
      { en: 'What day is it today?', vi: 'Hôm nay là thứ mấy?' },
      { en: 'Today is Monday.', vi: 'Hôm nay là thứ Hai.' },
      { en: 'How old are you?', vi: 'Bạn bao nhiêu tuổi?' },
      { en: "I'm thirty years old.", vi: 'Tôi ba mươi tuổi.' },
      { en: 'See you tomorrow.', vi: 'Hẹn gặp bạn ngày mai.' }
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
      text: 'Every day, Minh gets up at six o\'clock. He has breakfast at half past six and goes to work at seven. He works from Monday to Friday. On Saturday, he plays football with his friends. On Sunday, he stays at home and watches movies. Next month, he will go to Bangkok for one week.',
      vi: 'Mỗi ngày, Minh dậy lúc sáu giờ. Anh ấy ăn sáng lúc sáu giờ rưỡi và đi làm lúc bảy giờ. Anh làm việc từ thứ Hai đến thứ Sáu. Thứ Bảy, anh đá bóng với bạn bè. Chủ nhật, anh ở nhà xem phim. Tháng sau, anh sẽ đi Bangkok một tuần.',
      questions: [
        { q: 'What time does Minh get up?', options: ['6:00', '6:30', '7:00'], a: 0 },
        { q: 'What does he do on Saturday?', options: ['He works', 'He plays football', 'He watches movies'], a: 1 },
        { q: 'How long will he stay in Bangkok?', options: ['One day', 'One week', 'One month'], a: 1 }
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
      { en: 'wake up', ipa: '/weɪk ʌp/', vi: 'thức dậy' },
      { en: 'brush teeth', ipa: '/brʌʃ tiːθ/', vi: 'đánh răng' },
      { en: 'take a shower', ipa: '/teɪk ə ˈʃaʊər/', vi: 'tắm (vòi sen)' },
      { en: 'cook', ipa: '/kʊk/', vi: 'nấu ăn' },
      { en: 'go to work', ipa: '/ɡoʊ tə wɜːrk/', vi: 'đi làm' },
      { en: 'lunch', ipa: '/lʌntʃ/', vi: 'bữa trưa' },
      { en: 'dinner', ipa: '/ˈdɪnər/', vi: 'bữa tối' },
      { en: 'exercise', ipa: '/ˈeksərsaɪz/', vi: 'tập thể dục' },
      { en: 'relax', ipa: '/rɪˈlæks/', vi: 'thư giãn' },
      { en: 'go to bed', ipa: '/ɡoʊ tə bed/', vi: 'đi ngủ' }
    ],
    phrases: [
      { en: 'I usually wake up at six.', vi: 'Tôi thường thức dậy lúc sáu giờ.' },
      { en: 'I go to work by motorbike.', vi: 'Tôi đi làm bằng xe máy.' },
      { en: 'What do you do in your free time?', vi: 'Bạn làm gì lúc rảnh?' },
      { en: 'I like listening to music.', vi: 'Tôi thích nghe nhạc.' },
      { en: "I'm tired today.", vi: 'Hôm nay tôi mệt.' },
      { en: 'I go to bed at eleven.', vi: 'Tôi đi ngủ lúc mười một giờ.' }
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
      text: 'Thu is a teacher in Can Tho. On weekdays, she wakes up at half past five. She goes jogging in the park and then has breakfast with her family. She goes to school by bicycle. In the afternoon, she comes home, cooks dinner and helps her son with his homework. In the evening, she relaxes and studies English for thirty minutes. She goes to bed at ten o\'clock.',
      vi: 'Thu là giáo viên ở Cần Thơ. Vào ngày thường, cô dậy lúc năm giờ rưỡi. Cô chạy bộ trong công viên rồi ăn sáng cùng gia đình. Cô đến trường bằng xe đạp. Buổi chiều, cô về nhà, nấu bữa tối và giúp con trai làm bài tập. Buổi tối, cô thư giãn và học tiếng Anh ba mươi phút. Cô đi ngủ lúc mười giờ.',
      questions: [
        { q: 'How does Thu go to school?', options: ['By bus', 'By bicycle', 'On foot'], a: 1 },
        { q: 'What does she do after she wakes up?', options: ['She cooks dinner', 'She goes jogging', 'She studies English'], a: 1 },
        { q: 'What time does she go to bed?', options: ['9:30', '10:00', '11:00'], a: 1 }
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
      { en: 'passport', ipa: '/ˈpæspɔːrt/', vi: 'hộ chiếu' },
      { en: 'flight', ipa: '/flaɪt/', vi: 'chuyến bay' },
      { en: 'ticket', ipa: '/ˈtɪkɪt/', vi: 'vé' },
      { en: 'luggage', ipa: '/ˈlʌɡɪdʒ/', vi: 'hành lý' },
      { en: 'gate', ipa: '/ɡeɪt/', vi: 'cổng ra máy bay' },
      { en: 'boarding pass', ipa: '/ˈbɔːrdɪŋ pæs/', vi: 'thẻ lên máy bay' },
      { en: 'check in', ipa: '/tʃek ɪn/', vi: 'làm thủ tục' },
      { en: 'delayed', ipa: '/dɪˈleɪd/', vi: 'bị hoãn, bị trễ' },
      { en: 'window seat', ipa: '/ˈwɪndoʊ siːt/', vi: 'ghế cạnh cửa sổ' },
      { en: 'customs', ipa: '/ˈkʌstəmz/', vi: 'hải quan' }
    ],
    phrases: [
      { en: 'Can I see your passport, please?', vi: 'Cho tôi xem hộ chiếu của bạn được không?' },
      { en: "I'd like a window seat, please.", vi: 'Tôi muốn ghế cạnh cửa sổ.' },
      { en: 'Where is gate twelve?', vi: 'Cổng 12 ở đâu?' },
      { en: 'Is the flight on time?', vi: 'Chuyến bay có đúng giờ không?' },
      { en: 'I have one bag to check in.', vi: 'Tôi có một túi cần ký gửi.' },
      { en: 'How long will you stay here?', vi: 'Bạn sẽ ở đây bao lâu?' },
      { en: "I'm staying for five days.", vi: 'Tôi sẽ ở năm ngày.' },
      { en: "I'm here on holiday.", vi: 'Tôi đến đây để đi nghỉ.' }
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
        { q: 'When does Hoa arrive at the airport?', options: ['Just on time', 'Two hours early', 'Thirty minutes late'], a: 1 },
        { q: 'How many suitcases does she check in?', options: ['None', 'One', 'Two'], a: 1 },
        { q: 'What does she do while she is waiting?', options: ['She sleeps', 'She buys coffee and reads', 'She goes shopping'], a: 1 }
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
      { en: 'reservation', ipa: '/ˌrezərˈveɪʃn/', vi: 'sự đặt phòng (trước)' },
      { en: 'single room', ipa: '/ˈsɪŋɡl ruːm/', vi: 'phòng đơn' },
      { en: 'double room', ipa: '/ˈdʌbl ruːm/', vi: 'phòng đôi' },
      { en: 'key', ipa: '/kiː/', vi: 'chìa khóa' },
      { en: 'reception', ipa: '/rɪˈsepʃn/', vi: 'quầy lễ tân' },
      { en: 'breakfast', ipa: '/ˈbrekfəst/', vi: 'bữa sáng' },
      { en: 'towel', ipa: '/ˈtaʊəl/', vi: 'khăn tắm' },
      { en: 'check out', ipa: '/tʃek aʊt/', vi: 'trả phòng' },
      { en: 'floor', ipa: '/flɔːr/', vi: 'tầng' },
      { en: 'air conditioner', ipa: '/ˈer kənˌdɪʃənər/', vi: 'máy lạnh, điều hòa' }
    ],
    phrases: [
      { en: 'I have a reservation under the name Nguyen.', vi: 'Tôi đã đặt phòng dưới tên Nguyễn.' },
      { en: 'Do you have a room for tonight?', vi: 'Bạn còn phòng cho tối nay không?' },
      { en: 'What time is breakfast?', vi: 'Mấy giờ ăn sáng?' },
      { en: "What's the Wi-Fi password?", vi: 'Mật khẩu Wi-Fi là gì?' },
      { en: 'Could I have an extra towel, please?', vi: 'Cho tôi xin thêm một khăn tắm được không?' },
      { en: "The air conditioner doesn't work.", vi: 'Máy lạnh không hoạt động.' },
      { en: 'What time is check-out?', vi: 'Mấy giờ phải trả phòng?' },
      { en: 'Can I leave my luggage here?', vi: 'Tôi có thể gửi hành lý ở đây không?' }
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
      text: 'Nam and his wife stay at a small hotel near the beach. Their room is on the fourth floor and it has a beautiful sea view. Breakfast is free, and they love the fresh fruit. On the second night, the air conditioner stops working. Nam calls reception, and a man comes to fix it in ten minutes. On the last day, they check out at eleven o\'clock and leave their luggage at the hotel until the evening.',
      vi: 'Nam và vợ ở một khách sạn nhỏ gần biển. Phòng của họ ở tầng bốn và có view biển rất đẹp. Bữa sáng miễn phí, và họ rất thích trái cây tươi. Đêm thứ hai, máy lạnh ngừng chạy. Nam gọi lễ tân, và một người đàn ông đến sửa trong mười phút. Ngày cuối, họ trả phòng lúc mười một giờ và gửi hành lý ở khách sạn đến tối.',
      questions: [
        { q: 'What is special about their room?', options: ['It is very big', 'It has a sea view', 'It is very cheap'], a: 1 },
        { q: 'What problem do they have?', options: ['There is no hot water', 'The air conditioner stops working', 'The Wi-Fi is slow'], a: 1 },
        { q: 'What do they do on the last day?', options: ['Leave their luggage at the hotel', 'Stay one more night', 'Change their room'], a: 0 }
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
      { en: 'turn left', ipa: '/tɜːrn left/', vi: 'rẽ trái' },
      { en: 'turn right', ipa: '/tɜːrn raɪt/', vi: 'rẽ phải' },
      { en: 'go straight', ipa: '/ɡoʊ streɪt/', vi: 'đi thẳng' },
      { en: 'corner', ipa: '/ˈkɔːrnər/', vi: 'góc đường' },
      { en: 'near', ipa: '/nɪr/', vi: 'gần' },
      { en: 'far', ipa: '/fɑːr/', vi: 'xa' },
      { en: 'opposite', ipa: '/ˈɑːpəzɪt/', vi: 'đối diện' },
      { en: 'next to', ipa: '/nekst tə/', vi: 'bên cạnh' },
      { en: 'traffic lights', ipa: '/ˈtræfɪk laɪts/', vi: 'đèn giao thông' },
      { en: 'map', ipa: '/mæp/', vi: 'bản đồ' }
    ],
    phrases: [
      { en: 'Excuse me, how do I get to the train station?', vi: 'Xin lỗi, làm sao để đến ga tàu?' },
      { en: 'Is it far from here?', vi: 'Nó có xa đây không?' },
      { en: 'Go straight and turn left at the corner.', vi: 'Đi thẳng rồi rẽ trái ở góc đường.' },
      { en: "It's next to the bank.", vi: 'Nó ở cạnh ngân hàng.' },
      { en: 'Can you show me on the map?', vi: 'Bạn chỉ giúp tôi trên bản đồ được không?' },
      { en: 'Is there a pharmacy near here?', vi: 'Gần đây có hiệu thuốc không?' },
      { en: "I'm lost.", vi: 'Tôi bị lạc.' }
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
        { q: 'Why does Linh ask for help?', options: ['Her phone is broken', 'She has no internet', 'She lost her map'], a: 1 },
        { q: 'What is next to the museum?', options: ['A bus stop', 'A bookshop', 'A park'], a: 1 },
        { q: 'How long does it take her to find the museum?', options: ['Five minutes', 'Fifteen minutes', 'One hour'], a: 1 }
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
      { en: 'taxi', ipa: '/ˈtæksi/', vi: 'xe taxi' },
      { en: 'bus stop', ipa: '/ˈbʌs stɑːp/', vi: 'trạm xe buýt' },
      { en: 'train', ipa: '/treɪn/', vi: 'tàu hỏa' },
      { en: 'platform', ipa: '/ˈplætfɔːrm/', vi: 'sân ga' },
      { en: 'one-way ticket', ipa: '/ˌwʌn weɪ ˈtɪkɪt/', vi: 'vé một chiều' },
      { en: 'return ticket', ipa: '/rɪˈtɜːrn ˈtɪkɪt/', vi: 'vé khứ hồi' },
      { en: 'fare', ipa: '/fer/', vi: 'giá vé, cước xe' },
      { en: 'driver', ipa: '/ˈdraɪvər/', vi: 'tài xế' },
      { en: 'rent', ipa: '/rent/', vi: 'thuê' },
      { en: 'traffic', ipa: '/ˈtræfɪk/', vi: 'giao thông, kẹt xe' }
    ],
    phrases: [
      { en: 'Please take me to this address.', vi: 'Làm ơn đưa tôi đến địa chỉ này.' },
      { en: 'How much is it to the city center?', vi: 'Đến trung tâm thành phố bao nhiêu tiền?' },
      { en: 'Which bus goes to the beach?', vi: 'Xe buýt nào đi ra biển?' },
      { en: 'A return ticket to Hue, please.', vi: 'Cho tôi một vé khứ hồi đi Huế.' },
      { en: 'Which platform does the train leave from?', vi: 'Tàu khởi hành ở sân ga nào?' },
      { en: 'Where can I rent a motorbike?', vi: 'Tôi có thể thuê xe máy ở đâu?' },
      { en: 'Could you stop here, please?', vi: 'Làm ơn dừng ở đây.' }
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
        { q: 'How did Hanh travel to Kyoto?', options: ['By plane', 'By bullet train', 'By bus'], a: 1 },
        { q: 'What kind of ticket did she buy?', options: ['A one-way ticket', 'A return ticket', 'A monthly ticket'], a: 0 },
        { q: 'How did she get around Kyoto?', options: ['By taxi', 'By bus', 'On foot'], a: 1 }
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
      { en: 'menu', ipa: '/ˈmenjuː/', vi: 'thực đơn' },
      { en: 'order', ipa: '/ˈɔːrdər/', vi: 'gọi món' },
      { en: 'bill', ipa: '/bɪl/', vi: 'hóa đơn tính tiền' },
      { en: 'table', ipa: '/ˈteɪbl/', vi: 'bàn' },
      { en: 'spicy', ipa: '/ˈspaɪsi/', vi: 'cay' },
      { en: 'vegetarian', ipa: '/ˌvedʒəˈteriən/', vi: 'ăn chay, món chay' },
      { en: 'delicious', ipa: '/dɪˈlɪʃəs/', vi: 'ngon' },
      { en: 'waiter', ipa: '/ˈweɪtər/', vi: 'người phục vụ' },
      { en: 'dessert', ipa: '/dɪˈzɜːrt/', vi: 'món tráng miệng' },
      { en: 'drink', ipa: '/drɪŋk/', vi: 'đồ uống; uống' }
    ],
    phrases: [
      { en: 'A table for two, please.', vi: 'Cho một bàn hai người.' },
      { en: 'Can I see the menu, please?', vi: 'Cho tôi xem thực đơn được không?' },
      { en: "I'd like the chicken salad.", vi: 'Tôi muốn món salad gà.' },
      { en: 'Is this dish spicy?', vi: 'Món này có cay không?' },
      { en: 'What do you recommend?', vi: 'Bạn gợi ý món gì?' },
      { en: 'Could we have the bill, please?', vi: 'Cho chúng tôi tính tiền.' },
      { en: 'Can I pay by card?', vi: 'Tôi trả bằng thẻ được không?' }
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
      text: 'On Saturday evening, Mai and her friend go to an Italian restaurant. The waiter gives them the menu and some water. Mai orders a mushroom pizza because she is vegetarian. Her friend orders spaghetti with chicken. The food is delicious, but the pizza is very big, so Mai can\'t finish it. For dessert, they share a chocolate cake. Finally, they ask for the bill and pay by card.',
      vi: 'Tối thứ Bảy, Mai và bạn đi ăn ở một nhà hàng Ý. Người phục vụ đưa thực đơn và nước. Mai gọi pizza nấm vì cô ăn chay. Bạn cô gọi mì spaghetti gà. Đồ ăn rất ngon, nhưng pizza quá to nên Mai ăn không hết. Tráng miệng, họ ăn chung một bánh sô-cô-la. Cuối cùng, họ gọi tính tiền và trả bằng thẻ.',
      questions: [
        { q: 'Why does Mai order a mushroom pizza?', options: ['She is vegetarian', 'It is cheap', 'The waiter recommends it'], a: 0 },
        { q: 'What is the problem with the pizza?', options: ['It is cold', 'It is too big', 'It is too spicy'], a: 1 },
        { q: 'How do they pay?', options: ['In cash', 'By card', 'By phone'], a: 1 }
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
      { en: 'price', ipa: '/praɪs/', vi: 'giá' },
      { en: 'cheap', ipa: '/tʃiːp/', vi: 'rẻ' },
      { en: 'expensive', ipa: '/ɪkˈspensɪv/', vi: 'đắt' },
      { en: 'size', ipa: '/saɪz/', vi: 'kích cỡ' },
      { en: 'try on', ipa: '/traɪ ɑːn/', vi: 'mặc thử' },
      { en: 'discount', ipa: '/ˈdɪskaʊnt/', vi: 'giảm giá' },
      { en: 'cash', ipa: '/kæʃ/', vi: 'tiền mặt' },
      { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'biên lai, hóa đơn' },
      { en: 'souvenir', ipa: '/ˌsuːvəˈnɪr/', vi: 'quà lưu niệm' },
      { en: 'fitting room', ipa: '/ˈfɪtɪŋ ruːm/', vi: 'phòng thử đồ' }
    ],
    phrases: [
      { en: 'How much is this?', vi: 'Cái này bao nhiêu tiền?' },
      { en: 'Can I try it on?', vi: 'Tôi mặc thử được không?' },
      { en: 'Do you have a bigger size?', vi: 'Bạn có cỡ lớn hơn không?' },
      { en: "It's too expensive.", vi: 'Đắt quá.' },
      { en: 'Can you give me a discount?', vi: 'Bạn bớt giá cho tôi được không?' },
      { en: "I'm just looking, thanks.", vi: 'Tôi chỉ xem thôi, cảm ơn.' },
      { en: "I'll take it.", vi: 'Tôi lấy cái này.' }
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
        { q: 'Who is the bag for?', options: ['His friend', 'His mother', 'Himself'], a: 1 },
        { q: 'How much does he finally pay for the bag?', options: ['500 baht', '400 baht', '300 baht'], a: 1 },
        { q: 'What does he buy for his friends?', options: ['T-shirts', 'Keychains', 'Food'], a: 1 }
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
      { en: 'museum', ipa: '/mjuˈziːəm/', vi: 'bảo tàng' },
      { en: 'beach', ipa: '/biːtʃ/', vi: 'bãi biển' },
      { en: 'temple', ipa: '/ˈtempl/', vi: 'đền, chùa' },
      { en: 'tour', ipa: '/tʊr/', vi: 'chuyến tham quan' },
      { en: 'guide', ipa: '/ɡaɪd/', vi: 'hướng dẫn viên' },
      { en: 'view', ipa: '/vjuː/', vi: 'quang cảnh' },
      { en: 'entrance fee', ipa: '/ˈentrəns fiː/', vi: 'phí vào cửa' },
      { en: 'take a photo', ipa: '/teɪk ə ˈfoʊtoʊ/', vi: 'chụp ảnh' },
      { en: 'open', ipa: '/ˈoʊpən/', vi: 'mở cửa' },
      { en: 'closed', ipa: '/kloʊzd/', vi: 'đóng cửa' }
    ],
    phrases: [
      { en: 'What time does the museum open?', vi: 'Bảo tàng mấy giờ mở cửa?' },
      { en: 'How much is the entrance fee?', vi: 'Phí vào cửa bao nhiêu?' },
      { en: 'Could you take a photo of us?', vi: 'Bạn chụp giúp chúng tôi một tấm ảnh được không?' },
      { en: 'Can I take photos here?', vi: 'Tôi chụp ảnh ở đây được không?' },
      { en: 'What do you recommend to see here?', vi: 'Ở đây bạn gợi ý nên xem gì?' },
      { en: 'Is there a tour in English?', vi: 'Có tour bằng tiếng Anh không?' },
      { en: 'The view is amazing!', vi: 'Cảnh đẹp tuyệt vời!' }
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
      text: 'Ha Long Bay is one of the most famous places in Vietnam. Every year, millions of tourists come to see its beautiful limestone islands. Most visitors take a boat tour. On the tour, you can swim, go kayaking and visit caves. The best time to visit is from March to May or from September to November, when the weather is nice. Don\'t forget your camera, because the view is amazing!',
      vi: 'Vịnh Hạ Long là một trong những nơi nổi tiếng nhất Việt Nam. Mỗi năm, hàng triệu du khách đến ngắm những hòn đảo đá vôi tuyệt đẹp. Hầu hết du khách đi tour bằng thuyền. Trong tour, bạn có thể bơi, chèo thuyền kayak và thăm hang động. Thời điểm đẹp nhất để đến là từ tháng Ba đến tháng Năm hoặc từ tháng Chín đến tháng Mười Một, khi thời tiết dễ chịu. Đừng quên máy ảnh, vì cảnh ở đây tuyệt đẹp!',
      questions: [
        { q: 'What do most visitors do?', options: ['Take a boat tour', 'Climb mountains', 'Go shopping'], a: 0 },
        { q: 'Which activity is NOT mentioned?', options: ['Kayaking', 'Swimming', 'Fishing'], a: 2 },
        { q: 'Which month is a good time to visit?', options: ['January', 'April', 'July'], a: 1 }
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
      { en: 'help', ipa: '/help/', vi: 'giúp đỡ' },
      { en: 'police', ipa: '/pəˈliːs/', vi: 'cảnh sát' },
      { en: 'hospital', ipa: '/ˈhɑːspɪtl/', vi: 'bệnh viện' },
      { en: 'pharmacy', ipa: '/ˈfɑːrməsi/', vi: 'hiệu thuốc' },
      { en: 'lost', ipa: '/lɔːst/', vi: 'bị mất; bị lạc' },
      { en: 'stolen', ipa: '/ˈstoʊlən/', vi: 'bị đánh cắp' },
      { en: 'sick', ipa: '/sɪk/', vi: 'ốm, bệnh' },
      { en: 'headache', ipa: '/ˈhedeɪk/', vi: 'đau đầu' },
      { en: 'embassy', ipa: '/ˈembəsi/', vi: 'đại sứ quán' },
      { en: 'insurance', ipa: '/ɪnˈʃʊrəns/', vi: 'bảo hiểm' }
    ],
    phrases: [
      { en: 'Help! Please call the police!', vi: 'Cứu với! Làm ơn gọi cảnh sát!' },
      { en: 'I lost my passport.', vi: 'Tôi bị mất hộ chiếu.' },
      { en: 'My wallet was stolen.', vi: 'Ví của tôi bị lấy cắp.' },
      { en: "I don't feel well.", vi: 'Tôi thấy không khỏe.' },
      { en: 'Where is the nearest hospital?', vi: 'Bệnh viện gần nhất ở đâu?' },
      { en: 'I need a doctor.', vi: 'Tôi cần bác sĩ.' },
      { en: 'Can you speak more slowly, please?', vi: 'Bạn nói chậm hơn được không?' }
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
        { q: 'What was wrong with Khoa?', options: ['He lost his passport', 'He felt sick', 'He missed his flight'], a: 1 },
        { q: 'Where did he go for help?', options: ['To a hospital', 'To a pharmacy', 'To the police'], a: 1 },
        { q: 'What does he always carry now?', options: ['Extra money', 'Travel insurance', 'A big map'], a: 1 }
      ]
    },
    writing: [
      { vi: 'Tôi bị mất hộ chiếu.', en: ['I lost my passport.', "I've lost my passport."] },
      { vi: 'Làm ơn giúp tôi!', en: ['Please help me!', 'Help me!', 'Can you help me?'] },
      { vi: 'Bệnh viện gần nhất ở đâu?', en: ['Where is the nearest hospital?', "Where's the nearest hospital?"] },
      { vi: 'Bạn nói chậm hơn được không?', en: ['Can you speak more slowly?', 'Could you speak more slowly?', 'Can you speak slowly?', 'Could you speak slower?', 'Can you speak slower?'] }
    ],
    journal: 'Viết danh sách những thứ cần mang khi đi du lịch nước ngoài và giải thích vì sao.'
  }
];
