#!/usr/bin/env node
// Lokal Telegram bot "tinglovchisi" — public URL kerak emas.
// Uzoq so'rov (long-polling) bilan tugma bosilishlarini oladi va
// lokal saytdagi /api/telegram/webhook ga uzatadi (u skladni yangilaydi).
//
// Ishga tushirish (dev server 3000-portda turgan holda):
//   node scripts/telegram-bot.mjs
//
// Deploy qilganda BU SKRIPT KERAK EMAS — o'rniga bir marta webhook o'rnatiladi:
//   https://api.telegram.org/bot<TOKEN>/setWebhook?url=<SAYT>/api/telegram/webhook&secret_token=<SECRET>

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

function parseEnv(file) {
  try {
    const out = {};
    for (const line of readFileSync(file, "utf-8").split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
    return out;
  } catch {
    return {};
  }
}

const env = { ...parseEnv(join(ROOT, ".env.local")), ...process.env };
const SITE = env.SITE_URL || "http://localhost:3000";
const SECRET = env.TELEGRAM_WEBHOOK_SECRET || "";

function getToken() {
  try {
    const s = JSON.parse(readFileSync(join(ROOT, "data", "settings.json"), "utf-8"));
    return s.botToken || env.TELEGRAM_BOT_TOKEN || "";
  } catch {
    return env.TELEGRAM_BOT_TOKEN || "";
  }
}

const TOKEN = getToken();
if (!TOKEN) {
  console.error("❌ Bot token topilmadi (data/settings.json ichida botToken).");
  process.exit(1);
}

const api = (m) => `https://api.telegram.org/bot${TOKEN}/${m}`;

async function main() {
  // webhook va getUpdates birga ishlamaydi — webhook'ni o'chiramiz
  await fetch(api("deleteWebhook")).catch(() => {});
  console.log("🤖 Essel Watches Telegram tinglovchisi ishga tushdi.");
  console.log("   Sayt:", SITE, "| Buyurtma tugmalarini kuting…");

  let offset = 0;
  while (true) {
    try {
      const res = await fetch(
        api("getUpdates") +
          `?timeout=30&offset=${offset}&allowed_updates=["callback_query"]`
      );
      const data = await res.json();
      if (!data.ok) {
        console.error("getUpdates xato:", data.description);
        await sleep(3000);
        continue;
      }
      for (const upd of data.result) {
        offset = upd.update_id + 1;
        if (!upd.callback_query) continue;
        console.log("→ tugma:", upd.callback_query.data);
        await fetch(`${SITE}/api/telegram/webhook`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-telegram-bot-api-secret-token": SECRET,
          },
          body: JSON.stringify(upd),
        }).catch((e) => console.error("webhook uzatishda xato:", e.message));
      }
    } catch (e) {
      console.error("xato:", e.message);
      await sleep(3000);
    }
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
main();
