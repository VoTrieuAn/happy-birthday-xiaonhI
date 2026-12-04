import img6337 from '../assets/images/IMG_6337.png';
import img6338 from '../assets/images/IMG_6338.png';
import img6339 from '../assets/images/IMG_6339.png';
import img6340 from '../assets/images/IMG_6340.png';
import img6342 from '../assets/images/IMG_6342.png';
import img6343 from '../assets/images/IMG_6343.jpg';
import img6344 from '../assets/images/IMG_6344.png';
import img6345 from '../assets/images/IMG_6345.jpg';
import img6346 from '../assets/images/IMG_6346.jpg';
import videoDance from '../assets/images/video-dance.mp4';

/**
 * Cấu hình nội dung trang web chúc mừng sinh nhật.
 * Bạn có thể chỉnh sửa tên, lời chúc hoặc thay thế ảnh/video tại đây.
 */

export const RECIPIENT = {
  fullName: 'Nguyễn Yến Nhi',
  shortName: 'Yến Nhi',
  birthDate: '2005-12-05', // Định dạng YYYY-MM-DD khớp với <input type="date" />
  displayDate: '05.12.2005',
  zodiac: 'Nhân Mã',
  heroSubtitle:
    'Cô gái tri kỉ của tôi trong Nghịch Thủy Hàn hãy luôn rạng rỡ, tự do và hết mình với từng khoảnh khắc tuổi trẻ không chỉ trong game mà còn ở ngoài cuộc sống nữa nhé.',
};

export const GATE_MESSAGES = {
  emptyBoth: 'Vui lòng nhập đầy đủ thông tin!',
  wrongName: 'Vui lòng nhập họ tên đầy đủ nhé!',
  wrongDate: 'Nhập lại ngày tháng năm sinh nhé!',
  stranger:
    'Trang này chỉ dành cho mình em không dành cho ai khác đâu nên là đừng cố thử nhé!',
};

/**
 * Danh sách ảnh kỷ niệm trong Nghịch Thủy Hàn hiển thị trong MemoryTimeline.
 */
export const MEMORIES = [
  {
    id: 'm1',
    src: img6345,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 1',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 01',
    caption: 'Bức ảnh đầu tiên mở ra chuỗi kỷ niệm thật đẹp cùng nhau trong thế giới Nghịch Thủy Hàn.',
    tilt: -1.5,
  },
  {
    id: 'm2',
    src: img6337,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 2',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 02',
    caption: 'Những ngày cùng nhau dạo bước giang hồ, ngắm cảnh và lưu lại từng khung hình thật đẹp.',
    tilt: 1.5,
  },
  {
    id: 'm3',
    src: img6338,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 3',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 03',
    caption: 'Không chỉ là một tựa game, mà là nơi có thật nhiều tiếng cười và những buổi tối đáng nhớ.',
    tilt: -2,
  },
  {
    id: 'm4',
    src: img6339,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 4',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 04',
    caption: 'Cùng nhau tạo dáng chụp ảnh giữa khung cảnh cổ trang lung linh.',
    tilt: 1.5,
  },
  {
    id: 'm5',
    src: img6340,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 5',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 05',
    caption: 'Dù bận rộn đến đâu, cứ gặp nhau trong game là lại thấy vui và nhẹ nhõm hẳn.',
    tilt: -1.5,
  },
  {
    id: 'm6',
    src: img6342,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 6',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 06',
    caption: 'Một góc kỷ niệm thật ấm áp — mong rằng chúng ta sẽ còn thêm nhiều khoảnh khắc như thế.',
    tilt: 2,
  },
  {
    id: 'm7',
    src: img6344,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 7',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 07',
    caption: 'Lưu giữ lại thanh xuân rực rỡ tuổi 21 cùng cô nàng Nhân Mã 05.12.',
    tilt: 1.5,
  },
  {
    id: 'm8',
    src: img6343,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 8',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 08',
    caption: 'Thêm một bức hình nữa để album sinh nhật của Nhi luôn đầy ắp tiếng cười và niềm vui.',
    tilt: -1,
  },
  {
    id: 'm9',
    src: img6346,
    alt: 'Khoảnh khắc cùng chơi Nghịch Thủy Hàn 9',
    date: 'Nghịch Thủy Hàn • Kỷ niệm 09',
    caption: 'Khoảnh khắc thật đẹp lưu giữ lại tuổi mới rực rỡ của Nhi.',
    tilt: 1.5,
  },
];

/**
 * Danh sách video kỷ niệm.
 * Bạn có thể thêm video mới vào src/assets/images/ rồi import và thêm object vào mảng này.
 */
export const MEMORY_VIDEOS = [
  {
    id: 'v1',
    src: videoDance,
    poster: img6338,
    title: 'Điệu nhảy kỷ niệm trong Nghịch Thủy Hàn',
    caption: 'Một đoạn video nhỏ lưu lại khoảnh khắc cực vui của tụi mình.',
  },
];

export const WISH_LETTER = {
  title: 'Gửi Nguyễn Yến Nhi,',
  paragraphs: [
    'Chúc mừng sinh nhật cô gái Nhân Mã tháng 12! Cảm ơn vì sự xuất hiện của Nhi đã mang đến một làn gió mới cho những buổi chơi game của đứa lười như tôi — vừa là điều may mắn, vừa là động lực giúp bản thân chăm chỉ online hơn để đỡ bị mấy ông chú dí KPI nữa.',
    'Bước sang tuổi mới, chúc Nhi luôn thật nhiều sức khỏe, giữ mãi nét vui tươi, rạng rỡ như bây giờ, đi đấn đâu cũng gặp điều may mắn và lúc nào cũng thấy bình yên, hạnh phúc.',
    'Mong rằng mọi dự định Nhi ấp ủ sẽ đều nở hoa rực rỡ, mỗi ngày trôi qua đều có lý do để mỉm cười thật tươi.',
    'Lời thú tội, món quà này tôi chuẩn bị cũng khá vội do thời gian khá gấp nên không thể tránh sẽ có những sai sót, mong rằng Nhi sẽ bỏ qua và thích nó nhé. Sinh nhật vui vẻ!'
  ],
  signature: 'Chúc mừng sinh nhật thật vui vẻ!',
};

/**
 * (Tùy chọn) Cấu hình biến môi trường VITE_FORMSPREE_ENDPOINT trong file .env
 * (hoặc Environment Variables trên Vercel) để gửi điều ước về email của bạn.
 */
export const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
