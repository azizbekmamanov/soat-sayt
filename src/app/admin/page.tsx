import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { getProducts } from "@/lib/products-store";
import { getOrders } from "@/lib/orders-store";
import { getSettings } from "@/lib/settings";
import { formatPrice } from "@/lib/products";
import AdminShell from "@/components/admin/admin-shell";
import { Watch, ClipboardList, Star, Tag, Plus, ArrowRight } from "lucide-react";

export const metadata = { title: "Admin — Essel Watches", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  if (!(await isAdmin())) redirect("/admin/login");

  const [products, orders, settings] = await Promise.all([
    getProducts(),
    getOrders(),
    getSettings(),
  ]);

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const bestCount = products.filter((p) => p.bestSeller).length;
  const saleCount = products.filter((p) => p.onSale).length;

  const stats = [
    { icon: Watch, label: "Mahsulotlar", value: products.length },
    { icon: ClipboardList, label: "Zakazlar", value: orders.length },
    { icon: Star, label: "Best Seller", value: bestCount },
    { icon: Tag, label: "Chegirmada", value: saleCount },
  ];

  return (
    <AdminShell active="dashboard">
      <h1 className="font-display text-3xl">Dashboard</h1>
      <p className="mt-2 text-sm text-muted">
        {settings.shopName} — umumiy holat
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border/60 bg-card/40 p-5">
            <s.icon size={20} className="text-gold" />
            <p className="mt-4 font-display text-3xl">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-gold/25 bg-gradient-to-br from-primary/30 to-transparent p-6">
        <p className="text-sm text-muted">Umumiy savdo (zakazlar bo'yicha)</p>
        <p className="mt-1 font-display text-4xl text-gold">{formatPrice(revenue)}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-background hover:bg-gold-soft transition-all"
        >
          <Plus size={16} /> Mahsulot qo&apos;shish
        </Link>
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-muted hover:text-gold hover:border-gold/50 transition-colors"
        >
          Zakazlarni ko&apos;rish <ArrowRight size={15} />
        </Link>
      </div>
    </AdminShell>
  );
}
