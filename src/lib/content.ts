import { catalogue2027LuxuryDoors, catalogue2027Products } from "@/lib/catalogue2027";
import type {
  Category,
  ColorSwatch,
  ContactItem,
  Feature,
  LuxuryDoor,
  Material,
  NavLink,
  Product,
  Stat,
  NewsItem
} from "@/types";

export const brand = {
  name: "MIVIDOOR",
  phone: "0943 39 35 39",
  email: "mivicompositevn@gmail.com",
  tagline: "Cửa composite công nghệ Đức",
};

export const navLinks: NavLink[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Về chúng tôi", href: "/ve-chung-toi/" },
  { 
    label: "Sản phẩm", 
    href: "/san-pham/",
    subLinks: [
      { label: "Mẫu Luxury", href: "/luxury/" },
      { label: "Mẫu phẳng", href: "/mau-phang/" },
      { label: "Mẫu soi huỳnh", href: "/mau-soi-huynh/" },
      { label: "Mẫu đi epoxy", href: "/mau-di-epoxy/" },
      { label: "Mẫu đi nẹp nhôm/nẹp inox", href: "/mau-di-nep/" },
      { label: "Mẫu phào chỉ nổi", href: "/mau-phao-chi-noi/" },
      { label: "Mẫu 2 cánh", href: "/mau-2-canh/" },
      { label: "Mẫu lùa", href: "/mau-lua/" },
      { label: "Mẫu ô kính, lá sách", href: "/mau-o-kinh-la-sach/" },
      { label: "Mẫu vòm", href: "/mau-vom/" },
      { label: "Mẫu ô fix", href: "/mau-o-fix/" }
    ]
  },
  { label: "BST Mividoor Luxury", href: "/luxury/" },
  { label: "Catalogue", href: "/catalogue/" },
  { label: "Tin tức", href: "/tin-tuc/" },
  { label: "Liên hệ", href: "/lien-he/" },
];

const IMG = "/mividoor/images";
const WATERMARKED_IMG = `${IMG}/watermarked-detail`;

export const categories: Category[] = [
  { eyebrow: "Mẫu", title: "Cửa phẳng", image: `${WATERMARKED_IMG}/mau-cua-phang.webp`, href: "#products" },
  { eyebrow: "Mẫu", title: "Phào chỉ", image: `${WATERMARKED_IMG}/mau-phao-chi-noi.webp`, href: "#products" },
  { eyebrow: "Mẫu", title: "Soi CNC", image: `${WATERMARKED_IMG}/mau-hoa-van-cnc.webp`, href: "#products" },
  { eyebrow: "Mẫu", title: "Ô kính", image: `${WATERMARKED_IMG}/mau-o-kinh.webp`, href: "#products" },
  { eyebrow: "Mẫu", title: "Cửa vòm", image: `${WATERMARKED_IMG}/mau-cua-vom.webp`, href: "#products" },
];

export const featuredProducts: Product[] = [
  {
    name: "Cửa Phẳng Sang Trọng",
    isCategory: true,
    code: "MV-01",
    tagline: "Tối giản - Tinh tế",
    descr:
      "Thiết kế tối giản, bề mặt vân gỗ tự nhiên sắc nét cho không gian nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/mau-cua-phang.webp`,
  },
  {
    name: "Cửa Nẹp Nhôm Inox",
    isCategory: true,
    code: "MV-02",
    tagline: "Sang trọng - Điểm nhấn",
    descr:
      "Trang trí chỉ nhôm hoặc inox sáng bóng, phù hợp cho chung cư cao cấp và biệt thự.",
    image: `${WATERMARKED_IMG}/mau-nep-nhom-inox.webp`,
  },
  {
    name: "Cửa Phào Chỉ Nổi",
    isCategory: true,
    code: "MV-03",
    tagline: "Cổ điển - Đẳng cấp",
    descr:
      "Phong cách tân cổ điển, đường nét điêu khắc tinh xảo tạo không gian sống bề thế.",
    image: `${WATERMARKED_IMG}/mau-phao-chi-noi.webp`,
  },
  {
    name: "Cửa Soi Huỳnh CNC",
    isCategory: true,
    code: "MV-06",
    tagline: "Hoa văn - Nghệ thuật",
    descr:
      "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/mau-hoa-van-cnc.webp`,
  },
];

export const productCatalog: Product[] = [
  ...catalogue2027Products,
  {
    name: "Cửa Đi Epoxy",
    code: "MV-EPOXY-01",
    tagline: "Tối giản - Hiện đại",
    descr: "Bề mặt cửa epoxy phẳng mịn, đường nét tối giản và tay khóa màu đen cho không gian hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-di-epoxy/cua-epoxy-01.webp`,
  },
  {
    name: "Cửa Đi Epoxy",
    code: "MV-EPOXY-02",
    tagline: "Mềm mại - Cá tính",
    descr: "Thiết kế cửa epoxy vòm cong với đường chỉ trang trí độc đáo, tạo điểm nhấn cho không gian.",
    image: `${WATERMARKED_IMG}/products/cua-di-epoxy/cua-epoxy-02.webp`,
  },
  {
    name: "Cửa Đi Epoxy",
    code: "MV-EPOXY-03",
    tagline: "Tinh tế - Thanh lịch",
    descr: "Mẫu cửa epoxy vân gỗ sáng với đường chỉ đen thanh mảnh, phù hợp với nội thất tối giản.",
    image: `${WATERMARKED_IMG}/products/cua-di-epoxy/cua-epoxy-03.webp`,
  },
  {
    name: "Cửa Đi Epoxy",
    code: "MV-EPOXY-04",
    tagline: "Thanh thoát - Sang trọng",
    descr: "Bề mặt epoxy xám hiện đại kết hợp đường chỉ kim loại sáng, mang lại vẻ đẹp tinh gọn.",
    image: `${WATERMARKED_IMG}/products/cua-di-epoxy/cua-epoxy-04.webp`,
  },
  {
    name: "Cửa Đi Epoxy",
    code: "MV-EPOXY-05",
    tagline: "Ấm áp - Đẳng cấp",
    descr: "Mẫu cửa epoxy vòm tông gỗ nâu trầm, tạo cảm giác ấm áp và chắc chắn cho công trình.",
    image: `${WATERMARKED_IMG}/products/cua-di-epoxy/cua-epoxy-05.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-01",
    tagline: "Thoáng khí - Đón sáng",
    descr: "Ô kính kết hợp lá sách thông minh giúp đón sáng tự nhiên và lưu thông không khí ngay cả khi đóng cửa.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-01.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-02",
    tagline: "Thoáng khí - Đón sáng",
    descr: "Ô kính kết hợp lá sách thông minh giúp đón sáng tự nhiên và lưu thông không khí ngay cả khi đóng cửa.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-02.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-03",
    tagline: "Thoáng khí - Đón sáng",
    descr: "Ô kính kết hợp lá sách thông minh giúp đón sáng tự nhiên và lưu thông không khí ngay cả khi đóng cửa.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-03.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-04",
    tagline: "Thoáng khí - Đón sáng",
    descr: "Ô kính kết hợp lá sách thông minh giúp đón sáng tự nhiên và lưu thông không khí ngay cả khi đóng cửa.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-04.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-05",
    tagline: "Thoáng khí - Đón sáng",
    descr: "Ô kính kết hợp lá sách thông minh giúp đón sáng tự nhiên và lưu thông không khí ngay cả khi đóng cửa.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-05.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-06",
    tagline: "Cổ điển - Tinh tế",
    descr: "Thiết kế ô kính trang trí khung vàng trên nền vân gỗ ấm, tạo điểm nhấn thanh lịch cho không gian.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-06.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-07",
    tagline: "Hiện đại - Đón sáng",
    descr: "Thiết kế ô kính lớn giúp đưa ánh sáng tự nhiên vào không gian và tạo cảm giác rộng thoáng.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-07.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-08",
    tagline: "Hiện đại - Đón sáng",
    descr: "Thiết kế ô kính lớn giúp đưa ánh sáng tự nhiên vào không gian và tạo cảm giác rộng thoáng.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-08.webp`,
  },
  {
    name: "Cửa Ô Kính Lá Sách",
    code: "MV-OKLS-09",
    tagline: "Hiện đại - Đón sáng",
    descr: "Thiết kế ô kính lớn giúp đưa ánh sáng tự nhiên vào không gian và tạo cảm giác rộng thoáng.",
    image: `${WATERMARKED_IMG}/products/o-kinh-la-sach/o-kinh-la-sach-09.webp`,
  },

  {
    name: "Cửa Phào Chỉ Nổi",
    code: "MV-PCN-01",
    tagline: "Cổ điển - Sang trọng",
    descr: "Gắn thêm phào chỉ nổi trên bề mặt mang lại vẻ đẹp cổ điển, sang trọng phong cách tân cổ điển.",
    image: `${WATERMARKED_IMG}/products/phao-chi-noi/phao-chi-noi-01.webp`,
  },
  {
    name: "Cửa Phào Chỉ Nổi",
    code: "MV-PCN-02",
    tagline: "Cổ điển - Sang trọng",
    descr: "Gắn thêm phào chỉ nổi trên bề mặt mang lại vẻ đẹp cổ điển, sang trọng phong cách tân cổ điển.",
    image: `${WATERMARKED_IMG}/products/phao-chi-noi/phao-chi-noi-02.webp`,
  },
  {
    name: "Cửa Phào Chỉ Nổi",
    code: "MV-PCN-03",
    tagline: "Cổ điển - Sang trọng",
    descr: "Gắn thêm phào chỉ nổi trên bề mặt mang lại vẻ đẹp cổ điển, sang trọng phong cách tân cổ điển.",
    image: `${WATERMARKED_IMG}/products/phao-chi-noi/phao-chi-noi-03.webp`,
  },

  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-01",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-01.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-02",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-02.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-03",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-03.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-04",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-04.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-05",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-05.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-06",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-06.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-07",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-07.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-08",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-08.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-09",
    tagline: "Đón sáng - Rộng rãi",
    descr: "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-09.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-10",
    tagline: "Thoáng sáng - Hiện đại",
    descr: "Thiết kế ô fix tạo điểm nhấn kiến trúc, giúp không gian thêm sáng và rộng mở.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-10.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-11",
    tagline: "Tinh tế - Cân đối",
    descr: "Ô kính cố định được hoàn thiện chỉn chu, kết hợp hài hòa cùng cánh cửa composite.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-11.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-12",
    tagline: "Đón sáng - Thanh lịch",
    descr: "Giải pháp ô fix giúp tăng ánh sáng tự nhiên và giữ sự riêng tư cần thiết.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-12.webp`,
  },
  {
    name: "Cửa Ô Fix",
    code: "MV-OFIX-13",
    tagline: "Bền đẹp - Sang trọng",
    descr: "Mẫu cửa ô fix có đường nét hiện đại, phù hợp nhiều không gian nội thất.",
    image: `${WATERMARKED_IMG}/products/cua-o-fix/cua-o-fix-13.webp`,
  },
  {
    name: "Cửa Vòm",
    code: "MV-VOM-01",
    tagline: "Mềm mại - Độc đáo",
    descr: "Những đường cong mềm mại tạo điểm nhấn kiến trúc ấn tượng, thời thượng và lãng mạn.",
    image: `${WATERMARKED_IMG}/products/cua-vom/cua-vom-01.webp`,
  },
  {
    name: "Cửa Vòm",
    code: "MV-VOM-02",
    tagline: "Mềm mại - Độc đáo",
    descr: "Những đường cong mềm mại tạo điểm nhấn kiến trúc ấn tượng, thời thượng và lãng mạn.",
    image: `${WATERMARKED_IMG}/products/cua-vom/cua-vom-02.webp`,
  },
  {
    name: "Cửa Vòm",
    code: "MV-VOM-03",
    tagline: "Mềm mại - Độc đáo",
    descr: "Những đường cong mềm mại tạo điểm nhấn kiến trúc ấn tượng, thời thượng và lãng mạn.",
    image: `${WATERMARKED_IMG}/products/cua-vom/cua-vom-03.webp`,
  },
  {
    name: "Cửa Vòm",
    code: "MV-VOM-04",
    tagline: "Mềm mại - Độc đáo",
    descr: "Những đường cong mềm mại tạo điểm nhấn kiến trúc ấn tượng, thời thượng và lãng mạn.",
    image: `${WATERMARKED_IMG}/products/cua-vom/cua-vom-04.webp`,
  },
  {
    name: "Cửa Vòm",
    code: "MV-VOM-05",
    tagline: "Mềm mại - Độc đáo",
    descr: "Những đường cong mềm mại tạo điểm nhấn kiến trúc ấn tượng, thời thượng và lãng mạn.",
    image: `${WATERMARKED_IMG}/products/cua-vom/cua-vom-05.webp`,
  },

  {
    name: "Cửa Nẹp",
    code: "MV-NEP-01",
    tagline: "Nổi bật - Sang trọng",
    descr: "Điểm xuyết các đường nẹp nhôm hoặc inox sáng bóng, mang đến vẻ đẹp hiện đại và nổi bật.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-01.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-02",
    tagline: "Nổi bật - Sang trọng",
    descr: "Điểm xuyết các đường nẹp nhôm hoặc inox sáng bóng, mang đến vẻ đẹp hiện đại và nổi bật.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-02.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-03",
    tagline: "Nổi bật - Sang trọng",
    descr: "Điểm xuyết các đường nẹp nhôm hoặc inox sáng bóng, mang đến vẻ đẹp hiện đại và nổi bật.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-03.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-04",
    tagline: "Cổ điển - Sang trọng",
    descr: "Cửa nẹp kim loại màu vàng trên nền vân gỗ nâu, tạo điểm nhấn ấm áp và tinh tế.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-04.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-05",
    tagline: "Tối giản - Thanh lịch",
    descr: "Mẫu cửa nẹp màu xám với đường viền vàng cân đối, phù hợp cho không gian hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-05.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-07",
    tagline: "Tinh gọn - Nhẹ nhàng",
    descr: "Bề mặt vân gỗ sáng kết hợp hai đường nẹp dọc, mang lại cảm giác rộng và thoáng.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-07.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-08",
    tagline: "Trầm ấm - Tinh tế",
    descr: "Mẫu cửa vân gỗ tối với nẹp inox sáng, phù hợp cho phong cách nội thất sang trọng.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-08.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-09",
    tagline: "Ấm áp - Đẳng cấp",
    descr: "Ba đường nẹp vàng dọc tạo điểm nhấn thanh thoát trên nền vân gỗ nâu trầm.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-09.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-10",
    tagline: "Sang trọng - Hiện đại",
    descr: "Thiết kế cửa nẹp kim loại sắc nét, tôn lên vẻ hiện đại cho không gian nội thất.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-10.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-11",
    tagline: "Tinh tế - Nổi bật",
    descr: "Điểm nhấn nẹp trang trí cân đối, mang đến diện mạo sang trọng và chỉn chu.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-11.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-12",
    tagline: "Trầm ấm - Thanh lịch",
    descr: "Bề mặt vân gỗ hài hòa kết hợp nẹp kim loại, phù hợp nhiều phong cách sống.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-12.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-13",
    tagline: "Đẳng cấp - Bền đẹp",
    descr: "Mẫu cửa hoàn thiện sắc nét, tạo điểm nhấn bền vững cho công trình.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-13.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-14",
    tagline: "Hiện đại - Cân đối",
    descr: "Đường nẹp thanh mảnh giúp tổng thể cánh cửa thêm hài hòa và nổi bật.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-14.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-15",
    tagline: "Tối giản - Sang trọng",
    descr: "Thiết kế đề cao tỷ lệ tinh gọn cùng chất liệu hoàn thiện cao cấp.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-15.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-16",
    tagline: "Ấm áp - Tinh xảo",
    descr: "Sự kết hợp giữa sắc gỗ và nẹp trang trí tạo nên vẻ đẹp tinh tế.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-16.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-17",
    tagline: "Nổi bật - Thanh lịch",
    descr: "Bề mặt cửa chỉn chu cùng chi tiết nẹp tạo chiều sâu cho không gian.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-17.webp`,
  },
  {
    name: "Cửa Nẹp",
    code: "MV-NEP-18",
    tagline: "Bền vững - Đẳng cấp",
    descr: "Mẫu cửa nẹp hoàn thiện sắc sảo, đáp ứng nhu cầu thẩm mỹ và sử dụng lâu dài.",
    image: `${WATERMARKED_IMG}/products/cua-nep/cua-nep-18.webp`,
  },

  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-01",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-01.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-02",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-02.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-03",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-03.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-04",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-04.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-05",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-05.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-06",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-06.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-07",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-07.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-08",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-08.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-09",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-09.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-10",
    tagline: "Tinh xảo - Đẳng cấp",
    descr: "Soi huỳnh bằng công nghệ CNC cho các đường nét hoa văn chính xác tuyệt đối.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-10.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-11",
    tagline: "Tinh xảo - Sang trọng",
    descr: "Đường soi huỳnh được gia công sắc nét, tạo chiều sâu thẩm mỹ cho cánh cửa.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-11.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-12",
    tagline: "Hiện đại - Nổi bật",
    descr: "Thiết kế soi huỳnh cân đối, mang đến diện mạo hiện đại và khác biệt.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-12.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-13",
    tagline: "Tinh tế - Cân đối",
    descr: "Hoa văn soi huỳnh hài hòa giúp tôn lên vẻ chỉn chu của không gian nội thất.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-13.webp?v=20260918-1512`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-14",
    tagline: "Đẳng cấp - Bền đẹp",
    descr: "Mẫu cửa nổi bật với các đường soi sắc sảo và bề mặt hoàn thiện cao cấp.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-14.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-15",
    tagline: "Thanh lịch - Hiện đại",
    descr: "Chi tiết soi huỳnh tạo nhịp điệu tinh tế, phù hợp nhiều phong cách kiến trúc.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-15.webp`,
  },
  {
    name: "Cửa Soi Huỳnh",
    code: "MV-SH-16",
    tagline: "Nghệ thuật - Tinh xảo",
    descr: "Công nghệ CNC giúp hoàn thiện các đường soi chính xác và bền đẹp theo thời gian.",
    image: `${WATERMARKED_IMG}/products/soi-huynh/soi-huynh-16.webp`,
  },

  {
    name: "Cửa Lùa",
    code: "MV-LUA-01",
    tagline: "Tiện ích - Tối ưu",
    descr: "Hệ ray trượt siêu êm, độ bền cao — giải pháp thông minh cho phòng có diện tích hẹp.",
    image: `${WATERMARKED_IMG}/products/cua-lua/cua-lua-01.webp`,
  },
  {
    name: "Cửa Lùa",
    code: "MV-LUA-02",
    tagline: "Tiện ích - Tối ưu",
    descr: "Hệ ray trượt siêu êm, độ bền cao — giải pháp thông minh cho phòng có diện tích hẹp.",
    image: `${WATERMARKED_IMG}/products/cua-lua/cua-lua-02.webp`,
  },
  {
    name: "Cửa Lùa",
    code: "MV-LUA-03",
    tagline: "Tiện ích - Tối ưu",
    descr: "Hệ ray trượt siêu êm, độ bền cao — giải pháp thông minh cho phòng có diện tích hẹp.",
    image: `${WATERMARKED_IMG}/products/cua-lua/cua-lua-03.webp`,
  },

  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-01",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-01.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-02",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-02.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-03",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-03.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-04",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-04.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-05",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-05.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-06",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-06.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-07",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-07.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-08",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-08.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-09",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-09.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-10",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-10.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-11",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-11.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-12",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-12.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-13",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-13.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-14",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-14.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-15",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-15.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-16",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-16.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-17",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-17.webp`,
  },
  {
    name: "Cửa Phẳng",
    code: "MV-PHANG-18",
    tagline: "Đơn giản - Tinh tế",
    descr: "Thiết kế phẳng nguyên tấm sang trọng, phù hợp với mọi phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-phang/cua-phang-18.webp`,
  },

  featuredProducts[0],
  featuredProducts[1],
  featuredProducts[2],
  {
    name: "Cửa Lùa",
    isCategory: true,
    code: "MV-04",
    tagline: "Tiện ích - Tối ưu",
    descr:
      "Hệ ray trượt siêu êm, độ bền cao — giải pháp thông minh cho phòng có diện tích hẹp.",
    image: `${WATERMARKED_IMG}/mau-cua-lua.webp`,
  },
  {
    name: "Cửa Vòm",
    isCategory: true,
    code: "MV-05",
    tagline: "Mềm mại - Độc đáo",
    descr:
      "Những đường cong mềm mại tạo điểm nhấn kiến trúc ấn tượng, thời thượng và lãng mạn.",
    image: `${WATERMARKED_IMG}/mau-cua-vom.webp`,
  },
  featuredProducts[3],
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-01",
    tagline: "Cân đối - Sang trọng",
    descr:
      "Thiết kế cửa 2 cánh cân đối, bề mặt vân gỗ hiện đại và tay khóa thông minh cho không gian rộng rãi.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-01.webp`,
  },
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-02",
    tagline: "Ấm áp - Tinh tế",
    descr:
      "Mẫu cửa 2 cánh tông gỗ nâu đậm, tạo điểm nhấn ấm áp và sang trọng cho mặt tiền hoặc phòng lớn.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-02.webp`,
  },
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-03",
    tagline: "Thanh lịch - Nhẹ nhàng",
    descr:
      "Bề mặt gỗ xám thanh lịch kết hợp thiết kế tối giản, phù hợp với nhiều phong cách nội thất hiện đại.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-03.webp`,
  },
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-04",
    tagline: "Trầm ấm - Đẳng cấp",
    descr:
      "Thiết kế cửa 2 cánh vân gỗ nâu trầm, tôn lên vẻ chắc chắn và đẳng cấp cho không gian sử dụng.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-04.webp`,
  },
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-05",
    tagline: "Hiện đại - Nổi bật",
    descr:
      "Thiết kế cửa 2 cánh cân đối, tạo điểm nhấn sang trọng và bền đẹp cho không gian sống.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-05.webp`,
  },
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-06",
    tagline: "Tinh tế - Sang trọng",
    descr:
      "Bề mặt hoàn thiện chỉn chu cùng đường nét hiện đại, phù hợp với nhiều phong cách nội thất.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-06.webp`,
  },
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-07",
    tagline: "Ấm áp - Thanh lịch",
    descr:
      "Cửa 2 cánh với sắc gỗ hài hòa, mang lại cảm giác gần gũi và tinh tế cho công trình.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-07.webp`,
  },
  {
    name: "Cửa 2 Cánh",
    code: "MV-2CANH-08",
    tagline: "Bền vững - Đẳng cấp",
    descr:
      "Mẫu cửa 2 cánh hoàn thiện sắc nét, kết hợp vẻ đẹp thẩm mỹ với độ bền sử dụng lâu dài.",
    image: `${WATERMARKED_IMG}/products/cua-2-canh/cua-2-canh-08.webp`,
  },
  {
    name: "Cửa Ô Kính",
    isCategory: true,
    code: "MV-07",
    tagline: "Hiện đại - Không gian mở",
    descr:
      "Kết hợp ô kính cường lực lấy sáng tự nhiên, mở rộng tầm nhìn không gian.",
    image: `${WATERMARKED_IMG}/mau-o-kinh.webp`,
  },
  {
    name: "Cửa Ô Lá Sách",
    isCategory: true,
    code: "MV-08",
    tagline: "Thoáng khí - Thanh lịch",
    descr:
      "Ô lá sách thông minh giúp lưu thông không khí ngay cả khi đóng cửa.",
    image: `${WATERMARKED_IMG}/mau-o-la-sach.webp`,
  },
  {
    name: "Cửa Ô Fix",
    isCategory: true,
    code: "MV-09",
    tagline: "Đón sáng - Rộng rãi",
    descr:
      "Ô kính fix cố định cung cấp thêm ánh sáng cho hành lang hay không gian khuất.",
    image: `${WATERMARKED_IMG}/mau-o-fix.webp`,
  },
];

const luxTaglines = [
  "Mẫu soi huỳnh",
  "Mẫu vòm",
  "Mẫu lá sách",
  "Mẫu phẳng",
  "Mẫu đi nẹp nhôm/nẹp inox",
  "Mẫu vòm",
  "Mẫu đi nẹp nhôm/nẹp inox",
  "Mẫu phào chỉ nổi",
  "Mẫu soi huỳnh",
  "Mẫu đi nẹp nhôm/nẹp inox",
  "Mẫu đi nẹp nhôm/nẹp inox",
  "Mẫu đi nẹp nhôm/nẹp inox",
  "Cửa Ô Kính",
];

const luxFiles = [
  "virtual-try-on-2026-07-28T02-11-25.jpg",
  "tan-co-dien.webp",
  "virtual-try-on-2026-07-28T02-20-15.jpg",
  "virtual-try-on-2026-07-28T02-48-48.jpg",
  "virtual-try-on-2026-07-28T02-53-41.jpg",
  "virtual-try-on-2026-07-28T03-03-41.jpg",
  "virtual-try-on-2026-07-28T03-33-25.jpg",
  "virtual-try-on-2026-07-28T03-42-40.jpg",
  "virtual-try-on-2026-07-28T03-45-16.jpg",
  "virtual-try-on-2026-07-28T03-50-33.jpg",
  "virtual-try-on-2026-07-28T04-25-44.jpg",
  "mivi-lux-12.png",
  "o-kinh-la-sach-10.webp"
];

export const luxuryDoors: LuxuryDoor[] = luxFiles.map((filename, i) => ({
  code: `MIVI-LUX ${String(i + 1).padStart(2, "0")}`,
  tagline: luxTaglines[i],
  image: `${WATERMARKED_IMG}/luxury/${filename}`,
})).map((door) => {
  if (["MIVI-LUX 07", "MIVI-LUX 11", "MIVI-LUX 12"].includes(door.code)) {
    return { ...door, taglineHref: "/mau-di-nep/" };
  }
  if (door.code === "MIVI-LUX 13") {
    return { ...door, taglineHref: "/mau-o-kinh-la-sach/" };
  }
  return door;
}).filter((door) => !["MIVI-LUX 08", "MIVI-LUX 10"].includes(door.code)).concat(catalogue2027LuxuryDoors)
  .sort((a, b) => a.code.localeCompare(b.code, "en", { numeric: true }));

/** Public-facing label for the Luxury collection. Keep the internal code stable. */
export function formatLuxuryCode(code: string) {
  return `Mã ${code.replace("MIVI-", "MV-")}`;
}

export const materials: Material[] = [
  { title: "Phôi PVC cao cấp", subtitle: "Tiêu chuẩn nhà máy", image: `${IMG}/phoi-pvc-v3.webp` },
  { title: "Keo Jowat Đức", subtitle: "Mividoor sử dụng", image: `${IMG}/keo-jowat-v3.webp` },
  { title: "Lớp phim PVC", subtitle: "Cao cấp dày dặn", image: `${IMG}/phim-pvc-v3.webp` },
  { title: "Công nghệ phủ phim từ Đức", subtitle: "Máy Burkle nhập từ Đức", image: `${IMG}/burkle-machine-v3.webp` },
  { title: "Dán cạnh biên keo PUR", subtitle: "Vào 4 cạnh cánh cửa", image: `${IMG}/pur-edge-banding-machine.webp` },
];

export const features: Feature[] = [
  {
    title: "Chống nước tuyệt đối",
    body: "Không lo ẩm mốc, phù hợp với môi trường có độ ẩm cao. Khả năng chống nước 100% cho tuổi thọ vượt trội.",
  },
  {
    title: "Chống mối mọt",
    body: "Xoá tan nỗi lo cửa bị tấn công bởi mối mọt, giữ trọn vẻ đẹp và độ bền theo thời gian.",
  },
  {
    title: "Chống cháy lan",
    body: "Không dẫn lửa, an toàn trong sử dụng, giúp giảm thiểu tối đa thiệt hại tài sản và con người.",
  },
  {
    title: "Không cong vênh co ngót",
    body: "Không biến dạng, nứt nẻ sau thời gian dài sử dụng dưới mọi điều kiện thời tiết.",
  },
  {
    title: "Cách âm tốt",
    body: "Hạn chế tiếng ồn từ bên ngoài, mang lại không gian sống riêng tư, thoải mái.",
  },
  {
    title: "Cách nhiệt tốt",
    body: "Giữ nhiệt độ phòng ổn định mặc cho sự thay đổi khắc nghiệt của thời tiết.",
  },
];

export const stats: Stat[] = [
  { value: "10.000+", label: "Bộ cửa đã bàn giao" },
  { value: "400+", label: "Đại lý phân phối" },
  { value: "100+", label: "Mẫu mã đa dạng" },
  { value: "10 năm", label: "Bảo hành uy tín" },
];

const swatchHashes = [
  "298cb06f5192d0cc8983", "2d2bfdd41c299d77c438", "ef061ae4fb197a472308", "m04",
  "6bb4095ee8a369fd30b2", "e97cf39a12679339ca76", "744cffb11e4c9f12c65d", "332761c5803801665829",
  "eaddd33f32c2b39cead3", "774a59a8b855390b6044", "2c8d9a1d7be0fabea3f1", "c25d2ebfcf424e1c1753",
  "m13", "1de54807a9fa28a471eb", "113c94df7522f47cad33", "edf75714b6e937b76ef8", "m17", "m18", "m19", "m20",
];

export const colorSwatches: ColorSwatch[] = swatchHashes.map((h, i) => ({
  code: `M-${String(i + 1).padStart(2, "0")}`,
  image: `${IMG}/mamauu-optimized/${h}.webp`,
  isNew: i === 14, // M-15 mới
}));

export const contactItems: ContactItem[] = [
  {
    label: "Showroom HCM",
    value: "52 Nguyễn Thị Nhung, KĐT Vạn Phúc, Thủ Đức, TP. HCM",
  },
  {
    label: "Mivicomposite - Nhà máy cửa composite Mividoor",
    value: "A1-10 đường số 2, KDC Miền Nam, Hưng Phú, TP. Cần Thơ",
  },
  { label: "Hotline liên hệ", value: brand.phone, href: `tel:${brand.phone.replace(/\s/g, "")}` },
  { label: "Email liên hệ", value: brand.email, href: `mailto:${brand.email}` },
];

export const newsArticles: NewsItem[] = [
  {
    slug: "cua-composite-cao-cap-can-tho-bao-gia-5-mau-dep-va-cach-chon-chuan",
    title: "Cửa composite cao cấp Cần Thơ: Báo giá, 5 mẫu đẹp và cách chọn chuẩn",
    excerpt:
      "Tổng hợp báo giá tham khảo, 5 mẫu cửa composite đẹp dễ ứng dụng và các tiêu chí chọn đúng cho nhà phố, căn hộ và công trình tại Cần Thơ.",
    content:
      "<p>Ở Cần Thơ, nhu cầu chọn cửa vừa đẹp vừa bền ngày càng tăng khi các công trình nhà phố, căn hộ và homestay đều ưu tiên vật liệu ổn định trước thời tiết nóng ẩm. Cửa composite là lựa chọn nổi bật nhờ khả năng chống nước, chống mối mọt, hạn chế cong vênh và giữ bề mặt thẩm mỹ lâu dài.</p><p>Khi tham khảo báo giá, bạn nên nhìn vào tổng thể cấu hình của bộ cửa: kích thước, độ dày cánh, phụ kiện, kiểu nẹp và mẫu hoàn thiện. Một bộ cửa composite cao cấp không chỉ nằm ở tấm cánh, mà còn ở độ hoàn thiện của khung, nẹp và trải nghiệm sử dụng lâu dài.</p><h2>5 mẫu cửa composite được ưa chuộng</h2><p>1. Cửa phẳng: tối giản, sạch sẽ, phù hợp căn hộ và nhà hiện đại.</p><p>2. Cửa nẹp nhôm/inox: tạo điểm nhấn sang trọng, hợp các không gian cần nét tinh tế.</p><p>3. Cửa phào chỉ nổi: cân bằng giữa cổ điển và hiện đại, dễ tạo cảm giác cao cấp.</p><p>4. Cửa soi huỳnh CNC: phù hợp gia chủ thích chi tiết và bề mặt có chiều sâu.</p><p>5. Cửa ô kính/lá sách: giúp không gian sáng hơn, thoáng hơn và vẫn giữ được độ riêng tư cần thiết.</p><h2>Cách chọn chuẩn cho công trình tại Cần Thơ</h2><p>Hãy bắt đầu từ công năng của từng vị trí: phòng ngủ cần ưu tiên cách âm và kín khít, phòng vệ sinh cần khả năng chịu ẩm, còn khu vực sinh hoạt chung có thể chọn mẫu có thêm ô kính hoặc đường soi để tăng cảm giác rộng hơn. Sau đó mới đi đến màu sắc, phụ kiện và kiểu nẹp để đồng bộ với kiến trúc tổng thể.</p><p>Nếu bạn đang cần phương án nhanh, hãy chọn một mẫu đơn giản, dễ phối màu, rồi tinh chỉnh bằng phụ kiện và bề mặt hoàn thiện. Đó là cách an toàn nhất để vừa kiểm soát ngân sách, vừa giữ được tính thẩm mỹ lâu dài.</p><p>Liên hệ Mividoor nếu bạn muốn được tư vấn mẫu phù hợp với kích thước thực tế và phong cách nội thất của công trình.</p>",
    category: "Tin tức",
    date: "Tháng 8, 2026",
    image: "/mividoor/images/mau-cua-phang.webp",
  },
  {
    slug: "mividoor-trien-lam-vietbuild-2026",
    title: "Mividoor tham gia Triển lãm Vietbuild 2026",
    excerpt: "Khám phá không gian trưng bày các mẫu cửa composite cao cấp và bộ sưu tập Mividoor Luxury mới nhất tại sự kiện.",
    content: "<p>Mividoor tự hào thông báo sự góp mặt tại Triển lãm quốc tế Vietbuild 2026, sự kiện lớn nhất trong năm của ngành xây dựng và kiến trúc tại Việt Nam. Gian hàng của chúng tôi hứa hẹn sẽ mang đến những trải nghiệm không gian sống đỉnh cao thông qua các bộ sưu tập cửa composite cao cấp, đặc biệt là dòng Mividoor Luxury hoàn toàn mới.</p><p>Tại sự kiện, khách hàng sẽ có cơ hội trực tiếp trải nghiệm độ bền bỉ, khả năng chống nước tuyệt đối cùng những hoa văn thiết kế sắc nét nhờ công nghệ ép đùn và phủ phim chuẩn Đức. Mividoor luôn cam kết đem lại giá trị vượt thời gian cho mọi công trình.</p>",
    category: "Sự kiện",
    date: "Tháng 10, 2026",
  },
  {
    slug: "ra-mat-bo-suu-tap-mividoor-luxury",
    title: "Ra mắt Bộ sưu tập Mividoor Luxury",
    excerpt: "Sự kết hợp hoàn hảo giữa công nghệ Đức và thiết kế tinh xảo, mang lại đẳng cấp cho không gian sống hiện đại.",
    content: "<p>Tháng 9 vừa qua, Mividoor đã chính thức giới thiệu bộ sưu tập Mividoor Luxury, đánh dấu một bước đột phá mới trong lĩnh vực sản xuất cửa gỗ nhựa composite. Khác với các dòng cửa thông thường, Mividoor Luxury chú trọng vào sự cá nhân hóa qua từng đường phào chỉ nổi bật, các họa tiết CNC mềm mại và bảng màu đặc quyền.</p><p>Sản phẩm không chỉ đáp ứng yêu cầu khắt khe về thẩm mỹ tân cổ điển và hiện đại, mà còn kế thừa toàn bộ tính năng vượt trội: chống nước 100%, không cong vênh, chống mối mọt và cách âm hoàn hảo. Đây chắc chắn là lựa chọn không thể thiếu cho các dự án biệt thự, chung cư cao cấp và nhà phố hạng sang.</p>",
    category: "Tin tức",
    date: "Tháng 9, 2026",
  },
  {
    slug: "tai-sao-chon-cua-composite-phong-ngu",
    title: "Tại sao nên chọn cửa composite cho phòng ngủ?",
    excerpt: "Những ưu điểm vượt trội về khả năng cách âm, cách nhiệt và độ bền bỉ của cửa gỗ nhựa composite.",
    content: "<p>Phòng ngủ là không gian cần sự yên tĩnh, riêng tư và an toàn tuyệt đối. Cửa gỗ nhựa composite Mividoor đang dần trở thành sự lựa chọn số 1 thay thế cho cửa gỗ tự nhiên và cửa công nghiệp truyền thống. Với cấu tạo khoang rỗng kết hợp hệ gioăng cao su, cửa Mividoor có khả năng triệt tiêu âm thanh cực tốt, giúp mang lại giấc ngủ trọn vẹn.</p><p>Bên cạnh đó, môi trường sử dụng máy lạnh thường xuyên khiến độ ẩm chênh lệch, tuy nhiên vật liệu composite hoàn toàn không bị co ngót hay nứt nẻ. Khả năng chống cháy lan cũng là một điểm cộng lớn bảo vệ sự an toàn cho các thành viên trong gia đình. Sự đa dạng về màu vân gỗ cũng giúp sản phẩm dễ dàng phối hợp với mọi phong cách nội thất từ tối giản đến sang trọng.</p>",
    category: "Kiến thức",
    date: "Tháng 8, 2026",
  }
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsArticles.find((news) => news.slug === slug);
}

export function getProductBySlug(slug: string): Product | LuxuryDoor | undefined {
  // Check featured, catalog, and luxury
  const catalogMatch = productCatalog.find(p => p.code.toLowerCase().replace(/\s+/g, '-') === slug);
  if (catalogMatch) return catalogMatch;
  
  const luxuryMatch = luxuryDoors.find(p => p.code.toLowerCase().replace(/\s+/g, '-') === slug);
  if (luxuryMatch) return luxuryMatch;

  return undefined;
}
