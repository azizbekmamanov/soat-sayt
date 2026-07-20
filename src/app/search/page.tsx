import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ProductCard from "@/components/product-card";
import { getProducts } from "@/lib/products-store";
import { collections } from "@/lib/products";

export const metadata: Metadata = {
  title: "Qidiruv — Essel Watches",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const products = await getProducts();
  const colName = (slug: string) =>
    collections.find((c) => c.slug === slug)?.name.toLowerCase() ?? "";

  const results = query
    ? products.filter((p) =>
        [p.name, p.brand, p.tagline, p.movement, p.color, colName(p.collection)]
          .join(" ")
          .toLowerCase()
          .includes(query)
      )
    : [];

  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <p className="text-sm text-muted flex items-center gap-2">
            <Search size={15} /> Qidiruv natijalari
          </p>
          <h1 className="font-display text-3xl sm:text-4xl mt-3">
            {q ? `"${q}"` : "Qidiruv"}
          </h1>
          <p className="mt-2 text-sm text-muted">{results.length} ta natija</p>

          {results.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-muted">
                {q ? "Hech narsa topilmadi." : "Qidiruv so'zini kiriting."}
              </p>
              <Link
                href="/catalog"
                className="mt-6 inline-flex rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
              >
                Katalogga o&apos;tish
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
