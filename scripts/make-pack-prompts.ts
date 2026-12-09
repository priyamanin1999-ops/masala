// Generates docs/sriyasa-packaging-prompts.md from src/data/products.ts.
// Run: node scripts/make-pack-prompts.ts
import { writeFileSync } from "node:fs";
import { BRAND, TAGLINE, categories, products, type CategoryId, type Product } from "../src/data/products.ts";

// Same category identity as the website placeholders (src/lib/packSvg.ts PACK_THEME).
const CAT: Record<CategoryId, { pouch: string; text: string; trim: string; label: string }> = {
  "pure-spices": { pouch: "rich turmeric gold (#E0A526) fading to deep amber", text: "dark espresso-brown", trim: "chilli red (#B3261E)", label: "PURE SPICE" },
  blended: { pouch: "deep chilli red (#B3261E) fading to maroon", text: "warm cream", trim: "turmeric gold (#E0A526)", label: "MASALA BLEND" },
  "ready-mixes": { pouch: "warm cream (#F2E7D0) fading to sand beige", text: "dark espresso-brown", trim: "chilli red (#B3261E)", label: "READY MIX" },
  combos: { pouch: "dark earth brown (#3E2516)", text: "warm cream", trim: "turmeric gold (#E0A526)", label: "COMBO PACK" },
  "veg-masala": { pouch: "natural leaf green (#4F6B2E) fading to forest green", text: "warm cream", trim: "turmeric gold (#E0A526)", label: "VEG MASALA" },
};

const STYLE = `Professional e-commerce product photograph, square 1:1. A single realistic matte stand-up zipper pouch, front-facing, centred, on a seamless white-to-light-cream studio background with soft natural shadow and subtle reflection. Premium modern Indian spice brand packaging, high-end supermarket quality, crisp printing details (visible zipper, tear notch, matte finish, gentle pouch curvature), realistic studio lighting and depth, sharp focus, photorealistic.`;


const RULES = `Spell all text exactly as given. No certification marks, FSSAI numbers, nutrition tables, barcodes or claims such as organic, natural, preservative-free. No other brand names or logos.`;

const NEGATIVE = `flat 2D illustration, vector art, cartoon, collage, multiple unrelated products, misspelled text, gibberish text, extra logos, watermark, certification badges, nutrition table, cluttered background, hands, people`;

function prompt(p: Product): string {
  if (p.category === "combos") {
    return `Professional e-commerce product photograph, square 1:1. A premium ${BRAND} gift-box style combo pack in ${p.colourName}, with the lid labelled "${BRAND} ${p.name.toUpperCase()}" and the tagline "${TAGLINE}". Arranged in and in front of the box: ${p.photo}, each a realistic matte stand-up zipper pouch in the ${BRAND} style: logo top-left, a category pill label, the product name in large bold capitals, and a round plate with a food photograph in the lower right. Seamless white-to-light-cream studio background, soft shadows, realistic lighting and depth, photorealistic. ${RULES}`;
  }
  const c = CAT[p.category];
  return `${STYLE}

Pouch design (same layout for every ${BRAND} product): pouch colour ${c.pouch} with a subtle traditional kolam dot pattern in the top-right corner and a curved ${c.trim} band along the bottom edge. Top-left: a round ${c.trim} emblem with a cream spice-leaf symbol, next to the brand wordmark "${BRAND}" in a bold, spaced modern sans-serif, with the tagline "${TAGLINE}" in small text beneath it. Below the logo, a small rounded ${c.trim} pill label reading "${c.label}". Then the product name "${p.name.toUpperCase()}" in very large, bold, modern sans-serif capitals in ${c.text}, left-aligned, with a short ${c.trim} underline. Below the name, two small line-icon badges and the text "NET WT ${p.weights[0].toUpperCase()}". Lower-right of the front: a large, appetising, realistic top-down food photograph of ${p.photo}, served on a round cream ceramic plate that slightly overlaps the pouch edge, with a few fresh curry or mint leaves. Use ${p.colourName} as a small accent colour (e.g. the underline or plate rim detail) so each product feels distinct.

${RULES}`;
}

let md = `# ${BRAND} packaging image prompts

One prompt per product (${products.length} total), generated from \`src/data/products.ts\`.
Use with any text-to-image tool (Midjourney, DALL·E / ChatGPT, Adobe Firefly, Ideogram, etc.).

**Workflow**
1. Paste a prompt into your image tool (add \`--ar 1:1\` in Midjourney). Add the negative prompt where supported.
2. Check the spelling of the brand and product name. Image models often garble text; regenerate or fix the text in an editor.
3. Save the result as \`public/packs/<file name>\` (\`.webp\`, \`.png\` or \`.jpg\`). The website picks it up automatically; no code changes needed.

**Negative prompt (all products):** ${NEGATIVE}

To keep the logo identical across all 40 images, create the first pouch, then use it as a style/image reference (e.g. Midjourney \`--sref\`/\`--cref\`, or "use this image as the brand reference" in ChatGPT) for the rest.

`;
for (const c of categories) {
  md += `\n## ${c.name}\n`;
  products.filter((p) => p.category === c.id).forEach((p, i) => {
    md += `\n### ${i + 1}. ${BRAND} ${p.name}\nSave as: \`public/packs/${p.slug}.png\`\n\n\`\`\`text\n${prompt(p)}\n\`\`\`\n`;
  });
}
writeFileSync(new URL("../docs/sriyasa-packaging-prompts.md", import.meta.url), md);
console.log(`Wrote ${products.length} prompts`);
