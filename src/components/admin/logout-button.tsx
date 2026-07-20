"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };
  return (
    <button
      onClick={logout}
      aria-label="Chiqish"
      className="text-muted hover:text-gold transition-colors"
    >
      <LogOut size={18} />
    </button>
  );
}
