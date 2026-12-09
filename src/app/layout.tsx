import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { BRAND, TAGLINE } from "@/data/products";
import "./globals.css";

const outfit = Playfair_Display({ variable: "--font-outfit", subsets: ["latin"], weight: ["600", "700", "800", "900"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${BRAND} — ${TAGLINE}`, template: `%s | ${BRAND}` },
  description: "Traditionally ground pure spices, blended masalas and ready mixes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${outfit.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
