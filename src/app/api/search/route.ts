import { NextResponse } from "next/server";
import { getProducts, } from "@/lib/products-store";
import { collections, productImage } from "@/lib/products";

// Ommaviy qidiruv API'si — nom/brend/kolleksiya/tavsif bo'yicha.
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const limit = Math.min(Number(searchParams.get("limit")) || 8, 24);

  if (!q) return NextResponse.json({ ok: true, results: [], total: 0 });

  const products = await getProducts();
  const colName = (slug: string) =>
    collections.find((c) => c.slug === slug)?.name.toLowerCase() ?? "";

  const scored = products
    .map((p) => {
      const hay = [
        p.name, p.brand, p.tagline, p.movement, p.color, colName(p.collection),
      ]
        .join(" ")
        .toLowerCase();
      // oddiy ball: nom boshida moslik yuqoriroq
      let score = 0;
      if (p.name.toLowerCase().startsWith(q)) score += 3;
      if (p.name.toLowerCase().includes(q)) score += 2;
      if (hay.includes(q)) score += 1;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const results = scored.slice(0, limit).map(({ p }) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    image: productImage(p),
    price: p.salePrice ?? p.price,
    oldPrice: p.salePrice ? p.price : null,
  }));

  return NextResponse.json({ ok: true, results, total: scored.length });
}
