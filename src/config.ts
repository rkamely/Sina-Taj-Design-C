export const site = {
  name: "Sina Tajbakhsh",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  description: "Personal real estate guidance for buying, selling and exploring your next move.",
};

export const featuredNeighbourhoods = {
  Downtown: "High-rise living near the waterfront and the city’s central business district.",
  "West End": "Apartment living between English Bay and the downtown core.",
  Kitsilano: "A west-side neighbourhood with beach access and shops along West 4th Avenue.",
  "Mount Pleasant": "Apartments and character homes near Main Street and the False Creek flats.",
  Fairview: "Hillside streets south of False Creek, near South Granville and Broadway.",
  Kerrisdale: "Residential streets and a neighbourhood shopping district along West 41st Avenue.",
};

export const properties = [
  { title: "Waterfront condo", location: "Downtown", type: "Condo", area: 920, rooms: 2, price: 1150000, waterfront: true },
  { title: "One-bedroom condo near English Bay", location: "West End", type: "Condo", area: 650, rooms: 1, price: 685000, waterfront: false },
  { title: "Detached home near the beach", location: "Kitsilano", type: "Detached house", area: 2380, rooms: 4, price: 2650000, waterfront: false },
  { title: "Two-bedroom townhouse", location: "Mount Pleasant", type: "Townhouse", area: 1150, rooms: 2, price: 1195000, waterfront: false },
  { title: "Two-bedroom condo overlooking False Creek", location: "Fairview", type: "Condo", area: 980, rooms: 2, price: 1060000, waterfront: true },
  { title: "Detached family home", location: "Kerrisdale", type: "Detached house", area: 2950, rooms: 5, price: 2850000, waterfront: false },
].map((property, index) => ({ ...property, image: "property" + index }));

export const developments = [
  { title: "Mid-rise homes near transit", location: "Mount Pleasant" },
  { title: "Townhomes near neighbourhood shops", location: "Kerrisdale" },
  { title: "Apartments near the waterfront", location: "Downtown" },
  { title: "Infill townhomes", location: "Kitsilano" },
];

export const navigation = [
  ["Properties", "#properties"], ["Projects", "#projects"], ["Off-market", "#off-market"],
  ["Services", "#services"], ["Contact", "#contact"],
] as const;
