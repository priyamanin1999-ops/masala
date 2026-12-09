import Link from "next/link";
import { getCategory, type Product } from "@/data/products";
import PackageArt from "./PackageArt";

export const StockBadge = ({ inStock }: { inStock: boolean }) => (
  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${inStock ? "bg-leaf/15 text-leaf" : "bg-chilli/10 text-chilli"}`}>
    {inStock ? "In Stock" : "Out of Stock"}
  </span>
);

export const Price = ({ p }: { p: Product }) => (
  <span className="flex items-baseline gap-2">
    <span className="text-lg font-bold">₹{p.offerPrice ?? p.price}</span>
    {p.offerPrice && <span className="text-sm text-earth-soft line-through">₹{p.price}</span>}
  </span>
);

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className={`group relative flex flex-col overflow-hidden rounded-3xl border border-earth/10 bg-white/70 transition hover:-translate-y-1 hover:shadow-xl ${p.inStock ? "" : "opacity-80"}`}>
      {p.offerPrice && <span className="absolute left-3 top-3 z-10 rounded-full bg-chilli px-2.5 py-1 text-xs font-bold text-cream">-{Math.round((1 - p.offerPrice / p.price) * 100)}%</span>}
      <div className="relative grid h-56 place-items-center" style={{ background: `radial-gradient(circle at 50% 60%, ${p.accent}33, transparent 70%)` }}>
        <PackageArt product={p} className={`h-48 transition duration-500 group-hover:-rotate-3 group-hover:scale-105 ${p.inStock ? "" : "grayscale-[60%]"}`} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs uppercase tracking-widest text-earth-soft">{getCategory(p.category).name}</span>
          <StockBadge inStock={p.inStock} />
        </div>
        <h3 className="font-display text-xl font-bold">{p.name}</h3>
        <p className="text-sm text-earth-soft">{p.weights.join(" · ")}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <Price p={p} />
          <Link href={`/product/${p.slug}`} className="rounded-full bg-earth px-4 py-2 text-sm font-semibold text-cream transition hover:bg-chilli">
            View Product<span className="absolute inset-0" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items, empty = "No products found." }: { items: Product[]; empty?: string }) {
  if (!items.length) return <p className="py-16 text-center text-earth-soft">{empty}</p>;
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>;
}
