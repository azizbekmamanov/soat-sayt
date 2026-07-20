import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSettings, saveSettings, type Settings } from "@/lib/settings";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const s = await getSettings();
  return NextResponse.json({ ok: true, settings: s });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Ruxsat yo'q" }, { status: 401 });
  }
  let body: {
    botToken?: string;
    chatId?: string;
    shopName?: string;
    salePercent?: number;
  } = {};
  try {
    body = await req.json();
  } catch {}

  const patch: Partial<Settings> = {};
  if (typeof body.botToken === "string") patch.botToken = body.botToken.trim();
  if (typeof body.chatId === "string") patch.chatId = body.chatId.trim();
  if (typeof body.shopName === "string") patch.shopName = body.shopName.trim();
  if (body.salePercent !== undefined)
    patch.salePercent = Math.max(0, Math.min(90, Number(body.salePercent) || 0));

  const saved = await saveSettings(patch);
  // token'ni javobда qaytarmaymiz (xavfsizlik) — faqat oxirgi 4 belgi
  return NextResponse.json({
    ok: true,
    settings: {
      shopName: saved.shopName,
      chatId: saved.chatId,
      botTokenSet: Boolean(saved.botToken),
      botTokenHint: saved.botToken ? "••••" + saved.botToken.slice(-4) : "",
    },
  });
}
