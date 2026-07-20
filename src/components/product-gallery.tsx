"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { productImage, type Product } from "@/lib/products";

export default function ProductGallery({ product }: { product: Product }) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const ref = useRef<HTMLDivElement>(null);

  // Hozircha bitta rasm (placeholder). Faza 3'da har mahsulotga bir necha rasm.
  const images = [productImage(product)];
  const [active, setActive] = useState(0);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div>
      {/* asosiy rasm — sichqoncha bilan zoom (lupa) */}
      <div
        ref={ref}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
        className="relative aspect-square overflow-hidden rounded-3xl bg-white cursor-zoom-in"
      >
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${zoom ? 2 : 1})`,
            transformOrigin: origin,
          }}
        >
          <Image
            src={images[active]}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-8"
          />
        </div>

        {!zoom && (
          <span className="pointer-events-none absolute bottom-4 right-4 text-[11px] tracking-wide text-neutral-500">
            Kattalashtirish uchun kursorni ustiga oling
          </span>
        )}
      </div>

      {/* thumbnaillar */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative aspect-square rounded-2xl overflow-hidden bg-white border transition-all ${
                active === i ? "border-gold" : "border-border/60 hover:border-muted"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
