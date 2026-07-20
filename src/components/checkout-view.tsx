"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./cart-provider";
import { formatPrice } from "@/lib/products";
import { Check, Loader2, ShoppingBag } from "lucide-react";

export default function CheckoutView() {
  const { items, count, clear } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Ism va telefon raqamини kiriting");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: form, items }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(data.error ?? "Xatolik yuz berdi");
        setStatus("idle");
        return;
      }
      clear();
      setStatus("done");
    } catch {
      setError("Serverga ulanib bo'lmadi");
      setStatus("idle");
    }
  };

  // muvaffaqiyat ekrani
  if (status === "done") {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold text-background">
          <Check size={30} />
        </div>
        <h1 className="font-display text-3xl mt-6">Buyurtma qabul qilindi!</h1>
        <p className="mt-3 text-muted">
          Rahmat, {form.name || "aziz mijoz"}! Tez orada operatorimiz siz bilan
          bog&apos;lanadi.
        </p>
        <Link
          href="/catalog"
          className="mt-8 inline-flex rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
        >
          Xaridni davom ettirish
        </Link>
      </div>
    );
  }

  // savat bo'sh
  if (count === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-border text-muted">
          <ShoppingBag size={26} />
        </div>
        <h1 className="font-display text-3xl mt-6">Savatingiz bo&apos;sh</h1>
        <Link
          href="/catalog"
          className="mt-8 inline-flex rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
        >
          Katalogga o&apos;tish
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 lg:grid-cols-[1fr_360px]">
      {/* forma */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl">Buyurtma berish</h1>
        <p className="mt-2 text-sm text-muted">
          Ma&apos;lumotlaringizni kiriting — operator siz bilan bog&apos;lanadi.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-5 max-w-lg">
          <Field label="Ism *">
            <input
              value={form.name}
              onChange={set("name")}
              placeholder="Ismingiz"
              className="tz-input"
            />
          </Field>
          <Field label="Telefon *">
            <input
              value={form.phone}
              onChange={set("phone")}
              placeholder="+998 90 123 45 67"
              className="tz-input"
            />
          </Field>
          <Field label="Manzil">
            <input
              value={form.address}
              onChange={set("address")}
              placeholder="Shahar, ko'cha, uy"
              className="tz-input"
            />
          </Field>
          <Field label="Izoh">
            <textarea
              value={form.note}
              onChange={set("note")}
              placeholder="Qo'shimcha izoh (ixtiyoriy)"
              rows={3}
              className="tz-input resize-none"
            />
          </Field>

          {error && (
            <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft disabled:opacity-60"
          >
            {status === "loading" && <Loader2 size={17} className="animate-spin" />}
            {status === "loading" ? "Yuborilmoqda..." : "Buyurtmani tasdiqlash"}
          </button>
        </form>
      </div>

      {/* xulosa */}
      <aside className="lg:sticky lg:top-28 h-fit rounded-2xl border border-border/60 bg-card/50 p-6">
        <h2 className="font-display text-xl">Buyurtmangiz</h2>
        <div className="mt-5 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between gap-3 text-sm">
              <span className="text-muted truncate">
                {item.name} × {item.qty}
              </span>
              <span className="text-text whitespace-nowrap">
                {formatPrice(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>
        <div className="my-5 h-px bg-border/60" />
        <div className="flex justify-between items-center">
          <span className="text-muted">Jami</span>
          <span className="font-display text-2xl text-gold">{formatPrice(total)}</span>
        </div>
        <p className="mt-4 text-xs text-muted">
          Yetkazib berish bepul. To&apos;lov — operator bilan kelishilgan holda.
        </p>
      </aside>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm text-muted">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
