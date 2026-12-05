export const site = {
  name: "Sina Tajbakhs",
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
  { title: "Mid-rise homes near transit", location: "Mount Pleasant", status: "Planning", bedrooms: "1–3", price: 799000 },
  { title: "Townhomes near neighbourhood shops", location: "Kerrisdale", status: "Pre-sale", bedrooms: "2–4", price: 1289000 },
  { title: "Apartments near the waterfront", location: "Downtown", status: "Pre-sale", bedrooms: "1–3", price: 949000 },
  { title: "Infill townhomes", location: "Kitsilano", status: "Planning", bedrooms: "2–3", price: 1399000 },
].map((project, index) => ({ ...project, image: "project" + index }));

export const exampleReviews = [
  { name: "Alex M.", date: "1 month ago", rating: 5, quote: "The neighbourhood comparisons helped us narrow down our search. We knew what to ask before we booked our first viewing." },
  { name: "Priya S.", date: "2 months ago", rating: 5, quote: "It felt easy to ask questions, even when we were still figuring out our budget. Every conversation ended with a clear next step." },
  { name: "Jordan L.", date: "3 months ago", rating: 5, quote: "We got a clearer idea of what to prepare before listing. The feedback on pricing and photos was practical and easy to act on." },
  { name: "Taylor R.", date: "4 months ago", rating: 4, quote: "The advice on comparing condos was useful, especially what to look for in the documents and the monthly costs." },
  { name: "Morgan C.", date: "5 months ago", rating: 5, quote: "We had a short visit to Vancouver. The shortlist gave us time to compare different streets and work out where we’d feel at home." },
  { name: "Jamie K.", date: "6 months ago", rating: 5, quote: "We appreciated the time spent walking through the options before making a decision. The whole process felt more manageable." },
];

export const navigation = [
  ["Properties", "#properties"], ["Projects", "#projects"], ["Off-market", "#off-market"],
  ["Services", "#services"], ["Contact", "#contact"],
] as const;
