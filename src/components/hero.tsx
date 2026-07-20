"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import WatchVisual from "./watch-visual";
import { SITE_CITY, SITE_COUNTRY, CONTACT } from "@/lib/brand";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center text-center">
      {/* fon: iliq gradient + oltin yorug'liklar */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(58,40,23,0.55),transparent_60%)]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[42rem] w-[42rem] rounded-full bg-primary/25 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      {/* markazdagi katta SVG soat — nozik, matn ortida */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.16, scale: 1 }}
        transition={{ duration: 1.6, ease }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
        >
          <WatchVisual dial="#1a1206" accent="#C9A24A" size={620} uid="hero" />
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-24">
        {/* overline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center justify-center gap-4 text-[11px] tracking-[0.4em] text-gold uppercase"
        >
          <span className="h-px w-8 bg-gold/40" />
          {SITE_CITY} · {SITE_COUNTRY}
          <span className="h-px w-8 bg-gold/40" />
        </motion.div>

        {/* sarlavha */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl mt-6"
        >
          Vaqt — bu shunchaki
          <br />
          <span className="accent-italic">lahza emas</span>
        </motion.h1>

        {/* subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="mt-7 text-lg text-muted"
        >
          Erkaklar, ayollar va juftliklar uchun premium soatlar.
        </motion.p>

        {/* CTA lar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/catalog"
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-medium tracking-wide text-background transition-all hover:bg-gold-soft hover:gap-3"
          >
            To&apos;plamni ko&apos;rish
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-7 py-3.5 text-sm tracking-wide text-muted hover:text-gold hover:border-gold/50 transition-colors"
          >
            <MapPin size={16} />
            Do&apos;konga tashrif
          </Link>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-7 py-3.5 text-sm tracking-wide text-muted hover:text-gold hover:border-gold/50 transition-colors"
          >
            <Phone size={16} />
            Qo&apos;ng&apos;iroq
          </a>
        </motion.div>
      </div>

      {/* scroll indikatori */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.35em] text-muted uppercase">
          Pastga
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
