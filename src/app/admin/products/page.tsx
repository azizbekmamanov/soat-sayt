import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getProducts } from "@/lib/products-store";
import { getSettings } from "@/lib/settings";
import AdminShell from "@/components/admin/admin-shell";
import ProductsAdmin from "@/components/admin/products-admin";

export const metadata = { title: "Mahsulotlar — Essel Watches", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  return (
    <AdminShell active="products">
      <ProductsAdmin initialProducts={products} salePercent={settings.salePercent} />
    </AdminShell>
  );
}
