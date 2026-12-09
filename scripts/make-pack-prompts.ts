// Generates docs/sriyasa-packaging-prompts.md from src/data/products.ts.
// Run: node scripts/make-pack-prompts.ts
import { writeFileSync } from "node:fs";
import { BRAND, TAGLINE, categories, products, type CategoryId, type Product } from "../src/data/products.ts";

// Every pack uses ONE design: the SRIYASA front panel (orange top, photo bottom).
const ORANGE = "#FFA12B", MAROON = "#3B0A06", CREAM = "#FDE892";

const STYLE = `Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.`;

const RULES = `Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.`;

const NEGATIVE = `3D pouch mockup, perspective, shadows, flat vector photo, cartoon, collage of unrelated products, misspelled text, gibberish text, extra logos, watermark, nutrition table, hands, people, different layout`;

const TAG: Record<CategoryId, string> = {
  "pure-spices": "PURE GROUND SPICE FOR EVERYDAY COOKING.",
  blended: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING.",
  "ready-mixes": "JUST ADD WATER FOR HOME-STYLE TASTE, FAST.",
  combos: "A CURATED KITCHEN BUNDLE FOR EVERY MEAL.",
  "veg-masala": "MADE FOR WHOLESOME VEGETARIAN COOKING.",
};

function top(p: Product): string {
  return `Top 43% of the panel: solid warm orange (${ORANGE}) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (${MAROON}) scalloped lantern-shaped tab holding a pale cream-yellow (${CREAM}) circle with two green leaves and the brand wordmark "${BRAND}" in a bold curved serif. Top-left: the weight "${p.weights[0].toUpperCase()}" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "${p.name.toUpperCase()}" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (${MAROON}), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "${TAG[p.category]}" Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.`;
}

function bottom(p: Product): string {
  if (p.category === "combos")
    return `Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing ${p.photo}, as steel bowls of ground spices arranged in a neat group with a few whole spices scattered around. Rich colour, soft natural light, sharp focus, no text.`;
  return `Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing ${p.photo}. Use ${p.colourName} as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.`;
}

function prompt(p: Product): string {
  return `${STYLE}

${top(p)}

${bottom(p)}

${RULES}`;
}

let md = `# ${BRAND} packaging image prompts

One prompt per product (${products.length} total), generated from \`src/data/products.ts\`.
Use with any text-to-image tool (Midjourney, DALL·E / ChatGPT, Adobe Firefly, Ideogram, etc.).

**Workflow**
1. Paste a prompt into your image tool (add \`--ar 9:16\` in Midjourney). Add the negative prompt where supported.
2. Check the spelling of the brand and product name. Image models often garble text; regenerate or fix the text in an editor.
3. Save the result as \`public/packs/<file name>\` (\`.webp\`, \`.png\` or \`.jpg\`). The website picks it up automatically; no code changes needed.

**Negative prompt (all products):** ${NEGATIVE}

Upload one of the finished pouches (for example \`public/packs/chilli-powder.png\`) as the style/image reference (Midjourney \`--sref\`, or "use this image as the brand reference" in ChatGPT) so the top half stays identical across all ${products.length} products.

`;
for (const c of categories) {
  md += `\n## ${c.name}\n`;
  products.filter((p) => p.category === c.id).forEach((p, i) => {
    md += `\n### ${i + 1}. ${BRAND} ${p.name}\nSave as: \`public/packs/${p.slug}.png\`\n\n\`\`\`text\n${prompt(p)}\n\`\`\`\n`;
  });
}
writeFileSync(new URL("../docs/sriyasa-packaging-prompts.md", import.meta.url), md);
console.log(`Wrote ${products.length} prompts`);
