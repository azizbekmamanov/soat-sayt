"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, X, Loader2, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/products";

type Result = {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  oldPrice: number | null;
};

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // ochilganda fokus + tozalash
  useEffect(() => {
    if (open) {
      setQ("");
      setResults([]);
      setTotal(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape bilan yopish
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // debounce + eski so'rovlarni bekor qilish
  useEffect(() => {
    const query = q.trim();
    if (!query) {
      setResults([]);
      setTotal(0);
      setLoading(false);
      return;
    }
    setLoading(true);
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: ctrl.signal }
        );
        const data = await res.json();
        setResults(data.results ?? []);
        setTotal(data.total ?? 0);
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          setResults([]);
          setTotal(0);
        }
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  const goToAll = () => {
    const query = q.trim();
    if (!query) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={onClose} />

      <div className="relative mx-auto max-w-2xl px-4 pt-20 sm:pt-28">
        <div className="rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden">
          {/* input */}
          <form
            onSubmit={(e) => { e.preventDefault(); goToAll(); }}
            className="flex items-center gap-3 border-b border-border/60 px-5"
          >
            <Search size={20} className="text-gold shrink-0" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Soat qidiring — nom, brend, kolleksiya..."
              className="flex-1 bg-transparent py-4 text-base text-text placeholder:text-muted outline-none"
            />
            {loading && <Loader2 size={18} className="animate-spin text-muted" />}
            <button type="button" onClick={onClose} aria-label="Yopish" className="text-muted hover:text-text">
              <X size={20} />
            </button>
          </form>

          {/* natijalar */}
          <div className="max-h-[60vh] overflow-y-auto">
            {q.trim() && !loading && results.length === 0 && (
              <p className="px-5 py-10 text-center text-muted">
                &quot;{q}&quot; bo&apos;yicha hech narsa topilmadi.
              </p>
            )}

            {!q.trim() && (
              <p className="px-5 py-10 text-center text-sm text-muted">
                Qidirish uchun yozing...
              </p>
            )}

            {results.map((r) => (
              <Link
                key={r.id}
                href={`/product/${r.id}`}
                onClick={onClose}
                className="flex items-center gap-4 px-5 py-3 hover:bg-card/60 transition-colors"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white">
                  <Image src={r.image} alt={r.name} fill sizes="48px" className="object-contain p-1" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] tracking-wide uppercase text-muted">{r.brand}</p>
                  <p className="font-display text-base truncate">{r.name}</p>
                </div>
                <div className="text-right whitespace-nowrap">
                  <p className="text-gold text-sm">{formatPrice(r.price)}</p>
                  {r.oldPrice && (
                    <p className="text-xs text-muted line-through">{formatPrice(r.oldPrice)}</p>
                  )}
                </div>
              </Link>
            ))}

            {total > results.length && (
              <button
                onClick={goToAll}
                className="w-full flex items-center justify-center gap-2 px-5 py-4 text-sm text-gold hover:bg-card/60 transition-colors border-t border-border/60"
              >
                Barcha {total} ta natijani ko&apos;rish
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
