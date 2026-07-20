import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import AdminShell from "@/components/admin/admin-shell";
import AdminSettings from "@/components/admin-settings";

export const metadata = { title: "Sozlamalar — Essel Watches", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const s = await getSettings();

  return (
    <AdminShell active="settings">
      <AdminSettings
        initial={{
          shopName: s.shopName,
          chatId: s.chatId,
          salePercent: s.salePercent,
          botTokenSet: Boolean(s.botToken),
          botTokenHint: s.botToken ? "••••" + s.botToken.slice(-4) : "",
        }}
      />
    </AdminShell>
  );
}
