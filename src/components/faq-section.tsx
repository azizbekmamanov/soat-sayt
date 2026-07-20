"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SITE_NAME } from "@/lib/brand";

const faqs = [
  {
    q: "Soatlar originalmi?",
    a: `${SITE_NAME}dagi har bir soat diqqat bilan tanlab olinadi va originalligi tekshiriladi. Biz har bir mahsulot sifatiga kafolat beramiz.`,
  },
  {
    q: "Qanday to'lov usullarini qabul qilasiz?",
    a: "Naqd pul, Click, Payme, Uzum Bank va bank kartalari orqali to'lovlarni qabul qilamiz.",
  },
  {
    q: "Yetkazib berasizmi?",
    a: "Ha, butun O'zbekiston bo'ylab yetkazib beramiz. Toshkent ichida odatda 1-2 kun ichida.",
  },
  {
    q: "Kafolat bormi?",
    a: "Barcha soatlarga rasmiy kafolat beriladi. Kafolat muddati modelga qarab 1-3 yil.",
  },
  {
    q: "Soatni qaytarsam bo'ladimi?",
    a: "Ha, 7 kun ichida almashtirish yoki qaytarish imkoni bor. Soat ishlatilmagan holatda bo'lishi kerak.",
  },
  {
    q: "Sovg'a o'rami bormi?",
    a: "Ha, buyurtma berishda sovg'a o'ramini tanlashingiz mumkin — hashamatli quti va tabrik kartasi bilan.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <div className="text-center">
        <p className="text-xs tracking-[0.35em] uppercase text-gold">FAQ</p>
        <h2 className="font-display text-4xl sm:text-5xl mt-3">
          Ko&apos;p beriladigan savollar
        </h2>
        <p className="mt-4 text-muted">Bilishingiz kerak bo&apos;lgan hamma narsa</p>
      </div>

      <div className="mt-14 space-y-3">
        {faqs.map((f, i) => {
          const active = open === i;
          return (
            <div
              key={f.q}
              className={`rounded-2xl border transition-colors ${
                active ? "border-gold/40 bg-card/60" : "border-border/60 bg-card/30"
              }`}
            >
              <button
                onClick={() => setOpen(active ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className={active ? "text-gold" : "text-text"}>{f.q}</span>
                <span className="shrink-0 text-muted">
                  {active ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
