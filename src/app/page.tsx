import Image from "next/image";
import Link from "next/link";
import ContactBlock from "@/components/ContactBlock";
import ProductOrbitHero from "@/components/ProductOrbitHero";
import { packImage } from "@/lib/packSvg";
import PackageArt from "@/components/PackageArt";
import { ProductGrid } from "@/components/ProductCard";
import { available, byCategory, categories, getCategory, getProduct, heroSlugs, offers, popular } from "@/data/products";

const Heading = ({ eyebrow, title, href }: { eyebrow: string; title: string; href?: string }) => (
  <div className="mb-8 flex items-end justify-between gap-4">
    <div>
      <p className="text-xs font-semibold uppercase tracking-[.3em] text-chilli">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">{title}</h2>
    </div>
    {href && <Link href={href} className="shrink-0 text-sm font-semibold text-chilli hover:underline">View all →</Link>}
  </div>
);

// Hero carousel only: bowl-only art for these products (public/hero/<slug>-bowl.svg).
const heroBowls = new Set(["turmeric-powder", "chilli-powder", "coriander-powder", "sambar-powder", "biryani-masala", "rasam-powder", "idli-podi"]);

export default function Home() {
  const hero = heroSlugs.map(getProduct).filter((p) => p !== undefined).map((p) => ({
    slug: p.slug, name: p.name, categoryName: getCategory(p.category).name, categoryHref: getCategory(p.category).href,
    description: p.description, ingredients: p.ingredients, weights: p.weights, inStock: p.inStock, accent: p.accent, image: heroBowls.has(p.slug) ? `/hero/${p.slug}-bowl.svg` : packImage(p), pack: packImage(p),
  }));
  return (
    <>
      <ProductOrbitHero items={hero} />

      <section className="mx-auto max-w-7xl px-4 py-20">
        <Heading eyebrow="Shop by" title="Explore Categories" href="/categories" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {categories.map((c) => {
            const first = byCategory(c.id)[0];
            return (
              <Link key={c.id} href={c.href} className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl p-5 text-cream"
                style={{ background: `linear-gradient(160deg, ${c.accent}, #3E2516)` }}>
                {first && <PackageArt product={first} className="absolute -right-6 -top-2 w-32 rotate-12 opacity-90 transition duration-500 group-hover:rotate-0 group-hover:scale-110 md:w-36" />}
                <p className="relative font-display text-2xl font-bold leading-tight">{c.name}</p>
                <p className="relative mt-1 text-xs opacity-80">{c.blurb}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-cream-dark/60 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Heading eyebrow="In stock today" title="Available Products" href="/available" />
          <ProductGrid items={available().slice(0, 4)} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <Heading eyebrow="Kitchen favourites" title="Popular Products" href="/categories" />
        <ProductGrid items={popular().slice(0, 4)} />
      </section>

      <section className="relative overflow-hidden bg-chilli py-20 text-cream">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-turmeric/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.3em] text-turmeric">Offer Zone</p>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">Up to 20% off combos</h2>
            </div>
            <Link href="/offers" className="rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-chilli">See all offers</Link>
          </div>
          <div className="text-earth"><ProductGrid items={offers().slice(0, 4)} /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 md:grid-cols-2">
        <div className="relative aspect-square">
          <div className="spin-slow absolute inset-0 rounded-full border-2 border-dashed border-turmeric/50" />
          <div className="absolute inset-10 overflow-hidden rounded-full shadow-xl">
            <Image src="/story-spices.jpg" alt="Wooden bowls of turmeric, chilli, coriander and pepper with a granite mortar" fill sizes="(min-width:768px) 40vw, 90vw" className="object-cover" />
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.3em] text-chilli">Our story</p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">Made for South Indian kitchens</h2>
          <p className="mt-6 leading-relaxed text-earth-soft">
            SRIYASA brings together the spices and masalas of South Indian home kitchens — from everyday turmeric and chilli to sambar, rasam and festive biryani blends — so every dish tastes the way you remember it.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[["40", "Products"], ["5", "Categories"], ["1", "Promise: taste"]].map(([a, b]) => (
              <div key={b} className="rounded-2xl bg-white/70 p-4"><p className="font-display text-2xl font-bold text-chilli">{a}</p><p className="text-xs text-earth-soft">{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-dark/60 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Heading eyebrow="Get in touch" title="Contact Us" />
          <ContactBlock />
        </div>
      </section>
    </>
  );
}
