import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Hero from "@/components/hero";
import Reveal from "@/components/reveal";
import ProductCard from "@/components/product-card";
import CollectionsSection from "@/components/collections-section";
import FeaturesSection from "@/components/features-section";
import FaqSection from "@/components/faq-section";
import ContactSection from "@/components/contact-section";
import { getProducts } from "@/lib/products-store";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* 1 — HERO */}
        <Hero />

        {/* 2 — FEATURED COLLECTIONS */}
        <section id="collections" className="mx-auto max-w-7xl px-6 py-24 scroll-mt-24">
          <Reveal>
            <div className="text-center">
              <p className="text-xs tracking-[0.35em] uppercase text-gold">
                Kolleksiyalar
              </p>
              <h2 className="font-display text-4xl sm:text-5xl mt-3 max-w-2xl mx-auto">
                Har bilak uchun tanlangan durdonalar
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <CollectionsSection />
          </Reveal>
        </section>

        {/* 3 — BEST SELLERS */}
        <section className="bg-surface/30 border-y border-border/60">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <Reveal>
              <SectionHeader
                overline="Ommabop"
                title="Eng ko'p sotilganlar"
                subtitle="Mijozlarimiz eng ko'p tanlagan soatlar"
                action={{ label: "Barchasini ko'rish", href: "/catalog" }}
              />
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {bestSellers.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 0.08}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4 — NEW ARRIVALS */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <Reveal>
            <SectionHeader
              overline="Yangi kelganlar"
              title="Yangi to'plam"
              subtitle="Kolleksiyamizga yangi qo'shilgan modellar"
              action={{ label: "Barchasini ko'rish", href: "/catalog" }}
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex sm:hidden justify-center">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-muted"
            >
              Barcha soatlarni ko&apos;rish
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        {/* 5 — NEGA BIZ + STATISTIKA */}
        <FeaturesSection />

        {/* 6 — FAQ */}
        <FaqSection />

        {/* 7 — ALOQA */}
        <ContactSection />
      </main>

      {/* 8 — FOOTER */}
      <SiteFooter />
    </>
  );
}

function SectionHeader({
  overline,
  title,
  subtitle,
  align = "left",
  action,
}: {
  overline: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  action?: { label: string; href: string };
}) {
  const isLeft = align === "left";
  const header = (
    <div
      className={`flex flex-col ${
        isLeft ? "items-start text-left" : "items-center text-center"
      }`}
    >
      <span className="text-xs tracking-[0.3em] uppercase text-gold">
        {overline}
      </span>
      <h2 className="font-display text-4xl sm:text-5xl mt-3">{title}</h2>
      {subtitle && <p className="mt-4 text-muted">{subtitle}</p>}
      <div className={`gold-line w-16 mt-6 ${isLeft ? "" : "mx-auto"}`} />
    </div>
  );

  if (!action) return header;

  return (
    <div className="flex items-end justify-between gap-6 flex-wrap">
      {header}
      <Link
        href={action.href}
        className="group hidden sm:inline-flex items-center gap-1.5 text-sm text-muted hover:text-gold transition-colors"
      >
        {action.label}
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
