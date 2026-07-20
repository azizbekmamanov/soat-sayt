// Telegram bot yordamchilari — buyurtma xabari, inline tugmalar,
// va tasdiqlash/bekor tugmalari bosilganda skladni yangilash.
import { getSettings } from "./settings";
import { formatPrice } from "./products";
import { getOrder, updateOrder, type Order } from "./orders-store";
import { decrementStock } from "./products-store";

const api = (token: string, method: string) =>
  `https://api.telegram.org/bot${token}/${method}`;

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function statusLine(o: Order): string {
  if (o.status === "confirmed") return "✅ <b>TASDIQLANGAN</b> — skladdan ayirildi";
  if (o.status === "cancelled") return "❌ <b>BEKOR QILINGAN</b>";
  return "🕓 <b>Kutilmoqda</b> — tasdiqlang yoki bekor qiling";
}

export function orderText(o: Order, shopName: string, extra = ""): string {
  const c = o.customer;
  const lines = o.items
    .map((i) => `• ${esc(i.name)} × ${i.qty} — ${formatPrice(i.price * i.qty)}`)
    .join("\n");
  return (
    `🛒 <b>Buyurtma — ${esc(shopName)}</b>\n` +
    `<code>${o.id}</code>\n\n` +
    `👤 <b>Ism:</b> ${esc(c.name)}\n` +
    `📞 <b>Telefon:</b> ${esc(c.phone)}\n` +
    (c.address ? `📍 <b>Manzil:</b> ${esc(c.address)}\n` : "") +
    (c.note ? `📝 <b>Izoh:</b> ${esc(c.note)}\n` : "") +
    `\n<b>Mahsulotlar:</b>\n${lines}\n\n` +
    `💰 <b>Jami:</b> ${formatPrice(o.total)}\n\n` +
    statusLine(o) +
    extra
  );
}

function keyboard(orderId: string) {
  return {
    inline_keyboard: [
      [
        { text: "✅ Tasdiqlash (sotildi)", callback_data: `confirm:${orderId}` },
        { text: "❌ Bekor", callback_data: `cancel:${orderId}` },
      ],
    ],
  };
}

// Yangi buyurtma xabarini tugmalar bilan yuboradi. tg (chatId+messageId) qaytaradi.
export async function sendOrderMessage(
  o: Order
): Promise<{ chatId: string; messageId: number } | null> {
  const { botToken, chatId, shopName } = await getSettings();
  if (!botToken || !chatId) return null;
  const res = await fetch(api(botToken, "sendMessage"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: orderText(o, shopName),
      parse_mode: "HTML",
      reply_markup: keyboard(o.id),
    }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.description ?? "Telegram xatosi");
  return { chatId, messageId: data.result.message_id };
}

// Tasdiqlash/bekor tugmasi bosilganda ishlaydi.
// confirm → skladdan ayiradi; ikkalasi ham xabarni tahrirlaydi.
export async function processOrderAction(
  action: string,
  orderId: string
): Promise<{ text: string }> {
  if (action !== "confirm" && action !== "cancel") {
    return { text: "Noma'lum amal" };
  }
  const { botToken, shopName } = await getSettings();
  const order = await getOrder(orderId);
  if (!order) return { text: "Buyurtma topilmadi" };

  if (order.status !== "pending") {
    return {
      text:
        order.status === "confirmed"
          ? "Bu buyurtma allaqachon tasdiqlangan"
          : "Bu buyurtma allaqachon bekor qilingan",
    };
  }

  let extra = "";
  let toast = "";

  if (action === "confirm") {
    const changes = await decrementStock(order.items);
    order.status = "confirmed";
    await updateOrder(orderId, { status: "confirmed" });
    const nameById = new Map(order.items.map((i) => [i.id, i.name]));
    extra =
      "\n\n📦 <b>Skladdan ayirildi:</b>\n" +
      changes
        .map(
          (c) =>
            `• ${esc(nameById.get(c.id) ?? c.id)}: −${c.taken} (qoldi: ${c.left})`
        )
        .join("\n");
    toast = "✅ Tasdiqlandi — sklad yangilandi";
  } else {
    order.status = "cancelled";
    await updateOrder(orderId, { status: "cancelled" });
    toast = "❌ Buyurtma bekor qilindi";
  }

  // xabarni tahrirlaymiz (tugmalarni olib tashlab, yangi holatni ko'rsatamiz)
  if (order.tg && botToken) {
    await fetch(api(botToken, "editMessageText"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: order.tg.chatId,
        message_id: order.tg.messageId,
        text: orderText(order, shopName, extra),
        parse_mode: "HTML",
      }),
    }).catch(() => {});
  }

  return { text: toast };
}

export async function answerCallback(
  callbackQueryId: string,
  text: string
): Promise<void> {
  const { botToken } = await getSettings();
  if (!botToken) return;
  await fetch(api(botToken, "answerCallbackQuery"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ callback_query_id: callbackQueryId, text }),
  }).catch(() => {});
}
