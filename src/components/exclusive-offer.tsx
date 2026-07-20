import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { activeOffer } from "@/lib/offer";

// Faqat aktiv aksiya bo'lganda ko'rsatiladi. Aks holda hech narsa render qilmaydi.
export default function ExclusiveOffer() {
  if (!activeOffer) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-primary/40 via-surface to-background px-8 py-16 sm:px-16 text-center">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative">
          <span className="text-xs tracking-[0.35em] uppercase text-gold">
            Exclusive
          </span>
          <h2 className="font-display text-3xl sm:text-4xl mt-4">
            {activeOffer.title}
          </h2>
          <p className="mt-4 text-muted max-w-md mx-auto">{activeOffer.text}</p>
          <Link
            href={activeOffer.ctaHref}
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-gold px-8 py-3.5 text-sm font-medium text-gold transition-all hover:bg-gold hover:text-background"
          >
            {activeOffer.ctaLabel}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
