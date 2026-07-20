import Link from "next/link";
import { Logo } from "@/components/logo";
import { LayoutDashboard, Watch, ClipboardList, Settings } from "lucide-react";
import LogoutButton from "./logout-button";

const nav = [
  { key: "dashboard", label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { key: "products", label: "Mahsulotlar", href: "/admin/products", icon: Watch },
  { key: "orders", label: "Zakazlar", href: "/admin/orders", icon: ClipboardList },
  { key: "settings", label: "Sozlamalar", href: "/admin/settings", icon: Settings },
];

export default function AdminShell({
  active,
  children,
}: {
  active: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* sidebar */}
      <aside className="lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-border/60 bg-surface/30">
        <div className="p-6 flex items-center justify-between">
          <Link href="/admin">
            <Logo className="text-lg" />
          </Link>
          <LogoutButton />
        </div>
        <nav className="px-3 pb-4 flex lg:flex-col gap-1 overflow-x-auto">
          {nav.map((item) => {
            const on = item.key === active;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm whitespace-nowrap transition-colors ${
                  on
                    ? "bg-gold/15 text-gold"
                    : "text-muted hover:text-text hover:bg-card/60"
                }`}
              >
                <item.icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* content */}
      <main className="flex-1 p-6 lg:p-10 max-w-5xl">{children}</main>
    </div>
  );
}
