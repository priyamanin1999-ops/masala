import PageHeader from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { available } from "@/data/products";

export const metadata = { title: "Available Now" };
export default function Page() {
  const items = available();
  return (
    <>
      <PageHeader eyebrow="In stock" title="Available Now" text={`${items.length} products ready to ship today. Out-of-stock items are hidden on this page only.`} accent="#4F6B2E" />
      <div className="mx-auto max-w-7xl px-4 py-12"><ProductGrid items={items} /></div>
    </>
  );
}
