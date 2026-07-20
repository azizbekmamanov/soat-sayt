import { NextResponse } from "next/server";
import { processOrderAction, answerCallback } from "@/lib/telegram";

// Telegram callback_query (inline tugma bosilishi) shu yerga keladi.
// Webhook orqali (deploy) yoki lokal polling skript orqali chaqiriladi.
export async function POST(req: Request) {
  // maxfiy token tekshiruvi (sozlangan bo'lsa)
  const expected = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (expected) {
    const got = req.headers.get("x-telegram-bot-api-secret-token");
    if (got !== expected) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }
  }

  let update: unknown;
  try {
    update = await req.json();
  } catch {
    return NextResponse.json({ ok: true });
  }

  const cq = (update as { callback_query?: { id: string; data?: string } })
    .callback_query;
  if (!cq || !cq.data) return NextResponse.json({ ok: true });

  const [action, orderId] = String(cq.data).split(":");
  if (!orderId) {
    await answerCallback(cq.id, "Noto'g'ri buyruq");
    return NextResponse.json({ ok: true });
  }

  const { text } = await processOrderAction(action, orderId);
  await answerCallback(cq.id, text);
  return NextResponse.json({ ok: true });
}
