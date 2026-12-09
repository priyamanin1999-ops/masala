import Link from "next/link";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { categories, products } from "@/data/products";

export const metadata = { title: "All Categories" };

export default function Page(props: PageProps<"/categories">) {
  return <Suspense fallback={<div className="min-h-screen" />}><Catalogue {...props} /></Suspense>;
}

async function Catalogue({ searchParams }: PageProps<"/categories">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.toLowerCase() : "";
  const items = query
    ? products.filter((p) => [p.name, p.description, ...p.ingredients].join(" ").toLowerCase().includes(query))
    : products;
  return (
    <>
      <PageHeader eyebrow="Catalogue" title={query ? `Results for “${q}”` : "All Products"} text="Every product we make, in one place. Out-of-stock items stay listed so you know what's coming back." />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link key={c.id} href={c.href} className="rounded-full border border-earth/15 bg-white/60 px-4 py-2 text-sm font-medium hover:border-turmeric">{c.name}</Link>
          ))}
        </div>
        {categories.map((c) => {
          const list = items.filter((p) => p.category === c.id);
          if (!list.length) return null;
          return (
            <section key={c.id} className="mb-14">
              <div className="mb-5 flex items-end justify-between">
                <h2 className="font-display text-3xl font-bold">{c.name}</h2>
                <Link href={c.href} className="text-sm font-semibold text-chilli">View all →</Link>
              </div>
              <ProductGrid items={list} />
            </section>
          );
        })}
        {!items.length && <ProductGrid items={[]} empty="No products match your search." />}
      </div>
    </>
  );
}
