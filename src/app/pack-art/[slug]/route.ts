import { getProduct, products } from "@/data/products";
import { packSvg } from "@/lib/packSvg";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function GET(_req: Request, ctx: RouteContext<"/pack-art/[slug]">) {
  const p = getProduct((await ctx.params).slug);
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(packSvg(p), { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
}
