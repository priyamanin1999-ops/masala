import "server-only";
import fs from "node:fs";
import path from "node:path";
import { BRAND, type Product } from "@/data/products";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const SANS = "'Outfit','Helvetica Neue',Arial,sans-serif";

/** Split the product name into at most 3 lines of ~11 characters. */
function lines(name: string): string[] {
  const out: string[] = [];
  for (const w of name.split(" ")) {
    const last = out[out.length - 1];
    if (last && (last + " " + w).length <= 11) out[out.length - 1] = last + " " + w;
    else out.push(w);
  }
  return out.slice(0, 3);
}

/**
 * Stand-in stand-up pouch (SVG) until real pack photos are added: a pouch in the
 * product's colour with a cream label panel carrying the brand, product name and weight.
 */
export function packSvg(p: Product): string {
  const id = p.slug;
  const name = lines(p.name);
  const longest = Math.max(...name.map((l) => l.length));
  const size = longest > 9 ? 22 : 28;
  const top = 196 - ((name.length - 1) * (size + 2)) / 2;
  const ridges = Array.from({ length: 22 }, (_, i) => `<line x1="${48 + i * 10}" y1="44" x2="${48 + i * 10}" y2="62" stroke="#fff" stroke-opacity=".25"/>`).join("");
  const title = name
    .map((w, i) => `<text x="150" y="${top + i * (size + 2)}" text-anchor="middle" font-size="${size}" font-weight="700" fill="#3E2516" font-family="${SANS}">${esc(w)}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
<defs>
<linearGradient id="g-${id}" x1="0" x2="1"><stop offset="0" stop-color="${p.accent}"/><stop offset=".55" stop-color="${p.accent}" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
<linearGradient id="s-${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs>
<ellipse cx="150" cy="388" rx="110" ry="10" fill="#000" opacity=".18"/>
<path d="M40 40 Q150 20 260 40 L272 370 Q150 388 28 370 Z" fill="url(#g-${id})"/>
<path d="M40 40 Q150 20 260 40 L262 70 Q150 52 38 70 Z" fill="#000" opacity=".18"/>
${ridges}
<rect x="58" y="100" width="184" height="190" rx="14" fill="#FBF5E9"/>
<rect x="66" y="108" width="168" height="174" rx="10" fill="none" stroke="${p.accent}" stroke-width="2" stroke-dasharray="4 4"/>
<text x="150" y="140" text-anchor="middle" font-size="13" font-weight="600" letter-spacing="4" fill="#7A5A44" font-family="${SANS}">${esc(BRAND)}</text>
${title}
<circle cx="150" cy="320" r="18" fill="#FBF5E9" opacity=".9"/>
<text x="150" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#3E2516" font-family="${SANS}">${esc(p.weights[0])}</text>
<path d="M40 40 Q150 20 260 40 L272 370 Q150 388 28 370 Z" fill="url(#s-${id})"/>
</svg>`;
}

/** Real pack photo dropped into /public/packs/<slug>.(webp|png|jpg), if any. */
export function packPhoto(p: Product): string | undefined {
  if (p.image) return p.image;
  for (const ext of ["webp", "png", "jpg", "jpeg"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "packs", `${p.slug}.${ext}`))) return `/packs/${p.slug}.${ext}`;
  }
}

/** URL usable in <img src>: the real photo if present, otherwise the generated placeholder pack. */
export const packImage = (p: Product) => packPhoto(p) ?? `/pack-art/${p.slug}?v=${version(packSvg(p))}`;

/** Short content hash: the URL changes whenever the design changes, so browsers never show a stale pack. */
function version(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
