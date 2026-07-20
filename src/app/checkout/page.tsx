import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CheckoutView from "@/components/checkout-view";

export const metadata: Metadata = {
  title: "Buyurtma berish — Essel Watches",
};

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-28">
        <CheckoutView />
      </main>
      <SiteFooter />
    </>
  );
}
