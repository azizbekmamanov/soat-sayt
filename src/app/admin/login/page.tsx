"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";
import { Logo } from "@/components/logo";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(data.error ?? "Xatolik");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Serverga ulanib bo'lmadi");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen grid place-items-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center">
          <Logo className="text-2xl" />
          <div className="mt-6 grid h-12 w-12 place-items-center rounded-full border border-gold/30 text-gold">
            <Lock size={20} />
          </div>
          <h1 className="font-display text-2xl mt-4">Admin panel</h1>
          <p className="mt-2 text-sm text-muted">Kirish uchun parolni kiriting</p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parol"
            autoFocus
            className="tz-input"
          />
          {error && (
            <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Kirish
          </button>
        </form>
      </div>
    </main>
  );
}
