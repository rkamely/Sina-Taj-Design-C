export const site = {
  name: "Sina Tajbakhsh",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  description: "Personal real estate guidance for buying, selling and exploring your next move.",
};

export const markets = [
  ["Hungary", "Budapest · Lake Balaton · Szombathely"],
  ["Spain", "Costa del Sol · Alicante · Mallorca"],
  ["Italy", "Tuscany · Lake Como · Milan"],
  ["Emirates", "Dubai · Downtown · Marina"],
  ["Indonesia", "Bali · Canggu · Ubud"],
  ["Thailand", "Phuket · Bangkok · Koh Samui"],
] as const;

export const properties = [
  { title: "Lakeside house with a private pool", region: "Hungary", location: "Balatonalmádi", type: "House", area: 220, rooms: 6, price: 1250000, waterfront: true },
  { title: "Mediterranean home close to the sea", region: "Spain", location: "Torrevieja", type: "Apartment", area: 75, rooms: 4, price: 309000, waterfront: true },
  { title: "A hillside residence with panoramic views", region: "Hungary", location: "Tihany", type: "House", area: 340, rooms: 9, price: 1360000, waterfront: true },
  { title: "A spacious city apartment", region: "Hungary", location: "Budapest", type: "Apartment", area: 147, rooms: 4, price: 475000, waterfront: false },
  { title: "Contemporary villa in a quiet setting", region: "Hungary", location: "Érd", type: "Villa", area: 260, rooms: 5, price: 850000, waterfront: false },
  { title: "A historic house with room to reimagine", region: "Hungary", location: "Csepreg", type: "House", area: 1500, rooms: 12, price: 625000, waterfront: false },
].map((property, index) => ({ ...property, image: "property" + index }));

export const developments = [
  { title: "A Mediterranean residential community", location: "Torrevieja · Spain", image: "project0" },
  { title: "Contemporary residences by the coast", location: "Spain", image: "project1" },
  { title: "A new approach to city living", location: "Hungary", image: "project2" },
  { title: "New homes with outdoor living", location: "International examples", image: "project3" },
];

export const navigation = [
  ["Properties", "#properties"], ["Projects", "#projects"], ["Off-market", "#off-market"],
  ["Services", "#services"], ["Contact", "#contact"],
] as const;
