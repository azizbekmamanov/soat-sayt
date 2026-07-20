"use client";

import {
  createContext, useContext, useEffect, useState, useCallback, type ReactNode,
} from "react";

export type WishItem = {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
};

type WishCtx = {
  items: WishItem[];
  count: number;
  has: (id: string) => boolean;
  toggle: (item: WishItem) => void;
  remove: (id: string) => void;
};

const Ctx = createContext<WishCtx | null>(null);
const KEY = "tz_wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const has = useCallback((id: string) => items.some((i) => i.id === id), [items]);

  const toggle = useCallback((item: WishItem) => {
    setItems((prev) =>
      prev.some((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    );
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  return (
    <Ctx.Provider value={{ items, count: items.length, has, toggle, remove }}>
      {children}
    </Ctx.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
