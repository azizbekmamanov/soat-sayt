import type { Metadata } from "next";
import Link from "next/link";
import { Tag } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ProductCard from "@/components/product-card";
import { getProducts } from "@/lib/products-store";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Chegirmalar — Essel Watches",
  description: "Chegirmadagi premium soatlar.",
};
export const dynamic = "force-dynamic";

export default async function SalePage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const saleItems = products.filter((p) => p.salePrice);

  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        {/* sarlavha */}
        <div className="border-b border-border/60 bg-surface/30">
          <div className="mx-auto max-w-7xl px-6 py-14 text-center">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-red-300">
              <Tag size={14} /> Chegirma
            </span>
            <h1 className="font-display text-4xl sm:text-5xl mt-3">Chegirmalar</h1>
            {settings.salePercent > 0 && saleItems.length > 0 && (
              <p className="mt-4 text-muted">
                Tanlangan soatlarga{" "}
                <span className="text-gold">-{settings.salePercent}%</span> chegirma
              </p>
            )}
            <div className="gold-line w-16 mx-auto mt-6" />
          </div>
        </div>

        {saleItems.length === 0 ? (
          <div className="mx-auto max-w-7xl px-6 py-24 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-border text-muted">
              <Tag size={26} />
            </div>
            <h2 className="font-display text-2xl mt-6">Hozircha chegirma yo&apos;q</h2>
            <p className="mt-3 text-muted">
              Tez orada maxsus takliflar bo&apos;ladi. Kuzatib boring!
            </p>
            <Link
              href="/catalog"
              className="mt-8 inline-flex rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
            >
              Katalogga o&apos;tish
            </Link>
          </div>
        ) : (
          <div className="mx-auto max-w-7xl px-6 py-14">
            <p className="text-sm text-muted mb-8">
              {saleItems.length} ta chegirmadagi soat
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {saleItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
