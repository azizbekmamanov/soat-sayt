// Sayt sozlamalari — bot token + chat id (admin paneldan boshqariladi).
// Hozircha faylда saqlanadi (data/settings.json). Faza 3'da PostgreSQL'ga ko'chadi.
import { promises as fs } from "fs";
import path from "path";

export type Settings = {
  botToken: string;
  chatId: string;
  shopName: string;
  salePercent: number; // global chegirma foizi (onSale mahsulotlarga)
};

const FILE = path.join(process.cwd(), "data", "settings.json");

const defaults: Settings = {
  botToken: process.env.TELEGRAM_BOT_TOKEN ?? "",
  chatId: process.env.TELEGRAM_CHAT_ID ?? "",
  shopName: "Essel Watches",
  salePercent: 0,
};

export async function getSettings(): Promise<Settings> {
  try {
    const raw = await fs.readFile(FILE, "utf-8");
    const s = JSON.parse(raw);
    return { ...defaults, ...s };
  } catch {
    return defaults;
  }
}

export async function saveSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = await getSettings();
  const next = { ...current, ...patch };
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(next, null, 2), "utf-8");
  return next;
}
