import Image from "next/image";
import type { Product } from "@/data/products";
import { packPhoto, packSvg } from "@/lib/packSvg";

export default function PackageArt({ product, className = "" }: { product: Product; className?: string }) {
  const photo = packPhoto(product);
  if (photo)
    return <Image src={photo} alt={product.name} width={572} height={1000} className={`object-contain ${className}`} />;
  return <span role="img" aria-label={`${product.name} pack`} className={`inline-block aspect-[3/4] [&>svg]:h-full [&>svg]:w-full ${className}`} dangerouslySetInnerHTML={{ __html: packSvg(product) }} />;
}
