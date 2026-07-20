"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, X, ShoppingBag } from "lucide-react";
import { useWishlist } from "./wishlist-provider";
import { useCart } from "./cart-provider";
import { formatPrice } from "@/lib/products";

export default function WishlistView() {
  const { items, remove } = useWishlist();
  const { add } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-border text-muted">
          <Heart size={26} />
        </div>
        <h1 className="font-display text-3xl mt-6">Saqlanganlar bo&apos;sh</h1>
        <p className="mt-3 text-muted">
          Yoqqan soatlarni yurakcha bosib saqlab qo&apos;ying.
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
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="font-display text-3xl sm:text-4xl">Saqlanganlar</h1>
      <p className="mt-2 text-sm text-muted">{items.length} ta soat</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative flex flex-col rounded-2xl border border-border/60 bg-card/60 p-6"
          >
            <button
              onClick={() => remove(item.id)}
              aria-label="O'chirish"
              className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-border/60 bg-background/50 text-muted hover:text-red-400 transition-colors"
            >
              <X size={15} />
            </button>

            <Link href={`/product/${item.id}`} className="relative aspect-square rounded-2xl bg-white overflow-hidden">
              <Image src={item.image} alt={item.name} fill sizes="300px" className="object-contain p-4" />
            </Link>

            <div className="mt-3">
              <p className="text-[11px] tracking-wide uppercase text-muted">{item.brand}</p>
              <h3 className="font-display text-lg truncate">{item.name}</h3>
              <p className="text-gold text-sm mt-0.5">{formatPrice(item.price)}</p>
            </div>

            <button
              onClick={() => add(item, 1)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold py-2.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
            >
              <ShoppingBag size={15} /> Savatga
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
