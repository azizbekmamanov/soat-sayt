import Link from "next/link";
import { brands } from "@/lib/products";

// Har brend uchun qisqa tavsif (text-logo uslubi).
// Haqiqiy logotiplar mijozdan kelganda almashtiriladi.
const tag: Record<string, string> = {
  MARQA: "Flagman",
  AURELIS: "Klassika",
  NOIR: "Minimalizm",
  HERITAGE: "An'ana",
  ROYALE: "Hashamat",
};

export default function BrandsSection() {
  return (
    <div className="mt-14">
      {/* desktop grid / mobil gorizontal scroll */}
      <div className="flex md:grid md:grid-cols-5 gap-4 overflow-x-auto md:overflow-visible -mx-6 px-6 md:mx-0 md:px-0 pb-2" style={{ scrollbarWidth: "none" }}>
        {brands.map((b) => (
          <Link
            key={b}
            href={`/catalog?brand=${encodeURIComponent(b)}`}
            className="group shrink-0 w-40 md:w-auto rounded-2xl border border-border/60 bg-card/40 px-6 py-8 text-center transition-all hover:border-gold/40 hover:bg-card"
          >
            <span className="font-display text-xl tracking-[0.2em] text-muted/70 group-hover:text-gold transition-colors">
              {b}
            </span>
            <p className="mt-2 text-xs text-muted">{tag[b]}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
