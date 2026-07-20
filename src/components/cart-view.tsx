"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "./cart-provider";
import { formatPrice } from "@/lib/products";

export default function CartView() {
  const { items, setQty, remove, count } = useCart();

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  if (count === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-border text-muted">
          <ShoppingBag size={26} />
        </div>
        <h1 className="font-display text-3xl mt-6">Savatingiz bo&apos;sh</h1>
        <p className="mt-3 text-muted">
          To&apos;plamdan o&apos;zingizga yoqqan soatni tanlang.
        </p>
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
      {/* mahsulotlar */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl">Savat</h1>
        <p className="mt-2 text-sm text-muted">{count} ta mahsulot</p>

        <div className="mt-8 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card/40 p-4"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="80px"
                  className="object-contain p-1.5"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] tracking-wide uppercase text-muted">
                  {item.brand}
                </p>
                <h3 className="font-display text-lg truncate">{item.name}</h3>
                <p className="text-gold text-sm mt-0.5">
                  {formatPrice(item.price)}
                </p>
              </div>

              {/* qty */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1 rounded-full border border-border">
                  <button
                    aria-label="Kamaytirish"
                    onClick={() => setQty(item.id, item.qty - 1)}
                    className="grid h-8 w-8 place-items-center text-muted hover:text-gold"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm">{item.qty}</span>
                  <button
                    aria-label="Ko'paytirish"
                    onClick={() =>
                      setQty(
                        item.id,
                        item.stock ? Math.min(item.stock, item.qty + 1) : item.qty + 1
                      )
                    }
                    disabled={!!item.stock && item.qty >= item.stock}
                    className="grid h-8 w-8 place-items-center text-muted hover:text-gold disabled:opacity-40"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                {!!item.stock && item.qty >= item.stock && (
                  <span className="text-[10px] text-gold">maks. {item.stock}</span>
                )}
              </div>

              <button
                aria-label="O'chirish"
                onClick={() => remove(item.id)}
                className="grid h-9 w-9 place-items-center text-muted hover:text-red-400 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* xulosa */}
      <aside className="lg:sticky lg:top-28 h-fit rounded-2xl border border-border/60 bg-card/50 p-6">
        <h2 className="font-display text-xl">Buyurtma xulosasi</h2>
        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between text-muted">
            <span>Mahsulotlar ({count})</span>
            <span className="text-text">{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between text-muted">
            <span>Yetkazib berish</span>
            <span className="text-gold">Bepul</span>
          </div>
        </div>
        <div className="my-5 h-px bg-border/60" />
        <div className="flex justify-between items-center">
          <span className="text-muted">Jami</span>
          <span className="font-display text-2xl text-gold">
            {formatPrice(total)}
          </span>
        </div>
        <Link
          href="/checkout"
          className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
        >
          Buyurtma berish
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
        <Link
          href="/catalog"
          className="mt-3 block text-center text-sm text-muted hover:text-text transition-colors"
        >
          Xaridni davom ettirish
        </Link>
      </aside>
    </div>
  );
}
