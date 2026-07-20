// Namuna mahsulot ma'lumotlari (statik seed).
// Admin panel data/products.json bilan ishlaydi; bu fayl boshlang'ich seed beradi.

export type Movement = "Automatic" | "Quartz" | "Mechanical";

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number; // UZS (so'm)
  movement: Movement;
  caseSize: number; // mm
  color: string; // dial rang nomi (filtr uchun)
  collection: string; // kolleksiya slug (classic, sport, ...)
  tagline: string; // qisqa tavsif (karta uchun)
  isNew?: boolean;
  bestSeller?: boolean; // admin belgilaydi
  onSale?: boolean; // chegirmada (global % settings.salePercent'dan)
  stock: number; // SKLAD — omborda qolgan soni (0 = tugagan)
  rating: number; // 0-5
  reviews: number;
  description: string;
  specs: { label: string; value: string }[];
  image?: string; // mahsulot rasmi
  // SVG soatning ohanglari (rasm bo'lmasa zaxira)
  dial: string;
  accent: string;
  salePrice?: number; // hisoblangan (saqlanmaydi) — store o'qiyotganda qo'yiladi
};

// Vaqtincha placeholder — barcha mahsulotlar shu rasmni ishlatadi.
// Admin paneldan har mahsulotga alohida rasm yuklanadi.
export const DEFAULT_IMAGE = "/watches/datejust.jpg";

export function productImage(p: Product) {
  return p.image ?? DEFAULT_IMAGE;
}

// Boshlang'ich (seed) ma'lumot — data/products.json bo'lmasa shundan yaratiladi.
export const seedProducts: Product[] = [
  {
    id: "aurum-gs",
    name: "Aurum GS",
    brand: "MARQA",
    price: 3900000,
    movement: "Automatic",
    caseSize: 42,
    color: "Emerald",
    collection: "classic",
    tagline: "Avtomatik zumrad klassika",
    isNew: true,
    bestSeller: true,
    stock: 4,
    rating: 5,
    reviews: 128,
    description:
      "Aurum GS — brendning bayrog'i. Qo'lda yig'ilgan avtomatik mexanizm, zumrad rangli siferblat va 18k oltin qoplamali korpus. Har bir detal — mahorat namunasi.",
    specs: [
      { label: "Mexanizm", value: "Automatic (Cal. MRQ-8)" },
      { label: "Korpus", value: "42mm, zanglamaydigan po'lat" },
      { label: "Oyna", value: "Sapphire crystal" },
      { label: "Suvga chidamlilik", value: "100m" },
      { label: "Tasma", value: "Italyan charmi" },
      { label: "Kafolat", value: "2 yil" },
    ],
    dial: "#0E241C",
    accent: "#C9A24A",
  },
  {
    id: "emerald-classic",
    name: "Emerald Classic",
    brand: "AURELIS",
    price: 2400000,
    movement: "Mechanical",
    caseSize: 40,
    color: "Emerald",
    collection: "dress",
    tagline: "Qo'lda buraladigan nafislik",
    isNew: true,
    stock: 7,
    rating: 4.5,
    reviews: 86,
    description:
      "Klassik nafislik. Qo'lda buraladigan mexanik mexanizm va nozik zumrad siferblat — abadiy uslub ixlosmandlari uchun.",
    specs: [
      { label: "Mexanizm", value: "Mechanical (hand-wound)" },
      { label: "Korpus", value: "40mm, po'lat" },
      { label: "Oyna", value: "Sapphire crystal" },
      { label: "Suvga chidamlilik", value: "50m" },
      { label: "Tasma", value: "Charm" },
      { label: "Kafolat", value: "2 yil" },
    ],
    dial: "#0b1f18",
    accent: "#C9A24A",
  },
  {
    id: "noir-42",
    name: "Noir 42",
    brand: "NOIR",
    price: 1850000,
    movement: "Automatic",
    caseSize: 42,
    color: "Black",
    collection: "classic",
    tagline: "Sof qora minimalizm",
    bestSeller: true,
    stock: 5,
    rating: 4.5,
    reviews: 64,
    description:
      "Sof qora nafislik. Minimalist qora siferblat va avtomatik mexanizm — kundalik hashamat uchun mukammal tanlov.",
    specs: [
      { label: "Mexanizm", value: "Automatic" },
      { label: "Korpus", value: "42mm, PVD qora po'lat" },
      { label: "Oyna", value: "Sapphire crystal" },
      { label: "Suvga chidamlilik", value: "100m" },
      { label: "Tasma", value: "Kauchuk" },
      { label: "Kafolat", value: "2 yil" },
    ],
    dial: "#0a0a0a",
    accent: "#d8bd74",
  },
  {
    id: "heritage-moon",
    name: "Heritage Moon",
    brand: "HERITAGE",
    price: 5200000,
    movement: "Automatic",
    caseSize: 44,
    color: "Emerald",
    collection: "limited",
    tagline: "Oy fazasi murakkabligi",
    isNew: true,
    bestSeller: true,
    stock: 3,
    rating: 5,
    reviews: 152,
    description:
      "Oy fazasi murakkabligi bilan bezatilgan Heritage Moon — an'ana va texnologiya uyg'unligi. Kolleksionerlar uchun.",
    specs: [
      { label: "Mexanizm", value: "Automatic, moonphase" },
      { label: "Korpus", value: "44mm, po'lat" },
      { label: "Oyna", value: "Sapphire crystal" },
      { label: "Suvga chidamlilik", value: "50m" },
      { label: "Tasma", value: "Timsoh charmi" },
      { label: "Kafolat", value: "3 yil" },
    ],
    dial: "#122a20",
    accent: "#C9A24A",
  },
  {
    id: "sport-diver",
    name: "Sport Diver",
    brand: "MARQA",
    price: 1650000,
    movement: "Quartz",
    caseSize: 44,
    color: "Blue",
    collection: "diving",
    tagline: "300m suvga chidamli",
    stock: 12,
    rating: 4,
    reviews: 41,
    description:
      "Suv osti sarguzashtlari uchun mo'ljallangan. 300m suvga chidamlilik, yorug'lik markerlari va mustahkam korpus.",
    specs: [
      { label: "Mexanizm", value: "Quartz" },
      { label: "Korpus", value: "44mm, po'lat" },
      { label: "Oyna", value: "Sapphire crystal" },
      { label: "Suvga chidamlilik", value: "300m" },
      { label: "Tasma", value: "Po'lat braslet" },
      { label: "Kafolat", value: "2 yil" },
    ],
    dial: "#0d2530",
    accent: "#8EB69B",
  },
  {
    id: "royal-gold",
    name: "Royal Gold",
    brand: "ROYALE",
    price: 6800000,
    movement: "Mechanical",
    caseSize: 40,
    color: "Gold",
    collection: "skeleton",
    tagline: "Skeleton, cheklangan seriya",
    isNew: true,
    bestSeller: true,
    stock: 2,
    rating: 5,
    reviews: 97,
    description:
      "Eng yuqori hashamat. To'liq oltin qoplama, qo'lda bezatilgan skeleton mexanizm va cheklangan seriya. Haqiqiy durdona.",
    specs: [
      { label: "Mexanizm", value: "Mechanical, skeleton" },
      { label: "Korpus", value: "40mm, 18k oltin qoplama" },
      { label: "Oyna", value: "Sapphire crystal" },
      { label: "Suvga chidamlilik", value: "30m" },
      { label: "Tasma", value: "Timsoh charmi" },
      { label: "Kafolat", value: "3 yil" },
    ],
    dial: "#1a1206",
    accent: "#C9A24A",
  },
  {
    id: "minimal-white",
    name: "Minimal White",
    brand: "AURELIS",
    price: 1250000,
    movement: "Quartz",
    caseSize: 38,
    color: "White",
    collection: "dress",
    tagline: "Toza oq minimalizm",
    stock: 9,
    rating: 4,
    reviews: 33,
    description:
      "Kamtarona nafislik. Toza oq siferblat, ingichka korpus va sokin dizayn — minimalizm sevuvchilar uchun.",
    specs: [
      { label: "Mexanizm", value: "Quartz" },
      { label: "Korpus", value: "38mm, po'lat" },
      { label: "Oyna", value: "Mineral crystal" },
      { label: "Suvga chidamlilik", value: "30m" },
      { label: "Tasma", value: "Charm" },
      { label: "Kafolat", value: "1 yil" },
    ],
    dial: "#e9e6dd",
    accent: "#1F4D3B",
  },
  {
    id: "onyx-chrono",
    name: "Onyx Chrono",
    brand: "NOIR",
    price: 2950000,
    movement: "Automatic",
    caseSize: 42,
    color: "Black",
    collection: "chronograph",
    tagline: "Avtomatik xronograf",
    bestSeller: true,
    stock: 6,
    rating: 4.5,
    reviews: 72,
    description:
      "Xronograf murakkabligi bilan. Onyks qora siferblat, uch subdial va avtomatik mexanizm — sport va hashamat uyg'unligi.",
    specs: [
      { label: "Mexanizm", value: "Automatic chronograph" },
      { label: "Korpus", value: "42mm, po'lat" },
      { label: "Oyna", value: "Sapphire crystal" },
      { label: "Suvga chidamlilik", value: "100m" },
      { label: "Tasma", value: "Po'lat braslet" },
      { label: "Kafolat", value: "2 yil" },
    ],
    dial: "#101314",
    accent: "#C9A24A",
  },
];

export const brands = ["MARQA", "AURELIS", "NOIR", "HERITAGE", "ROYALE"];
export const movements: Movement[] = ["Automatic", "Quartz", "Mechanical"];
export const colors = ["Emerald", "Black", "White", "Gold", "Blue"];
export const sizes = [38, 40, 42, 44];

// Kolleksiyalar (kategoriyalar) — homepage Collections bo'limi + katalog filtri uchun
export type Collection = {
  slug: string;
  name: string;
  description: string;
  dial: string;
  accent: string;
};

export const collections: Collection[] = [
  { slug: "classic", name: "Classic", description: "Abadiy uslub, an'anaviy nafislik", dial: "#0E241C", accent: "#C9A24A" },
  { slug: "dress", name: "Dress", description: "Rasmiy tadbirlar uchun ingichka korpus", dial: "#0b1f18", accent: "#C9A24A" },
  { slug: "sport", name: "Sport", description: "Faol hayot uchun mustahkamlik", dial: "#0d2530", accent: "#8EB69B" },
  { slug: "diving", name: "Diving", description: "Suv osti uchun professional soatlar", dial: "#0a1a24", accent: "#8EB69B" },
  { slug: "skeleton", name: "Skeleton", description: "Ochiq mexanizm — mahorat namoyishi", dial: "#1a1206", accent: "#C9A24A" },
  { slug: "chronograph", name: "Chronograph", description: "Aniqlik va murakkab funksiyalar", dial: "#101314", accent: "#C9A24A" },
  { slug: "limited", name: "Limited Edition", description: "Cheklangan seriya kolleksionerlar uchun", dial: "#122a20", accent: "#C9A24A" },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

// UZS (so'm) formati: "3 900 000 UZS" — qo'lda bo'shliqli mingliklar
// (locale ishlatmaymiz — SSR/klient bir xil, hydration farqi bo'lmaydi)
export function formatPrice(uzs: number) {
  const grouped = Math.round(uzs)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return grouped + " UZS";
}
