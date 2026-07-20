"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, Search } from "lucide-react";
import ProductCard from "./product-card";
import {
  brands,
  movements,
  colors,
  sizes,
  collections,
  type Product,
} from "@/lib/products";

type SortKey = "featured" | "price-asc" | "price-desc" | "new";

const PRICE_MIN = 1_000_000;
const PRICE_MAX = 8_000_000;

export default function CatalogClient({
  products,
  initialBrand,
  initialCollection,
}: {
  products: Product[];
  initialBrand?: string;
  initialCollection?: string;
}) {
  const [query, setQuery] = useState("");
  const [selBrands, setSelBrands] = useState<string[]>(
    initialBrand ? [initialBrand] : []
  );
  const [selCollections, setSelCollections] = useState<string[]>(
    initialCollection ? [initialCollection] : []
  );
  const [selMovements, setSelMovements] = useState<string[]>([]);
  const [selColors, setSelColors] = useState<string[]>([]);
  const [selSizes, setSelSizes] = useState<number[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(PRICE_MAX);
  const [sort, setSort] = useState<SortKey>("featured");
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = <T,>(arr: T[], v: T, set: (x: T[]) => void) =>
    set(arr.includes(v) ? arr.filter((a) => a !== v) : [...arr, v]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.collection} ${p.movement} ${p.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selBrands.length && !selBrands.includes(p.brand)) return false;
      if (selCollections.length && !selCollections.includes(p.collection))
        return false;
      if (selMovements.length && !selMovements.includes(p.movement)) return false;
      if (selColors.length && !selColors.includes(p.color)) return false;
      if (selSizes.length && !selSizes.includes(p.caseSize)) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "new")
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return sorted;
  }, [
    products,
    query,
    selBrands,
    selCollections,
    selMovements,
    selColors,
    selSizes,
    maxPrice,
    sort,
  ]);

  const activeCount =
    selBrands.length +
    selMovements.length +
    selColors.length +
    selSizes.length +
    (maxPrice < PRICE_MAX ? 1 : 0);

  const clearAll = () => {
    setSelBrands([]);
    setSelMovements([]);
    setSelColors([]);
    setSelSizes([]);
    setMaxPrice(PRICE_MAX);
  };

  const fmtM = (n: number) => (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";

  // qo'shimcha filtrlar (drawer ichida)
  const Filters = (
    <div className="space-y-8">
      <FilterGroup title="Brend">
        {brands.map((b) => (
          <Check
            key={b}
            label={b}
            checked={selBrands.includes(b)}
            onChange={() => toggle(selBrands, b, setSelBrands)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Narx (UZS)">
        <div className="px-1">
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={100_000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-[var(--gold)]"
          />
          <div className="mt-2 flex justify-between text-xs text-muted">
            <span>{fmtM(PRICE_MIN)}</span>
            <span className="text-gold">{fmtM(maxPrice)} gacha</span>
          </div>
        </div>
      </FilterGroup>

      <FilterGroup title="Mexanizm">
        {movements.map((m) => (
          <Check
            key={m}
            label={m}
            checked={selMovements.includes(m)}
            onChange={() => toggle(selMovements, m, setSelMovements)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="O'lcham">
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => toggle(selSizes, s, setSelSizes)}
              className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                selSizes.includes(s)
                  ? "border-gold text-gold"
                  : "border-border text-muted hover:text-text"
              }`}
            >
              {s}mm
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Rang">
        {colors.map((c) => (
          <Check
            key={c}
            label={c}
            checked={selColors.includes(c)}
            onChange={() => toggle(selColors, c, setSelColors)}
          />
        ))}
      </FilterGroup>

      {activeCount > 0 && (
        <button
          onClick={clearAll}
          className="text-xs text-muted hover:text-gold transition-colors underline underline-offset-4"
        >
          Filtrlarni tozalash ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* toolbar: qidiruv + kategoriya chiplari + saralash */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
        <div className="relative xl:w-72 shrink-0">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Soat qidirish..."
            className="w-full rounded-full border border-border bg-card/60 py-3 pl-11 pr-4 text-sm text-text placeholder:text-muted outline-none focus:border-gold"
          />
        </div>

        {/* kategoriya chiplari */}
        <div className="flex-1 overflow-x-auto">
          <div className="flex items-center gap-2 pb-1">
            <Chip
              label="Barchasi"
              active={selCollections.length === 0}
              onClick={() => setSelCollections([])}
            />
            {collections.map((c) => (
              <Chip
                key={c.slug}
                label={c.name}
                active={selCollections.includes(c.slug)}
                onClick={() => toggle(selCollections, c.slug, setSelCollections)}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm text-muted hover:text-gold hover:border-gold/50 transition-colors"
          >
            <SlidersHorizontal size={15} />
            Filtrlar
            {activeCount > 0 && <span className="text-gold">({activeCount})</span>}
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-border bg-card px-4 py-2.5 text-sm text-text outline-none focus:border-gold"
          >
            <option value="featured">Tavsiya etilgan</option>
            <option value="new">Yangi</option>
            <option value="price-asc">Narx: arzondan</option>
            <option value="price-desc">Narx: qimmatdan</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">
        <span className="text-text">{filtered.length}</span> ta mahsulot
      </p>

      {filtered.length === 0 ? (
        <p className="py-24 text-center text-muted">
          Bu shartlarga mos mahsulot topilmadi.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {/* filtr drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60]">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-surface border-l border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xs tracking-[0.25em] uppercase text-gold">
                Filtrlar
              </h2>
              <button onClick={() => setMobileOpen(false)} className="text-muted">
                <X size={20} />
              </button>
            </div>
            {Filters}
            <button
              onClick={() => setMobileOpen(false)}
              className="mt-8 w-full rounded-full bg-gold py-3 text-sm font-medium text-background"
            >
              {filtered.length} ta mahsulotni ko&apos;rish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors ${
        active
          ? "border-gold bg-gold/15 text-gold"
          : "border-border text-muted hover:text-text hover:border-muted"
      }`}
    >
      {label}
    </button>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-sm text-text mb-3">{title}</h3>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <span
        className={`grid h-4 w-4 place-items-center rounded-sm border transition-colors ${
          checked ? "border-gold bg-gold" : "border-border group-hover:border-muted"
        }`}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="h-3 w-3 text-background">
            <path
              d="M2.5 6.5l2.5 2.5 4.5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span
        className={`text-sm transition-colors ${
          checked ? "text-text" : "text-muted group-hover:text-text"
        }`}
      >
        {label}
      </span>
    </label>
  );
}
