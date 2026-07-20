"use client";

import { useState } from "react";
import { MapPin, Clock, Navigation, Send, Phone, AtSign } from "lucide-react";
import { CONTACT } from "@/lib/brand";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Ism va telefon majburiy");
      setStatus("err");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Xatolik");
      setStatus("ok");
      setForm({ name: "", phone: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xatolik");
      setStatus("err");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-surface/30 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="text-xs tracking-[0.35em] uppercase text-gold">Aloqa</p>
          <h2 className="font-display text-4xl sm:text-5xl mt-3">
            Bizga tashrif buyuring
          </h2>
          <p className="mt-4 text-muted">
            Do&apos;konimizga keling yoki xabar qoldiring — sizga yordam beramiz
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* chap: ma'lumot */}
          <div className="space-y-4">
            <InfoRow icon={MapPin} label="Manzil" value={CONTACT.address} />
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoRow icon={Clock} label="Ish vaqti" value={CONTACT.hours} />
              <a
                href={CONTACT.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-card/40 p-5 transition-colors hover:border-gold/40"
              >
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted">
                  <Navigation size={14} /> Yo&apos;nalish
                </span>
                <span className="text-gold text-sm">Google Maps →</span>
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-muted hover:text-gold hover:border-gold/50 transition-colors"
              >
                <AtSign size={16} /> @{CONTACT.instagram}
              </a>
              <a
                href={CONTACT.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-muted hover:text-gold hover:border-gold/50 transition-colors"
              >
                <Send size={16} /> Telegram
              </a>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-muted hover:text-gold hover:border-gold/50 transition-colors"
              >
                <Phone size={16} /> {CONTACT.phone}
              </a>
            </div>
          </div>

          {/* o'ng: forma */}
          <form
            onSubmit={submit}
            className="rounded-3xl border border-border/60 bg-card/40 p-7 space-y-4"
          >
            {status === "ok" ? (
              <div className="flex h-full min-h-56 flex-col items-center justify-center text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold">
                  <Send size={24} />
                </span>
                <p className="font-display text-2xl mt-5">Xabar yuborildi!</p>
                <p className="mt-2 text-sm text-muted">
                  Tez orada siz bilan bog&apos;lanamiz.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm text-gold hover:text-gold-soft"
                >
                  Yana xabar yuborish
                </button>
              </div>
            ) : (
              <>
                <input
                  className="tz-input"
                  placeholder="Ismingiz"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className="tz-input"
                  placeholder="Telefon raqamingiz"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <textarea
                  className="tz-input min-h-28 resize-none"
                  placeholder="Xabaringiz (ixtiyoriy)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                {status === "err" && (
                  <p className="text-sm text-red-300">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full rounded-full bg-gold py-3.5 text-sm font-medium text-background transition-colors hover:bg-gold-soft disabled:opacity-60"
                >
                  {status === "sending" ? "Yuborilmoqda..." : "Xabar yuborish"}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-card/40 p-5">
      <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted">
        <Icon size={14} /> {label}
      </span>
      <span className="text-text">{value}</span>
    </div>
  );
}
