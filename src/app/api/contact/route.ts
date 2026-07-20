import { NextResponse } from "next/server";
import { getSettings } from "@/lib/settings";

type Body = { name?: string; phone?: string; message?: string };

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Noto'g'ri so'rov" }, { status: 400 });
  }

  const name = body.name?.trim();
  const phone = body.phone?.trim();
  const message = body.message?.trim() ?? "";

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Ism va telefon majburiy" },
      { status: 400 }
    );
  }

  const { botToken, chatId, shopName } = await getSettings();
  if (!botToken || !chatId) {
    return NextResponse.json(
      { ok: false, error: "Aloqa vaqtincha ishlamayapti. Keyinroq urinib ko'ring." },
      { status: 503 }
    );
  }

  const text =
    `✉️ <b>Yangi xabar — ${esc(shopName)}</b>\n\n` +
    `👤 <b>Ism:</b> ${esc(name)}\n` +
    `📞 <b>Telefon:</b> ${esc(phone)}\n` +
    (message ? `\n💬 ${esc(message)}` : "");

  try {
    const tg = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
    });
    const data = await tg.json();
    if (!data.ok) {
      return NextResponse.json(
        { ok: false, error: "Yuborilmadi. Keyinroq urinib ko'ring." },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ulanib bo'lmadi. Keyinroq urinib ko'ring." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
