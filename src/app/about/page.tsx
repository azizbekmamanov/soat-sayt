import type { Metadata } from "next";
import Link from "next/link";
import { Gem, Clock, Award, HeartHandshake } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { Logo, LogoMark } from "@/components/logo";

export const metadata: Metadata = {
  title: "Biz haqimizda — Essel Watches",
  description:
    "Essel Watches — vaqtni hashamat bilan his etish falsafasi. Mahorat, aniqlik va abadiy uslub.",
};

const values = [
  { icon: Gem, t: "Original mahsulot", d: "Faqat 100% original va kafolatlangan soatlar." },
  { icon: Clock, t: "Mahorat", d: "Har bir mexanizm ortida yillar davomida sayqallangan usta qo'li." },
  { icon: Award, t: "Sifat", d: "Sapphire oyna, po'lat korpus va eng yaxshi materiallar." },
  { icon: HeartHandshake, t: "Ishonch", d: "Mijoz bilan uzoq muddatli munosabat — bizning ustuvorligimiz." },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        {/* hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-primary/30 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-2 items-center">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-gold">
                Biz haqimizda
              </span>
              <h1 className="font-display text-4xl sm:text-6xl mt-4 leading-tight">
                Vaqtni <span className="text-gold">hashamat</span> bilan
              </h1>
              <p className="mt-6 text-muted leading-relaxed max-w-md">
                Essel Watches — bu shunchaki soat do&apos;koni emas. Bu vaqtni qadrlash
                falsafasi. Biz har bir mijozga o&apos;z uslubi va shaxsiyatiga mos
                keladigan durdona topishda yordam beramiz.
              </p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-6">
              <LogoMark size={300} />
              <Logo className="text-2xl" />
            </div>
          </div>
        </section>

        {/* qadriyatlar */}
        <section className="border-y border-border/60 bg-surface/30">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="text-center">
              <h2 className="font-display text-3xl sm:text-4xl">
                Bizning qadriyatlarimiz
              </h2>
              <div className="gold-line w-16 mx-auto mt-6" />
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <div
                  key={v.t}
                  className="rounded-2xl border border-border/60 bg-card/40 p-7 text-center"
                >
                  <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/30 text-gold">
                    <v.icon size={20} />
                  </div>
                  <h3 className="font-display text-xl mt-5">{v.t}</h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{v.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* hikoya */}
        <section className="mx-auto max-w-3xl px-6 py-24 text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-gold">
            Bizning yo&apos;limiz
          </span>
          <h2 className="font-display text-3xl sm:text-4xl mt-4">Hikoyamiz</h2>
          <div className="gold-line w-16 mx-auto mt-6 mb-8" />
          <p className="text-muted leading-relaxed">
            Essel Watches vaqtni sevuvchilar uchun yaratilgan. Biz dunyoning eng yaxshi
            soatlarini tanlaymiz va ularni O&apos;zbekistondagi mijozlarimizga
            yetkazamiz. Har bir soat — bu uslub, aniqlik va abadiylik ramzi.
            Bizning maqsadimiz — sizga shunchaki soat emas, balki bir umrlik
            hamroh sovg&apos;a qilish.
          </p>
          <Link
            href="/catalog"
            className="mt-10 inline-flex rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-background transition-all hover:bg-gold-soft"
          >
            To&apos;plamni ko&apos;rish
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
