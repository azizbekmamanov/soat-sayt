import {
  Gem,
  ShieldCheck,
  Truck,
  Wrench,
  RefreshCw,
  CreditCard,
} from "lucide-react";
import Reveal from "./reveal";

const features = [
  {
    icon: Gem,
    title: "Original mahsulot",
    desc: "Har bir soat tekshirilgan va 100% original",
  },
  {
    icon: ShieldCheck,
    title: "Rasmiy kafolat",
    desc: "Barcha soatlarga to'liq kafolat beriladi",
  },
  {
    icon: Truck,
    title: "Tez yetkazish",
    desc: "Butun O'zbekiston bo'ylab yetkazib berish",
  },
  {
    icon: Wrench,
    title: "Umrbod xizmat",
    desc: "Batareya, ta'mir va texnik xizmat",
  },
  {
    icon: RefreshCw,
    title: "Oson qaytarish",
    desc: "7 kun ichida almashtirish yoki qaytarish",
  },
  {
    icon: CreditCard,
    title: "Qulay to'lov",
    desc: "Naqd, Click, Payme, Uzum Bank va karta",
  },
];

const stats = [
  { value: "5 000+", label: "Mamnun mijoz" },
  { value: "500+", label: "Premium soat" },
  { value: "30+", label: "Hashamatli brend" },
  { value: "8", label: "Yillik ishonch" },
];

export default function FeaturesSection() {
  return (
    <section className="bg-surface/30 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-24">
        {/* xususiyatlar */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-7 transition-all hover:border-gold/40 hover:bg-card">
                <span className="absolute right-6 top-5 font-display text-2xl text-muted/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <f.icon size={22} />
                </span>
                <h3 className="font-display text-xl mt-5">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* statistika */}
        <div className="mt-20">
          <Reveal>
            <p className="text-center text-xs tracking-[0.35em] uppercase text-gold">
              Raqamlarda
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={(i % 4) * 0.08}>
                <div className="text-center">
                  <p className="font-display text-5xl sm:text-6xl text-gold">
                    {s.value}
                  </p>
                  <div className="gold-line w-10 mx-auto my-4" />
                  <p className="text-sm text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
