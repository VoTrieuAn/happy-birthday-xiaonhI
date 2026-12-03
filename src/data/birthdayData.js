/**
 * Cấu hình nội dung trang web chúc mừng sinh nhật.
 * Bạn có thể chỉnh sửa tên, lời chúc hoặc thay thế đường dẫn ảnh/nhạc tại đây.
 */

export const RECIPIENT = {
  fullName: 'Nguyễn Yến Nhi',
  shortName: 'Yến Nhi',
  birthDate: '2005-12-05', // Định dạng YYYY-MM-DD khớp với <input type="date" />
  displayDate: '05.12.2005',
  zodiac: 'Nhân Mã',
  heroSubtitle:
    'Cô gái Nhân Mã mang ánh nắng tháng Mười Hai — luôn rạng rỡ, tự do và hết mình với từng khoảnh khắc thanh xuân.',
};

export const GATE_MESSAGES = {
  wrongName: 'Nhi nhập họ tên đầy đủ nhé!!',
  wrongDate: 'Nhi nhập lại ngày tháng năm sinh nhé',
  stranger:
    'Trang này chỉ dành cho mình bạn không dành cho ai khác đâu nên là đừng cố thử nhé!',
};

/**
 * Danh sách ảnh kỷ niệm hiển thị trong MemoryTimeline.
 * Để dùng ảnh cá nhân: chép ảnh vào thư mục public/images/ và đổi src thành '/images/ten-anh.jpg'.
 */
export const MEMORIES = [
  {
    id: 'm1',
    src: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
    alt: 'Ánh đèn lung linh ngày sinh nhật',
    date: 'Tháng 12 • Khởi đầu rực rỡ',
    caption: 'Khoảnh khắc mọi ánh đèn đều thắp lên để chúc mừng tuổi mới thật rực rỡ.',
    tilt: -2,
  },
  {
    id: 'm2',
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    alt: 'Chuyến đi biển tự do',
    date: 'Mùa hè • Những chuyến đi',
    caption: 'Tâm hồn Nhân Mã luôn thuộc về bầu trời rộng mở, biển xanh và những hành trình mới.',
    tilt: 1.5,
  },
  {
    id: 'm3',
    src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80',
    alt: 'Bánh kem và những điều ước',
    date: '05.12 • Điều ước tuổi mới',
    caption: 'Mỗi ngọn nến là một ước mơ đẹp — mong mọi điều Nhi mong cầu đều dịu dàng thành hiện thực.',
    tilt: -1.5,
  },
  {
    id: 'm4',
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    alt: 'Bầu trời đêm đầy sao',
    date: 'Đêm sao • Chòm sao Nhân Mã',
    caption: 'Giữa hàng vạn vì sao trên bầu trời tháng 12, luôn có một ngôi sao sáng nhất dành riêng cho Nhi.',
    tilt: 2,
  },
  {
    id: 'm5',
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    alt: 'Tiếng cười bên những người thương',
    date: 'Thanh xuân • Niềm vui giản đơn',
    caption: 'Chúc Nhi lúc nào cũng giữ được nụ cười tươi tắn và nguồn năng lượng ấm áp như thế.',
    tilt: -1,
  },
  {
    id: 'm6',
    src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
    alt: 'Những đóa hoa rực rỡ',
    date: 'Tuổi mới • Ngập tràn yêu thương',
    caption: 'Một năm mới bình an, tự tin bước đi trên con đường mình chọn và luôn được yêu thương thật nhiều.',
    tilt: 1.5,
  },
];

export const WISH_LETTER = {
  title: 'Gửi Nguyễn Yến Nhi,',
  paragraphs: [
    'Chúc mừng sinh nhật cô gái Nhân Mã sinh ngày 05/12/2005! Cảm ơn vì sự xuất hiện của Nhi đã mang đến thật nhiều tiếng cười, sự ấm áp và nguồn năng lượng tích cực cho những người xung quanh.',
    'Bước sang tuổi mới, chúc Nhi luôn giữ vững ngọn lửa nhiệt huyết, đôi chân không ngại khám phá những chân trời mới và trái tim luôn bình yên, hạnh phúc.',
    'Mong rằng mọi dự định Nhi ấp ủ sẽ đều nở hoa rực rỡ, mỗi ngày trôi qua đều có lý do để mỉm cười thật tươi.',
  ],
  signature: 'Chúc mừng sinh nhật thật vui vẻ!',
};
