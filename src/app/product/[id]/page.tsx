import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ProductGallery from "@/components/product-gallery";
import AddToCart from "@/components/add-to-cart";
import ProductCard from "@/components/product-card";
import { formatPrice } from "@/lib/products";
import { getProduct, getProducts } from "@/lib/products-store";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: "Topilmadi — Essel Watches" };
  return {
    title: `${product.name} — Essel Watches`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const all = await getProducts();
  const related = all.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        {/* breadcrumb */}
        <div className="mx-auto max-w-7xl px-6 py-4 text-sm text-muted">
          <Link href="/" className="hover:text-text transition-colors">
            Bosh sahifa
          </Link>
          <span className="mx-2">/</span>
          <Link href="/catalog" className="hover:text-text transition-colors">
            Katalog
          </Link>
          <span className="mx-2">/</span>
          <span className="text-text">{product.name}</span>
        </div>

        {/* asosiy blok */}
        <div className="mx-auto max-w-7xl px-6 py-6 grid gap-12 lg:grid-cols-2">
          <ProductGallery product={product} />

          {/* ma'lumot */}
          <div className="lg:py-4">
            <p className="text-xs tracking-[0.25em] uppercase text-gold">
              {product.brand}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl mt-3">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <StarRating rating={product.rating} />
              <span className="text-sm text-muted">
                {product.rating} · {product.reviews} sharh
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <p className="text-3xl text-gold font-medium">
                {formatPrice(product.salePrice ?? product.price)}
              </p>
              {product.salePrice && (
                <>
                  <p className="text-xl text-muted line-through">
                    {formatPrice(product.price)}
                  </p>
                  <span className="rounded-full bg-red-500/15 text-red-400 text-xs px-2 py-1 border border-red-500/25">
                    Chegirma
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 text-muted leading-relaxed max-w-lg">
              {product.description}
            </p>

            {/* qisqa xususiyatlar */}
            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
              {product.specs.slice(0, 4).map((s) => (
                <div key={s.label} className="rounded-xl border border-border/60 bg-card/40 p-3">
                  <p className="text-[11px] tracking-wide uppercase text-muted">
                    {s.label}
                  </p>
                  <p className="text-sm text-text mt-1">{s.value}</p>
                </div>
              ))}
            </div>

            {/* tugmalar */}
            <div className="mt-9">
              <AddToCart product={product} />
            </div>

            {/* ishonch */}
            <div className="mt-10 space-y-3 border-t border-border/60 pt-6">
              <Trust icon={Truck} text="Bepul yetkazib berish — butun O'zbekiston bo'ylab" />
              <Trust icon={ShieldCheck} text="Rasmiy kafolat va original mahsulot" />
              <Trust icon={RotateCcw} text="14 kun ichida qaytarish imkoniyati" />
            </div>
          </div>
        </div>

        {/* to'liq spetsifikatsiya */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="font-display text-3xl">Spetsifikatsiya</h2>
          <div className="gold-line w-16 mt-5 mb-8" />
          <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2 max-w-3xl">
            {product.specs.map((s) => (
              <div
                key={s.label}
                className="flex justify-between gap-4 border-b border-border/40 py-3"
              >
                <span className="text-muted">{s.label}</span>
                <span className="text-text text-right">{s.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* o'xshash mahsulotlar */}
        <section className="bg-surface/30 border-y border-border/60">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <h2 className="font-display text-3xl text-center">
              Sizga yoqishi mumkin
            </h2>
            <div className="gold-line w-16 mx-auto mt-5 mb-12" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < Math.round(rating) ? "currentColor" : "none"}
          className={i < Math.round(rating) ? "" : "text-border"}
        />
      ))}
    </div>
  );
}

function Trust({
  icon: Icon,
  text,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 text-sm text-muted">
      <Icon size={17} className="text-gold shrink-0" />
      {text}
    </div>
  );
}
