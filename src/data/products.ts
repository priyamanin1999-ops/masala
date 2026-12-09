// Single source of truth for the catalogue.
// Prices, weights and stock flags are placeholders: replace them with real values.
export type CategoryId = "pure-spices" | "blended" | "ready-mixes" | "combos" | "veg-masala";

export type Product = {
  slug: string;
  name: string; // without the brand, e.g. "Turmeric Powder"
  category: CategoryId;
  description: string;
  ingredients: string[];
  weights: string[];
  price: number; // INR, smallest pack
  offerPrice?: number;
  inStock: boolean;
  popular?: boolean;
  accent: string; // pack / hero colour
  colourName: string; // used in the packaging image prompt
  photo: string; // food photograph printed on the pack (used in the image prompt)
  usage: string;
  image?: string; // set automatically when /public/packs/<slug>.(png|jpg|webp) exists
};

export const BRAND = "SRIYASA";
export const TAGLINE = "Authentic Taste in Every Spoon";

export const categories: { id: CategoryId; name: string; href: string; blurb: string; accent: string }[] = [
  { id: "pure-spices", name: "Pure Spices", href: "/pure-spices", blurb: "Single spices, finely ground", accent: "#E0A526" },
  { id: "blended", name: "Blended", href: "/blended", blurb: "Balanced masala blends for everyday cooking", accent: "#C8631E" },
  { id: "ready-mixes", name: "Ready Mixes", href: "/ready-mixes", blurb: "Home-style dishes in minutes", accent: "#D9B36E" },
  { id: "combos", name: "Combos", href: "/combos", blurb: "Curated kitchen bundles", accent: "#7A4A2A" },
  { id: "veg-masala", name: "Veg Masala", href: "/veg-masala", blurb: "Made for vegetarian kitchens", accent: "#5E7D3A" },
];

type Seed = Omit<Product, "slug" | "category" | "weights" | "price" | "inStock"> & Partial<Pick<Product, "weights" | "price" | "inStock">>;
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const make = (category: CategoryId, defaults: Pick<Product, "weights" | "price">) => (s: Seed): Product => ({
  slug: slugify(s.name), category, inStock: true, ...defaults, ...s,
});

const pure = make("pure-spices", { weights: ["100g", "250g", "500g"], price: 45 });
const blend = make("blended", { weights: ["50g", "100g", "200g"], price: 55 });
const mix = make("ready-mixes", { weights: ["200g", "500g"], price: 80 });
const combo = make("combos", { weights: ["Combo pack"], price: 299 });
const veg = make("veg-masala", { weights: ["50g", "100g"], price: 50 });

export const products: Product[] = [
  // ---- Pure Spices
  pure({ name: "Turmeric Powder", accent: "#E0A526", colourName: "golden turmeric yellow", popular: true,
    photo: "a mound of bright yellow turmeric powder in a brass bowl beside fresh turmeric roots",
    description: "Finely ground turmeric with a bright golden colour and warm, earthy aroma.",
    ingredients: ["Turmeric"], usage: "Add a pinch while tempering, to dals, curries and marinades." }),
  pure({ name: "Chilli Powder", accent: "#B3261E", colourName: "deep chilli red", popular: true, inStock: false,
    photo: "vivid red chilli powder in a clay bowl with whole dried red chillies around it",
    description: "Ground dried red chillies for colour and heat in curries, fries and pickles.",
    ingredients: ["Red Chilli"], usage: "Use in curries, fries and pickles. Adjust to taste." }),
  pure({ name: "Coriander Powder", accent: "#6B8E3A", colourName: "fresh leaf green",
    photo: "coriander powder in a wooden bowl with whole coriander seeds and fresh coriander leaves",
    description: "Citrusy, earthy coriander powder for gravies and spice bases.",
    ingredients: ["Coriander Seeds"], usage: "Add with other ground spices while sautéing onions and tomatoes." }),
  pure({ name: "Cumin Powder", accent: "#8B5A2B", colourName: "warm cumin brown",
    photo: "cumin powder in a small bowl with a scatter of whole cumin seeds",
    description: "Nutty, warm ground cumin for raitas, dals and spice rubs.",
    ingredients: ["Cumin Seeds"], usage: "Add to dals, raitas and buttermilk, or dry-roast for extra aroma." }),
  pure({ name: "Pepper Powder", accent: "#2F2A26", colourName: "charcoal black with gold accents", offerPrice: 79, price: 95, weights: ["50g", "100g"],
    photo: "freshly ground black pepper in a bowl with whole black peppercorns",
    description: "Sharp, pungent ground black pepper.",
    ingredients: ["Black Pepper"], usage: "Finish soups, rasam, eggs and stir-fries." }),
  pure({ name: "Fennel Powder", accent: "#8FAF6B", colourName: "soft sage green",
    photo: "pale green fennel powder in a bowl with whole fennel seeds",
    description: "Sweet, aromatic fennel powder for kurmas and meat dishes.",
    ingredients: ["Fennel Seeds"], usage: "Add to kurmas, meat gravies and sweets." }),
  pure({ name: "Fenugreek Powder", accent: "#C9A23A", colourName: "mustard ochre",
    photo: "fenugreek powder in a bowl with whole golden fenugreek seeds",
    description: "Slightly bitter, aromatic fenugreek powder for pickles and kuzhambu.",
    ingredients: ["Fenugreek Seeds"], usage: "Use a small pinch in pickles, kuzhambu and dosa batter." }),
  pure({ name: "Dry Ginger Powder", accent: "#C79A5B", colourName: "sandy ginger beige",
    photo: "dry ginger powder in a bowl beside pieces of dried ginger root",
    description: "Warming dry ginger powder (sukku) for tea, kashayam and sweets.",
    ingredients: ["Dry Ginger"], usage: "Add to tea, milk, kashayam or sweets." }),
  pure({ name: "Garlic Powder", accent: "#B8A99A", colourName: "pearl white with lavender accents",
    photo: "garlic powder in a bowl beside whole garlic bulbs and peeled cloves",
    description: "Savoury garlic powder for seasoning, marinades and snacks.",
    ingredients: ["Garlic"], usage: "Sprinkle into marinades, dips, fries and seasonings." }),

  // ---- Blended
  blend({ name: "Garam Masala", accent: "#7B3F1D", colourName: "rich cinnamon brown", popular: true,
    photo: "garam masala powder with whole cinnamon, cardamom, cloves and star anise around it",
    description: "Warm, aromatic finishing blend for gravies and kurmas.",
    ingredients: ["Coriander", "Cumin", "Cinnamon", "Cardamom", "Cloves", "Pepper", "Nutmeg"], usage: "Sprinkle in during the last minute of cooking." }),
  blend({ name: "Chicken Masala", accent: "#C0392B", colourName: "spicy tomato red",
    photo: "a bowl of rich South Indian chicken curry garnished with curry leaves",
    description: "A robust blend for home-style chicken curry and fry.",
    ingredients: ["Coriander", "Red Chilli", "Fennel", "Cumin", "Pepper", "Cinnamon", "Cloves", "Turmeric"], usage: "Use 2 tbsp per 500g chicken with onion–tomato base." }),
  blend({ name: "Mutton Masala", accent: "#6E1F1F", colourName: "deep maroon",
    photo: "a bowl of dark, thick mutton curry with tender meat pieces",
    description: "Bold, deeply spiced blend for slow-cooked mutton gravies.",
    ingredients: ["Coriander", "Red Chilli", "Fennel", "Pepper", "Cinnamon", "Cardamom", "Cloves", "Turmeric"], usage: "Use 2–3 tbsp per 500g mutton; simmer until tender." }),
  blend({ name: "Fish Masala", accent: "#1F6F8B", colourName: "ocean teal",
    photo: "a clay pot of tangy red fish curry with fish pieces",
    description: "Tangy, spicy blend for fish curry and fish fry.",
    ingredients: ["Red Chilli", "Coriander", "Fenugreek", "Cumin", "Pepper", "Turmeric"], usage: "Mix with tamarind for curry, or with lemon and salt to marinate for fry." }),
  blend({ name: "Sambar Powder", accent: "#D9731F", colourName: "warm saffron orange", popular: true, offerPrice: 48,
    photo: "a bowl of sambar with drumsticks and vegetables, served with idli",
    description: "Roasted lentils, chillies and coriander for tangy, aromatic sambar.",
    ingredients: ["Coriander", "Red Chilli", "Toor Dal", "Chana Dal", "Fenugreek", "Cumin", "Pepper", "Curry Leaves", "Asafoetida", "Turmeric"],
    usage: "Add 2 tsp per 4 servings to boiled dal with vegetables and tamarind. Simmer 5 minutes." }),
  blend({ name: "Rasam Powder", accent: "#B5563A", colourName: "terracotta", popular: true,
    photo: "a steaming bowl of clear tomato rasam with curry leaves and coriander",
    description: "Peppery, cumin-forward blend for comforting rasam.",
    ingredients: ["Coriander", "Pepper", "Cumin", "Red Chilli", "Toor Dal", "Curry Leaves", "Asafoetida"], usage: "Add 1½ tsp to tamarind–tomato water, boil once and temper." }),
  blend({ name: "Curry Masala", accent: "#A0522D", colourName: "sienna brown",
    photo: "a bowl of mixed vegetable curry in a thick spiced gravy",
    description: "All-purpose curry blend for everyday gravies.",
    ingredients: ["Coriander", "Red Chilli", "Cumin", "Fennel", "Pepper", "Turmeric"], usage: "Use 1–2 tbsp in any gravy." }),
  blend({ name: "Biryani Masala", accent: "#5A2E1A", colourName: "royal dark brown with gold", popular: true, inStock: false,
    photo: "a plate of fragrant biryani with long-grain rice, fried onions and mint",
    description: "Rich blend of whole spices for fragrant, layered biryani.",
    ingredients: ["Coriander", "Cinnamon", "Cardamom", "Cloves", "Star Anise", "Bay Leaf", "Mace", "Nutmeg", "Pepper", "Red Chilli"], usage: "Use 1 tbsp per 500g rice while cooking the masala base." }),
  blend({ name: "Pepper Masala", accent: "#3B3028", colourName: "smoky black-brown",
    photo: "a pan of dry pepper chicken roast coated in black pepper masala with curry leaves",
    description: "Black-pepper-forward blend for pepper fry and chettinad-style dishes.",
    ingredients: ["Black Pepper", "Coriander", "Fennel", "Cumin", "Curry Leaves", "Red Chilli"], usage: "Use 1–2 tbsp for pepper fry or roast." }),

  // ---- Ready Mixes
  mix({ name: "Idli Podi", accent: "#9C3D1F", colourName: "rust red", popular: true, weights: ["100g", "200g"], price: 60,
    photo: "soft white idlis with a mound of coarse idli podi and a little sesame oil",
    description: "Coarse lentil-and-chilli podi to enjoy with idli and dosa.",
    ingredients: ["Urad Dal", "Chana Dal", "Red Chilli", "Sesame", "Asafoetida", "Salt"], usage: "Mix with sesame oil or ghee and serve with idli or dosa." }),
  mix({ name: "Dosa Mix", accent: "#D9A441", colourName: "crisp golden yellow",
    photo: "a crisp golden dosa with coconut chutney and sambar",
    description: "Make dosas without soaking or grinding.",
    ingredients: ["Rice Flour", "Urad Dal Flour", "Salt"], usage: "Mix with water to a pouring batter, rest 15 minutes, spread on a hot tawa." }),
  mix({ name: "Rava Laddu Mix", accent: "#E8B04B", colourName: "festive marigold",
    photo: "a plate of golden rava laddus studded with cashews and raisins",
    description: "Festive rava laddus made easy.",
    ingredients: ["Semolina", "Sugar", "Cardamom", "Coconut"], usage: "Mix with warm ghee and milk, shape into laddus." }),
  mix({ name: "Gulab Jamun Mix", accent: "#7A2E2E", colourName: "dark rose-brown with pink accents", offerPrice: 85, price: 99,
    photo: "glossy gulab jamuns soaked in sugar syrup in a serving bowl",
    description: "Soft gulab jamuns from a ready mix.",
    ingredients: ["Milk Solids", "Refined Wheat Flour", "Semolina", "Raising Agent"], usage: "Knead with water, shape, fry on low heat and soak in syrup." }),
  mix({ name: "Bajji Mix", accent: "#E07B24", colourName: "bright tangerine",
    photo: "a plate of crisp golden bajjis made with banana and chilli slices",
    description: "Crisp bajjis for tea-time.",
    ingredients: ["Gram Flour", "Rice Flour", "Red Chilli", "Asafoetida", "Salt"], usage: "Mix with water, dip sliced vegetables and deep-fry." }),
  mix({ name: "Pakoda Mix", accent: "#C46A1B", colourName: "amber orange",
    photo: "a heap of crunchy onion pakodas with curry leaves",
    description: "Crunchy onion pakodas in minutes.",
    ingredients: ["Gram Flour", "Rice Flour", "Red Chilli", "Salt"], usage: "Mix with sliced onions and a little water, deep-fry in small clusters." }),
  mix({ name: "Adai Mix", accent: "#A8742F", colourName: "toasted lentil brown", inStock: false,
    photo: "a thick golden adai with avial and jaggery on the side",
    description: "Protein-rich mixed-lentil adai.",
    ingredients: ["Rice", "Toor Dal", "Chana Dal", "Urad Dal", "Red Chilli", "Curry Leaves", "Salt"], usage: "Mix with water to a thick batter, spread on a tawa and cook both sides." }),
  mix({ name: "Pongal Mix", accent: "#D4B26A", colourName: "creamy ghee yellow",
    photo: "a bowl of creamy ven pongal topped with ghee, pepper, cashews and curry leaves",
    description: "Comforting ven pongal, ready to cook.",
    ingredients: ["Rice", "Moong Dal", "Pepper", "Cumin", "Salt"], usage: "Pressure-cook with water, temper with ghee, cashews and curry leaves." }),
  mix({ name: "Appam Mix", accent: "#8DB8A6", colourName: "soft coconut mint",
    photo: "lacy, soft-centred appams with a bowl of vegetable stew",
    description: "Lacy, soft-centred appams.",
    ingredients: ["Rice Flour", "Coconut", "Sugar", "Yeast", "Salt"], usage: "Mix with warm water, ferment as directed, cook in an appam pan." }),

  // ---- Combos
  combo({ name: "Daily Cooking Combo", accent: "#C8631E", colourName: "warm orange and gold", offerPrice: 249,
    photo: "SRIYASA Turmeric Powder, Chilli Powder, Coriander Powder and Sambar Powder pouches",
    description: "The everyday essentials: Turmeric, Chilli, Coriander powders and Sambar Powder.",
    ingredients: ["Turmeric Powder 100g", "Chilli Powder 100g", "Coriander Powder 100g", "Sambar Powder 100g"], usage: "Everything for daily South Indian cooking." }),
  combo({ name: "Traditional Masala Combo", accent: "#7B3F1D", colourName: "heritage brown and cream",
    photo: "SRIYASA Garam Masala, Curry Masala, Rasam Powder and Sambar Powder pouches",
    description: "Garam Masala, Curry Masala, Rasam Powder and Sambar Powder.",
    ingredients: ["Garam Masala 100g", "Curry Masala 100g", "Rasam Powder 100g", "Sambar Powder 100g"], usage: "A complete traditional masala shelf." }),
  combo({ name: "Non-Veg Masala Combo", accent: "#6E1F1F", colourName: "deep maroon and red", offerPrice: 329, price: 379, popular: true,
    photo: "SRIYASA Chicken Masala, Mutton Masala, Fish Masala and Pepper Masala pouches",
    description: "Chicken, Mutton, Fish and Pepper Masala in one pack.",
    ingredients: ["Chicken Masala 100g", "Mutton Masala 100g", "Fish Masala 100g", "Pepper Masala 100g"], usage: "For every non-veg dish of the week." }),
  combo({ name: "South Indian Masala Combo", accent: "#B5563A", colourName: "terracotta and banana-leaf green",
    photo: "SRIYASA Sambar Powder, Rasam Powder, Idli Podi and Curry Masala pouches",
    description: "Sambar Powder, Rasam Powder, Idli Podi and Curry Masala.",
    ingredients: ["Sambar Powder 100g", "Rasam Powder 100g", "Idli Podi 100g", "Curry Masala 100g"], usage: "A full South Indian meal, sorted." }),
  combo({ name: "Festival Special Combo", accent: "#A61E4D", colourName: "festive magenta and gold", offerPrice: 349, price: 399,
    photo: "SRIYASA Biryani Masala, Gulab Jamun Mix, Rava Laddu Mix and Garam Masala pouches",
    description: "Biryani Masala, Gulab Jamun Mix, Rava Laddu Mix and Garam Masala for celebrations.",
    ingredients: ["Biryani Masala 100g", "Gulab Jamun Mix 200g", "Rava Laddu Mix 200g", "Garam Masala 100g"], usage: "Gift it or keep it for festive feasts." }),

  // ---- Veg Masala
  veg({ name: "Vegetable Masala", accent: "#5E7D3A", colourName: "garden green", popular: true,
    photo: "a bowl of mixed vegetable curry with carrots, beans, peas and potatoes",
    description: "Balanced blend for mixed vegetable curries.",
    ingredients: ["Coriander", "Red Chilli", "Cumin", "Fennel", "Turmeric", "Cinnamon"], usage: "Use 1–2 tbsp per 500g vegetables." }),
  veg({ name: "Paneer Masala", accent: "#D35400", colourName: "creamy tomato orange",
    photo: "a bowl of paneer butter masala with paneer cubes in a creamy orange gravy",
    description: "Rich blend for paneer gravies.",
    ingredients: ["Coriander", "Red Chilli", "Kasuri Methi", "Cumin", "Cardamom", "Cinnamon"], usage: "Add to onion–tomato–cashew gravy before adding paneer." }),
  veg({ name: "Mushroom Masala", accent: "#7D6450", colourName: "earthy mushroom taupe",
    photo: "a bowl of mushroom masala with sliced button mushrooms in a spiced gravy",
    description: "Earthy blend for mushroom curry and fry.",
    ingredients: ["Coriander", "Red Chilli", "Pepper", "Fennel", "Cumin", "Turmeric"], usage: "Use 1 tbsp per 250g mushrooms." }),
  veg({ name: "Kurma Masala", accent: "#A98B3E", colourName: "coconut cream and olive",
    photo: "a bowl of creamy white vegetable kurma with coconut",
    description: "Mild, fragrant blend for coconut-based kurma.",
    ingredients: ["Coriander", "Fennel", "Poppy Seeds", "Cinnamon", "Cardamom", "Cloves", "Green Chilli"], usage: "Add with ground coconut paste and simmer with vegetables." }),
  veg({ name: "Chana Masala", accent: "#8E5A2B", colourName: "chickpea bronze",
    photo: "a bowl of chana masala with chickpeas in a dark spiced gravy, garnished with onion and coriander",
    description: "Tangy, dark blend for Punjabi-style chole.",
    ingredients: ["Coriander", "Red Chilli", "Dry Mango", "Cumin", "Pomegranate Seed", "Black Pepper", "Cloves"], usage: "Add 2 tbsp to onion–tomato base with boiled chickpeas." }),
  veg({ name: "Pav Bhaji Masala", accent: "#C0392B", colourName: "street-food red and butter yellow", offerPrice: 45,
    photo: "a plate of pav bhaji with buttered pav, chopped onion and lemon",
    description: "Street-style blend for buttery pav bhaji.",
    ingredients: ["Coriander", "Red Chilli", "Dry Mango", "Cumin", "Fennel", "Black Salt", "Cinnamon"], usage: "Add 1–2 tbsp to mashed vegetables with butter." }),
  veg({ name: "Aloo Masala", accent: "#D9A441", colourName: "potato gold",
    photo: "a bowl of dry aloo masala with potato cubes, curry leaves and mustard seeds",
    description: "For aloo fry, aloo masala and potato curries.",
    ingredients: ["Coriander", "Red Chilli", "Cumin", "Turmeric", "Dry Mango"], usage: "Toss with boiled potatoes and tempering." }),
  veg({ name: "Veg Biryani Masala", accent: "#4F6B2E", colourName: "deep green with gold", inStock: false,
    photo: "a plate of vegetable biryani with carrots, beans, peas, fried onions and mint",
    description: "Fragrant blend for vegetable biryani and pulao.",
    ingredients: ["Coriander", "Cinnamon", "Cardamom", "Cloves", "Star Anise", "Bay Leaf", "Mace", "Pepper"], usage: "Use 1 tbsp per 500g rice with vegetables." }),
];

export const heroSlugs = ["turmeric-powder", "chilli-powder", "coriander-powder", "sambar-powder", "biryani-masala", "rasam-powder", "idli-podi", "paneer-masala"];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
export const byCategory = (id: CategoryId) => products.filter((p) => p.category === id);
export const available = () => products.filter((p) => p.inStock);
export const offers = () => products.filter((p) => p.offerPrice);
export const popular = () => products.filter((p) => p.popular);
