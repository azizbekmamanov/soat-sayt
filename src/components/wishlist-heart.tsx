"use client";

import { Heart } from "lucide-react";
import { useWishlist, type WishItem } from "./wishlist-provider";

export default function WishlistHeart({
  item,
  variant = "icon",
}: {
  item: WishItem;
  variant?: "icon" | "button";
}) {
  const { has, toggle } = useWishlist();
  const active = has(item.id);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(item);
  };

  if (variant === "button") {
    return (
      <button
        onClick={onClick}
        className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm transition-colors ${
          active
            ? "border-gold/50 text-gold"
            : "border-border text-muted hover:text-gold hover:border-gold/50"
        }`}
      >
        <Heart size={17} fill={active ? "currentColor" : "none"} />
        {active ? "Saqlangan" : "Saqlash"}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      aria-label="Saqlash"
      className={`grid h-9 w-9 place-items-center rounded-full border backdrop-blur transition-colors ${
        active
          ? "border-gold/50 bg-background/70 text-gold"
          : "border-border/60 bg-background/50 text-muted hover:text-gold"
      }`}
    >
      <Heart size={16} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
