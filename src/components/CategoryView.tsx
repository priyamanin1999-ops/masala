import { byCategory, getCategory, type CategoryId } from "@/data/products";
import PageHeader from "./PageHeader";
import { ProductGrid } from "./ProductCard";

export default function CategoryView({ id }: { id: CategoryId }) {
  const c = getCategory(id);
  const items = byCategory(id);
  const inStock = items.filter((p) => p.inStock).length;
  return (
    <>
      <PageHeader eyebrow="Category" title={c.name} text={`${c.blurb}. ${inStock} of ${items.length} products currently in stock.`} accent={c.accent} />
      <div className="mx-auto max-w-7xl px-4 py-12"><ProductGrid items={items} /></div>
    </>
  );
}
