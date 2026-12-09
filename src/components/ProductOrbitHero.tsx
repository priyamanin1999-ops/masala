"use client";
import { useRouter } from "next/navigation";
import DishOrbitCarousel, { type Dish } from "@/components/ui/dish-orbit-carousel";

export type HeroProduct = {
  slug: string; name: string; categoryName: string; categoryHref: string; description: string;
  ingredients: string[]; weights: string[]; inStock: boolean; accent: string; image: string; pack: string;
};

/** Maps catalogue products onto the DishOrbitCarousel's dish fields. */
export default function ProductOrbitHero({ items }: { items: HeroProduct[] }) {
  const router = useRouter();
  const dishes: Dish[] = items.map((p) => {
    const words = p.name.split(" ");
    const subtitle = words.length > 1 ? words.pop()! : p.name;
    return {
      title: words.length && subtitle !== p.name ? words.join(" ") : p.categoryName,
      subtitle,
      image: p.image,
      packet: p.pack,
      alt: `${p.name} pack`,
      eyebrow: p.categoryName,
      label: p.name,
      badge: p.weights[0],
      chef: p.inStock ? "In Stock" : "Out of Stock",
      kitchen: `Packs: ${p.weights.join(" · ")}`,
      description: p.description,
      ingredients: p.ingredients,
      accent: p.accent,
    };
  });
  return (
    <DishOrbitCarousel
      dishes={dishes}
      loop={false} /* never trap the page scroll: after the last product the page continues */
      height="calc(100svh - var(--header-h))"
      showTopBar={false}
      cardLabel="Featured products"
      playLabel="View product"
      orderLabel="Explore category"
      onImageClick={(_, i) => router.push(`/product/${items[i].slug}`)}
      onPlay={(_, i) => router.push(`/product/${items[i].slug}`)}
      onOrder={(_, i) => router.push(items[i].categoryHref)}
    />
  );
}
