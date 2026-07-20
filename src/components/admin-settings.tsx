"use client";

import { useState } from "react";
import { Save, Send, Loader2, Check } from "lucide-react";

type Initial = {
  shopName: string;
  chatId: string;
  salePercent: number;
  botTokenSet: boolean;
  botTokenHint: string;
};

export default function AdminSettings({ initial }: { initial: Initial }) {
  const [shopName, setShopName] = useState(initial.shopName);
  const [chatId, setChatId] = useState(initial.chatId);
  const [salePercent, setSalePercent] = useState(String(initial.salePercent));
  const [botToken, setBotToken] = useState(""); // bo'sh = o'zgartirmaydi
  const [hint, setHint] = useState(initial.botTokenHint);
  const [tokenSet, setTokenSet] = useState(initial.botTokenSet);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const save = async () => {
    setSaving(true);
    setMsg(null);
    const payload: Record<string, string | number> = {
      shopName,
      chatId,
      salePercent: Number(salePercent) || 0,
    };
    if (botToken.trim()) payload.botToken = botToken.trim();
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.ok) {
        setMsg({ type: "err", text: data.error ?? "Xatolik" });
      } else {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
        setBotToken("");
        setHint(data.settings.botTokenHint);
        setTokenSet(data.settings.botTokenSet);
      }
    } catch {
      setMsg({ type: "err", text: "Serverga ulanib bo'lmadi" });
    }
    setSaving(false);
  };

  const test = async () => {
    setTesting(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/test", { method: "POST" });
      const data = await res.json();
      setMsg(
        data.ok
          ? { type: "ok", text: "Test xabari yuborildi! Telegram'ni tekshiring." }
          : { type: "err", text: data.error ?? "Xatolik" }
      );
    } catch {
      setMsg({ type: "err", text: "Ulanib bo'lmadi" });
    }
    setTesting(false);
  };

  return (
    <div>
      <h1 className="font-display text-3xl">Sozlamalar</h1>
      <p className="mt-2 text-sm text-muted">
        Telegram bot orqali buyurtmalarni qabul qilish uchun token va chat ID kiriting.
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-border/60 bg-card/40 p-6">
        <Field label="Do'kon nomi">
          <input value={shopName} onChange={(e) => setShopName(e.target.value)} className="tz-input" />
        </Field>

        <Field
          label="Chegirma foizi (%)"
          hint="Bir marta belgilanadi — 'Chegirmada' deb belgilangan barcha mahsulotlarga qo'llanadi"
        >
          <input
            type="number"
            min={0}
            max={90}
            value={salePercent}
            onChange={(e) => setSalePercent(e.target.value)}
            className="tz-input"
          />
        </Field>

        <Field
          label="Bot token"
          hint={
            tokenSet
              ? `Hozirgi: ${hint} — o'zgartirmasangiz bo'sh qoldiring`
              : "@BotFather'дан olingan token"
          }
        >
          <input
            value={botToken}
            onChange={(e) => setBotToken(e.target.value)}
            placeholder={tokenSet ? "•••••••••• (saqlangan)" : "123456:ABC-DEF..."}
            className="tz-input"
            autoComplete="off"
          />
        </Field>

        <Field label="Chat ID" hint="Buyurtmalar shu chat'ga tushadi (shaxsiy yoki guruh)">
          <input
            value={chatId}
            onChange={(e) => setChatId(e.target.value)}
            placeholder="masalan: 123456789"
            className="tz-input"
          />
        </Field>

        {msg && (
          <p
            className={`text-sm rounded-lg px-4 py-3 border ${
              msg.type === "ok"
                ? "text-gold bg-gold/10 border-gold/20"
                : "text-red-400 bg-red-400/10 border-red-400/20"
            }`}
          >
            {msg.text}
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-background transition-all hover:bg-gold-soft disabled:opacity-60"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? "Saqlandi" : "Saqlash"}
          </button>
          <button
            onClick={test}
            disabled={testing}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-muted hover:text-gold hover:border-gold/50 transition-colors disabled:opacity-60"
          >
            {testing ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            Test xabar
          </button>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted">
        💡 Chat ID ni bilmasangiz: botga Telegram'да yozing, keyin
        <code className="text-gold"> api.telegram.org/bot&lt;TOKEN&gt;/getUpdates</code> ni oching.
      </p>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm text-text">{label}</span>
      {hint && <span className="block text-xs text-muted mt-0.5">{hint}</span>}
      <div className="mt-2">{children}</div>
    </label>
  );
}
