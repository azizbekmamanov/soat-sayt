"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check, Minus, Plus } from "lucide-react";
import { useCart } from "./cart-provider";
import WishlistHeart from "./wishlist-heart";
import { productImage, type Product } from "@/lib/products";

export default function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const stock = product.stock ?? 0;
  const soldOut = stock <= 0;

  const dec = () => setQty((q) => Math.max(1, q - 1));
  const inc = () => setQty((q) => Math.min(stock, q + 1));

  const onAdd = () => {
    if (soldOut) return;
    add(
      {
        id: product.id,
        name: product.name,
        brand: product.brand,
        image: productImage(product),
        price: product.salePrice ?? product.price,
        stock,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (soldOut) {
    return (
      <div className="space-y-3">
        <p className="inline-flex items-center gap-2 text-sm text-red-300">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          Hozircha sotuvda yo&apos;q
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            disabled
            className="inline-flex items-center gap-2 rounded-full bg-border/40 px-8 py-3.5 text-sm font-medium text-muted cursor-not-allowed"
          >
            <ShoppingBag size={17} />
            Sotuvda yo&apos;q
          </button>
          <WishlistHeart
            variant="button"
            item={{
              id: product.id,
              name: product.name,
              brand: product.brand,
              image: productImage(product),
              price: product.salePrice ?? product.price,
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* stok holati */}
      <p className="inline-flex items-center gap-2 text-sm">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="text-emerald-300">Mavjud</span>
        {stock <= 5 && (
          <span className="text-gold">· Faqat {stock} dona qoldi</span>
        )}
      </p>

      {/* miqdor */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted">Miqdor</span>
        <div className="inline-flex items-center rounded-full border border-border">
          <button
            onClick={dec}
            disabled={qty <= 1}
            aria-label="Kamaytirish"
            className="grid h-10 w-10 place-items-center text-muted hover:text-gold disabled:opacity-40 transition-colors"
          >
            <Minus size={15} />
          </button>
          <span className="w-8 text-center text-text">{qty}</span>
          <button
            onClick={inc}
            disabled={qty >= stock}
            aria-label="Ko'paytirish"
            className="grid h-10 w-10 place-items-center text-muted hover:text-gold disabled:opacity-40 transition-colors"
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      {/* tugmalar */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={onAdd}
          className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
        >
          {added ? <Check size={17} /> : <ShoppingBag size={17} />}
          {added ? "Savatga qo'shildi" : "Savatga qo'shish"}
        </button>

        {added && (
          <Link
            href="/cart"
            className="text-sm text-gold hover:text-gold-soft transition-colors underline underline-offset-4"
          >
            Savatni ko&apos;rish
          </Link>
        )}

        <WishlistHeart
          variant="button"
          item={{
            id: product.id,
            name: product.name,
            brand: product.brand,
            image: productImage(product),
            price: product.salePrice ?? product.price,
          }}
        />
      </div>
    </div>
  );
}
