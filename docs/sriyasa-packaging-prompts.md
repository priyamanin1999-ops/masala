# SRIYASA packaging image prompts

One prompt per product (40 total), generated from `src/data/products.ts`.
Use with any text-to-image tool (Midjourney, DALL·E / ChatGPT, Adobe Firefly, Ideogram, etc.).

**Workflow**
1. Paste a prompt into your image tool (add `--ar 9:16` in Midjourney). Add the negative prompt where supported.
2. Check the spelling of the brand and product name. Image models often garble text; regenerate or fix the text in an editor.
3. Save the result as `public/packs/<file name>` (`.webp`, `.png` or `.jpg`). The website picks it up automatically; no code changes needed.

**Negative prompt (all products):** 3D pouch mockup, perspective, shadows, flat vector photo, cartoon, collage of unrelated products, misspelled text, gibberish text, extra logos, watermark, nutrition table, hands, people, different layout

Upload one of the finished pouches (for example `public/packs/chilli-powder.png`) as the style/image reference (Midjourney `--sref`, or "use this image as the brand reference" in ChatGPT) so the top half stays identical across all 40 products.


## Pure Spices

### 1. SRIYASA Turmeric Powder
Save as: `public/packs/turmeric-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "TURMERIC POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a mound of bright yellow turmeric powder in a brass bowl beside fresh turmeric roots. Use golden turmeric yellow as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 2. SRIYASA Chilli Powder
Save as: `public/packs/chilli-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "CHILLI POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing vivid red chilli powder in a clay bowl with whole dried red chillies around it. Use deep chilli red as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 3. SRIYASA Coriander Powder
Save as: `public/packs/coriander-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "CORIANDER POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing coriander powder in a wooden bowl with whole coriander seeds and fresh coriander leaves. Use fresh leaf green as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 4. SRIYASA Cumin Powder
Save as: `public/packs/cumin-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "CUMIN POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing cumin powder in a small bowl with a scatter of whole cumin seeds. Use warm cumin brown as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 5. SRIYASA Pepper Powder
Save as: `public/packs/pepper-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "PEPPER POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing freshly ground black pepper in a bowl with whole black peppercorns. Use charcoal black with gold accents as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 6. SRIYASA Fennel Powder
Save as: `public/packs/fennel-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "FENNEL POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing pale green fennel powder in a bowl with whole fennel seeds. Use soft sage green as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 7. SRIYASA Fenugreek Powder
Save as: `public/packs/fenugreek-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "FENUGREEK POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing fenugreek powder in a bowl with whole golden fenugreek seeds. Use mustard ochre as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 8. SRIYASA Dry Ginger Powder
Save as: `public/packs/dry-ginger-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "DRY GINGER POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing dry ginger powder in a bowl beside pieces of dried ginger root. Use sandy ginger beige as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 9. SRIYASA Garlic Powder
Save as: `public/packs/garlic-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "GARLIC POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "PURE GROUND SPICE FOR EVERYDAY COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing garlic powder in a bowl beside whole garlic bulbs and peeled cloves. Use pearl white with lavender accents as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

## Blended

### 1. SRIYASA Garam Masala
Save as: `public/packs/garam-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "GARAM MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing garam masala powder with whole cinnamon, cardamom, cloves and star anise around it. Use rich cinnamon brown as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 2. SRIYASA Chicken Masala
Save as: `public/packs/chicken-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "CHICKEN MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of rich South Indian chicken curry garnished with curry leaves. Use spicy tomato red as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 3. SRIYASA Mutton Masala
Save as: `public/packs/mutton-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "MUTTON MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of dark, thick mutton curry with tender meat pieces. Use deep maroon as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 4. SRIYASA Fish Masala
Save as: `public/packs/fish-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "FISH MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a clay pot of tangy red fish curry with fish pieces. Use ocean teal as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 5. SRIYASA Sambar Powder
Save as: `public/packs/sambar-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "SAMBAR POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of sambar with drumsticks and vegetables, served with idli. Use warm saffron orange as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 6. SRIYASA Rasam Powder
Save as: `public/packs/rasam-powder.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "RASAM POWDER" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a steaming bowl of clear tomato rasam with curry leaves and coriander. Use terracotta as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 7. SRIYASA Curry Masala
Save as: `public/packs/curry-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "CURRY MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of mixed vegetable curry in a thick spiced gravy. Use sienna brown as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 8. SRIYASA Biryani Masala
Save as: `public/packs/biryani-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "BIRYANI MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a plate of fragrant biryani with long-grain rice, fried onions and mint. Use royal dark brown with gold as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 9. SRIYASA Pepper Masala
Save as: `public/packs/pepper-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "PEPPER MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "HAND-GROUND BLENDS FOR SLOW, HONEST COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a pan of dry pepper chicken roast coated in black pepper masala with curry leaves. Use smoky black-brown as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

## Ready Mixes

### 1. SRIYASA Idli Podi
Save as: `public/packs/idli-podi.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "100G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "IDLI PODI" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing soft white idlis with a mound of coarse idli podi and a little sesame oil. Use rust red as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 2. SRIYASA Dosa Mix
Save as: `public/packs/dosa-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "DOSA MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a crisp golden dosa with coconut chutney and sambar. Use crisp golden yellow as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 3. SRIYASA Rava Laddu Mix
Save as: `public/packs/rava-laddu-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "RAVA LADDU MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a plate of golden rava laddus studded with cashews and raisins. Use festive marigold as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 4. SRIYASA Gulab Jamun Mix
Save as: `public/packs/gulab-jamun-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "GULAB JAMUN MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing glossy gulab jamuns soaked in sugar syrup in a serving bowl. Use dark rose-brown with pink accents as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 5. SRIYASA Bajji Mix
Save as: `public/packs/bajji-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "BAJJI MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a plate of crisp golden bajjis made with banana and chilli slices. Use bright tangerine as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 6. SRIYASA Pakoda Mix
Save as: `public/packs/pakoda-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "PAKODA MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a heap of crunchy onion pakodas with curry leaves. Use amber orange as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 7. SRIYASA Adai Mix
Save as: `public/packs/adai-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "ADAI MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a thick golden adai with avial and jaggery on the side. Use toasted lentil brown as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 8. SRIYASA Pongal Mix
Save as: `public/packs/pongal-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "PONGAL MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of creamy ven pongal topped with ghee, pepper, cashews and curry leaves. Use creamy ghee yellow as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 9. SRIYASA Appam Mix
Save as: `public/packs/appam-mix.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "200G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "APPAM MIX" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "JUST ADD WATER FOR HOME-STYLE TASTE, FAST." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing lacy, soft-centred appams with a bowl of vegetable stew. Use soft coconut mint as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

## Combos

### 1. SRIYASA Daily Cooking Combo
Save as: `public/packs/daily-cooking-combo.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "COMBO PACK" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "DAILY COOKING COMBO" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "A CURATED KITCHEN BUNDLE FOR EVERY MEAL." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing SRIYASA Turmeric Powder, Chilli Powder, Coriander Powder and Sambar Powder pouches, as steel bowls of ground spices arranged in a neat group with a few whole spices scattered around. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 2. SRIYASA Traditional Masala Combo
Save as: `public/packs/traditional-masala-combo.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "COMBO PACK" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "TRADITIONAL MASALA COMBO" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "A CURATED KITCHEN BUNDLE FOR EVERY MEAL." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing SRIYASA Garam Masala, Curry Masala, Rasam Powder and Sambar Powder pouches, as steel bowls of ground spices arranged in a neat group with a few whole spices scattered around. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 3. SRIYASA Non-Veg Masala Combo
Save as: `public/packs/non-veg-masala-combo.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "COMBO PACK" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "NON-VEG MASALA COMBO" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "A CURATED KITCHEN BUNDLE FOR EVERY MEAL." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing SRIYASA Chicken Masala, Mutton Masala, Fish Masala and Pepper Masala pouches, as steel bowls of ground spices arranged in a neat group with a few whole spices scattered around. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 4. SRIYASA South Indian Masala Combo
Save as: `public/packs/south-indian-masala-combo.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "COMBO PACK" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "SOUTH INDIAN MASALA COMBO" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "A CURATED KITCHEN BUNDLE FOR EVERY MEAL." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing SRIYASA Sambar Powder, Rasam Powder, Idli Podi and Curry Masala pouches, as steel bowls of ground spices arranged in a neat group with a few whole spices scattered around. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 5. SRIYASA Festival Special Combo
Save as: `public/packs/festival-special-combo.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "COMBO PACK" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "FESTIVAL SPECIAL COMBO" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "A CURATED KITCHEN BUNDLE FOR EVERY MEAL." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing SRIYASA Biryani Masala, Gulab Jamun Mix, Rava Laddu Mix and Garam Masala pouches, as steel bowls of ground spices arranged in a neat group with a few whole spices scattered around. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

## Veg Masala

### 1. SRIYASA Vegetable Masala
Save as: `public/packs/vegetable-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "VEGETABLE MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of mixed vegetable curry with carrots, beans, peas and potatoes. Use garden green as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 2. SRIYASA Paneer Masala
Save as: `public/packs/paneer-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "PANEER MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of paneer butter masala with paneer cubes in a creamy orange gravy. Use creamy tomato orange as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 3. SRIYASA Mushroom Masala
Save as: `public/packs/mushroom-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "MUSHROOM MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of mushroom masala with sliced button mushrooms in a spiced gravy. Use earthy mushroom taupe as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 4. SRIYASA Kurma Masala
Save as: `public/packs/kurma-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "KURMA MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of creamy white vegetable kurma with coconut. Use coconut cream and olive as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 5. SRIYASA Chana Masala
Save as: `public/packs/chana-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "CHANA MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of chana masala with chickpeas in a dark spiced gravy, garnished with onion and coriander. Use chickpea bronze as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 6. SRIYASA Pav Bhaji Masala
Save as: `public/packs/pav-bhaji-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "PAV BHAJI MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a plate of pav bhaji with buttered pav, chopped onion and lemon. Use street-food red and butter yellow as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 7. SRIYASA Aloo Masala
Save as: `public/packs/aloo-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "ALOO MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a bowl of dry aloo masala with potato cubes, curry leaves and mustard seeds. Use potato gold as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```

### 8. SRIYASA Veg Biryani Masala
Save as: `public/packs/veg-biryani-masala.png`

```text
Flat front-panel artwork for a stand-up spice pouch, portrait 9:16 (about 1143 x 2000 px), print-ready, no mockup, no background, no shadows, no 3D pouch.

Top 43% of the panel: solid warm orange (#FFA12B) with a very faint, lighter line-art pattern of Indian paisley and leaf motifs. At the top centre, hanging from the top edge, a dark maroon (#3B0A06) scalloped lantern-shaped tab holding a pale cream-yellow (#FDE892) circle with two green leaves and the brand wordmark "SRIYASA" in a bold curved serif. Top-left: the weight "50G" in small bold dark maroon sans-serif. Top-right: a gold embossed ribbon seal reading "PREMIUM / QUALITY / BEST CHOICE". Centre: the product name "VEG BIRYANI MASALA" in very large, bold, high-contrast serif capitals (Playfair Display style) in dark maroon (#3B0A06), on two lines if needed, centred. Under it, one line of small uppercase sans-serif tagline in maroon: "MADE FOR WHOLESOME VEGETARIAN COOKING." Below that, three round rubber-stamp style badges in maroon, side by side: "100% ORGANIC" with a small leaf sprig, "NO PRESERVATIVE", and "NO ARTIFICIAL COLOURS" with a diagonal strike-through.

Bottom 57% of the panel: a full-bleed, appetising, realistic top-down food photograph on a warm golden-orange textured surface, showing a plate of vegetable biryani with carrots, beans, peas, fried onions and mint. Use deep green with gold as the dominant colour of the subject. Rich colour, soft natural light, sharp focus, no text.

Spell all text exactly as given. Keep every element in the same position and size on every product, so only the product name, weight and photograph change. No FSSAI numbers, nutrition tables, barcodes or other brand names.
```
