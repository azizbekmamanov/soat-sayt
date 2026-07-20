"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import WatchImage from "./watch-image";
import { formatPrice, productImage, type Product } from "@/lib/products";

export default function FeaturedCarousel({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* strelka tugmalar (desktop) */}
      <div className="hidden md:flex absolute -top-16 right-0 gap-2">
        <button
          onClick={() => scroll(-1)}
          aria-label="Oldingi"
          className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted hover:text-gold hover:border-gold/50 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Keyingi"
          className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted hover:text-gold hover:border-gold/50 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div
        ref={ref}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 scrollbar-none"
        style={{ scrollbarWidth: "none" }}
      >
        {products.map((p) => (
          <article
            key={p.id}
            className="group snap-start shrink-0 w-[300px] sm:w-[360px] rounded-3xl border border-border/60 bg-card/50 overflow-hidden transition-colors hover:border-gold/40"
          >
            <div className="relative p-4">
              {p.isNew && (
                <span className="absolute left-6 top-6 z-10 text-[10px] tracking-[0.2em] text-gold bg-background/70 backdrop-blur border border-gold/40 rounded-full px-2 py-0.5">
                  NEW
                </span>
              )}
              <div className="transition-transform duration-700 group-hover:scale-[1.03]">
                <WatchImage
                  src={productImage(p)}
                  alt={p.name}
                  className="aspect-square"
                  sizes="360px"
                />
              </div>
            </div>

            <div className="p-7">
              <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
                {p.brand}
              </p>
              <h3 className="font-display text-2xl mt-1">{p.name}</h3>
              <p className="mt-2 text-sm text-muted">{p.tagline}</p>

              <div className="mt-5 flex items-center justify-between">
                <span className="flex items-baseline gap-2">
                  <span className="text-gold text-lg font-medium">
                    {formatPrice(p.salePrice ?? p.price)}
                  </span>
                  {p.salePrice && (
                    <span className="text-sm text-muted line-through">
                      {formatPrice(p.price)}
                    </span>
                  )}
                </span>
                <Link
                  href={`/product/${p.id}`}
                  className="group/btn inline-flex items-center gap-1.5 text-sm text-text hover:text-gold transition-colors"
                >
                  View Details
                  <ArrowRight size={15} className="transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
