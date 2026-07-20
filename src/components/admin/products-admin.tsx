"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plus, Star, Tag, Pencil, Trash2, X, Loader2, Upload, Check,
} from "lucide-react";
import {
  brands, movements, colors, sizes, collections,
  productImage, formatPrice, type Product,
} from "@/lib/products";

type Draft = Partial<Product>;

export default function ProductsAdmin({
  initialProducts,
  salePercent,
}: {
  initialProducts: Product[];
  salePercent: number;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<Draft | null>(null); // null=yopiq
  const [busy, setBusy] = useState<string | null>(null); // toggle/delete uchun id

  // ⭐ / % tugmalari
  const toggle = async (p: Product, field: "bestSeller" | "onSale") => {
    setBusy(p.id);
    const value = !p[field];
    const res = await fetch(`/api/admin/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });
    const data = await res.json();
    if (data.ok) {
      setProducts((prev) =>
        prev.map((x) => (x.id === p.id ? data.product : x))
      );
    }
    setBusy(null);
  };

  const remove = async (p: Product) => {
    if (!confirm(`"${p.name}" o'chirilsinmi?`)) return;
    setBusy(p.id);
    const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.ok) setProducts((prev) => prev.filter((x) => x.id !== p.id));
    setBusy(null);
  };

  const onSaved = (saved: Product, isNew: boolean) => {
    setProducts((prev) =>
      isNew ? [saved, ...prev] : prev.map((x) => (x.id === saved.id ? saved : x))
    );
    setEditing(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl">Mahsulotlar</h1>
          <p className="mt-2 text-sm text-muted">
            {products.length} ta · chegirma foizi: <span className="text-gold">{salePercent}%</span> (Sozlamalarda)
          </p>
        </div>
        <button
          onClick={() => setEditing({})}
          className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-background hover:bg-gold-soft transition-all"
        >
          <Plus size={16} /> Yangi mahsulot
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="rounded-2xl border border-border/60 bg-card/40 overflow-hidden">
            <div className="relative aspect-[4/3] bg-white">
              <Image src={productImage(p)} alt={p.name} fill sizes="300px" className="object-contain p-3" />
            </div>
            <div className="p-4">
              <p className="text-[11px] tracking-wide uppercase text-muted">{p.brand}</p>
              <h3 className="font-display text-lg truncate">{p.name}</h3>
              <p className="text-gold text-sm mt-0.5">
                {formatPrice(p.salePrice ?? p.price)}
                {p.salePrice && (
                  <span className="ml-2 text-xs text-muted line-through">{formatPrice(p.price)}</span>
                )}
              </p>

              {/* sklad */}
              <p className="mt-1.5 text-xs">
                <span className="text-muted">Sklad: </span>
                <span
                  className={
                    (p.stock ?? 0) <= 0
                      ? "text-red-300"
                      : (p.stock ?? 0) <= 5
                      ? "text-gold"
                      : "text-emerald-300"
                  }
                >
                  {(p.stock ?? 0) <= 0 ? "tugagan" : `${p.stock} dona`}
                </span>
              </p>

              {/* toggle tugmalar */}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => toggle(p, "bestSeller")}
                  disabled={busy === p.id}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border transition-colors ${
                    p.bestSeller
                      ? "border-gold bg-gold/15 text-gold"
                      : "border-border text-muted hover:text-text"
                  }`}
                >
                  <Star size={13} fill={p.bestSeller ? "currentColor" : "none"} /> Best Seller
                </button>
                <button
                  onClick={() => toggle(p, "onSale")}
                  disabled={busy === p.id}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border transition-colors ${
                    p.onSale
                      ? "border-red-400/50 bg-red-400/15 text-red-300"
                      : "border-border text-muted hover:text-text"
                  }`}
                >
                  <Tag size={13} /> Chegirma
                </button>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setEditing(p)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border py-2 text-xs text-muted hover:text-gold hover:border-gold/50 transition-colors"
                >
                  <Pencil size={13} /> Tahrirlash
                </button>
                <button
                  onClick={() => remove(p)}
                  disabled={busy === p.id}
                  className="inline-flex items-center justify-center rounded-lg border border-border px-3 py-2 text-xs text-muted hover:text-red-400 hover:border-red-400/40 transition-colors"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <ProductForm
          draft={editing}
          onClose={() => setEditing(null)}
          onSaved={onSaved}
        />
      )}
    </div>
  );
}

function ProductForm({
  draft,
  onClose,
  onSaved,
}: {
  draft: Draft;
  onClose: () => void;
  onSaved: (p: Product, isNew: boolean) => void;
}) {
  const isNew = !draft.id;
  const [form, setForm] = useState<Draft>({
    name: "", brand: brands[0], price: 0, movement: "Automatic",
    caseSize: 40, color: colors[0], collection: collections[0].slug,
    tagline: "", description: "", isNew: true, stock: 1,
    ...draft,
  });
  const [image, setImage] = useState<string | undefined>(draft.image);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof Draft, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  const upload = async (file: File) => {
    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.ok) setImage(data.path);
    else setError(data.error ?? "Yuklashda xato");
    setUploading(false);
  };

  const save = async () => {
    if (!form.name?.trim()) { setError("Nom majburiy"); return; }
    setSaving(true);
    setError("");
    const payload = { ...form, image, price: Number(form.price), caseSize: Number(form.caseSize), stock: Number(form.stock) };
    const res = await fetch(
      isNew ? "/api/admin/products" : `/api/admin/products/${draft.id}`,
      {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    const data = await res.json();
    if (data.ok) onSaved(data.product, isNew);
    else { setError(data.error ?? "Saqlashda xato"); setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-[70] flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative ml-auto h-full w-full max-w-lg overflow-y-auto bg-surface border-l border-border p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">{isNew ? "Yangi mahsulot" : "Tahrirlash"}</h2>
          <button onClick={onClose} className="text-muted hover:text-text"><X size={22} /></button>
        </div>

        {/* rasm */}
        <div className="mt-6">
          <div className="relative aspect-[4/3] rounded-xl bg-white overflow-hidden">
            <Image src={image ?? "/watches/datejust.jpg"} alt="" fill sizes="400px" className="object-contain p-3" />
          </div>
          <label className="mt-3 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted hover:text-gold hover:border-gold/50 transition-colors cursor-pointer">
            {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
            Rasm yuklash
            <input type="file" accept="image/*" hidden
              onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          </label>
        </div>

        <div className="mt-6 space-y-4">
          <L label="Nom"><input className="tz-input" value={form.name ?? ""} onChange={(e) => set("name", e.target.value)} /></L>
          <div className="grid grid-cols-2 gap-4">
            <L label="Narx (UZS)"><input type="number" className="tz-input" value={form.price ?? 0} onChange={(e) => set("price", e.target.value)} /></L>
            <L label="Sklad — soni (dona)"><input type="number" min={0} className="tz-input" value={form.stock ?? 0} onChange={(e) => set("stock", e.target.value)} /></L>
          </div>
          <L label="Korpus (mm)">
            <select className="tz-input" value={form.caseSize} onChange={(e) => set("caseSize", Number(e.target.value))}>
              {sizes.map((s) => <option key={s} value={s}>{s}mm</option>)}
            </select>
          </L>
          <div className="grid grid-cols-2 gap-4">
            <L label="Brend">
              <select className="tz-input" value={form.brand} onChange={(e) => set("brand", e.target.value)}>
                {brands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </L>
            <L label="Mexanizm">
              <select className="tz-input" value={form.movement} onChange={(e) => set("movement", e.target.value)}>
                {movements.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </L>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <L label="Rang">
              <select className="tz-input" value={form.color} onChange={(e) => set("color", e.target.value)}>
                {colors.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </L>
            <L label="Kolleksiya">
              <select className="tz-input" value={form.collection} onChange={(e) => set("collection", e.target.value)}>
                {collections.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </L>
          </div>
          <L label="Qisqa tavsif"><input className="tz-input" value={form.tagline ?? ""} onChange={(e) => set("tagline", e.target.value)} /></L>
          <L label="To'liq tavsif"><textarea rows={3} className="tz-input resize-none" value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} /></L>

          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={!!form.isNew} onChange={(e) => set("isNew", e.target.checked)} className="accent-[var(--gold)] h-4 w-4" />
            <span className="text-sm text-muted">&quot;Yangi&quot; belgisi</span>
          </label>

          {error && <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">{error}</p>}

          <button
            onClick={save}
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-medium text-background hover:bg-gold-soft transition-all disabled:opacity-60"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
            Saqlash
          </button>
        </div>
      </div>
    </div>
  );
}

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm text-muted">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
