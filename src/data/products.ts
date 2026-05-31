export type Product = {
  id: string;
  name: string;
  category: "Protein" | "Performance" | "Recovery" | "Gear";
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  imageFallbacks?: string[];
  tagline: string;
  description: string;
  badge?: "Best Seller" | "New" | "Sale";
};

// 📂 Your real photos are wired FIRST using these exact filenames in public/images/.
// If any one is missing, the site automatically falls back to a generated local image,
// then finally to a placeholder — so no product slot is ever blank.
//
// User-photo filenames expected:
//   user-whey-concentrate.jpg
//   user-whey-pink.jpg
//   user-plant-protein.jpg
//   user-collagen-peptides.jpg
//   user-beta-alanine.jpg
//   user-fish-oil.jpg
//   user-sleep-support.jpg
//   user-stanley-shaker.jpg
//   user-wrist-wraps.jpg
//   user-lifting-belt.jpg

const img = (file: string) => `/images/${file}`;
export const placeholderFor = (label: string) =>
  `https://placehold.co/800x800/171717/facc15?text=${encodeURIComponent(label)}`;

export const imageChain = (...paths: string[]) => paths;

export const products: Product[] = [
  // ============ PROTEIN (4) ============
  {
    id: "whey-isolate",
    name: "Whey Protein Isolate",
    category: "Protein",
    price: 35,
    oldPrice: 45,
    rating: 4.8,
    reviews: 1248,
    image: img("user-whey-pink.jpeg"),
    imageFallbacks: imageChain(img("protein.jpg"), placeholderFor("Whey Protein Isolate")),
    tagline: "27g protein • 0g sugar",
    description:
      "Fast-absorbing isolate for lean muscle support with a clean formula and smooth mixability.",
    badge: "Best Seller",
  },
  {
    id: "whey-concentrate",
    name: "Whey Protein Concentrate",
    category: "Protein",
    price: 29,
    oldPrice: 38,
    rating: 4.6,
    reviews: 712,
    image: img("user-whey-concentrate.jpeg"),
    imageFallbacks: imageChain(img("protein.jpg"), placeholderFor("Whey Protein Concentrate")),
    tagline: "24g protein • great taste",
    description:
      "A rich everyday protein option with creamy flavor, strong value, and solid muscle support.",
  },
  {
    id: "plant-protein",
    name: "Plant-Based Vegan Protein",
    category: "Protein",
    price: 38,
    rating: 4.7,
    reviews: 402,
    image: img("user-plant-protein.jpeg"),
    imageFallbacks: imageChain(img("protein.jpg"), placeholderFor("Plant-Based Vegan Protein")),
    tagline: "25g plant protein • dairy-free",
    description:
      "A clean plant blend with zero sugar, smooth digestion, and strong protein support for vegan athletes.",
    badge: "New",
  },
  {
    id: "collagen-peptides",
    name: "Collagen Peptides",
    category: "Protein",
    price: 32,
    rating: 4.5,
    reviews: 287,
    image: img("user-collagen-peptides.jpeg"),
    imageFallbacks: imageChain(img("protein.jpg"), placeholderFor("Collagen Peptides")),
    tagline: "11g collagen • skin & joints",
    description:
      "Daily collagen support for joints, skin, nails, and connective tissue with easy-to-mix powder.",
  },

  // ============ PERFORMANCE (4) ============
  {
    id: "creatine",
    name: "Creatine Monohydrate",
    category: "Performance",
    price: 20,
    rating: 4.9,
    reviews: 2104,
    image: img("creatine.jpg"),
    imageFallbacks: imageChain(placeholderFor("Creatine Monohydrate")),
    tagline: "5g micronized • unflavored",
    description:
      "Clinically trusted creatine for strength, power, and performance with 100 easy servings.",
    badge: "Best Seller",
  },
  {
    id: "preworkout",
    name: "Inferno Pre-Workout",
    category: "Performance",
    price: 39,
    rating: 4.6,
    reviews: 642,
    image: img("preworkout.jpg"),
    imageFallbacks: imageChain(placeholderFor("Inferno Pre-Workout")),
    tagline: "300mg caffeine • beta-alanine",
    description:
      "High-energy pre-workout for focus, pumps, and explosive training intensity.",
    badge: "New",
  },
  {
    id: "citrulline",
    name: "Citrulline Malate 2:1",
    category: "Performance",
    price: 22,
    rating: 4.5,
    reviews: 178,
    image: img("Citruline-Malate.jpeg"),
    imageFallbacks: imageChain(placeholderFor("Citrulline Malate 2:1")),
    tagline: "6g serving • insane pumps",
    description:
      "Nitric-oxide support for bigger pumps, better blood flow, and less training fatigue.",
  },
  {
    id: "beta-alanine",
    name: "Beta-Alanine Endurance Stack",
    category: "Performance",
    price: 18,
    oldPrice: 25,
    rating: 4.4,
    reviews: 98,
    image: img("user-beta-alanine.jpeg"),
    imageFallbacks: imageChain(img("preworkout.jpg"), placeholderFor("Beta-Alanine Endurance Stack")),
    tagline: "4g daily • endurance support",
    description:
      "Performance-focused beta alanine formula to support longer sets, delayed fatigue, and better endurance.",
    badge: "Sale",
  },

  // ============ RECOVERY (4) ============
  {
    id: "bcaa",
    name: "BCAA Recovery 2:1:1",
    category: "Recovery",
    price: 25,
    rating: 4.5,
    reviews: 389,
    image: img("bcaa.jpg"),
    imageFallbacks: imageChain(placeholderFor("BCAA Recovery 2:1:1")),
    tagline: "7g amino acids • electrolytes",
    description:
      "Hydration and amino support during or after training to reduce soreness and speed recovery.",
  },
  {
    id: "fish-oil",
    name: "Omega-3 Fish Oil",
    category: "Recovery",
    price: 18,
    rating: 4.6,
    reviews: 428,
    image: img("user-fish-oil.jpeg"),
    imageFallbacks: imageChain(img("fishoil.jpg"), placeholderFor("Omega-3 Fish Oil")),
    tagline: "Brain & heart support",
    description:
      "Omega-3 softgels for heart, brain, and joint support with a simple everyday recovery boost.",
  },
  {
    id: "glutamine",
    name: "Glutamine Recovery",
    category: "Recovery",
    price: 16,
    rating: 4.3,
    reviews: 121,
    image: img("Multi-Vitamin.jpeg"),
    imageFallbacks: imageChain(placeholderFor("Glutamine Recovery")),
    tagline: "5g pure L-glutamine",
    description:
      "Nitric-oxide support for bigger pumps, better blood flow, and less training fatigue.",
  },
  {
    id: "sleep-support",
    name: "Sleep Support+",
    category: "Recovery",
    price: 21,
    oldPrice: 28,
    rating: 4.5,
    reviews: 204,
    image: img("user-sleep-support.jpeg"),
    imageFallbacks: imageChain(img("fishoil.jpg"), placeholderFor("Sleep Support+")),
    tagline: "Relaxation • sleep • recovery",
    description:
      "Night-time recovery support designed to promote better sleep quality and next-day freshness.",
    badge: "Sale",
  },

  // ============ GEAR (4) ============
  {
    id: "shaker",
    name: "Stanley Shaker Cup",
    category: "Gear",
    price: 12,
    rating: 4.7,
    reviews: 893,
    image: img("shaker.jpg"),
    imageFallbacks: imageChain(img("shaker.jpg"), placeholderFor("Stanley Shaker Cup")),
    tagline: "Leak-proof • stylish • durable",
    description:
      "A modern shaker bottle with a premium look, durable body, and easy everyday carry.",
  },
  {
    id: "lifting-belt",
    name: "Pro Leather Lifting Belt",
    category: "Gear",
    price: 49,
    rating: 4.9,
    reviews: 217,
    image: img("user-lifting-belt.jpeg"),
    imageFallbacks: imageChain(img("belt.jpg"), placeholderFor("Pro Leather Lifting Belt")),
    tagline: "Heavy support • premium leather",
    description:
      "A strong lifting belt for squats and deadlifts with firm support and long-lasting construction.",
  },
  {
    id: "wrist-wraps",
    name: "Heavy-Duty Wrist Wraps",
    category: "Gear",
    price: 15,
    rating: 4.7,
    reviews: 415,
    image: img("user-wrist-wraps"),
    imageFallbacks: imageChain(img("belt.jpg"), placeholderFor("Heavy-Duty Wrist Wraps")),
    tagline: "Elastic • secure fit",
    description:
      "Supportive wrist wraps that improve pressing stability and help protect your wrists under heavy loads.",
  },
  {
    id: "treadmill",
    name: "Energ-Smart Treadmill X2",
    category: "Gear",
    price: 899,
    oldPrice: 1199,
    rating: 5.0,
    reviews: 58,
    image: img("treadmill.jpg"),
    imageFallbacks: imageChain(placeholderFor("Energ-Smart Treadmill X2")),
    tagline: "Kinetic energy recovery • battery included",
    description:
      "A futuristic treadmill that stores workout energy in its built-in battery so you can reuse it later.",
    badge: "New",
  },
];

export const categories = ["All", "Protein", "Performance", "Recovery", "Gear"] as const;
export type Category = (typeof categories)[number];
