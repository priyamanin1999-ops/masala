"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { BRAND } from "@/data/products";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "All Categories" },
  { href: "/pure-spices", label: "Pure Spices" },
  { href: "/blended", label: "Blended" },
  { href: "/ready-mixes", label: "Ready Mixes" },
  { href: "/combos", label: "Combos" },
  { href: "/veg-masala", label: "Veg Masala" },
  { href: "/offers", label: "Offer Zone" },
  { href: "/available", label: "Available" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const search = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    router.push(`/categories${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  };
  return (
    <header className="sticky top-0 z-50 border-b border-earth/10 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-chilli font-display text-lg font-bold text-cream">S</span>
          <span className="font-display text-xl font-bold tracking-tight">{BRAND}</span>
        </Link>
        <form onSubmit={search} className="ml-auto hidden md:block">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search spices…" aria-label="Search products"
            className="w-56 rounded-full border border-earth/15 bg-white/70 px-4 py-2 text-sm outline-none focus:border-turmeric" />
        </form>
        <button className="ml-auto rounded-full border border-earth/20 px-3 py-2 text-sm lg:hidden md:ml-0" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav className={`${open ? "block" : "hidden"} border-t border-earth/10 lg:block`}>
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-2 lg:flex-row lg:flex-wrap lg:justify-between">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)}
                  className={`block rounded-full px-3 py-1.5 text-sm font-medium transition ${active ? "bg-earth text-cream" : "hover:bg-turmeric/20"} ${n.href === "/offers" ? "text-chilli" : ""} ${active && n.href === "/offers" ? "!text-cream" : ""}`}>
                  {n.label}
                </Link>
              </li>
            );
          })}
          <li className="md:hidden">
            <form onSubmit={search}><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search spices…" className="mt-2 w-full rounded-full border border-earth/15 bg-white px-4 py-2 text-sm" /></form>
          </li>
        </ul>
      </nav>
    </header>
  );
}
