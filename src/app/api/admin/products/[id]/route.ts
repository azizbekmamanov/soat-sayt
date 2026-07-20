import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { updateProduct, deleteProduct, getProduct } from "@/lib/products-store";
import type { Product } from "@/lib/products";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const { id } = await params;
  let patch: Partial<Product> = {};
  try {
    patch = await req.json();
  } catch {}
  const updated = await updateProduct(id, patch);
  if (!updated) return NextResponse.json({ ok: false, error: "Topilmadi" }, { status: 404 });
  // chegirma narxi hisoblangan holda qaytaramiz
  const computed = await getProduct(id);
  return NextResponse.json({ ok: true, product: computed ?? updated });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const { id } = await params;
  const ok = await deleteProduct(id);
  return NextResponse.json({ ok });
}
