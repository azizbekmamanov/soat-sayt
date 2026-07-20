"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, X, Heart } from "lucide-react";
import { Logo } from "./logo";
import { useCart } from "./cart-provider";
import { useWishlist } from "./wishlist-provider";
import SearchOverlay from "./search-overlay";

const nav = [
  { label: "Bosh sahifa", href: "/", match: "home" },
  { label: "Katalog", href: "/catalog", match: "/catalog" },
  { label: "Kolleksiyalar", href: "/#collections", match: "anchor" },
  { label: "Chegirma", href: "/sale", match: "/sale" },
  { label: "Biz haqimizda", href: "/about", match: "/about" },
  { label: "Aloqa", href: "/#contact", match: "anchor" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();
  const { count: wishCount } = useWishlist();

  const isActive = (match: string) => {
    if (match === "home") return pathname === "/";
    if (match === "anchor") return false;
    return pathname.startsWith(match);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/60 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <Logo className="text-xl" />
        </Link>

        {/* MENU (desktop) */}
        <nav className="hidden md:flex items-center gap-9">
          {nav.map((item) => {
            const active = isActive(item.match);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm tracking-wide transition-colors relative after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all ${
                  active
                    ? "text-text after:w-full"
                    : "text-muted hover:text-text after:w-0 hover:after:w-full"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* ICONS */}
        <div className="flex items-center gap-5">
          <button
            aria-label="Qidiruv"
            onClick={() => setSearchOpen(true)}
            className="text-muted hover:text-gold transition-colors"
          >
            <Search size={19} />
          </button>
          <Link href="/wishlist" aria-label="Saqlanganlar" className="text-muted hover:text-gold transition-colors relative">
            <Heart size={19} />
            {wishCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-medium text-background">
                {wishCount}
              </span>
            )}
          </Link>
          <Link href="/cart" aria-label="Savat" className="text-muted hover:text-gold transition-colors relative">
            <ShoppingBag size={19} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-medium text-background">
                {count}
              </span>
            )}
          </Link>
          <button
            aria-label="Menyu"
            className="md:hidden text-text"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <nav className="md:hidden mt-3 border-t border-border/60 bg-background/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-4">
            {nav.map((item) => {
              const active = isActive(item.match);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`text-base transition-colors ${
                    active ? "text-gold" : "text-muted hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
