import Link from "next/link";
import { notFound } from "next/navigation";
import PackageArt from "@/components/PackageArt";
import { Price, ProductGrid, StockBadge } from "@/components/ProductCard";
import { byCategory, getCategory, getProduct, products } from "@/data/products";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/product/[slug]">) {
  const p = getProduct((await params).slug);
  return { title: p?.name ?? "Product", description: p?.description };
}

export default async function Page({ params }: PageProps<"/product/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const c = getCategory(p.category);
  const related = byCategory(p.category).filter((x) => x.slug !== p.slug).slice(0, 4);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <nav className="mb-6 text-sm text-earth-soft"><Link href="/">Home</Link> / <Link href={c.href}>{c.name}</Link> / <span className="text-earth">{p.name}</span></nav>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="grid place-items-center rounded-[2rem] p-10" style={{ background: `radial-gradient(circle at 50% 55%, ${p.accent}55, ${p.accent}10 70%)` }}>
          <PackageArt product={p} className="rise w-64 drop-shadow-2xl md:w-80" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.3em] text-chilli">{c.name}</p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{p.name}</h1>
          <div className="mt-4 flex items-center gap-4"><Price p={p} /><StockBadge inStock={p.inStock} /></div>
          <p className="mt-6 leading-relaxed text-earth-soft">{p.description}</p>
          <h2 className="mt-8 font-semibold">Available weights</h2>
          <div className="mt-2 flex gap-2">{p.weights.map((w) => <span key={w} className="rounded-full border border-earth/20 px-4 py-1.5 text-sm">{w}</span>)}</div>
          <h2 className="mt-8 font-semibold">Ingredients</h2>
          <ul className="mt-2 flex flex-wrap gap-2">{p.ingredients.map((i) => <li key={i} className="rounded-full bg-white/70 px-3 py-1 text-sm">{i}</li>)}</ul>
          <h2 className="mt-8 font-semibold">How to use</h2>
          <p className="mt-2 text-earth-soft">{p.usage}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-earth px-6 py-3 font-semibold text-cream hover:bg-chilli">{p.inStock ? "Enquire / Order" : "Notify me when available"}</Link>
            <Link href={c.href} className="rounded-full border-2 border-earth px-6 py-3 font-semibold hover:bg-earth hover:text-cream">More {c.name}</Link>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 font-display text-3xl font-bold">You may also like</h2>
          <ProductGrid items={related} />
        </section>
      )}
    </div>
  );
}
