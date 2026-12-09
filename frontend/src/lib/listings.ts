export type Listing = {
  id: string;
  title: string;
  price: string;
  priceValue: number;
  priceNote: string;
  address: string;
  area: string;
  areaValue: number;
  bedrooms: number;
  bathrooms: number;
  type: "Căn hộ" | "Nhà đất";
  image: string;
  images: string[];
  tag?: string;
  description: string;
  features: string[];
  direction: string;
  legal: string;
  furniture: string;
  publishedAt: string;
  contactName: string;
  contactPhone: string;
};

const base: Omit<Listing, "images" | "description" | "features" | "direction" | "legal" | "furniture" | "publishedAt" | "contactName" | "contactPhone">[] = [
  {
    id: "9000003702",
    title: "Căn hộ 2 phòng ngủ view thoáng, nội thất cơ bản tại Thủ Đức",
    price: "3,85 tỷ",
    priceValue: 3.85,
    priceNote: "≈ 52 tr/m²",
    address: "Phường Thủ Đức, TP. Hồ Chí Minh",
    area: "74 m²",
    areaValue: 74,
    bedrooms: 2,
    bathrooms: 2,
    type: "Căn hộ",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    tag: "Nổi bật",
  },
  {
    id: "9000003703",
    title: "Nhà phố hiện đại sổ hồng riêng, hẻm xe hơi gần trung tâm",
    price: "6,2 tỷ",
    priceValue: 6.2,
    priceNote: "≈ 77,5 tr/m²",
    address: "Phường Gò Vấp, TP. Hồ Chí Minh",
    area: "80 m²",
    areaValue: 80,
    bedrooms: 3,
    bathrooms: 3,
    type: "Nhà đất",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    tag: "Mới đăng",
  },
  {
    id: "9000003704",
    title: "Căn hộ cao cấp tiện ích đầy đủ, phù hợp gia đình trẻ",
    price: "4,9 tỷ",
    priceValue: 4.9,
    priceNote: "≈ 61 tr/m²",
    address: "Phường Bình Thạnh, TP. Hồ Chí Minh",
    area: "80 m²",
    areaValue: 80,
    bedrooms: 2,
    bathrooms: 2,
    type: "Căn hộ",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    tag: "Phổ biến",
  },
  {
    id: "9000003705",
    title: "Căn hộ studio sáng thoáng, gần ga metro và tiện ích",
    price: "2,45 tỷ",
    priceValue: 2.45,
    priceNote: "≈ 58 tr/m²",
    address: "Phường An Khánh, TP. Hồ Chí Minh",
    area: "42 m²",
    areaValue: 42,
    bedrooms: 1,
    bathrooms: 1,
    type: "Căn hộ",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "9000003706",
    title: "Nhà phố 1 trệt 2 lầu, khu dân cư yên tĩnh an ninh",
    price: "7,8 tỷ",
    priceValue: 7.8,
    priceNote: "≈ 81 tr/m²",
    address: "Phường Tân Phú, TP. Hồ Chí Minh",
    area: "96 m²",
    areaValue: 96,
    bedrooms: 4,
    bathrooms: 3,
    type: "Nhà đất",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    tag: "Nổi bật",
  },
  {
    id: "9000003707",
    title: "Căn hộ 3 phòng ngủ, ban công rộng, view công viên",
    price: "5,6 tỷ",
    priceValue: 5.6,
    priceNote: "≈ 56 tr/m²",
    address: "Phường Tân Mỹ, TP. Hồ Chí Minh",
    area: "100 m²",
    areaValue: 100,
    bedrooms: 3,
    bathrooms: 2,
    type: "Căn hộ",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "9000003708",
    title: "Nhà phố mặt tiền kinh doanh, vị trí thuận tiện di chuyển",
    price: "12,5 tỷ",
    priceValue: 12.5,
    priceNote: "≈ 125 tr/m²",
    address: "Phường Bình Dương, TP. Hồ Chí Minh",
    area: "100 m²",
    areaValue: 100,
    bedrooms: 4,
    bathrooms: 4,
    type: "Nhà đất",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "9000003709",
    title: "Căn hộ mới bàn giao, thiết kế tối giản và sáng sủa",
    price: "3,2 tỷ",
    priceValue: 3.2,
    priceNote: "≈ 50 tr/m²",
    address: "Phường Long Bình, TP. Hồ Chí Minh",
    area: "64 m²",
    areaValue: 64,
    bedrooms: 2,
    bathrooms: 2,
    type: "Căn hộ",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    tag: "Mới đăng",
  },
  {
    id: "9000003710",
    title: "Nhà phố sân vườn nhỏ, phù hợp gia đình nhiều thế hệ",
    price: "8,9 tỷ",
    priceValue: 8.9,
    priceNote: "≈ 74 tr/m²",
    address: "Phường Phú Nhuận, TP. Hồ Chí Minh",
    area: "120 m²",
    areaValue: 120,
    bedrooms: 4,
    bathrooms: 4,
    type: "Nhà đất",
    image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "9000003711",
    title: "Căn hộ trung tâm, nội thất đầy đủ, dọn vào ở ngay",
    price: "4,1 tỷ",
    priceValue: 4.1,
    priceNote: "≈ 63 tr/m²",
    address: "Phường Bến Thành, TP. Hồ Chí Minh",
    area: "65 m²",
    areaValue: 65,
    bedrooms: 2,
    bathrooms: 2,
    type: "Căn hộ",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "9000003712",
    title: "Nhà phố thiết kế hiện đại, gần trường học và chợ",
    price: "5,4 tỷ",
    priceValue: 5.4,
    priceNote: "≈ 67,5 tr/m²",
    address: "Phường Tân Bình, TP. Hồ Chí Minh",
    area: "80 m²",
    areaValue: 80,
    bedrooms: 3,
    bathrooms: 3,
    type: "Nhà đất",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "9000003713",
    title: "Căn hộ có ban công lớn, đón gió tự nhiên cả ngày",
    price: "3,6 tỷ",
    priceValue: 3.6,
    priceNote: "≈ 51 tr/m²",
    address: "Phường Tân Hưng, TP. Hồ Chí Minh",
    area: "70 m²",
    areaValue: 70,
    bedrooms: 2,
    bathrooms: 2,
    type: "Căn hộ",
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
  },
];

const galleryPool = [
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
];

export const featuredListings: Listing[] = base.map((item, idx) => ({
  ...item,
  images: [item.image, ...galleryPool.filter((g) => g !== item.image).slice(0, 3)],
  description:
    `${item.title}. Vị trí thuận tiện tại ${item.address}, phù hợp nhu cầu an cư hoặc đầu tư. ` +
    `Không gian được bố trí hợp lý, đón ánh sáng tự nhiên, khu vực dân cư văn minh và nhiều tiện ích xung quanh. ` +
    `Liên hệ để xem nhà thực tế và nhận tư vấn thêm về pháp lý, giá bán.`,
  features:
    item.type === "Căn hộ"
      ? ["Thang máy", "Bảo vệ 24/7", "Gần trường học", "Gần siêu thị", "Ban công thoáng", "Khu dân cư an ninh"]
      : ["Sổ hồng riêng", "Hẻm xe hơi", "Gần trường học", "Gần chợ", "Khu dân cư an ninh", "Điện nước đầy đủ"],
  direction: ["Đông", "Tây", "Nam", "Bắc", "Đông Nam", "Tây Nam"][idx % 6],
  legal: item.type === "Nhà đất" ? "Sổ hồng riêng" : "Hợp đồng mua bán",
  furniture: ["Nội thất cơ bản", "Nội thất đầy đủ", "Chưa nội thất"][idx % 3],
  publishedAt: `0${(idx % 9) + 1}/04/2026`,
  contactName: ["Nguyễn Minh Anh", "Trần Quốc Bảo", "Lê Thu Hà"][idx % 3],
  contactPhone: ["0901 234 567", "0912 345 678", "0987 654 321"][idx % 3],
}));

export function getListingById(id: string) {
  return featuredListings.find((l) => l.id === id);
}
