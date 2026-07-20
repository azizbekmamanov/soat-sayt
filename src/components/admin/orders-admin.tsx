"use client";

import { useState } from "react";
import { Phone, MapPin, Check, X, Loader2, ClipboardList } from "lucide-react";
import { formatPrice } from "@/lib/products";
import type { Order } from "@/lib/orders-store";

// ISO sanani deterministik ko'rsatamiz (server/klient bir xil — hydration farqi bo'lmasin)
function fmtDate(iso: string) {
  return iso.slice(0, 16).replace("T", " ");
}

const statusMeta: Record<
  Order["status"],
  { label: string; cls: string }
> = {
  pending: { label: "🕓 Kutilmoqda", cls: "border-gold/40 bg-gold/10 text-gold" },
  confirmed: {
    label: "✅ Tasdiqlangan",
    cls: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  },
  cancelled: {
    label: "❌ Bekor qilingan",
    cls: "border-red-400/40 bg-red-400/10 text-red-300",
  },
};

export default function OrdersAdmin({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [busy, setBusy] = useState<string | null>(null);

  const act = async (id: string, action: "confirm" | "cancel") => {
    if (action === "confirm" && !confirm("Buyurtma sotilganini tasdiqlaysizmi? Sklad kamayadi.")) return;
    if (action === "cancel" && !confirm("Buyurtma bekor qilinsinmi?")) return;
    setBusy(id);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (data.ok && data.order) {
        setOrders((prev) => prev.map((o) => (o.id === id ? data.order : o)));
      }
    } finally {
      setBusy(null);
    }
  };

  if (orders.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-border/60 bg-card/40 p-12 text-center">
        <ClipboardList size={28} className="mx-auto text-muted" />
        <p className="mt-4 text-muted">Hali buyurtma yo&apos;q.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-4">
      {orders.map((o) => {
        const meta = statusMeta[o.status];
        return (
          <div key={o.id} className="rounded-2xl border border-border/60 bg-card/40 p-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-3">
                  <p className="font-display text-lg">{o.customer.name}</p>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${meta.cls}`}>
                    {meta.label}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <Phone size={13} /> {o.customer.phone}
                </p>
                {o.customer.address && (
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin size={13} /> {o.customer.address}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="font-display text-xl text-gold">{formatPrice(o.total)}</p>
                <p className="text-xs text-muted mt-1">{fmtDate(o.createdAt)}</p>
                <p className="text-[11px] text-muted/70">{o.id}</p>
              </div>
            </div>

            <div className="mt-4 border-t border-border/50 pt-3 space-y-1.5">
              {o.items.map((it, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted">
                    {it.name} × {it.qty}
                  </span>
                  <span className="text-text">{formatPrice(it.price * it.qty)}</span>
                </div>
              ))}
            </div>

            {o.customer.note && (
              <p className="mt-3 text-sm text-muted italic">📝 {o.customer.note}</p>
            )}

            {o.status === "pending" && (
              <div className="mt-4 flex flex-wrap gap-3 border-t border-border/50 pt-4">
                <button
                  onClick={() => act(o.id, "confirm")}
                  disabled={busy === o.id}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-background hover:bg-gold-soft transition-colors disabled:opacity-60"
                >
                  {busy === o.id ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                  Tasdiqlash (sotildi)
                </button>
                <button
                  onClick={() => act(o.id, "cancel")}
                  disabled={busy === o.id}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted hover:text-red-300 hover:border-red-400/40 transition-colors disabled:opacity-60"
                >
                  <X size={15} /> Bekor qilish
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
