import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import WatchVisual from "./watch-visual";
import { collections } from "@/lib/products";

// Featured Collections — namunadagidek raqamli katta kartalar (01–06)
export default function CollectionsSection() {
  const items = collections.slice(0, 6);
  return (
    <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => (
        <Link
          key={c.slug}
          href={`/catalog?collection=${c.slug}`}
          className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-7 transition-all duration-500 hover:border-gold/40"
        >
          {/* raqam */}
          <span className="absolute right-6 top-5 font-display text-2xl text-muted/40">
            {String(i + 1).padStart(2, "0")}
          </span>

          {/* markazdagi soat vizual */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25 transition-all duration-700 group-hover:opacity-40 group-hover:scale-110">
            <WatchVisual dial={c.dial} accent={c.accent} size={220} uid={`col-${c.slug}`} />
          </div>

          {/* pastdagi gradient + nom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
          <div className="relative">
            <h3 className="font-display text-2xl">{c.name}</h3>
            <p className="mt-1 text-sm text-muted">{c.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm text-gold opacity-0 -translate-y-1 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              Ko&apos;rish
              <ArrowUpRight size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
