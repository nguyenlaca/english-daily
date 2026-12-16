/* English Daily – Từ vựng cấp 4 “Chuyên sâu” cho mọi chủ đề.
   Tự mở khi bạn đã thuộc ≥ 8/10 từ cấp “Nâng cao” của chủ đề đó.
   Mỗi từ: [tiếng Anh, phiên âm, nghĩa, loại từ (cho từ đơn: n/v/adj/adv, để trống với cụm từ)] */
(function () {
  const V4 = {
    greetings: [
      ['introduce myself', '/ˌɪntrəˈduːs maɪˈself/', 'tự giới thiệu bản thân'],
      ['What do you do?', '/wʌt duː juː duː/', 'Bạn làm nghề gì?'],
      ['pleasure', '/ˈpleʒər/', 'niềm vinh hạnh (The pleasure is mine = Tôi mới là người vinh hạnh)', 'n'],
      ['acquaintance', '/əˈkweɪntəns/', 'người quen', 'n'],
      ['greet', '/ɡriːt/', 'chào, chào đón', 'v'],
      ['handshake', '/ˈhændʃeɪk/', 'cái bắt tay', 'n'],
      ['nickname', '/ˈnɪkneɪm/', 'biệt danh, tên thường gọi', 'n'],
      ['get in touch', '/ɡet ɪn tʌtʃ/', 'liên lạc (với ai)'],
      ['say hi to', '/seɪ haɪ tuː/', 'gửi lời chào tới (ai)'],
      ['break the ice', '/breɪk ði aɪs/', 'mở lời cho đỡ ngại, phá vỡ sự ngượng ngùng']
    ],
    numbers: [
      ['calendar', '/ˈkæləndər/', 'lịch (tờ lịch, lịch hẹn)', 'n'],
      ['midnight', '/ˈmɪdnaɪt/', 'nửa đêm (12 giờ đêm)', 'n'],
      ['noon', '/nuːn/', 'buổi trưa (12 giờ trưa)', 'n'],
      ['a.m.', '/ˌeɪ ˈem/', 'giờ buổi sáng (từ 0 giờ đến trước 12 giờ trưa)'],
      ['p.m.', '/ˌpiː ˈem/', 'giờ chiều tối (từ 12 giờ trưa đến trước nửa đêm)'],
      ['hundred', '/ˈhʌndrəd/', 'một trăm', 'num'],
      ['thousand', '/ˈθaʊznd/', 'một nghìn', 'num'],
      ['million', '/ˈmɪljən/', 'một triệu', 'num'],
      ['dozen', '/ˈdʌzn/', 'một tá (12 cái)', 'n'],
      ['in a minute', '/ɪn ə ˈmɪnɪt/', 'một lát nữa thôi, ngay đây']
    ],
    daily: [
      ['alarm clock', '/əˈlɑːrm klɑːk/', 'đồng hồ báo thức'],
      ['snooze', '/snuːz/', 'bấm báo thức để ngủ thêm một chút', 'v'],
      ['iron clothes', '/ˈaɪərn kloʊðz/', 'ủi (là) quần áo'],
      ['water the plants', '/ˈwɔːtər ðə plænts/', 'tưới cây'],
      ['make coffee', '/meɪk ˈkɔːfi/', 'pha cà phê'],
      ['skip breakfast', '/skɪp ˈbrekfəst/', 'bỏ bữa sáng'],
      ['on my way', '/ɑːn maɪ weɪ/', 'đang trên đường (tới)'],
      ['get home', '/ɡet hoʊm/', 'về đến nhà'],
      ['busy schedule', '/ˈbɪzi ˈskedʒuːl/', 'lịch trình bận rộn'],
      ['unwind', '/ʌnˈwaɪnd/', 'thư giãn, xả hơi (sau giờ làm)', 'v']
    ],
    airport: [
      ['check-in counter', '/ˈtʃek ɪn ˈkaʊntər/', 'quầy làm thủ tục (lên máy bay)'],
      ['immigration', '/ˌɪmɪˈɡreɪʃn/', '(quầy) xuất nhập cảnh', 'n'],
      ['boarding time', '/ˈbɔːrdɪŋ taɪm/', 'giờ lên máy bay'],
      ['overhead bin', '/ˌoʊvərˈhed bɪn/', 'ngăn để hành lý phía trên ghế'],
      ['liquids', '/ˈlɪkwɪdz/', 'chất lỏng (nước, dầu gội…)', 'n'],
      ['declare', '/dɪˈkler/', 'khai báo (với hải quan)', 'v'],
      ['lost and found', '/ˌlɔːst ən ˈfaʊnd/', 'nơi giữ đồ thất lạc'],
      ['direct flight', '/dəˈrekt flaɪt/', 'chuyến bay thẳng'],
      ['airline', '/ˈerlaɪn/', 'hãng hàng không', 'n'],
      ['round trip', '/ˌraʊnd ˈtrɪp/', '(vé) khứ hồi']
    ],
    hotel: [
      ['front desk', '/ˌfrʌnt ˈdesk/', 'quầy lễ tân'],
      ['room number', '/ruːm ˈnʌmbər/', 'số phòng'],
      ['key card', '/ˈkiː kɑːrd/', 'thẻ từ mở cửa phòng'],
      ['safe', '/seɪf/', 'két sắt (trong phòng)', 'n'],
      ['toiletries', '/ˈtɔɪlətriz/', 'đồ dùng vệ sinh cá nhân (bàn chải, dầu gội…)', 'n'],
      ['shuttle bus', '/ˈʃʌtl bʌs/', 'xe đưa đón (của khách sạn)'],
      ['non-smoking room', '/ˌnɑːn ˈsmoʊkɪŋ ruːm/', 'phòng không hút thuốc'],
      ['sea view', '/ˌsiː ˈvjuː/', 'hướng nhìn ra biển'],
      ['leave my luggage', '/liːv maɪ ˈlʌɡɪdʒ/', 'gửi lại hành lý (sau khi trả phòng)'],
      ['noisy', '/ˈnɔɪzi/', 'ồn ào', 'adj']
    ],
    directions: [
      ['crosswalk', '/ˈkrɔːswɔːk/', 'vạch kẻ đường cho người đi bộ', 'n'],
      ['roundabout', '/ˈraʊndəbaʊt/', 'vòng xoay, bùng binh', 'n'],
      ['sign', '/saɪn/', 'biển báo, bảng chỉ dẫn', 'n'],
      ['alley', '/ˈæli/', 'hẻm, ngõ', 'n'],
      ['main road', '/ˌmeɪn ˈroʊd/', 'đường lớn, đường chính'],
      ['at the end of', '/æt ði ˈend əv/', 'ở cuối (con đường…)'],
      ['cross the street', '/krɔːs ðə striːt/', 'băng qua đường'],
      ['keep going', '/kiːp ˈɡoʊɪŋ/', 'cứ đi tiếp'],
      ['on your left', '/ɑːn jʊr left/', 'ở phía bên trái của bạn'],
      ['How far is it?', '/haʊ fɑːr ɪz ɪt/', 'Có xa không? (Cách bao xa?)']
    ],
    transport: [
      ['timetable', '/ˈtaɪmteɪbl/', 'bảng giờ chạy (tàu, xe)', 'n'],
      ['sleeper bus', '/ˈsliːpər bʌs/', 'xe khách giường nằm'],
      ['change trains', '/tʃeɪndʒ treɪnz/', 'đổi tàu, chuyển tàu'],
      ['next stop', '/ˌnekst ˈstɑːp/', 'trạm (điểm dừng) kế tiếp'],
      ['meter', '/ˈmiːtər/', 'đồng hồ tính tiền (taxi)', 'n'],
      ['luggage rack', '/ˈlʌɡɪdʒ ræk/', 'giá (kệ) để hành lý'],
      ['route', '/ruːt/', 'tuyến đường, lộ trình', 'n'],
      ['on board', '/ɑːn ˈbɔːrd/', 'ở trên (xe, tàu, máy bay)'],
      ['book a ride', '/bʊk ə raɪd/', 'đặt xe (qua ứng dụng)'],
      ['slow down', '/sloʊ daʊn/', 'chạy chậm lại']
    ],
    restaurant: [
      ['portion', '/ˈpɔːrʃn/', 'phần ăn, khẩu phần', 'n'],
      ['side dish', '/ˈsaɪd dɪʃ/', 'món ăn kèm'],
      ['refill', '/ˈriːfɪl/', 'lần rót thêm, lấy thêm (đồ uống)', 'n'],
      ['medium rare', '/ˌmiːdiəm ˈrer/', '(thịt bò) chín tái vừa'],
      ['bitter', '/ˈbɪtər/', 'đắng', 'adj'],
      ['sour', '/ˈsaʊər/', 'chua', 'adj'],
      ['for here or to go', '/fər hɪr ɔːr tə ɡoʊ/', 'ăn ở đây hay mang đi?'],
      ['leftovers', '/ˈleftoʊvərz/', 'đồ ăn thừa (gói mang về)', 'n'],
      ['Check, please!', '/tʃek pliːz/', 'Tính tiền giúp tôi!'],
      ['recommendation', '/ˌrekəmenˈdeɪʃn/', 'món gợi ý, lời giới thiệu', 'n']
    ],
    shopping: [
      ['price tag', '/ˈpraɪs tæɡ/', 'nhãn (mác) ghi giá'],
      ['checkout', '/ˈtʃekaʊt/', 'quầy thanh toán', 'n'],
      ['cashier', '/kæˈʃɪr/', 'nhân viên thu ngân', 'n'],
      ['in stock', '/ɪn ˈstɑːk/', 'còn hàng'],
      ['quality', '/ˈkwɑːləti/', 'chất lượng', 'n'],
      ['handmade', '/ˌhændˈmeɪd/', 'làm bằng tay, thủ công', 'adj'],
      ['just looking', '/dʒʌst ˈlʊkɪŋ/', '(tôi) chỉ xem thôi'],
      ['on sale', '/ɑːn ˈseɪl/', 'đang giảm giá'],
      ['fixed price', '/ˌfɪkst ˈpraɪs/', 'giá cố định (không mặc cả)'],
      ['shopping list', '/ˈʃɑːpɪŋ lɪst/', 'danh sách đồ cần mua']
    ],
    sightseeing: [
      ['ticket booth', '/ˈtɪkɪt buːθ/', 'quầy (chòi) bán vé'],
      ['scenery', '/ˈsiːnəri/', 'phong cảnh', 'n'],
      ['crowded', '/ˈkraʊdɪd/', 'đông đúc', 'adj'],
      ['cave', '/keɪv/', 'hang động', 'n'],
      ['lake', '/leɪk/', 'hồ', 'n'],
      ['sunset', '/ˈsʌnset/', 'hoàng hôn', 'n'],
      ['sunrise', '/ˈsʌnraɪz/', 'bình minh', 'n'],
      ['heritage site', '/ˈherɪtɪdʒ saɪt/', 'khu di sản'],
      ['itinerary', '/aɪˈtɪnəreri/', 'lịch trình chuyến đi', 'n'],
      ['No photos allowed', '/noʊ ˈfoʊtoʊz əˈlaʊd/', 'Không được chụp ảnh']
    ],
    emergency: [
      ['bleeding', '/ˈbliːdɪŋ/', 'đang chảy máu', 'adj'],
      ['cough', '/kɔːf/', 'ho; cơn ho', 'n'],
      ['sore throat', '/ˌsɔːr ˈθroʊt/', 'đau họng'],
      ['injury', '/ˈɪndʒəri/', 'vết thương, chấn thương', 'n'],
      ['clinic', '/ˈklɪnɪk/', 'phòng khám', 'n'],
      ['police station', '/pəˈliːs ˈsteɪʃn/', 'đồn cảnh sát'],
      ['allergy', '/ˈælərdʒi/', 'bệnh dị ứng', 'n'],
      ['first aid', '/ˌfɜːrst ˈeɪd/', 'sơ cứu'],
      ['emergency number', '/ɪˈmɜːrdʒənsi ˈnʌmbər/', 'số điện thoại khẩn cấp'],
      ['rob', '/rɑːb/', 'cướp (ai đó)', 'v']
    ],
    smalltalk: [
      ['originally', '/əˈrɪdʒənəli/', 'vốn là, gốc là (Where are you originally from?)', 'adv'],
      ['What brings you here?', '/wʌt brɪŋz juː hɪr/', 'Điều gì đưa bạn đến đây?'],
      ['traveler', '/ˈtrævələr/', 'du khách, người đi du lịch', 'n'],
      ['friendly', '/ˈfrendli/', 'thân thiện', 'adj'],
      ['impression', '/ɪmˈpreʃn/', 'ấn tượng', 'n'],
      ['by the way', '/baɪ ðə weɪ/', 'nhân tiện, à mà này'],
      ['definitely', '/ˈdefɪnətli/', 'chắc chắn rồi', 'adv'],
      ['take care', '/teɪk ˈker/', 'bảo trọng nhé, giữ gìn sức khỏe'],
      ['Have you been to…?', '/hæv juː bɪn tuː/', 'Bạn đã từng đến … chưa?'],
      ['pretty good', '/ˈprɪti ɡʊd/', 'khá tốt, cũng ổn']
    ],
    clarify: [
      ['accent', '/ˈæksent/', 'giọng (vùng miền)', 'n'],
      ['pronounce', '/prəˈnaʊns/', 'phát âm', 'v'],
      ['confused', '/kənˈfjuːzd/', 'bối rối, chưa hiểu', 'adj'],
      ['clarify', '/ˈklærəfaɪ/', 'làm rõ, giải thích rõ', 'v'],
      ['How do you say … in English?', '/haʊ duː juː seɪ … ɪn ˈɪŋɡlɪʃ/', '… nói bằng tiếng Anh thế nào?'],
      ['meaning', '/ˈmiːnɪŋ/', 'nghĩa (của từ)', 'n'],
      ['type it', '/taɪp ɪt/', 'gõ (chữ) ra'],
      ['Could you speak up?', '/kʊd juː spiːk ʌp/', 'Bạn nói to hơn được không?'],
      ['let me check', '/let miː tʃek/', 'để tôi kiểm tra'],
      ['misunderstand', '/ˌmɪsʌndərˈstænd/', 'hiểu lầm', 'v']
    ],
    money: [
      ['tax', '/tæks/', 'thuế', 'n'],
      ['invoice', '/ˈɪnvɔɪs/', 'hóa đơn (VAT, hóa đơn đỏ)', 'n'],
      ['balance', '/ˈbæləns/', 'số dư (tài khoản)', 'n'],
      ['e-wallet', '/ˈiː ˌwɑːlɪt/', 'ví điện tử', 'n'],
      ['bank transfer', '/ˈbæŋk ˌtrænsfɜːr/', 'chuyển khoản ngân hàng'],
      ['afford', '/əˈfɔːrd/', 'đủ tiền (để mua)', 'v'],
      ['in cash', '/ɪn ˈkæʃ/', 'bằng tiền mặt'],
      ['by card', '/baɪ ˈkɑːrd/', 'bằng thẻ'],
      ['installment', '/ɪnˈstɔːlmənt/', 'khoản trả góp', 'n'],
      ['worth it', '/ˈwɜːrθ ɪt/', 'đáng (tiền, công sức)']
    ],
    phone: [
      ['text', '/tekst/', 'nhắn tin', 'v'],
      ['voicemail', '/ˈvɔɪsmeɪl/', 'hộp thư thoại', 'n'],
      ['missed call', '/ˌmɪst ˈkɔːl/', 'cuộc gọi nhỡ'],
      ['ring', '/rɪŋ/', 'đổ chuông', 'v'],
      ['low battery', '/ˌloʊ ˈbætri/', 'pin yếu'],
      ['weak signal', '/ˌwiːk ˈsɪɡnəl/', 'sóng yếu'],
      ['hotspot', '/ˈhɑːtspɑːt/', 'điểm phát Wi-Fi (từ điện thoại)', 'n'],
      ['log in', '/ˌlɔːɡ ˈɪn/', 'đăng nhập'],
      ['update', '/ʌpˈdeɪt/', 'cập nhật', 'v'],
      ['Can you hear me?', '/kən juː hɪr miː/', 'Bạn có nghe tôi nói không?']
    ],
    weather: [
      ['thunder', '/ˈθʌndər/', 'sấm', 'n'],
      ['lightning', '/ˈlaɪtnɪŋ/', 'tia chớp', 'n'],
      ['breeze', '/briːz/', 'gió nhẹ, làn gió', 'n'],
      ['snow', '/snoʊ/', 'tuyết; tuyết rơi', 'n'],
      ['spring', '/sprɪŋ/', 'mùa xuân', 'n'],
      ['autumn', '/ˈɔːtəm/', 'mùa thu', 'n'],
      ['drizzle', '/ˈdrɪzl/', 'mưa phùn', 'n'],
      ['flood', '/flʌd/', 'lũ lụt', 'n'],
      ['chilly', '/ˈtʃɪli/', 'se lạnh', 'adj'],
      ['It looks like rain.', '/ɪt lʊks laɪk reɪn/', 'Trời có vẻ sắp mưa.']
    ],
    family: [
      ['grandparents', '/ˈɡrænperənts/', 'ông bà', 'n'],
      ['niece', '/niːs/', 'cháu gái (con của anh chị em)', 'n'],
      ['nephew', '/ˈnefjuː/', 'cháu trai (con của anh chị em)', 'n'],
      ['twins', '/twɪnz/', 'cặp sinh đôi', 'n'],
      ['stepmother', '/ˈstepmʌðər/', 'mẹ kế', 'n'],
      ['siblings', '/ˈsɪblɪŋz/', 'anh chị em ruột', 'n'],
      ['grandchildren', '/ˈɡræntʃɪldrən/', 'các cháu (của ông bà)', 'n'],
      ['divorced', '/dɪˈvɔːrst/', 'đã ly hôn', 'adj'],
      ['look like', '/ˈlʊk laɪk/', 'trông giống (ai)'],
      ['partner', '/ˈpɑːrtnər/', 'bạn đời, người yêu', 'n']
    ],
    fooddrink: [
      ['shrimp', '/ʃrɪmp/', 'con tôm', 'n'],
      ['crab', '/kræb/', 'con cua', 'n'],
      ['tofu', '/ˈtoʊfuː/', 'đậu phụ', 'n'],
      ['garlic', '/ˈɡɑːrlɪk/', 'tỏi', 'n'],
      ['chili', '/ˈtʃɪli/', 'ớt', 'n'],
      ['fish sauce', '/ˈfɪʃ sɔːs/', 'nước mắm'],
      ['sticky rice', '/ˌstɪki ˈraɪs/', 'xôi, gạo nếp'],
      ['smoothie', '/ˈsmuːði/', 'sinh tố', 'n'],
      ['coconut', '/ˈkoʊkənʌt/', 'quả dừa', 'n'],
      ['iced milk coffee', '/aɪst mɪlk ˈkɔːfi/', 'cà phê sữa đá']
    ],
    clothes: [
      ['coat', '/koʊt/', 'áo khoác (dài)', 'n'],
      ['sweater', '/ˈswetər/', 'áo len', 'n'],
      ['jeans', '/dʒiːnz/', 'quần jean', 'n'],
      ['belt', '/belt/', 'thắt lưng', 'n'],
      ['scarf', '/skɑːrf/', 'khăn quàng cổ', 'n'],
      ['sneakers', '/ˈsniːkərz/', 'giày thể thao', 'n'],
      ['purple', '/ˈpɜːrpl/', 'màu tím', 'adj'],
      ['orange', '/ˈɔːrɪndʒ/', 'màu cam', 'adj'],
      ['gray', '/ɡreɪ/', 'màu xám', 'adj'],
      ['fit', '/fɪt/', 'vừa (kích cỡ)', 'v']
    ],
    home: [
      ['roof', '/ruːf/', 'mái nhà', 'n'],
      ['ceiling', '/ˈsiːlɪŋ/', 'trần nhà', 'n'],
      ['wall', '/wɔːl/', 'bức tường', 'n'],
      ['shelf', '/ʃelf/', 'cái kệ, giá để đồ', 'n'],
      ['washing machine', '/ˈwɑːʃɪŋ məˌʃiːn/', 'máy giặt'],
      ['microwave', '/ˈmaɪkrəweɪv/', 'lò vi sóng', 'n'],
      ['sink', '/sɪŋk/', 'bồn rửa', 'n'],
      ['landlord', '/ˈlændlɔːrd/', 'chủ nhà (cho thuê)', 'n'],
      ['neighborhood', '/ˈneɪbərhʊd/', 'khu phố, khu dân cư', 'n'],
      ['vacuum', '/ˈvækjuːm/', 'hút bụi', 'v']
    ],
    work: [
      ['interview', '/ˈɪntərvjuː/', 'buổi phỏng vấn', 'n'],
      ['manager', '/ˈmænɪdʒər/', 'người quản lý', 'n'],
      ['employee', '/ɪmˈplɔɪiː/', 'nhân viên', 'n'],
      ['resign', '/rɪˈzaɪn/', 'nghỉ việc, từ chức', 'v'],
      ['business trip', '/ˈbɪznəs trɪp/', 'chuyến công tác'],
      ['shift', '/ʃɪft/', 'ca làm việc', 'n'],
      ['skills', '/skɪlz/', 'các kỹ năng', 'n'],
      ['report', '/rɪˈpɔːrt/', 'bản báo cáo', 'n'],
      ['team', '/tiːm/', 'nhóm, đội', 'n'],
      ['get paid', '/ɡet ˈpeɪd/', 'được trả lương']
    ],
    hobbies: [
      ['photography', '/fəˈtɑːɡrəfi/', 'nhiếp ảnh', 'n'],
      ['cooking', '/ˈkʊkɪŋ/', 'việc nấu ăn', 'n'],
      ['guitar', '/ɡɪˈtɑːr/', 'đàn ghi-ta', 'n'],
      ['piano', '/piˈænoʊ/', 'đàn piano', 'n'],
      ['chess', '/tʃes/', 'cờ vua', 'n'],
      ['cycling', '/ˈsaɪklɪŋ/', 'đạp xe', 'n'],
      ['collect', '/kəˈlekt/', 'sưu tầm', 'v'],
      ['volunteer', '/ˌvɑːlənˈtɪr/', 'làm tình nguyện', 'v'],
      ['podcast', '/ˈpɑːdkæst/', 'chương trình nghe (podcast)', 'n'],
      ['in my spare time', '/ɪn maɪ ˌsper ˈtaɪm/', 'lúc rảnh rỗi']
    ]
  };
  const G = window.GLOSS || {};
  (window.TOPICS || []).forEach(t => {
    (V4[t.id] || []).forEach(([en, ipa, vi, pos]) => {
      if (t.vocab.some(w => w.en === en)) return;
      t.vocab.push({ en, ipa, vi, level: 4 });
      const k = en.toLowerCase();
      if (pos && G[k] == null) G[k] = pos + '|' + vi;
    });
  });
})();
