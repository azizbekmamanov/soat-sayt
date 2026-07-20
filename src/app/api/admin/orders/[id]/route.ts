import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getOrder } from "@/lib/orders-store";
import { processOrderAction } from "@/lib/telegram";

// Admin paneldan tasdiqlash/bekor (Telegram tugmasi bilan bir xil natija).
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const { id } = await params;
  let action = "";
  try {
    ({ action } = await req.json());
  } catch {}
  if (action !== "confirm" && action !== "cancel") {
    return NextResponse.json({ ok: false, error: "Noto'g'ri amal" }, { status: 400 });
  }
  const result = await processOrderAction(action, id);
  const order = await getOrder(id);
  return NextResponse.json({ ok: true, message: result.text, order });
}
