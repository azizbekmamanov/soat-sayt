import { NextResponse } from "next/server";
import { getSettings } from "@/lib/settings";
import { getProduct } from "@/lib/products-store";
import { addOrder, updateOrder, type OrderItem } from "@/lib/orders-store";
import { sendOrderMessage } from "@/lib/telegram";

type Body = {
  customer?: { name?: string; phone?: string; address?: string; note?: string };
  items?: { id: string; qty: number }[];
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Noto'g'ri so'rov" }, { status: 400 });
  }

  const name = body.customer?.name?.trim();
  const phone = body.customer?.phone?.trim();
  const address = body.customer?.address?.trim() ?? "";
  const note = body.customer?.note?.trim() ?? "";
  const items = (body.items ?? []).filter((i) => i && i.id && i.qty > 0);

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Ism va telefon majburiy" },
      { status: 400 }
    );
  }
  if (items.length === 0) {
    return NextResponse.json({ ok: false, error: "Savat bo'sh" }, { status: 400 });
  }

  // narxni serverdagi store'dan hisoblaymiz (ishonchli)
  const orderItems: OrderItem[] = [];
  let total = 0;
  for (const it of items) {
    const p = await getProduct(it.id);
    if (!p) continue;
    const unit = p.salePrice ?? p.price;
    total += unit * it.qty;
    orderItems.push({ id: p.id, name: p.name, qty: it.qty, price: unit });
  }
  if (orderItems.length === 0) {
    return NextResponse.json({ ok: false, error: "Mahsulot topilmadi" }, { status: 400 });
  }

  const { botToken, chatId } = await getSettings();
  if (!botToken || !chatId) {
    return NextResponse.json(
      { ok: false, error: "Bot sozlanmagan. Admin paneldan token va chat ID kiriting." },
      { status: 503 }
    );
  }

  // avval buyurtmani saqlaymiz (pending) — tugma callback_data uchun id kerak
  const order = await addOrder({
    customer: { name, phone, address, note },
    items: orderItems,
    total,
  });

  // tugmali xabarni yuboramiz
  try {
    const tg = await sendOrderMessage(order);
    if (tg) await updateOrder(order.id, { tg });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Telegram xatosi: " + (e instanceof Error ? e.message : "noma'lum") },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, orderId: order.id });
}
