export interface Word {
  id: string;
  english: string;
  vietnamese: string;
  pronunciation: string;
  example: string;
  exampleVi: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  imageKeyword?: string;
}

export interface Lesson {
  id: string;
  title: string;
  titleVi: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  icon: string;
  words: Word[];
  grammar?: GrammarPoint[];
}

export interface GrammarPoint {
  title: string;
  explanation: string;
  examples: string[];
}

export const ALL_LESSONS: Lesson[] = [
  // === BEGINNER ===
  {
    id: 'greetings',
    title: 'Greetings & Introductions',
    titleVi: 'Chào hỏi & Giới thiệu',
    description: 'Learn how to greet people and introduce yourself',
    level: 'beginner',
    category: 'Daily Life',
    icon: '👋',
    words: [
      { id: 'g1', english: 'Hello', vietnamese: 'Xin chào', pronunciation: '/həˈloʊ/', example: 'Hello, how are you?', exampleVi: 'Xin chào, bạn có khỏe không?', level: 'beginner', category: 'Greetings' },
      { id: 'g2', english: 'Goodbye', vietnamese: 'Tạm biệt', pronunciation: '/ˌɡʊdˈbaɪ/', example: 'Goodbye, see you tomorrow!', exampleVi: 'Tạm biệt, hẹn gặp lại ngày mai!', level: 'beginner', category: 'Greetings' },
      { id: 'g3', english: 'Thank you', vietnamese: 'Cảm ơn', pronunciation: '/ˈθæŋk juː/', example: 'Thank you for your help.', exampleVi: 'Cảm ơn vì sự giúp đỡ của bạn.', level: 'beginner', category: 'Greetings' },
      { id: 'g4', english: 'Please', vietnamese: 'Làm ơn', pronunciation: '/pliːz/', example: 'Please help me.', exampleVi: 'Làm ơn giúp tôi.', level: 'beginner', category: 'Greetings' },
      { id: 'g5', english: 'Sorry', vietnamese: 'Xin lỗi', pronunciation: '/ˈsɒri/', example: 'I am sorry for being late.', exampleVi: 'Tôi xin lỗi vì đến muộn.', level: 'beginner', category: 'Greetings' },
      { id: 'g6', english: 'Welcome', vietnamese: 'Chào mừng', pronunciation: '/ˈwelkəm/', example: 'Welcome to our school!', exampleVi: 'Chào mừng đến trường của chúng tôi!', level: 'beginner', category: 'Greetings' },
      { id: 'g7', english: 'Nice to meet you', vietnamese: 'Rất vui được gặp bạn', pronunciation: '/naɪs tə miːt juː/', example: 'Nice to meet you, my name is Tom.', exampleVi: 'Rất vui được gặp bạn, tên tôi là Tom.', level: 'beginner', category: 'Greetings' },
      { id: 'g8', english: 'Good morning', vietnamese: 'Chào buổi sáng', pronunciation: '/ɡʊd ˈmɔːrnɪŋ/', example: 'Good morning, did you sleep well?', exampleVi: 'Chào buổi sáng, bạn ngủ ngon không?', level: 'beginner', category: 'Greetings' },
      { id: 'g9', english: 'Good evening', vietnamese: 'Chào buổi tối', pronunciation: '/ɡʊd ˈiːvnɪŋ/', example: 'Good evening, everyone!', exampleVi: 'Chào buổi tối, mọi người!', level: 'beginner', category: 'Greetings' },
      { id: 'g10', english: 'How are you', vietnamese: 'Bạn có khỏe không', pronunciation: '/haʊ ɑːr juː/', example: 'How are you doing today?', exampleVi: 'Hôm nay bạn thế nào?', level: 'beginner', category: 'Greetings' },
    ]
  },
  {
    id: 'numbers',
    title: 'Numbers & Counting',
    titleVi: 'Số đếm',
    description: 'Master numbers from 1 to 1000',
    level: 'beginner',
    category: 'Daily Life',
    icon: '🔢',
    words: [
      { id: 'n1', english: 'One', vietnamese: 'Một', pronunciation: '/wʌn/', example: 'I have one apple.', exampleVi: 'Tôi có một quả táo.', level: 'beginner', category: 'Numbers' },
      { id: 'n2', english: 'Two', vietnamese: 'Hai', pronunciation: '/tuː/', example: 'There are two cats.', exampleVi: 'Có hai con mèo.', level: 'beginner', category: 'Numbers' },
      { id: 'n3', english: 'Three', vietnamese: 'Ba', pronunciation: '/θriː/', example: 'She has three brothers.', exampleVi: 'Cô ấy có ba anh em trai.', level: 'beginner', category: 'Numbers' },
      { id: 'n4', english: 'Four', vietnamese: 'Bốn', pronunciation: '/fɔːr/', example: 'The table has four legs.', exampleVi: 'Cái bàn có bốn chân.', level: 'beginner', category: 'Numbers' },
      { id: 'n5', english: 'Five', vietnamese: 'Năm', pronunciation: '/faɪv/', example: 'I work five days a week.', exampleVi: 'Tôi làm việc năm ngày một tuần.', level: 'beginner', category: 'Numbers' },
      { id: 'n6', english: 'Ten', vietnamese: 'Mười', pronunciation: '/ten/', example: 'Ten students passed the exam.', exampleVi: 'Mười học sinh đã vượt qua kỳ thi.', level: 'beginner', category: 'Numbers' },
      { id: 'n7', english: 'Twenty', vietnamese: 'Hai mươi', pronunciation: '/ˈtwenti/', example: 'I am twenty years old.', exampleVi: 'Tôi hai mươi tuổi.', level: 'beginner', category: 'Numbers' },
      { id: 'n8', english: 'Hundred', vietnamese: 'Một trăm', pronunciation: '/ˈhʌndrəd/', example: 'There are a hundred pages.', exampleVi: 'Có một trăm trang.', level: 'beginner', category: 'Numbers' },
      { id: 'n9', english: 'Thousand', vietnamese: 'Một nghìn', pronunciation: '/ˈθaʊzənd/', example: 'A thousand people attended.', exampleVi: 'Một nghìn người tham dự.', level: 'beginner', category: 'Numbers' },
      { id: 'n10', english: 'Million', vietnamese: 'Một triệu', pronunciation: '/ˈmɪliən/', example: 'The city has a million residents.', exampleVi: 'Thành phố có một triệu dân.', level: 'beginner', category: 'Numbers' },
    ]
  },
  {
    id: 'colors',
    title: 'Colors',
    titleVi: 'Màu sắc',
    description: 'Learn all basic and advanced colors',
    level: 'beginner',
    category: 'Daily Life',
    icon: '🎨',
    words: [
      { id: 'c1', english: 'Red', vietnamese: 'Đỏ', pronunciation: '/red/', example: 'The apple is red.', exampleVi: 'Quả táo màu đỏ.', level: 'beginner', category: 'Colors' },
      { id: 'c2', english: 'Blue', vietnamese: 'Xanh dương', pronunciation: '/bluː/', example: 'The sky is blue.', exampleVi: 'Bầu trời màu xanh dương.', level: 'beginner', category: 'Colors' },
      { id: 'c3', english: 'Green', vietnamese: 'Xanh lá', pronunciation: '/ɡriːn/', example: 'The grass is green.', exampleVi: 'Cỏ màu xanh lá.', level: 'beginner', category: 'Colors' },
      { id: 'c4', english: 'Yellow', vietnamese: 'Vàng', pronunciation: '/ˈjeloʊ/', example: 'The sun is yellow.', exampleVi: 'Mặt trời màu vàng.', level: 'beginner', category: 'Colors' },
      { id: 'c5', english: 'Orange', vietnamese: 'Cam', pronunciation: '/ˈɔːrɪndʒ/', example: 'She wore an orange dress.', exampleVi: 'Cô ấy mặc váy màu cam.', level: 'beginner', category: 'Colors' },
      { id: 'c6', english: 'Purple', vietnamese: 'Tím', pronunciation: '/ˈpɜːrpl/', example: 'Purple is my favorite color.', exampleVi: 'Tím là màu yêu thích của tôi.', level: 'beginner', category: 'Colors' },
      { id: 'c7', english: 'Black', vietnamese: 'Đen', pronunciation: '/blæk/', example: 'He has a black cat.', exampleVi: 'Anh ấy có một con mèo đen.', level: 'beginner', category: 'Colors' },
      { id: 'c8', english: 'White', vietnamese: 'Trắng', pronunciation: '/waɪt/', example: 'Snow is white.', exampleVi: 'Tuyết màu trắng.', level: 'beginner', category: 'Colors' },
      { id: 'c9', english: 'Pink', vietnamese: 'Hồng', pronunciation: '/pɪŋk/', example: 'The flowers are pink.', exampleVi: 'Những bông hoa màu hồng.', level: 'beginner', category: 'Colors' },
      { id: 'c10', english: 'Brown', vietnamese: 'Nâu', pronunciation: '/braʊn/', example: 'The dog has brown fur.', exampleVi: 'Con chó có bộ lông màu nâu.', level: 'beginner', category: 'Colors' },
    ]
  },
  {
    id: 'family',
    title: 'Family Members',
    titleVi: 'Các thành viên gia đình',
    description: 'Talk about your family in English',
    level: 'beginner',
    category: 'Daily Life',
    icon: '👨‍👩‍👧‍👦',
    words: [
      { id: 'f1', english: 'Father', vietnamese: 'Cha', pronunciation: '/ˈfɑːðər/', example: 'My father is a doctor.', exampleVi: 'Cha tôi là bác sĩ.', level: 'beginner', category: 'Family' },
      { id: 'f2', english: 'Mother', vietnamese: 'Mẹ', pronunciation: '/ˈmʌðər/', example: 'My mother cooks delicious food.', exampleVi: 'Mẹ tôi nấu ăn rất ngon.', level: 'beginner', category: 'Family' },
      { id: 'f3', english: 'Brother', vietnamese: 'Anh/em trai', pronunciation: '/ˈbrʌðər/', example: 'My brother plays football.', exampleVi: 'Anh trai tôi chơi bóng đá.', level: 'beginner', category: 'Family' },
      { id: 'f4', english: 'Sister', vietnamese: 'Chị/em gái', pronunciation: '/ˈsɪstər/', example: 'My sister is very smart.', exampleVi: 'Em gái tôi rất thông minh.', level: 'beginner', category: 'Family' },
      { id: 'f5', english: 'Grandmother', vietnamese: 'Bà', pronunciation: '/ˈɡrænmʌðər/', example: 'My grandmother tells great stories.', exampleVi: 'Bà tôi kể chuyện rất hay.', level: 'beginner', category: 'Family' },
      { id: 'f6', english: 'Grandfather', vietnamese: 'Ông', pronunciation: '/ˈɡrænfɑːðər/', example: 'My grandfather is very wise.', exampleVi: 'Ông tôi rất khôn ngoan.', level: 'beginner', category: 'Family' },
      { id: 'f7', english: 'Uncle', vietnamese: 'Chú/cậu', pronunciation: '/ˈʌŋkl/', example: 'My uncle lives in Ha Noi.', exampleVi: 'Chú tôi sống ở Hà Nội.', level: 'beginner', category: 'Family' },
      { id: 'f8', english: 'Aunt', vietnamese: 'Cô/dì', pronunciation: '/ænt/', example: 'My aunt makes great cakes.', exampleVi: 'Cô tôi làm bánh rất ngon.', level: 'beginner', category: 'Family' },
      { id: 'f9', english: 'Cousin', vietnamese: 'Anh/em họ', pronunciation: '/ˈkʌzn/', example: 'My cousin visits us every year.', exampleVi: 'Anh họ tôi thăm chúng tôi mỗi năm.', level: 'beginner', category: 'Family' },
      { id: 'f10', english: 'Children', vietnamese: 'Trẻ em / con cái', pronunciation: '/ˈtʃɪldrən/', example: 'They have three children.', exampleVi: 'Họ có ba đứa con.', level: 'beginner', category: 'Family' },
    ]
  },
  {
    id: 'food_basic',
    title: 'Food & Drinks',
    titleVi: 'Thức ăn & Đồ uống',
    description: 'Essential vocabulary for food and drinks',
    level: 'beginner',
    category: 'Food',
    icon: '🍜',
    words: [
      { id: 'fd1', english: 'Rice', vietnamese: 'Cơm / Gạo', pronunciation: '/raɪs/', example: 'I eat rice every day.', exampleVi: 'Tôi ăn cơm mỗi ngày.', level: 'beginner', category: 'Food' },
      { id: 'fd2', english: 'Bread', vietnamese: 'Bánh mì', pronunciation: '/bred/', example: 'She buys bread every morning.', exampleVi: 'Cô ấy mua bánh mì mỗi buổi sáng.', level: 'beginner', category: 'Food' },
      { id: 'fd3', english: 'Water', vietnamese: 'Nước', pronunciation: '/ˈwɔːtər/', example: 'Drink more water every day.', exampleVi: 'Uống nhiều nước mỗi ngày.', level: 'beginner', category: 'Food' },
      { id: 'fd4', english: 'Milk', vietnamese: 'Sữa', pronunciation: '/mɪlk/', example: 'Children need to drink milk.', exampleVi: 'Trẻ em cần uống sữa.', level: 'beginner', category: 'Food' },
      { id: 'fd5', english: 'Coffee', vietnamese: 'Cà phê', pronunciation: '/ˈkɒfi/', example: 'I drink coffee every morning.', exampleVi: 'Tôi uống cà phê mỗi buổi sáng.', level: 'beginner', category: 'Food' },
      { id: 'fd6', english: 'Tea', vietnamese: 'Trà', pronunciation: '/tiː/', example: 'Green tea is very healthy.', exampleVi: 'Trà xanh rất tốt cho sức khỏe.', level: 'beginner', category: 'Food' },
      { id: 'fd7', english: 'Egg', vietnamese: 'Trứng', pronunciation: '/eɡ/', example: 'I like fried eggs for breakfast.', exampleVi: 'Tôi thích trứng chiên cho bữa sáng.', level: 'beginner', category: 'Food' },
      { id: 'fd8', english: 'Fruit', vietnamese: 'Trái cây', pronunciation: '/fruːt/', example: 'Eating fruit is good for health.', exampleVi: 'Ăn trái cây tốt cho sức khỏe.', level: 'beginner', category: 'Food' },
      { id: 'fd9', english: 'Meat', vietnamese: 'Thịt', pronunciation: '/miːt/', example: 'This restaurant serves great meat.', exampleVi: 'Nhà hàng này phục vụ thịt rất ngon.', level: 'beginner', category: 'Food' },
      { id: 'fd10', english: 'Vegetables', vietnamese: 'Rau củ', pronunciation: '/ˈvedʒtəbəlz/', example: 'Eat more vegetables to stay healthy.', exampleVi: 'Ăn nhiều rau củ để khỏe mạnh.', level: 'beginner', category: 'Food' },
    ]
  },
  {
    id: 'animals',
    title: 'Animals',
    titleVi: 'Động vật',
    description: 'Learn names of common animals',
    level: 'beginner',
    category: 'Nature',
    icon: '🐾',
    words: [
      { id: 'a1', english: 'Dog', vietnamese: 'Chó', pronunciation: '/dɒɡ/', example: 'My dog is very playful.', exampleVi: 'Con chó của tôi rất nghịch ngợm.', level: 'beginner', category: 'Animals' },
      { id: 'a2', english: 'Cat', vietnamese: 'Mèo', pronunciation: '/kæt/', example: 'The cat sleeps all day.', exampleVi: 'Con mèo ngủ cả ngày.', level: 'beginner', category: 'Animals' },
      { id: 'a3', english: 'Bird', vietnamese: 'Chim', pronunciation: '/bɜːrd/', example: 'Birds can fly very high.', exampleVi: 'Chim có thể bay rất cao.', level: 'beginner', category: 'Animals' },
      { id: 'a4', english: 'Fish', vietnamese: 'Cá', pronunciation: '/fɪʃ/', example: 'I have five fish in my tank.', exampleVi: 'Tôi có năm con cá trong bể.', level: 'beginner', category: 'Animals' },
      { id: 'a5', english: 'Horse', vietnamese: 'Ngựa', pronunciation: '/hɔːrs/', example: 'She loves riding horses.', exampleVi: 'Cô ấy thích cưỡi ngựa.', level: 'beginner', category: 'Animals' },
      { id: 'a6', english: 'Elephant', vietnamese: 'Voi', pronunciation: '/ˈelɪfənt/', example: 'Elephants have good memory.', exampleVi: 'Voi có trí nhớ tốt.', level: 'beginner', category: 'Animals' },
      { id: 'a7', english: 'Tiger', vietnamese: 'Hổ', pronunciation: '/ˈtaɪɡər/', example: 'Tigers are endangered animals.', exampleVi: 'Hổ là động vật đang bị đe dọa tuyệt chủng.', level: 'beginner', category: 'Animals' },
      { id: 'a8', english: 'Monkey', vietnamese: 'Khỉ', pronunciation: '/ˈmʌŋki/', example: 'Monkeys love to eat bananas.', exampleVi: 'Khỉ thích ăn chuối.', level: 'beginner', category: 'Animals' },
      { id: 'a9', english: 'Snake', vietnamese: 'Rắn', pronunciation: '/sneɪk/', example: 'Some snakes are very dangerous.', exampleVi: 'Một số loài rắn rất nguy hiểm.', level: 'beginner', category: 'Animals' },
      { id: 'a10', english: 'Rabbit', vietnamese: 'Thỏ', pronunciation: '/ˈræbɪt/', example: 'The rabbit runs very fast.', exampleVi: 'Con thỏ chạy rất nhanh.', level: 'beginner', category: 'Animals' },
    ]
  },
  // === INTERMEDIATE ===
  {
    id: 'travel',
    title: 'Travel & Transportation',
    titleVi: 'Du lịch & Phương tiện',
    description: 'Essential phrases for traveling',
    level: 'intermediate',
    category: 'Travel',
    icon: '✈️',
    words: [
      { id: 't1', english: 'Airport', vietnamese: 'Sân bay', pronunciation: '/ˈeərpɔːrt/', example: 'We need to be at the airport by 6am.', exampleVi: 'Chúng ta cần đến sân bay lúc 6 giờ sáng.', level: 'intermediate', category: 'Travel' },
      { id: 't2', english: 'Passport', vietnamese: 'Hộ chiếu', pronunciation: '/ˈpæspɔːrt/', example: 'Don\'t forget your passport.', exampleVi: 'Đừng quên hộ chiếu của bạn.', level: 'intermediate', category: 'Travel' },
      { id: 't3', english: 'Reservation', vietnamese: 'Đặt chỗ', pronunciation: '/ˌrezərˈveɪʃn/', example: 'I made a reservation at the hotel.', exampleVi: 'Tôi đã đặt phòng khách sạn.', level: 'intermediate', category: 'Travel' },
      { id: 't4', english: 'Departure', vietnamese: 'Khởi hành', pronunciation: '/dɪˈpɑːrtʃər/', example: 'The departure time is 9 PM.', exampleVi: 'Giờ khởi hành là 9 giờ tối.', level: 'intermediate', category: 'Travel' },
      { id: 't5', english: 'Destination', vietnamese: 'Điểm đến', pronunciation: '/ˌdestɪˈneɪʃn/', example: 'What is your destination?', exampleVi: 'Điểm đến của bạn là gì?', level: 'intermediate', category: 'Travel' },
      { id: 't6', english: 'Luggage', vietnamese: 'Hành lý', pronunciation: '/ˈlʌɡɪdʒ/', example: 'Please label your luggage.', exampleVi: 'Vui lòng dán nhãn hành lý của bạn.', level: 'intermediate', category: 'Travel' },
      { id: 't7', english: 'Currency', vietnamese: 'Tiền tệ', pronunciation: '/ˈkɜːrənsi/', example: 'I need to exchange currency.', exampleVi: 'Tôi cần đổi tiền tệ.', level: 'intermediate', category: 'Travel' },
      { id: 't8', english: 'Accommodation', vietnamese: 'Chỗ ở', pronunciation: '/əˌkɒməˈdeɪʃn/', example: 'We found great accommodation.', exampleVi: 'Chúng tôi tìm được chỗ ở tốt.', level: 'intermediate', category: 'Travel' },
      { id: 't9', english: 'Itinerary', vietnamese: 'Lịch trình', pronunciation: '/aɪˈtɪnəreri/', example: 'Let me check the itinerary.', exampleVi: 'Để tôi kiểm tra lịch trình.', level: 'intermediate', category: 'Travel' },
      { id: 't10', english: 'Tourist attraction', vietnamese: 'Điểm tham quan', pronunciation: '/ˈtʊərɪst əˈtrækʃn/', example: 'This is a famous tourist attraction.', exampleVi: 'Đây là điểm tham quan nổi tiếng.', level: 'intermediate', category: 'Travel' },
    ]
  },
  {
    id: 'work',
    title: 'Work & Career',
    titleVi: 'Công việc & Sự nghiệp',
    description: 'Professional vocabulary for the workplace',
    level: 'intermediate',
    category: 'Business',
    icon: '💼',
    words: [
      { id: 'w1', english: 'Interview', vietnamese: 'Phỏng vấn', pronunciation: '/ˈɪntərvjuː/', example: 'I have a job interview tomorrow.', exampleVi: 'Tôi có buổi phỏng vấn việc làm ngày mai.', level: 'intermediate', category: 'Work' },
      { id: 'w2', english: 'Resume', vietnamese: 'Hồ sơ xin việc', pronunciation: '/ˈrezuːmeɪ/', example: 'Please send me your resume.', exampleVi: 'Vui lòng gửi cho tôi hồ sơ xin việc của bạn.', level: 'intermediate', category: 'Work' },
      { id: 'w3', english: 'Promotion', vietnamese: 'Thăng chức', pronunciation: '/prəˈmoʊʃn/', example: 'She received a promotion last month.', exampleVi: 'Cô ấy được thăng chức tháng trước.', level: 'intermediate', category: 'Work' },
      { id: 'w4', english: 'Deadline', vietnamese: 'Hạn chót', pronunciation: '/ˈdedlaɪn/', example: 'The deadline is next Friday.', exampleVi: 'Hạn chót là thứ Sáu tới.', level: 'intermediate', category: 'Work' },
      { id: 'w5', english: 'Salary', vietnamese: 'Lương', pronunciation: '/ˈsæləri/', example: 'My salary increased this year.', exampleVi: 'Lương của tôi tăng năm nay.', level: 'intermediate', category: 'Work' },
      { id: 'w6', english: 'Colleague', vietnamese: 'Đồng nghiệp', pronunciation: '/ˈkɒliːɡ/', example: 'My colleague is very helpful.', exampleVi: 'Đồng nghiệp của tôi rất hữu ích.', level: 'intermediate', category: 'Work' },
      { id: 'w7', english: 'Manager', vietnamese: 'Quản lý', pronunciation: '/ˈmænɪdʒər/', example: 'Our manager has a meeting now.', exampleVi: 'Quản lý của chúng tôi đang họp.', level: 'intermediate', category: 'Work' },
      { id: 'w8', english: 'Project', vietnamese: 'Dự án', pronunciation: '/ˈprɒdʒekt/', example: 'We finished the project on time.', exampleVi: 'Chúng tôi hoàn thành dự án đúng hạn.', level: 'intermediate', category: 'Work' },
      { id: 'w9', english: 'Meeting', vietnamese: 'Cuộc họp', pronunciation: '/ˈmiːtɪŋ/', example: 'We have a meeting at 2 PM.', exampleVi: 'Chúng tôi có cuộc họp lúc 2 giờ chiều.', level: 'intermediate', category: 'Work' },
      { id: 'w10', english: 'Performance', vietnamese: 'Hiệu suất', pronunciation: '/pərˈfɔːrməns/', example: 'His performance improved greatly.', exampleVi: 'Hiệu suất của anh ấy cải thiện rất nhiều.', level: 'intermediate', category: 'Work' },
    ]
  },
  {
    id: 'health',
    title: 'Health & Body',
    titleVi: 'Sức khỏe & Cơ thể',
    description: 'Vocabulary for health and medical situations',
    level: 'intermediate',
    category: 'Health',
    icon: '🏥',
    words: [
      { id: 'h1', english: 'Headache', vietnamese: 'Đau đầu', pronunciation: '/ˈhedeɪk/', example: 'I have a terrible headache.', exampleVi: 'Tôi bị đau đầu rất nặng.', level: 'intermediate', category: 'Health' },
      { id: 'h2', english: 'Fever', vietnamese: 'Sốt', pronunciation: '/ˈfiːvər/', example: 'The child has a high fever.', exampleVi: 'Đứa trẻ bị sốt cao.', level: 'intermediate', category: 'Health' },
      { id: 'h3', english: 'Medicine', vietnamese: 'Thuốc', pronunciation: '/ˈmedɪsɪn/', example: 'Take this medicine twice a day.', exampleVi: 'Uống thuốc này hai lần một ngày.', level: 'intermediate', category: 'Health' },
      { id: 'h4', english: 'Surgery', vietnamese: 'Phẫu thuật', pronunciation: '/ˈsɜːrdʒəri/', example: 'He needs surgery immediately.', exampleVi: 'Anh ấy cần phẫu thuật ngay lập tức.', level: 'intermediate', category: 'Health' },
      { id: 'h5', english: 'Prescription', vietnamese: 'Đơn thuốc', pronunciation: '/prɪˈskrɪpʃn/', example: 'Here is your prescription.', exampleVi: 'Đây là đơn thuốc của bạn.', level: 'intermediate', category: 'Health' },
      { id: 'h6', english: 'Symptom', vietnamese: 'Triệu chứng', pronunciation: '/ˈsɪmptəm/', example: 'What are your symptoms?', exampleVi: 'Các triệu chứng của bạn là gì?', level: 'intermediate', category: 'Health' },
      { id: 'h7', english: 'Appointment', vietnamese: 'Cuộc hẹn', pronunciation: '/əˈpɔɪntmənt/', example: 'I have a doctor appointment.', exampleVi: 'Tôi có cuộc hẹn với bác sĩ.', level: 'intermediate', category: 'Health' },
      { id: 'h8', english: 'Exercise', vietnamese: 'Tập thể dục', pronunciation: '/ˈeksərsaɪz/', example: 'Exercise daily for good health.', exampleVi: 'Tập thể dục hàng ngày để có sức khỏe tốt.', level: 'intermediate', category: 'Health' },
      { id: 'h9', english: 'Allergy', vietnamese: 'Dị ứng', pronunciation: '/ˈælərdʒi/', example: 'I am allergic to peanuts.', exampleVi: 'Tôi bị dị ứng với đậu phộng.', level: 'intermediate', category: 'Health' },
      { id: 'h10', english: 'Recovery', vietnamese: 'Hồi phục', pronunciation: '/rɪˈkʌvəri/', example: 'Wishing you a speedy recovery.', exampleVi: 'Chúc bạn mau hồi phục.', level: 'intermediate', category: 'Health' },
    ]
  },
  {
    id: 'technology',
    title: 'Technology & Internet',
    titleVi: 'Công nghệ & Internet',
    description: 'Modern tech vocabulary for the digital age',
    level: 'intermediate',
    category: 'Technology',
    icon: '💻',
    words: [
      { id: 'tech1', english: 'Software', vietnamese: 'Phần mềm', pronunciation: '/ˈsɒftweər/', example: 'We need to update the software.', exampleVi: 'Chúng ta cần cập nhật phần mềm.', level: 'intermediate', category: 'Technology' },
      { id: 'tech2', english: 'Application', vietnamese: 'Ứng dụng', pronunciation: '/ˌæplɪˈkeɪʃn/', example: 'Download this application.', exampleVi: 'Tải xuống ứng dụng này.', level: 'intermediate', category: 'Technology' },
      { id: 'tech3', english: 'Database', vietnamese: 'Cơ sở dữ liệu', pronunciation: '/ˈdeɪtəbeɪs/', example: 'The database stores all records.', exampleVi: 'Cơ sở dữ liệu lưu tất cả hồ sơ.', level: 'intermediate', category: 'Technology' },
      { id: 'tech4', english: 'Password', vietnamese: 'Mật khẩu', pronunciation: '/ˈpæswɜːrd/', example: 'Never share your password.', exampleVi: 'Đừng bao giờ chia sẻ mật khẩu của bạn.', level: 'intermediate', category: 'Technology' },
      { id: 'tech5', english: 'Network', vietnamese: 'Mạng lưới', pronunciation: '/ˈnetwɜːrk/', example: 'The network is very fast here.', exampleVi: 'Mạng ở đây rất nhanh.', level: 'intermediate', category: 'Technology' },
      { id: 'tech6', english: 'Artificial intelligence', vietnamese: 'Trí tuệ nhân tạo', pronunciation: '/ɑːrˌtɪfɪʃl ɪnˈtelɪdʒəns/', example: 'AI is changing the world.', exampleVi: 'AI đang thay đổi thế giới.', level: 'intermediate', category: 'Technology' },
      { id: 'tech7', english: 'Algorithm', vietnamese: 'Thuật toán', pronunciation: '/ˈælɡərɪðəm/', example: 'The algorithm processes data fast.', exampleVi: 'Thuật toán xử lý dữ liệu nhanh.', level: 'intermediate', category: 'Technology' },
      { id: 'tech8', english: 'Cloud computing', vietnamese: 'Điện toán đám mây', pronunciation: '/klaʊd kəmˈpjuːtɪŋ/', example: 'Cloud computing saves costs.', exampleVi: 'Điện toán đám mây tiết kiệm chi phí.', level: 'intermediate', category: 'Technology' },
      { id: 'tech9', english: 'Cybersecurity', vietnamese: 'An ninh mạng', pronunciation: '/ˈsaɪbərsɪˌkjʊrɪti/', example: 'Cybersecurity is very important.', exampleVi: 'An ninh mạng rất quan trọng.', level: 'intermediate', category: 'Technology' },
      { id: 'tech10', english: 'Bandwidth', vietnamese: 'Băng thông', pronunciation: '/ˈbændwɪdθ/', example: 'We need more bandwidth.', exampleVi: 'Chúng tôi cần thêm băng thông.', level: 'intermediate', category: 'Technology' },
    ]
  },
  // === ADVANCED ===
  {
    id: 'business_advanced',
    title: 'Advanced Business English',
    titleVi: 'Tiếng Anh Thương mại Nâng cao',
    description: 'High-level business communication skills',
    level: 'advanced',
    category: 'Business',
    icon: '📊',
    words: [
      { id: 'ba1', english: 'Negotiation', vietnamese: 'Đàm phán', pronunciation: '/nɪˌɡoʊʃiˈeɪʃn/', example: 'The negotiation lasted three hours.', exampleVi: 'Cuộc đàm phán kéo dài ba giờ.', level: 'advanced', category: 'Business' },
      { id: 'ba2', english: 'Acquisition', vietnamese: 'Mua lại công ty', pronunciation: '/ˌækwɪˈzɪʃn/', example: 'The acquisition was worth billions.', exampleVi: 'Vụ mua lại trị giá hàng tỷ đô.', level: 'advanced', category: 'Business' },
      { id: 'ba3', english: 'Revenue', vietnamese: 'Doanh thu', pronunciation: '/ˈrevənjuː/', example: 'Revenue increased by 30% this year.', exampleVi: 'Doanh thu tăng 30% năm nay.', level: 'advanced', category: 'Business' },
      { id: 'ba4', english: 'Stakeholder', vietnamese: 'Các bên liên quan', pronunciation: '/ˈsteɪkhoʊldər/', example: 'We must satisfy all stakeholders.', exampleVi: 'Chúng tôi phải làm hài lòng tất cả các bên.', level: 'advanced', category: 'Business' },
      { id: 'ba5', english: 'Entrepreneurship', vietnamese: 'Tinh thần khởi nghiệp', pronunciation: '/ˌɒntrəprəˈnɜːrʃɪp/', example: 'Entrepreneurship requires courage.', exampleVi: 'Khởi nghiệp đòi hỏi sự can đảm.', level: 'advanced', category: 'Business' },
      { id: 'ba6', english: 'Competitive advantage', vietnamese: 'Lợi thế cạnh tranh', pronunciation: '/kəmˈpetɪtɪv ədˈvɑːntɪdʒ/', example: 'Innovation gives competitive advantage.', exampleVi: 'Đổi mới tạo ra lợi thế cạnh tranh.', level: 'advanced', category: 'Business' },
      { id: 'ba7', english: 'Liability', vietnamese: 'Trách nhiệm pháp lý', pronunciation: '/ˌlaɪəˈbɪlɪti/', example: 'The company has limited liability.', exampleVi: 'Công ty có trách nhiệm hữu hạn.', level: 'advanced', category: 'Business' },
      { id: 'ba8', english: 'Fiscal', vietnamese: 'Tài chính', pronunciation: '/ˈfɪskl/', example: 'The fiscal year ends in December.', exampleVi: 'Năm tài chính kết thúc vào tháng 12.', level: 'advanced', category: 'Business' },
      { id: 'ba9', english: 'Benchmark', vietnamese: 'Tiêu chuẩn so sánh', pronunciation: '/ˈbentʃmɑːrk/', example: 'Set a benchmark for performance.', exampleVi: 'Đặt tiêu chuẩn so sánh cho hiệu suất.', level: 'advanced', category: 'Business' },
      { id: 'ba10', english: 'Synergy', vietnamese: 'Sức mạnh tổng hợp', pronunciation: '/ˈsɪnərdʒi/', example: 'The merger created great synergy.', exampleVi: 'Vụ sáp nhập tạo ra sức mạnh tổng hợp lớn.', level: 'advanced', category: 'Business' },
    ]
  },
  {
    id: 'academic',
    title: 'Academic English',
    titleVi: 'Tiếng Anh Học thuật',
    description: 'Vocabulary for academic writing and research',
    level: 'advanced',
    category: 'Academic',
    icon: '🎓',
    words: [
      { id: 'ac1', english: 'Hypothesis', vietnamese: 'Giả thuyết', pronunciation: '/haɪˈpɒθɪsɪs/', example: 'We tested our hypothesis carefully.', exampleVi: 'Chúng tôi kiểm tra giả thuyết cẩn thận.', level: 'advanced', category: 'Academic' },
      { id: 'ac2', english: 'Empirical', vietnamese: 'Thực nghiệm', pronunciation: '/ɪmˈpɪrɪkl/', example: 'We need empirical evidence.', exampleVi: 'Chúng tôi cần bằng chứng thực nghiệm.', level: 'advanced', category: 'Academic' },
      { id: 'ac3', english: 'Paradigm', vietnamese: 'Mô hình / Quan điểm', pronunciation: '/ˈpærədaɪm/', example: 'This challenges the existing paradigm.', exampleVi: 'Điều này thách thức mô hình hiện tại.', level: 'advanced', category: 'Academic' },
      { id: 'ac4', english: 'Methodology', vietnamese: 'Phương pháp luận', pronunciation: '/ˌmeθəˈdɒlədʒi/', example: 'Explain your research methodology.', exampleVi: 'Giải thích phương pháp luận nghiên cứu của bạn.', level: 'advanced', category: 'Academic' },
      { id: 'ac5', english: 'Dissertation', vietnamese: 'Luận văn', pronunciation: '/ˌdɪsərˈteɪʃn/', example: 'She is writing her dissertation.', exampleVi: 'Cô ấy đang viết luận văn.', level: 'advanced', category: 'Academic' },
      { id: 'ac6', english: 'Inference', vietnamese: 'Suy luận', pronunciation: '/ˈɪnfərəns/', example: 'Draw an inference from the data.', exampleVi: 'Rút ra suy luận từ dữ liệu.', level: 'advanced', category: 'Academic' },
      { id: 'ac7', english: 'Correlation', vietnamese: 'Tương quan', pronunciation: '/ˌkɒrəˈleɪʃn/', example: 'There is a correlation between the two.', exampleVi: 'Có mối tương quan giữa hai yếu tố.', level: 'advanced', category: 'Academic' },
      { id: 'ac8', english: 'Phenomenon', vietnamese: 'Hiện tượng', pronunciation: '/fɪˈnɒmɪnən/', example: 'This is a natural phenomenon.', exampleVi: 'Đây là một hiện tượng tự nhiên.', level: 'advanced', category: 'Academic' },
      { id: 'ac9', english: 'Quantitative', vietnamese: 'Định lượng', pronunciation: '/ˈkwɒntɪtətɪv/', example: 'We used quantitative methods.', exampleVi: 'Chúng tôi sử dụng phương pháp định lượng.', level: 'advanced', category: 'Academic' },
      { id: 'ac10', english: 'Scrutinize', vietnamese: 'Xem xét kỹ lưỡng', pronunciation: '/ˈskruːtɪnaɪz/', example: 'Scrutinize the data carefully.', exampleVi: 'Xem xét dữ liệu một cách cẩn thận.', level: 'advanced', category: 'Academic' },
    ]
  },
  {
    id: 'idioms',
    title: 'Common English Idioms',
    titleVi: 'Thành ngữ Tiếng Anh',
    description: 'Master popular English idioms and phrases',
    level: 'advanced',
    category: 'Culture',
    icon: '💬',
    words: [
      { id: 'id1', english: 'Break a leg', vietnamese: 'Chúc may mắn', pronunciation: '/breɪk ə leɡ/', example: 'Break a leg at your performance!', exampleVi: 'Chúc may mắn trong buổi biểu diễn của bạn!', level: 'advanced', category: 'Idioms' },
      { id: 'id2', english: 'Hit the nail on the head', vietnamese: 'Nói đúng vào vấn đề', pronunciation: '/hɪt ðə neɪl ɒn ðə hed/', example: 'You hit the nail on the head.', exampleVi: 'Bạn đã nói đúng vào vấn đề.', level: 'advanced', category: 'Idioms' },
      { id: 'id3', english: 'Bite the bullet', vietnamese: 'Cắn răng chịu đựng', pronunciation: '/baɪt ðə ˈbʊlɪt/', example: 'Just bite the bullet and do it.', exampleVi: 'Cứ cắn răng mà làm đi.', level: 'advanced', category: 'Idioms' },
      { id: 'id4', english: 'Spill the beans', vietnamese: 'Tiết lộ bí mật', pronunciation: '/spɪl ðə biːnz/', example: 'Don\'t spill the beans about the party.', exampleVi: 'Đừng tiết lộ bí mật về bữa tiệc.', level: 'advanced', category: 'Idioms' },
      { id: 'id5', english: 'Under the weather', vietnamese: 'Cảm thấy không khỏe', pronunciation: '/ˈʌndər ðə ˈweðər/', example: 'I am feeling under the weather today.', exampleVi: 'Hôm nay tôi cảm thấy không được khỏe.', level: 'advanced', category: 'Idioms' },
      { id: 'id6', english: 'Piece of cake', vietnamese: 'Dễ như ăn bánh', pronunciation: '/piːs əv keɪk/', example: 'The exam was a piece of cake.', exampleVi: 'Bài thi dễ như ăn bánh.', level: 'advanced', category: 'Idioms' },
      { id: 'id7', english: 'Cost an arm and a leg', vietnamese: 'Rất đắt tiền', pronunciation: '/kɒst ən ɑːrm ənd ə leɡ/', example: 'This car cost an arm and a leg.', exampleVi: 'Chiếc xe này rất đắt tiền.', level: 'advanced', category: 'Idioms' },
      { id: 'id8', english: 'Let the cat out of the bag', vietnamese: 'Lỡ miệng tiết lộ bí mật', pronunciation: '/let ðə kæt aʊt əv ðə bæɡ/', example: 'She let the cat out of the bag.', exampleVi: 'Cô ấy lỡ miệng tiết lộ bí mật.', level: 'advanced', category: 'Idioms' },
      { id: 'id9', english: 'Burn bridges', vietnamese: 'Cắt đứt mối quan hệ', pronunciation: '/bɜːrn ˈbrɪdʒɪz/', example: 'Don\'t burn bridges with old colleagues.', exampleVi: 'Đừng cắt đứt mối quan hệ với đồng nghiệp cũ.', level: 'advanced', category: 'Idioms' },
      { id: 'id10', english: 'Think outside the box', vietnamese: 'Suy nghĩ sáng tạo', pronunciation: '/θɪŋk ˈaʊtsaɪd ðə bɒks/', example: 'We need to think outside the box.', exampleVi: 'Chúng ta cần suy nghĩ sáng tạo hơn.', level: 'advanced', category: 'Idioms' },
    ]
  },
  {
    id: 'environment',
    title: 'Environment & Climate',
    titleVi: 'Môi trường & Khí hậu',
    description: 'Vocabulary about the environment and climate change',
    level: 'intermediate',
    category: 'Nature',
    icon: '🌍',
    words: [
      { id: 'env1', english: 'Climate change', vietnamese: 'Biến đổi khí hậu', pronunciation: '/ˈklaɪmɪt tʃeɪndʒ/', example: 'Climate change affects everyone.', exampleVi: 'Biến đổi khí hậu ảnh hưởng đến mọi người.', level: 'intermediate', category: 'Environment' },
      { id: 'env2', english: 'Renewable energy', vietnamese: 'Năng lượng tái tạo', pronunciation: '/rɪˈnjuːəbl ˈenərdʒi/', example: 'Solar power is renewable energy.', exampleVi: 'Năng lượng mặt trời là năng lượng tái tạo.', level: 'intermediate', category: 'Environment' },
      { id: 'env3', english: 'Pollution', vietnamese: 'Ô nhiễm', pronunciation: '/pəˈluːʃn/', example: 'Air pollution is a serious problem.', exampleVi: 'Ô nhiễm không khí là vấn đề nghiêm trọng.', level: 'intermediate', category: 'Environment' },
      { id: 'env4', english: 'Sustainability', vietnamese: 'Bền vững', pronunciation: '/səˌsteɪnəˈbɪlɪti/', example: 'Sustainability is key for the future.', exampleVi: 'Sự bền vững là chìa khóa cho tương lai.', level: 'intermediate', category: 'Environment' },
      { id: 'env5', english: 'Ecosystem', vietnamese: 'Hệ sinh thái', pronunciation: '/ˈiːkoʊsɪstəm/', example: 'The ocean ecosystem is fragile.', exampleVi: 'Hệ sinh thái đại dương rất mong manh.', level: 'intermediate', category: 'Environment' },
      { id: 'env6', english: 'Carbon footprint', vietnamese: 'Dấu chân carbon', pronunciation: '/ˈkɑːrbən ˈfʊtprɪnt/', example: 'Reduce your carbon footprint.', exampleVi: 'Giảm dấu chân carbon của bạn.', level: 'intermediate', category: 'Environment' },
      { id: 'env7', english: 'Biodiversity', vietnamese: 'Đa dạng sinh học', pronunciation: '/ˌbaɪoʊdaɪˈvɜːrsɪti/', example: 'Biodiversity is vital for life.', exampleVi: 'Đa dạng sinh học rất quan trọng với sự sống.', level: 'intermediate', category: 'Environment' },
      { id: 'env8', english: 'Deforestation', vietnamese: 'Phá rừng', pronunciation: '/diːˌfɒrɪˈsteɪʃn/', example: 'Deforestation destroys habitats.', exampleVi: 'Phá rừng phá hủy môi trường sống.', level: 'intermediate', category: 'Environment' },
      { id: 'env9', english: 'Greenhouse effect', vietnamese: 'Hiệu ứng nhà kính', pronunciation: '/ˈɡriːnhaʊs ɪˈfekt/', example: 'The greenhouse effect warms Earth.', exampleVi: 'Hiệu ứng nhà kính làm Trái Đất ấm lên.', level: 'intermediate', category: 'Environment' },
      { id: 'env10', english: 'Conservation', vietnamese: 'Bảo tồn', pronunciation: '/ˌkɒnsəˈveɪʃn/', example: 'Wildlife conservation is important.', exampleVi: 'Bảo tồn động vật hoang dã rất quan trọng.', level: 'intermediate', category: 'Environment' },
    ]
  },
  {
    id: 'emotions',
    title: 'Emotions & Feelings',
    titleVi: 'Cảm xúc & Tâm trạng',
    description: 'Express your feelings in English',
    level: 'beginner',
    category: 'Daily Life',
    icon: '😊',
    words: [
      { id: 'em1', english: 'Happy', vietnamese: 'Vui vẻ', pronunciation: '/ˈhæpi/', example: 'She is very happy today.', exampleVi: 'Hôm nay cô ấy rất vui vẻ.', level: 'beginner', category: 'Emotions' },
      { id: 'em2', english: 'Sad', vietnamese: 'Buồn', pronunciation: '/sæd/', example: 'He looks sad today.', exampleVi: 'Anh ấy trông có vẻ buồn hôm nay.', level: 'beginner', category: 'Emotions' },
      { id: 'em3', english: 'Angry', vietnamese: 'Tức giận', pronunciation: '/ˈæŋɡri/', example: 'Don\'t make him angry.', exampleVi: 'Đừng làm anh ấy tức giận.', level: 'beginner', category: 'Emotions' },
      { id: 'em4', english: 'Excited', vietnamese: 'Phấn khích', pronunciation: '/ɪkˈsaɪtɪd/', example: 'I am excited about the trip.', exampleVi: 'Tôi phấn khích về chuyến đi.', level: 'beginner', category: 'Emotions' },
      { id: 'em5', english: 'Nervous', vietnamese: 'Lo lắng / Hồi hộp', pronunciation: '/ˈnɜːrvəs/', example: 'She felt nervous before the test.', exampleVi: 'Cô ấy cảm thấy hồi hộp trước bài kiểm tra.', level: 'beginner', category: 'Emotions' },
      { id: 'em6', english: 'Confident', vietnamese: 'Tự tin', pronunciation: '/ˈkɒnfɪdənt/', example: 'Be confident in yourself.', exampleVi: 'Hãy tự tin vào bản thân.', level: 'beginner', category: 'Emotions' },
      { id: 'em7', english: 'Surprised', vietnamese: 'Ngạc nhiên', pronunciation: '/sərˈpraɪzd/', example: 'I was surprised by the news.', exampleVi: 'Tôi đã rất ngạc nhiên về tin tức đó.', level: 'beginner', category: 'Emotions' },
      { id: 'em8', english: 'Grateful', vietnamese: 'Biết ơn', pronunciation: '/ˈɡreɪtfl/', example: 'I am grateful for your help.', exampleVi: 'Tôi biết ơn sự giúp đỡ của bạn.', level: 'beginner', category: 'Emotions' },
      { id: 'em9', english: 'Lonely', vietnamese: 'Cô đơn', pronunciation: '/ˈloʊnli/', example: 'She felt lonely in the new city.', exampleVi: 'Cô ấy cảm thấy cô đơn ở thành phố mới.', level: 'beginner', category: 'Emotions' },
      { id: 'em10', english: 'Proud', vietnamese: 'Tự hào', pronunciation: '/praʊd/', example: 'I am proud of your achievement.', exampleVi: 'Tôi tự hào về thành tích của bạn.', level: 'beginner', category: 'Emotions' },
    ]
  },
];

export const getAllWords = (): Word[] => {
  return ALL_LESSONS.flatMap(lesson => lesson.words);
};

export const getLessonById = (id: string): Lesson | undefined => {
  return ALL_LESSONS.find(l => l.id === id);
};
