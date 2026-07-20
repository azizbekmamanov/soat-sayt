import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getProducts, createProduct } from "@/lib/products-store";
import type { Product } from "@/lib/products";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const products = await getProducts();
  return NextResponse.json({ ok: true, products });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  let data: Partial<Product> = {};
  try {
    data = await req.json();
  } catch {}
  const product = await createProduct(data);
  return NextResponse.json({ ok: true, product });
}
