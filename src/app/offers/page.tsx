import PageHeader from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { offers } from "@/data/products";

export const metadata = { title: "Offer Zone" };
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Offer Zone" title="Spice up your savings" text="Limited-time prices on favourites and value combo packs." accent="#B3261E" />
      <div className="mx-auto max-w-7xl px-4 py-12"><ProductGrid items={offers()} empty="No offers right now — check back soon." /></div>
    </>
  );
}
