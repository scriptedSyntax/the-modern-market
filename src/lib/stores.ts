export type Variant = { label: string; options: string[] };
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number; // USD
  compareAt?: number;
  images: string[];
  rating: number;
  reviews: number;
  stock: number;
  blurb: string;
  variants: Variant[];
  specs: [string, string][];
  badge?: string;
};
export type Store = {
  id: string;
  name: string;
  short: string;
  tagline: string;
  hero: { eyebrow: string; title: string; subtitle: string; cta: string; image: string };
  categories: { name: string; image: string }[];
  freeShippingOver: number;
  products: Product[];
};

export const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const sizes: Variant = { label: "Size", options: ["XS", "S", "M", "L", "XL"] };
const shoe: Variant = { label: "Size", options: ["40", "41", "42", "43", "44", "45"] };
const color = (...o: string[]): Variant => ({ label: "Color", options: o });
const opt = (label: string, ...o: string[]): Variant => ({ label, options: o });

export const STORES: Store[] = [
  {
    id: "veloce",
    name: "Veloce Apparel",
    short: "Veloce",
    tagline: "Modern essentials, considered craft.",
    hero: {
      eyebrow: "Autumn / Winter Collection",
      title: "Wear the season, effortlessly.",
      subtitle: "Tailored outerwear, premium denim and knitwear made to last.",
      cta: "Shop the collection",
      image: "1441986300917-64674bd600d8",
    },
    categories: [
      { name: "Outerwear", image: "1591047139829-d91aecb6caea" },
      { name: "Tops", image: "1521572163474-6864f9cf17ab" },
      { name: "Denim", image: "1542272604-787c3835535d" },
      { name: "Knitwear", image: "1556905055-8f358a7a47b2" },
      { name: "Footwear", image: "1549298916-b41d501d3772" },
    ],
    freeShippingOver: 150,
    products: [
      { id: "v1", name: "Cropped Bomber Jacket", category: "Outerwear", price: 189, compareAt: 229, images: ["1591047139829-d91aecb6caea", "1515886657613-9f3515b0c78f"], rating: 4.8, reviews: 214, stock: 12, badge: "New", blurb: "Lightweight satin bomber with ribbed trims and a relaxed cropped cut.", variants: [sizes, color("Terracotta", "Black", "Olive")], specs: [["Material", "100% recycled polyester"], ["Fit", "Relaxed, cropped"], ["Care", "Machine wash cold"]] },
      { id: "v2", name: "Leather Biker Jacket", category: "Outerwear", price: 349, images: ["1551028719-00167b16eac5", "1490481651871-ab68de25d43d"], rating: 4.9, reviews: 98, stock: 4, blurb: "Full-grain lambskin with asymmetric zip and quilted shoulders.", variants: [sizes, color("Black", "Cognac")], specs: [["Material", "Full-grain lambskin"], ["Lining", "Cupro"], ["Care", "Specialist leather clean"]] },
      { id: "v3", name: "Essential Cotton Tee", category: "Tops", price: 39, images: ["1521572163474-6864f9cf17ab", "1490481651871-ab68de25d43d"], rating: 4.7, reviews: 642, stock: 80, badge: "Bestseller", blurb: "Heavyweight organic cotton tee with a structured neckline.", variants: [sizes, color("White", "Black", "Stone")], specs: [["Material", "240gsm organic cotton"], ["Fit", "Regular"], ["Care", "Machine wash 30°"]] },
      { id: "v4", name: "Straight Selvedge Jeans", category: "Denim", price: 129, images: ["1542272604-787c3835535d", "1544441893-675973e31985"], rating: 4.6, reviews: 187, stock: 26, blurb: "Japanese selvedge denim in a timeless straight leg.", variants: [opt("Waist", "28", "30", "32", "34", "36"), color("Indigo", "Washed Blue")], specs: [["Material", "14oz Japanese selvedge"], ["Rise", "Mid"], ["Care", "Wash inside out"]] },
      { id: "v5", name: "Merino Crew Sweater", category: "Knitwear", price: 145, images: ["1556905055-8f358a7a47b2", "1434389677669-e08b4cac3105"], rating: 4.8, reviews: 156, stock: 18, blurb: "Extra-fine merino knit, soft against skin and naturally breathable.", variants: [sizes, color("Oat", "Charcoal", "Rust")], specs: [["Material", "100% extra-fine merino"], ["Gauge", "12gg"], ["Care", "Hand wash"]] },
      { id: "v6", name: "Pastel Court Sneaker", category: "Footwear", price: 159, images: ["1595950653106-6c9ebd614d3a", "1549298916-b41d501d3772"], rating: 4.7, reviews: 301, stock: 9, badge: "Limited", blurb: "Low-profile leather court shoe with a cushioned footbed.", variants: [shoe, color("Pastel", "White")], specs: [["Upper", "Nappa leather"], ["Sole", "Natural rubber"], ["Fit", "True to size"]] },
      { id: "v7", name: "Technical Runner", category: "Footwear", price: 175, images: ["1560769629-975ec94e6a86", "1549298916-b41d501d3772"], rating: 4.5, reviews: 122, stock: 15, blurb: "Responsive foam midsole and breathable knit upper.", variants: [shoe, color("Multi", "Grey")], specs: [["Upper", "Engineered knit"], ["Drop", "8mm"], ["Weight", "260g"]] },
      { id: "v8", name: "Leather Work Boot", category: "Footwear", price: 229, images: ["1520639888713-7851133b1ed0"], rating: 4.9, reviews: 77, stock: 7, blurb: "Goodyear-welted boot in oiled leather, built for decades.", variants: [shoe, color("Tan", "Dark Brown")], specs: [["Upper", "Oiled full-grain"], ["Construction", "Goodyear welt"], ["Sole", "Vibram lug"]] },
      { id: "v9", name: "Relaxed Jogger", category: "Tops", price: 89, images: ["1594633312681-425c7b97ccd1"], rating: 4.4, reviews: 88, stock: 30, blurb: "Brushed-back jersey jogger with a tapered leg.", variants: [sizes, color("Blush", "Black")], specs: [["Material", "Cotton blend jersey"], ["Fit", "Relaxed, tapered"], ["Care", "Machine wash"]] },
    ],
  },
  {
    id: "volt",
    name: "Volt Tech & Electronics",
    short: "Volt",
    tagline: "Technology, beautifully engineered.",
    hero: {
      eyebrow: "The 2026 Lineup",
      title: "Power that moves with you.",
      subtitle: "Flagship laptops, audio and wearables with 2-year warranty.",
      cta: "Explore devices",
      image: "1498049794561-7780e7231661",
    },
    categories: [
      { name: "Laptops", image: "1496181133206-80ce9b88a853" },
      { name: "Phones", image: "1610945415295-d9bbf067e59c" },
      { name: "Audio", image: "1505740420928-5e560c06d30e" },
      { name: "Wearables", image: "1546868871-7041f2a55e12" },
      { name: "Cameras", image: "1526170375885-4d8ecf77b99f" },
      { name: "TV & Home", image: "1593359677879-a4bb92f829d1" },
    ],
    freeShippingOver: 300,
    products: [
      { id: "t1", name: "Studio Wireless Headphones", category: "Audio", price: 349, compareAt: 399, images: ["1505740420928-5e560c06d30e", "1585771724684-38269d6639fd"], rating: 4.8, reviews: 1204, stock: 22, badge: "Bestseller", blurb: "Adaptive noise cancelling with 40-hour battery and spatial audio.", variants: [color("Silver", "Midnight", "Sand")], specs: [["Battery", "40 hours"], ["Connectivity", "Bluetooth 5.3, USB-C"], ["Charging", "5V ⎓ 2A"], ["Warranty", "2 years"]] },
      { id: "t2", name: "AirFlow Pro Earbuds", category: "Audio", price: 199, images: ["1606220945770-b5b6c2c55bf1"], rating: 4.6, reviews: 860, stock: 40, blurb: "Pocketable ANC earbuds with wireless charging case.", variants: [color("White", "Black")], specs: [["Battery", "8h + 30h case"], ["Water resistance", "IPX5"], ["Connectivity", "Bluetooth 5.3"], ["Warranty", "1 year"]] },
      { id: "t3", name: "Ultrabook 14 Pro", category: "Laptops", price: 1499, compareAt: 1699, images: ["1496181133206-80ce9b88a853", "1517336714731-489689fd1ca8", "1588872657578-7efd1f1555ed"], rating: 4.9, reviews: 412, stock: 6, badge: "New", blurb: "14-inch 3K display, all-day battery and a precision aluminium chassis.", variants: [opt("Memory", "16GB", "32GB"), opt("Storage", "512GB", "1TB", "2TB")], specs: [["Display", "14\" 3K 120Hz"], ["Battery", "Up to 18 hours"], ["Power adapter", "100–240V, 65W USB-C"], ["Warranty", "2 years"]] },
      { id: "t4", name: "Nova Ultra 5G", category: "Phones", price: 1099, images: ["1610945415295-d9bbf067e59c", "1511707171634-5f897ff02aa9"], rating: 4.7, reviews: 690, stock: 14, blurb: "Pro-grade quad camera, titanium frame and 5G connectivity.", variants: [opt("Storage", "256GB", "512GB", "1TB"), color("Phantom Black", "Titanium Grey")], specs: [["Display", "6.8\" AMOLED 120Hz"], ["Battery", "5000mAh, 45W"], ["Network", "5G / Wi-Fi 7"], ["Warranty", "2 years"]] },
      { id: "t5", name: "Chrono Smartwatch", category: "Wearables", price: 399, images: ["1546868871-7041f2a55e12", "1523275335684-37898b6baf30"], rating: 4.5, reviews: 344, stock: 19, blurb: "Health tracking, GPS and a sapphire display in a slim case.", variants: [opt("Case", "41mm", "45mm"), color("Black", "Silver")], specs: [["Battery", "Up to 3 days"], ["Water resistance", "5 ATM"], ["Sensors", "HR, SpO₂, ECG"], ["Warranty", "1 year"]] },
      { id: "t6", name: "Instant Film Camera", category: "Cameras", price: 139, images: ["1526170375885-4d8ecf77b99f"], rating: 4.8, reviews: 156, stock: 5, blurb: "Point, shoot and print in seconds with auto-exposure and built-in flash.", variants: [opt("Bundle", "Camera only", "With 2 film packs")], specs: [["Lens", "Autofocus, 2 zones"], ["Flash", "Built-in, auto"], ["Battery", "Rechargeable, USB"], ["Warranty", "1 year"]] },
      { id: "t7", name: "Pulse Portable Speaker", category: "Audio", price: 129, images: ["1608043152269-423dbba4e7e1"], rating: 4.6, reviews: 510, stock: 33, blurb: "360° sound, rugged and waterproof for anywhere.", variants: [color("Charcoal", "Sage", "Coral")], specs: [["Battery", "20 hours"], ["Water resistance", "IP67"], ["Output", "30W"], ["Warranty", "1 year"]] },
      { id: "t8", name: "Vision 4K OLED TV", category: "TV & Home", price: 1799, compareAt: 2099, images: ["1593359677879-a4bb92f829d1"], rating: 4.9, reviews: 233, stock: 8, blurb: "Self-lit pixels, Dolby Vision and a 120Hz gaming mode.", variants: [opt("Screen", "55\"", "65\"")], specs: [["Panel", "4K OLED 120Hz"], ["Power", "220–240V AC, 50/60Hz"], ["Ports", "4× HDMI 2.1"], ["Warranty", "3 years"]] },
    ],
  },
  {
    id: "apex",
    name: "Apex Electrical & Hardware",
    short: "Apex",
    tagline: "Pro-grade tools and electrical supplies.",
    hero: {
      eyebrow: "Trade & Pro Supplies",
      title: "Built for the job site.",
      subtitle: "Certified electrical components and power tools, ready for next-day dispatch.",
      cta: "Shop pro tools",
      image: "1426927308491-6380b6a9936f",
    },
    categories: [
      { name: "Power Tools", image: "1572981779307-38b8cabb2407" },
      { name: "Hand Tools", image: "1597484661643-2f5fef640dd1" },
      { name: "Electrical", image: "1544724569-5f546fd6f2b5" },
      { name: "Lighting", image: "1513506003901-1e6a229e2d15" },
      { name: "Smart Home", image: "1558002038-1055907df827" },
    ],
    freeShippingOver: 200,
    products: [
      { id: "a1", name: "20V Brushless Drill Driver", category: "Power Tools", price: 189, compareAt: 219, images: ["1572981779307-38b8cabb2407", "1504148455328-c376907d081c"], rating: 4.9, reviews: 932, stock: 24, badge: "Bestseller", blurb: "Compact brushless motor with 65Nm torque and 2-speed gearbox.", variants: [opt("Kit", "Tool only", "2× 4.0Ah kit"), opt("Voltage", "20V Max")], specs: [["Voltage", "20V DC"], ["Torque", "65 Nm"], ["Chuck", "13mm keyless"], ["Warranty", "3 years"]] },
      { id: "a2", name: "7¼\" Circular Saw", category: "Power Tools", price: 219, images: ["1513467535987-fd81bc7d62f8"], rating: 4.7, reviews: 288, stock: 11, blurb: "1800W corded saw with electric brake and 0–56° bevel.", variants: [opt("Voltage", "220–240V", "110V")], specs: [["Power", "1800W"], ["Blade", "184mm"], ["Max cut", "64mm"], ["Warranty", "2 years"]] },
      { id: "a3", name: "Professional Hand Tool Set", category: "Hand Tools", price: 129, images: ["1597484661643-2f5fef640dd1", "1508873535684-277a3cbcc4e8"], rating: 4.8, reviews: 410, stock: 35, blurb: "86-piece chrome-vanadium set in a fitted carry case.", variants: [opt("Set", "86 pieces", "128 pieces")], specs: [["Material", "Chrome-vanadium steel"], ["Pieces", "86"], ["Insulation", "1000V VDE (selected)"], ["Warranty", "Lifetime"]] },
      { id: "a4", name: "Claw Hammer & Wrench Kit", category: "Hand Tools", price: 49, images: ["1586864387789-628af9feed72", "1586864387967-d02ef85d93e8"], rating: 4.6, reviews: 175, stock: 60, blurb: "Forged 16oz hammer with an adjustable 10\" wrench.", variants: [opt("Hammer", "16oz", "20oz")], specs: [["Head", "Forged steel"], ["Wrench", "10\" adjustable"], ["Grip", "Anti-vibration"], ["Warranty", "5 years"]] },
      { id: "a5", name: "12-Way Distribution Board", category: "Electrical", price: 159, images: ["1544724569-5f546fd6f2b5"], rating: 4.7, reviews: 96, stock: 14, blurb: "Pre-wired consumer unit with RCD protection and surge arrestor.", variants: [opt("Rating", "63A", "100A"), opt("Phase", "Single phase", "Three phase")], specs: [["Voltage", "230/400V AC"], ["Ways", "12"], ["Standard", "IEC 61439-3"], ["Warranty", "5 years"]] },
      { id: "a6", name: "Industrial Pendant Light", category: "Lighting", price: 79, images: ["1513506003901-1e6a229e2d15"], rating: 4.5, reviews: 132, stock: 42, blurb: "Powder-coated aluminium shade, E27 fitting, 1.5m cord.", variants: [color("White", "Matte Black"), opt("Bulb", "No bulb", "9W LED warm white")], specs: [["Voltage", "220–240V AC"], ["Fitting", "E27, max 60W"], ["IP rating", "IP20"], ["Warranty", "2 years"]] },
      { id: "a7", name: "Smart Fingerprint Lock", category: "Smart Home", price: 249, images: ["1558002038-1055907df827"], rating: 4.6, reviews: 201, stock: 9, badge: "New", blurb: "App, fingerprint and PIN entry with auto-lock and activity log.", variants: [color("Silver", "Black")], specs: [["Power", "4× AA, 12 months"], ["Connectivity", "Wi-Fi + Bluetooth"], ["Rating", "IP54"], ["Warranty", "2 years"]] },
      { id: "a8", name: "Precision Pliers Set", category: "Hand Tools", price: 59, images: ["1530124566582-a618bc2615dc", "1581147036324-c17ac41dfa6c"], rating: 4.7, reviews: 144, stock: 28, blurb: "Insulated combination, long-nose and side-cutting pliers.", variants: [opt("Insulation", "Standard", "1000V VDE")], specs: [["Material", "Chrome-vanadium"], ["Pieces", "3"], ["Rating", "1000V VDE"], ["Warranty", "Lifetime"]] },
    ],
  },
  {
    id: "bloom",
    name: "Bloom Beauty & Care",
    short: "Bloom",
    tagline: "Clean beauty, visible results.",
    hero: {
      eyebrow: "Clean Skincare Rituals",
      title: "Your skin, only better.",
      subtitle: "Dermatologist-tested formulas with botanical actives.",
      cta: "Discover rituals",
      image: "1612817288484-6f916006741a",
    },
    categories: [
      { name: "Skincare", image: "1620916566398-39f1143ab7be" },
      { name: "Makeup", image: "1522335789203-aabd1fc54bc9" },
      { name: "Fragrance", image: "1541643600914-78b084683601" },
      { name: "Haircare", image: "1608248543803-ba4f8c70ae0b" },
      { name: "Body", image: "1631729371254-42c2892f0e6e" },
    ],
    freeShippingOver: 80,
    products: [
      { id: "b1", name: "Hydra Glow Serum", category: "Skincare", price: 68, images: ["1620916566398-39f1143ab7be", "1598440947619-2c35fc9aa908"], rating: 4.9, reviews: 2140, stock: 50, badge: "Bestseller", blurb: "Hyaluronic acid and niacinamide for plump, luminous skin.", variants: [opt("Size", "30ml", "50ml")], specs: [["Skin type", "All skin types"], ["Key actives", "Hyaluronic acid, Niacinamide 5%"], ["Free from", "Parabens, fragrance"]] },
      { id: "b2", name: "Barrier Repair Cream", category: "Skincare", price: 54, images: ["1571781926291-c477ebfd024b", "1556228578-8c89e6adf883"], rating: 4.8, reviews: 980, stock: 34, blurb: "Ceramide-rich moisturiser that restores and calms.", variants: [opt("Size", "50ml", "100ml")], specs: [["Skin type", "Dry, sensitive"], ["Key actives", "Ceramides, Squalane"], ["Free from", "Fragrance, alcohol"]] },
      { id: "b3", name: "Botanical Ritual Set", category: "Skincare", price: 112, compareAt: 140, images: ["1612817288484-6f916006741a", "1556228578-8c89e6adf883"], rating: 4.7, reviews: 310, stock: 12, badge: "Gift set", blurb: "Cleanser, toner and facial oil in a keepsake box.", variants: [opt("Skin", "Normal", "Oily", "Dry")], specs: [["Includes", "3 full-size products"], ["Key actives", "Rosehip, Green tea"], ["Vegan", "Yes"]] },
      { id: "b4", name: "Restorative Hair Mask", category: "Haircare", price: 38, images: ["1608248543803-ba4f8c70ae0b"], rating: 4.6, reviews: 455, stock: 40, blurb: "Weekly bond-repair treatment for soft, glossy hair.", variants: [opt("Size", "200ml", "500ml")], specs: [["Hair type", "Dry, damaged"], ["Key actives", "Keratin, Argan oil"], ["Free from", "Sulfates"]] },
      { id: "b5", name: "Velvet Matte Lipstick", category: "Makeup", price: 29, images: ["1586495777744-4413f21062fa"], rating: 4.5, reviews: 720, stock: 66, blurb: "Weightless, long-wear colour with a soft-focus finish.", variants: [opt("Shade", "Rosewood", "Crimson", "Nude", "Berry")], specs: [["Finish", "Velvet matte"], ["Wear", "Up to 12 hours"], ["Vegan", "Yes"]] },
      { id: "b6", name: "Noir Eau de Parfum", category: "Fragrance", price: 145, images: ["1585386959984-a4155224a1ad", "1541643600914-78b084683601"], rating: 4.8, reviews: 388, stock: 10, badge: "New", blurb: "Amber, black vanilla and smoked woods. Intense and lasting.", variants: [opt("Size", "50ml", "100ml")], specs: [["Concentration", "Eau de Parfum"], ["Notes", "Amber, Vanilla, Oud"], ["Longevity", "8–10 hours"]] },
      { id: "b7", name: "Complete Makeup Palette", category: "Makeup", price: 64, images: ["1522335789203-aabd1fc54bc9", "1596462502278-27bfdc403348"], rating: 4.6, reviews: 512, stock: 21, blurb: "Eyes, cheeks and brows in one curated palette.", variants: [opt("Tone", "Warm", "Cool")], specs: [["Shades", "18"], ["Finish", "Matte & shimmer"], ["Cruelty-free", "Yes"]] },
      { id: "b8", name: "Daily Body Wash Trio", category: "Body", price: 42, images: ["1631729371254-42c2892f0e6e", "1615900119312-2acd3a71f3aa"], rating: 4.7, reviews: 266, stock: 45, blurb: "Gentle wash, lotion and hand cream with neroli & cedar.", variants: [opt("Scent", "Neroli", "Cedar", "Unscented")], specs: [["Includes", "3× 250ml"], ["pH", "5.5 balanced"], ["Vegan", "Yes"]] },
    ],
  },
  {
    id: "haven",
    name: "Haven Home & Living",
    short: "Haven",
    tagline: "Spaces that feel like you.",
    hero: {
      eyebrow: "New Season Interiors",
      title: "Come home to calm.",
      subtitle: "Timeless furniture and objects, crafted from natural materials.",
      cta: "Shop the edit",
      image: "1586023492125-27b2c045efd7",
    },
    categories: [
      { name: "Living", image: "1555041469-a586c61ea9bc" },
      { name: "Seating", image: "1567538096630-e0c55bd6374c" },
      { name: "Lighting", image: "1507473885765-e6ed057f782c" },
      { name: "Decor", image: "1578500494198-246f612d3b3d" },
      { name: "Bedding", image: "1616627561950-9f746e330187" },
    ],
    freeShippingOver: 250,
    products: [
      { id: "h1", name: "Cloud Linen Sofa", category: "Living", price: 1890, compareAt: 2190, images: ["1555041469-a586c61ea9bc", "1493663284031-b7e3aefcae8e"], rating: 4.9, reviews: 184, stock: 5, badge: "Bestseller", blurb: "Deep-seated three-seater in washable Belgian linen.", variants: [color("Oat", "Stone", "Moss"), opt("Size", "3-seater", "4-seater")], specs: [["Frame", "Kiln-dried hardwood"], ["Upholstery", "Belgian linen"], ["Dimensions", "220 × 95 × 78 cm"], ["Warranty", "10 years"]] },
      { id: "h2", name: "Tufted Accent Chair", category: "Seating", price: 649, images: ["1567538096630-e0c55bd6374c", "1524758631624-e2822e304c36"], rating: 4.7, reviews: 96, stock: 9, blurb: "Channel-tufted chair with turned legs and a soft velvet seat.", variants: [color("Ivory Bouclé", "Mustard")], specs: [["Frame", "Solid oak"], ["Upholstery", "Bouclé"], ["Dimensions", "78 × 82 × 80 cm"], ["Warranty", "5 years"]] },
      { id: "h3", name: "Nordic Dining Chair", category: "Seating", price: 189, images: ["1592078615290-033ee584e267"], rating: 4.6, reviews: 220, stock: 40, blurb: "Moulded seat on beech legs. Sold individually.", variants: [color("Black", "White", "Sage")], specs: [["Seat", "Polypropylene, padded"], ["Legs", "Solid beech"], ["Max load", "120 kg"], ["Warranty", "3 years"]] },
      { id: "h4", name: "Arc Floor Lamp", category: "Lighting", price: 229, images: ["1507473885765-e6ed057f782c"], rating: 4.8, reviews: 142, stock: 18, badge: "New", blurb: "Adjustable steel floor lamp with a weighted base. Dimmable.", variants: [color("Graphite", "Chalk")], specs: [["Voltage", "220–240V AC"], ["Bulb", "E27 LED, dimmable"], ["Height", "165 cm"], ["Warranty", "2 years"]] },
      { id: "h5", name: "Chunky Knit Throw", category: "Decor", price: 89, images: ["1578500494198-246f612d3b3d", "1513694203232-719a280e022f"], rating: 4.7, reviews: 310, stock: 27, blurb: "Hand-knitted wool-blend throw for the sofa or the foot of the bed.", variants: [color("Slate", "Oat")], specs: [["Material", "Wool blend"], ["Size", "130 × 170 cm"], ["Care", "Hand wash cold"]] },
      { id: "h6", name: "Linen Cushion Pair", category: "Decor", price: 59, images: ["1584100936595-c0654b55a2e2"], rating: 4.6, reviews: 401, stock: 55, blurb: "Stonewashed linen covers with feather inners.", variants: [opt("Size", "45 × 45 cm", "50 × 50 cm"), color("Natural", "Terracotta")], specs: [["Cover", "100% linen"], ["Inner", "Feather"], ["Care", "Machine wash 40°"]] },
      { id: "h7", name: "Washed Linen Bedding Set", category: "Bedding", price: 199, compareAt: 249, images: ["1616627561950-9f746e330187"], rating: 4.9, reviews: 612, stock: 20, blurb: "Duvet cover and two pillowcases, softer with every wash.", variants: [opt("Size", "Queen", "King", "Super King"), color("White", "Clay", "Sage")], specs: [["Material", "100% French flax linen"], ["Certified", "OEKO-TEX"], ["Care", "Machine wash 40°"]] },
      { id: "h8", name: "Oak Counter Stool", category: "Seating", price: 149, images: ["1503602642458-232111445657"], rating: 4.5, reviews: 88, stock: 16, blurb: "Solid oak stool with a footrest. Counter height.", variants: [opt("Height", "65 cm", "75 cm")], specs: [["Material", "Solid oak"], ["Finish", "Natural oil"], ["Max load", "130 kg"], ["Warranty", "5 years"]] },
    ],
  },
];

export const getStore = (id: string) => STORES.find((s) => s.id === id) ?? STORES[0]!;
