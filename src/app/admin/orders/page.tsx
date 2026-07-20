import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getOrders } from "@/lib/orders-store";
import AdminShell from "@/components/admin/admin-shell";
import OrdersAdmin from "@/components/admin/orders-admin";

export const metadata = { title: "Zakazlar — Essel Watches", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const orders = await getOrders();

  return (
    <AdminShell active="orders">
      <h1 className="font-display text-3xl">Zakazlar</h1>
      <p className="mt-2 text-sm text-muted">
        {orders.length} ta buyurtma · <span className="text-gold">Tasdiqlansa sklad kamayadi</span>
      </p>
      <OrdersAdmin initialOrders={orders} />
    </AdminShell>
  );
}
