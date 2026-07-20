import Link from "next/link";
import { Send, AtSign, Phone, MapPin } from "lucide-react";
import { Logo } from "./logo";
import { SITE_NAME, SITE_CITY, SITE_COUNTRY, CONTACT } from "@/lib/brand";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-5 md:grid-cols-2">
        {/* brend + newsletter */}
        <div className="lg:col-span-2">
          <Logo className="text-2xl" />
          <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
            Timeless timepieces. Har bir soat — mahorat va vaqtning uyg&apos;unligi.
          </p>

          {/* Newsletter */}
          <div className="mt-7 max-w-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-gold/80 mb-3">
              Yangiliklardan xabardor bo&apos;ling
            </p>
            <form className="flex items-center gap-2 rounded-full border border-border bg-card/60 p-1.5 pl-4">
              <input
                type="email"
                placeholder="Email manzilingiz"
                className="flex-1 bg-transparent text-sm text-text placeholder:text-muted outline-none"
              />
              <button
                type="button"
                aria-label="Obuna bo'lish"
                className="grid h-9 w-9 place-items-center rounded-full bg-gold text-background transition-colors hover:bg-gold-soft"
              >
                <Send size={15} />
              </button>
            </form>
          </div>

          {/* Social */}
          <div className="mt-6 flex items-center gap-3">
            {[
              { Icon: AtSign, href: CONTACT.instagramHref },
              { Icon: Send, href: CONTACT.telegramHref },
              { Icon: Phone, href: CONTACT.phoneHref },
              { Icon: MapPin, href: CONTACT.mapHref },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ijtimoiy tarmoq"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted hover:text-gold hover:border-gold/50 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Navigatsiya"
          links={[
            ["Katalog", "/catalog"],
            ["Kolleksiyalar", "/#collections"],
            ["Chegirma", "/sale"],
            ["Biz haqimizda", "/about"],
            ["Aloqa", "/#contact"],
          ]}
        />
        <FooterCol
          title="Xizmat"
          links={[
            ["Yetkazib berish", "/#contact"],
            ["Kafolat", "/#faq"],
            ["Qaytarish", "/#faq"],
            ["Savollar (FAQ)", "/#faq"],
          ]}
        />
        <FooterCol
          title="Aloqa"
          links={[
            [`@${CONTACT.telegram}`, CONTACT.telegramHref],
            [CONTACT.phone, CONTACT.phoneHref],
            [CONTACT.address, CONTACT.mapHref],
            [`Ish vaqti: ${CONTACT.hours}`, "/#contact"],
          ]}
        />
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} {SITE_NAME}. Barcha huquqlar himoyalangan.</p>
          <p className="tracking-wide">{SITE_CITY}, {SITE_COUNTRY}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <h4 className="text-xs tracking-[0.2em] uppercase text-gold/80 mb-4">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link
              href={href}
              className="text-sm text-muted hover:text-text transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
