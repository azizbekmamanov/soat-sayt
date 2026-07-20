// Mahsulotlar ma'lumot qatlami — data/products.json faylда saqlanadi.
// Admin panel shu orqali qo'shadi/tahrirlaydi. Faza 3'da PostgreSQL'ga ko'chadi.
import { promises as fs } from "fs";
import path from "path";
import { seedProducts, type Product } from "./products";
import { getSettings } from "./settings";

const FILE = path.join(process.cwd(), "data", "products.json");

async function readRaw(): Promise<Product[]> {
  try {
    const raw = await fs.readFile(FILE, "utf-8");
    return JSON.parse(raw) as Product[];
  } catch {
    // fayl yo'q — seed'dan yaratamiz
    await writeRaw(seedProducts);
    return seedProducts;
  }
}

async function writeRaw(list: Product[]): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), "utf-8");
}

// chegirma narxini hisoblash (global salePercent'dan)
function withSale(p: Product, salePercent: number): Product {
  if (p.onSale && salePercent > 0) {
    const sale = Math.round((p.price * (100 - salePercent)) / 100);
    return { ...p, salePrice: sale };
  }
  const { salePrice: _omit, ...rest } = p;
  void _omit;
  return rest;
}

export async function getProducts(): Promise<Product[]> {
  const [list, settings] = await Promise.all([readRaw(), getSettings()]);
  return list.map((p) => withSale(p, settings.salePercent));
}

export async function getProduct(id: string): Promise<Product | undefined> {
  const list = await getProducts();
  return list.find((p) => p.id === id);
}

export async function createProduct(data: Partial<Product>): Promise<Product> {
  const list = await readRaw();
  const id =
    (data.name ?? "mahsulot")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") +
    "-" +
    Math.random().toString(36).slice(2, 6);
  const product: Product = {
    id,
    name: data.name ?? "Yangi mahsulot",
    brand: data.brand ?? "Essel",
    price: Number(data.price) || 0,
    movement: data.movement ?? "Automatic",
    caseSize: Number(data.caseSize) || 40,
    color: data.color ?? "Black",
    collection: data.collection ?? "classic",
    tagline: data.tagline ?? "",
    isNew: data.isNew ?? true,
    bestSeller: data.bestSeller ?? false,
    onSale: data.onSale ?? false,
    stock: Number(data.stock) >= 0 ? Number(data.stock) : 0,
    rating: Number(data.rating) || 5,
    reviews: Number(data.reviews) || 0,
    description: data.description ?? "",
    specs: data.specs ?? [],
    image: data.image,
    dial: data.dial ?? "#0E241C",
    accent: data.accent ?? "#C8A74E",
  };
  list.unshift(product);
  await writeRaw(list);
  return product;
}

export async function updateProduct(
  id: string,
  patch: Partial<Product>
): Promise<Product | undefined> {
  const list = await readRaw();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return undefined;
  // id, salePrice o'zgartirilmaydi
  const { id: _i, salePrice: _s, ...safe } = patch;
  void _i;
  void _s;
  list[idx] = { ...list[idx], ...safe };
  await writeRaw(list);
  return list[idx];
}

// Sklad: zakaz tasdiqlanganda mahsulotlar sonini kamaytiradi.
// 0 dan pastga tushmaydi. Qaysi mahsulot qancha kamayganini qaytaradi.
export async function decrementStock(
  items: { id: string; qty: number }[]
): Promise<{ id: string; taken: number; left: number }[]> {
  const list = await readRaw();
  const result: { id: string; taken: number; left: number }[] = [];
  for (const it of items) {
    const idx = list.findIndex((p) => p.id === it.id);
    if (idx === -1) continue;
    const current = list[idx].stock ?? 0;
    const taken = Math.min(current, Math.max(0, it.qty));
    list[idx] = { ...list[idx], stock: current - taken };
    result.push({ id: it.id, taken, left: list[idx].stock });
  }
  await writeRaw(list);
  return result;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const list = await readRaw();
  const next = list.filter((p) => p.id !== id);
  if (next.length === list.length) return false;
  await writeRaw(next);
  return true;
}
