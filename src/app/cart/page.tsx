import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CartView from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Savat — Essel Watches",
};

export default function CartPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        <CartView />
      </main>
      <SiteFooter />
    </>
  );
}
