import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import WishlistView from "@/components/wishlist-view";

export const metadata: Metadata = {
  title: "Saqlanganlar — Essel Watches",
};

export default function WishlistPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        <WishlistView />
      </main>
      <SiteFooter />
    </>
  );
}
