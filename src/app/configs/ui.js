const WISH_API_LINK = "https://6b12f1bffcefbeb981f3a8a0.mockapi.io/Wishes"; // use mock api

// Ảnh nằm trong thư mục public/images : p01.jpg ... p22.jpg
// Muốn đổi ảnh chỉ cần chép đè file cùng tên, không phải sửa code.
const photo = (n) => `/images/p${String(n).padStart(2, "0")}.webp`;

// common

// config Confetti

const configConfetti = {
  angle: "188",
  spread: 360,
  startVelocity: "50",
  elementCount: "133",
  dragFriction: 0.12,
  duration: 3000,
  stagger: "0",
  width: "10px",
  height: "10px",
  perspective: "500px",
  colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"],
};

const couple = { groom: "Anh Dũng", bride: "Ngọc Huyền" };

// Hai buổi lễ. Muốn thêm/bớt buổi nào chỉ cần thêm/xóa một khối {...}
// TODO: sửa giờ, địa điểm, địa chỉ. "lunar" để trống thì không hiện dòng âm lịch.
const events = [
  {
    title: "LỄ THÀNH HÔN",
    time: "10:45",
    weekday: "CHỦ NHẬT",
    date: "20.12.2026",
    lunar: "",
    place: "TRUNG TÂM TIỆC CƯỚI HẢI BẢO MINH",
    address: "Số 258 Bùi Sỹ Tiêm, Đông Hưng, Hưng Yên, Việt Nam",
  },
  {
    title: "BỮA CƠM THÂN MẬT",
    time: "16:00",
    weekday: "THỨ BẢY",
    date: "19.12.2026",
    lunar: "",
    place: "TƯ GIA NHÀ GÁI",
    address: "XÓm 5, Thôn Kim Ngọc 1, Bắc Đông Hưng, Hưng Yên, Việt Nam",
  },
];

// Mỗi hàng là một nhóm ảnh: [a, b] = cặp ảnh, [a] = ảnh đơn lớn. Số = p23.jpg, p24.jpg...
const galleryRows = [[23, 24], [25], [26, 27], [28, 29], [30], [31, 32]];

const weddingInfo = [
  {
    title: "LỄ THÀNH HÔN",
    time: {
      date: "20/12",
      year: "2026",
      time: "10:45",
      full: "Chủ nhật, Ngày 20 Tháng 12 năm 2026",
    },
    address: "TRUNG TÂM TIỆC CƯỚI HẢI BẢO MINH",
    street: "Số 258 Bùi Sỹ Tiêm, Đông Hưng, Hưng Yên, Việt Nam",
    phone: "0852045888",
    position: "https://maps.app.goo.gl/wWXPWMfsY8nA5Ffu8",
  },
  {
    title: "LỄ VU QUY",
    time: {
      date: "19/12",
      year: "2026",
      time: "16:00",
      full: "Thứ bảy, Ngày 19 Tháng 12 năm 2026",
    },
    address: "TƯ GIA NHÀ GÁI",
    street: "Xóm 5, Thôn Kim Ngọc 1, Bắc Đông Hưng, Hưng Yên, Việt Nam",
    phone: "0963456104",
    position: "https://maps.app.goo.gl/EUQMzJrfu1W7vFL26",
  },
];

// December
const daysInMonth = [
  { title: "mon", days: [0, 7, 14, 21, 28, 0] },
  { title: "tue", days: [1, 8, 15, 22, 29, 0] },
  { title: "wed", days: [2, 9, 16, 23, 30, 0] },
  { title: "thu", days: [3, 10, 17, 24, 31, 0] },
  { title: "fri", days: [4, 11, 18, 25, 0, 0] },
  { title: "sat", days: [5, 12, 19, 26, 0, 0] },
  { title: "sun", days: [6, 13, 20, 27, 0, 0] },
];

// invitation intro (first section)
const introSection = {
  mainImage: photo(1),
  coverPhone: "/images/cover-phone.webp",
  coverDesktop: "/images/cover-desktop.webp",
  brideFirstLetter: "H", // Huyền
  groomFirstLetter: "D", // Dũng
};

// profile section

const profileSection = {
  description:
    "Hôn nhân không phải là một điểm đến mà là một cuộc hành trình nơi mà hai người cùng xây dựng và phát triển",
  profiles: [
    {
      title: "bride",
      name: "Ngọc Huyền",
      // TODO: sửa tên bố mẹ cô dâu
      parents: ["Ông Nguyễn Trung Doãn", "Bà Phạm Thị CHúc"],
      avatar: "/images/bride.webp",
      images: [photo(2), photo(3)],
    },
    {
      title: "groom",
      name: "Anh Dũng",
      // TODO: sửa tên bố mẹ chú rể
      parents: ["Ông Phạm Mạnh Tính", "Bà Vũ Thị Liên"],
      avatar: "/images/groom.webp",
      images: [photo(4), photo(5)],
    },
  ],
};

// invitation section

const invitationSection = {
  imgs: [photo(6), photo(7), photo(8)],
  activeDay: 20,
};

// album section

const albumSection = {
  images: [photo(9), photo(10), photo(11), photo(12), photo(13), photo(14)],
};

// guestbook section

const guestbookSection = {
  image: photo(15),
  // Hạn chót gửi lời chúc (sau ngày này nút gửi sẽ báo "Hết thời gian chúc mừng")
  time: "2026-12-20T23:59:59",
};

// gift section

// TODO: thay bằng thông tin ngân hàng thật + chép đè ảnh QR trong public/images
const giftSection = {
  image: photo(16),
  brideBank: {
    name: "NGOC HUYEN",
    bankName: "Ngân hàng TMCP đầu tư và phát triển Việt Nam (BIDV)",
    qr: "/images/qr-bride.jpg",
    bankNumber: "8872722092",
  },
  groomBank: {
    name: "ANH DUNG",
    bankName: "Ngân hàng quân đội (MB Bank)",
    qr: "/images/qr-groom.jpg",
    bankNumber: "8999988882000",
  },
};

// timer
const timerSection = {
  weddingTime: {
    year: 2026,
    day: 20,
    month: 12,
  },
};

// final section

const finalSection = {
  // ===== ẢNH LỚN TRONG KHUNG "THANK YOU" CUỐI THIỆP =====
  // Chép ảnh bạn chọn vào public/images/ rồi ghi tên file vào "photo"
  cover: {
    photo: "/images/thanks.webp",
    position: "center 50%", // dời ảnh: "center 20%" thấy phần trên, "center 80%" thấy phần dưới
    zoom: 1, // phóng to: 1 là nguyên khung, 1.3 là to hơn 30%
  },
  images: [photo(17), photo(18), photo(19), photo(20)],
};

// Album Page

const albumPage = {
  topImage: photo(21),
  bottomImage: photo(22),
  mainImage: photo(1),
};

const albumA = [
  {
    imgs: [
      {
        id: 1,
        img: photo(1),
      },
    ],
  },
  {
    imgs: [
      {
        id: 2,
        img: photo(2),
      },
    ],
  },
  {
    imgs: [
      {
        id: 3,
        img: photo(3),
      },
    ],
  },
  {
    imgs: [
      {
        id: 4,
        img: photo(4),
      },
    ],
  },
  {
    imgs: [
      {
        id: 5,
        img: photo(5),
      },
    ],
  },
  {
    imgs: [
      {
        id: 6,
        img: photo(6),
      },
    ],
  },
  {
    imgs: [
      {
        id: 7,
        img: photo(7),
      },
    ],
  },
  {
    imgs: [
      {
        id: 8,
        img: photo(8),
      },
    ],
  },
];

const albumB = [
  {
    imgs: [
      {
        id: 9,
        img: photo(9),
      },
    ],
  },
  {
    imgs: [
      {
        id: 10,
        img: photo(10),
      },
    ],
  },
  {
    imgs: [
      {
        id: 11,
        img: photo(11),
      },
    ],
  },
  {
    imgs: [
      {
        id: 12,
        img: photo(12),
      },
    ],
  },
];

const albumC = [
  {
    imgs: [
      {
        id: 13,
        img: photo(13),
      },
    ],
  },
  {
    imgs: [
      {
        id: 14,
        img: photo(14),
      },
    ],
  },
  {
    imgs: [
      {
        id: 15,
        img: photo(15),
      },
    ],
  },
  {
    imgs: [
      {
        id: 16,
        img: photo(16),
      },
    ],
  },
];

const albums = [...albumA, ...albumB, ...albumC]; // for preview

const metaData = {
  main: {
    title: "Dũng - Huyền | Trân Trọng Kính Mời",
    graphImage: "/images/share.jpg",
  },

  wish: {
    title: "Tất cả lời chúc dành cho Dũng - Huyền",
    graphImage: "/images/share.jpg",
  },

  invitation: {
    title: "Báo Hỉ | Form Nhập Tên",
    graphImage: "/images/share.jpg",
  },
  album: {
    title: "Album của Dũng - Huyền",
    graphImage: "/images/share.jpg",
  },
};

export {
  photo,
  couple,
  events,
  galleryRows,
  weddingInfo,
  daysInMonth,
  albumPage,
  albumA,
  albumB,
  albumC,
  albums,
  configConfetti,
  introSection,
  profileSection,
  invitationSection,
  albumSection,
  guestbookSection,
  giftSection,
  timerSection,
  finalSection,
  WISH_API_LINK,
  metaData,
};
