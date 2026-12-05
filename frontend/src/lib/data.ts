export const propertyTypes = [
  { value: "all", label: "Tất cả" },
  { value: "apartment", label: "Căn hộ" },
  { value: "house", label: "Nhà đất" },
] as const;

export const priceRanges = [
  { value: "under5", label: "Dưới 5 tỷ" },
  { value: "5to10", label: "5–10 tỷ" },
  { value: "over10", label: "Trên 10 tỷ" },
] as const;

export const bedroomOptions = ["Bất kỳ", "1+", "2+", "3+", "4+"] as const;
export const bathroomOptions = ["Bất kỳ", "1+", "2+", "3+", "4+"] as const;

export const areas = [
  "Phường An Đông","Phường An Hội Đông","Phường An Hội Tây","Phường An Khánh","Phường An Lạc",
  "Phường An Nhơn","Phường An Phú Đông","Phường Bàn Cờ","Phường Bảy Hiền","Phường Bến Thành",
  "Phường Bình Dương","Phường Bình Đông","Phường Bình Hòa","Phường Bình Hưng Hòa","Phường Bình Lợi Trung",
  "Phường Bình Phú","Phường Bình Quới","Phường Bình Tân","Phường Bình Tây","Phường Bình Thạnh",
  "Phường Bình Thới","Phường Bình Tiên","Phường Bình Trị Đông","Phường Bình Trưng","Phường Cát Lái",
  "Phường Cầu Kiệu","Phường Cầu Ông Lãnh","Phường Chánh Hiệp","Phường Chánh Hưng","Phường Chánh Phú Hòa",
  "Phường Chợ Lớn","Phường Chợ Quán","Phường Diên Hồng","Phường Dĩ An","Phường Đông Hòa",
  "Phường Đông Hưng Thuận","Phường Đức Nhuận","Phường Gia Định","Phường Gò Vấp","Phường Hạnh Thông",
  "Phường Hiệp Bình","Phường Hòa Bình","Phường Hòa Hưng","Phường Khánh Hội","Phường Linh Xuân",
  "Phường Long Bình","Phường Long Hương","Phường Long Nguyên","Phường Long Phước","Phường Long Trường",
  "Phường Minh Phụng","Phường Nhiêu Lộc","Phường Phú Định","Phường Phú Lâm","Phường Phú Lợi",
  "Phường Phú Nhuận","Phường Phú Thạnh","Phường Phú Thọ","Phường Phú Thọ Hòa","Phường Phú Thuận",
  "Phường Phước Long","Phường Phước Thắng","Phường Rạch Dừa","Phường Sài Gòn","Phường Tam Bình",
  "Phường Tam Thắng","Phường Tân Bình","Phường Tân Định","Phường Tân Đông Hiệp","Phường Tân Hòa",
  "Phường Tân Hưng","Phường Tân Mỹ","Phường Tân Phú","Phường Tân Sơn","Phường Tân Sơn Hòa",
  "Phường Tân Sơn Nhất","Phường Tân Sơn Nhì","Phường Tân Tạo","Phường Tân Thới Hiệp","Phường Tân Thuận",
  "Phường Tăng Nhơn Phú","Phường Tây Thạnh","Phường Thạnh Mỹ Tây","Phường Thới An","Phường Thới Hòa",
  "Phường Thông Tây Hội","Phường Thủ Dầu Một","Phường Thủ Đức","Phường Thuận Giao","Phường Trung Mỹ Tây",
  "Phường Vĩnh Hội","Phường Vũng Tàu","Phường Vườn Lài","Phường Xóm Chiếu","Phường Xuân Hòa",
  "Xã Bà Điểm","Xã Bàu Bàng","Xã Bình Chánh","Xã Bình Hưng","Xã Bình Lợi","Xã Đất Đỏ",
  "Xã Hiệp Phước","Xã Hồ Tràm","Xã Hóc Môn","Xã Hưng Long","Xã Nhà Bè","Xã Tân An Hội",
  "Xã Tân Nhựt","Xã Tân Vĩnh Lộc","Xã Trừ Văn Thố","Xã Vĩnh Lộc","Xã Xuân Thới Sơn",
];

export const advancedFilters = [
  "Pháp lý",
  "Nội thất",
  "Hướng nhà",
  "Hướng ban công",
  "Tiện ích",
] as const;

export const navItems = [
  { href: "/", label: "Tìm nhà" },
  { href: "/tim-kiem-chuyen-sau", label: "Tư vấn AI" },
] as const;
