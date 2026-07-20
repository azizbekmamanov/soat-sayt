import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { WishlistProvider } from "@/components/wishlist-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Og'ir, siqiq grotesk — TIME ZONE uslubidagi premium display sarlavhalar uchun
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Essel Watches — Luxury Watch Boutique",
  description:
    "Premium soatlar to'plami — erkaklar, ayollar va juftliklar uchun. Timeless, elegant, luxury watch boutique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${inter.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text">
        <CartProvider>
          <WishlistProvider>{children}</WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
