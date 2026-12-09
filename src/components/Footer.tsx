import Link from "next/link";
import { BRAND, TAGLINE, categories } from "@/data/products";

export default function Footer() {
  return (
    <footer className="mt-auto bg-earth text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold text-cream">{BRAND}</p>
          <p className="mt-3 text-sm">{TAGLINE}.</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-turmeric">Quick links</p>
          <ul className="space-y-1.5 text-sm">
            {[["/categories", "All Categories"], ["/offers", "Offer Zone"], ["/available", "Available Now"], ["/contact", "Contact"]].map(([h, l]) => (
              <li key={h}><Link className="hover:text-turmeric" href={h}>{l}</Link></li>))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-turmeric">Categories</p>
          <ul className="space-y-1.5 text-sm">
            {categories.map((c) => <li key={c.id}><Link className="hover:text-turmeric" href={c.href}>{c.name}</Link></li>)}
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-turmeric">Reach us</p>
          <p>12, Spice Market Road, Erode, Tamil Nadu</p>
          <p className="mt-1">+91 98765 43210</p>
          <p>hello@example.com</p>
          <div className="mt-4 flex gap-3">
            {["Instagram", "Facebook", "YouTube"].map((s) => <a key={s} href="#" className="rounded-full border border-cream/20 px-3 py-1 text-xs hover:border-turmeric hover:text-turmeric">{s}</a>)}
          </div>
        </div>
      </div>
      <p className="border-t border-cream/10 py-5 text-center text-xs">© 2026 {BRAND}. All rights reserved.</p>
    </footer>
  );
}
