import Link from "next/link";
import { Star } from "lucide-react";
import WatchImage from "./watch-image";
import WishlistHeart from "./wishlist-heart";
import { formatPrice, productImage, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const price = product.salePrice ?? product.price;
  const discount = product.salePrice
    ? Math.round((1 - product.salePrice / product.price) * 100)
    : 0;
  const soldOut = (product.stock ?? 0) <= 0;
  const low = !soldOut && (product.stock ?? 0) <= 5;

  // badge: chegirma > ommabop > yangi
  let badge: { label: string; tone: "sale" | "gold" | "muted" } | null = null;
  if (discount > 0) badge = { label: `-${discount}%`, tone: "sale" };
  else if (product.bestSeller) badge = { label: "OMMABOP", tone: "gold" };
  else if (product.isNew) badge = { label: "YANGI", tone: "muted" };

  return (
    <Link
      href={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/50 transition-all duration-500 hover:border-gold/50 hover:bg-card hover:-translate-y-1"
    >
      {/* rasm + overlaylar */}
      <div className="relative p-3">
        {/* badge */}
        {badge && (
          <span
            className={`absolute left-5 top-5 z-10 rounded-full px-2.5 py-1 text-[10px] font-medium tracking-[0.15em] backdrop-blur ${
              badge.tone === "sale"
                ? "bg-red-500/15 text-red-300 border border-red-400/30"
                : badge.tone === "gold"
                ? "bg-gold/15 text-gold border border-gold/30"
                : "bg-background/60 text-text border border-border"
            }`}
          >
            {badge.label}
          </span>
        )}
        {/* yurakcha */}
        <div className="absolute right-5 top-5 z-10">
          <WishlistHeart
            item={{
              id: product.id,
              name: product.name,
              brand: product.brand,
              image: productImage(product),
              price,
            }}
          />
        </div>

        <div className="overflow-hidden rounded-xl">
          <div className="transition-transform duration-700 group-hover:scale-[1.04]">
            <WatchImage
              src={productImage(product)}
              alt={product.name}
              className="aspect-square"
            />
          </div>
        </div>
      </div>

      {/* ma'lumot */}
      <div className="flex flex-1 flex-col px-5 pb-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] tracking-[0.22em] text-muted uppercase">
            {product.brand}
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-muted">
            <Star size={12} className="fill-gold text-gold" />
            {product.rating}
          </span>
        </div>

        <h3 className="font-display text-lg text-text mt-1.5">{product.name}</h3>

        <div className="mt-auto pt-3 flex items-end justify-between gap-3">
          <div className="whitespace-nowrap">
            <p className="text-gold font-medium">{formatPrice(price)}</p>
            {product.salePrice && (
              <p className="text-xs text-muted line-through">
                {formatPrice(product.price)}
              </p>
            )}
          </div>
        </div>

        {/* stok holati */}
        <p
          className={`mt-2 text-[11px] tracking-wide ${
            soldOut ? "text-red-300" : low ? "text-gold" : "text-emerald-300/70"
          }`}
        >
          {soldOut
            ? "Sotuvda yo'q"
            : low
            ? `Faqat ${product.stock} dona qoldi`
            : "Mavjud"}
        </p>
      </div>
    </Link>
  );
}
