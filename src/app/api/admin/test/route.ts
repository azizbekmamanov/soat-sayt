import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/settings";

// Admin "test xabar" tugmasi — sozlamalar to'g'riligini tekshirish uchun.
export async function POST() {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Ruxsat yo'q" }, { status: 401 });
  }
  const { botToken, chatId, shopName } = await getSettings();
  if (!botToken || !chatId) {
    return NextResponse.json(
      { ok: false, error: "Avval token va chat ID ni saqlang" },
      { status: 400 }
    );
  }
  try {
    const tg = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `✅ <b>${shopName}</b> — test xabari. Bot to'g'ri sozlangan!`,
        parse_mode: "HTML",
      }),
    });
    const data = await tg.json();
    if (!data.ok) {
      return NextResponse.json(
        { ok: false, error: "Telegram: " + (data.description ?? "xato") },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Ulanib bo'lmadi" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
