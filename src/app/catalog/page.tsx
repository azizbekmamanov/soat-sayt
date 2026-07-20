import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CatalogClient from "@/components/catalog-client";
import { getProducts } from "@/lib/products-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog — Essel Watches",
  description: "Barcha premium soatlar to'plami. Brend, narx, mexanizm bo'yicha filtrlang.",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string; collection?: string }>;
}) {
  const { brand, collection } = await searchParams;
  const products = await getProducts();
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        {/* ixcham sahifa sarlavhasi (homepage hero'dan farqli) */}
        <div className="mx-auto max-w-7xl px-6 pt-6 pb-2">
          <nav className="text-sm text-muted">
            <Link href="/" className="hover:text-text transition-colors">
              Bosh sahifa
            </Link>
            <span className="mx-2">/</span>
            <span className="text-text">Katalog</span>
          </nav>
          <div className="mt-6">
            <p className="text-xs tracking-[0.35em] uppercase text-gold">
              Katalog
            </p>
            <h1 className="font-display text-4xl sm:text-6xl mt-3">
              Soatlar xazinasi
            </h1>
            <p className="mt-3 text-muted">
              Mukammal soatingizni toping
            </p>
          </div>
        </div>

        <CatalogClient
          products={products}
          initialBrand={brand}
          initialCollection={collection}
        />
      </main>
      <SiteFooter />
    </>
  );
}
