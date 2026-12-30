export type CategoryId = "all" | "skincare" | "supplements" | "bundles";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, "all">;
  badge?: string;
  price: number;
  subPrice: number;
  rating: number;
  reviewsCount: number;
  size: string;
  keyActives: string[];
  benefits: string[];
  skinTypes: string[];
  clinicalStat: string;
  palette: { bg: string; accent: string; bottle: string };
}

export const PRODUCTS: Product[] = [
  {
    id: "cellular-barrier-serum",
    name: "Bio-Peptide Barrier Serum",
    subtitle: "5% Copper Tripeptide + Ceramide NP",
    category: "skincare",
    badge: "Best Seller",
    price: 68,
    subPrice: 54,
    rating: 4.9,
    reviewsCount: 842,
    size: "30 ml / 1.0 fl oz",
    keyActives: ["Copper Tripeptide-1", "Ceramide NP", "Ectoin 2%"],
    benefits: [
      "Visibly calms redness in 48 hours",
      "Rebuilds lipid moisture barrier overnight",
      "Fragrance-free & dermatologist tested",
    ],
    skinTypes: ["Dry", "Sensitive", "Combination"],
    clinicalStat: "94% saw firmer, calmer skin in 28 days",
    palette: { bg: "from-stone-100 to-amber-50", accent: "#3F6212", bottle: "from-stone-800 to-stone-950" },
  },
  {
    id: "phyto-retinal-cream",
    name: "Phyto-Retinal Night Cream",
    subtitle: "0.1% Encapsulated Retinaldehyde + Squalane",
    category: "skincare",
    badge: "Clinical Favorite",
    price: 74,
    subPrice: 59,
    rating: 4.8,
    reviewsCount: 519,
    size: "50 ml / 1.7 fl oz",
    keyActives: ["Encapsulated Retinal", "Olive Squalane", "Niacinamide 4%"],
    benefits: [
      "11x faster conversion than standard retinol",
      "Zero peeling or barrier irritation",
      "Smooths fine lines & uneven texture",
    ],
    skinTypes: ["Normal", "Aging", "Combination"],
    clinicalStat: "31% reduction in fine line depth at 6 weeks",
    palette: { bg: "from-amber-50 to-orange-50/70", accent: "#9A3412", bottle: "from-amber-900 to-stone-950" },
  },
  {
    id: "daily-longevity-greens",
    name: "Daily Cellular Greens + Collagen",
    subtitle: "Marine Peptides, Matcha & 12B CFU Probiotics",
    category: "supplements",
    badge: "Subscribe & Save 20%",
    price: 64,
    subPrice: 51,
    rating: 4.9,
    reviewsCount: 1120,
    size: "30 Servings (300g)",
    keyActives: ["Hydrolyzed Collagen 5g", "L-Theanine", "Astaxanthin"],
    benefits: [
      "Supports gut-skin axis & daily glow",
      "Clean, jitter-free sustained focus",
      "Third-party heavy metal & potency tested",
    ],
    skinTypes: ["All Skin Types"],
    clinicalStat: "91% reported brighter skin & less bloating in 21 days",
    palette: { bg: "from-lime-50 to-emerald-50/70", accent: "#15803D", bottle: "from-emerald-900 to-stone-950" },
  },
  {
    id: "magnesium-sleep-elixir",
    name: "Deep Restore Magnesium Elixir",
    subtitle: "Magnesium L-Threonate + Tart Cherry + Glycine",
    category: "supplements",
    price: 52,
    subPrice: 42,
    rating: 4.9,
    reviewsCount: 438,
    size: "30 Servings • Berry Chamomile",
    keyActives: ["Magtein® L-Threonate", "L-Glycine 3g", "Apigenin"],
    benefits: [
      "Deepens REM & overnight cellular repair",
      "Non-habit forming, zero melatonin grogginess",
      "Calms evening cortisol naturally",
    ],
    skinTypes: ["All Skin Types"],
    clinicalStat: "+42 mins average deep sleep recovery",
    palette: { bg: "from-violet-50/70 to-stone-100", accent: "#4C1D95", bottle: "from-slate-800 to-stone-950" },
  },
  {
    id: "complete-glow-protocol",
    name: "The 3-Step Glass Skin & Glow Kit",
    subtitle: "Barrier Serum + Night Cream + Cellular Greens",
    category: "bundles",
    badge: "Save $38",
    price: 168,
    subPrice: 134,
    rating: 5.0,
    reviewsCount: 624,
    size: "Full 60-Day Ritual",
    keyActives: ["Full Inside-Out Protocol", "Free Linen Travel Pouch"],
    benefits: [
      "Complete AM/PM topical + internal routine",
      "Includes free express shipping & 60-day guarantee",
      "Best value per day ($2.23/day on subscription)",
    ],
    skinTypes: ["All Skin Types"],
    clinicalStat: "97% repurchase rate after first 60 days",
    palette: { bg: "from-stone-200/80 to-amber-100/60", accent: "#1C1917", bottle: "from-stone-900 to-amber-950" },
  },
  {
    id: "mineral-silk-spf",
    name: "Invisible Mineral Silk SPF 45",
    subtitle: "Non-Nano Zinc Oxide 18% + Bisabolol",
    category: "skincare",
    badge: "Zero White Cast",
    price: 44,
    subPrice: 35,
    rating: 4.8,
    reviewsCount: 391,
    size: "50 ml / 1.7 fl oz",
    keyActives: ["Non-Nano Zinc 18%", "Bisabolol", "Hyaluronic Acid"],
    benefits: [
      "Broad-spectrum UVA/UVB + blue light shield",
      "Satin primer finish under makeup",
      "Reef-safe & non-comedogenic",
    ],
    skinTypes: ["Oily", "Acne-Prone", "All"],
    clinicalStat: "100% agreed zero white cast across Fitzpatrick I–VI",
    palette: { bg: "from-amber-50/90 to-stone-100", accent: "#B45309", bottle: "from-amber-700 to-stone-900" },
  },
];

export const D2C_REVIEWS = [
  {
    name: "Sophia K.",
    verified: "Verified Subscriber • 6 Months",
    product: "Bio-Peptide Barrier Serum",
    quote:
      "Replaced 4 separate steps in my routine. My winter redness disappeared in a week and the headless checkout is insanely fast.",
  },
  {
    name: "Hannah M.",
    verified: "Verified Buyer",
    product: "The 3-Step Glass Skin & Glow Kit",
    quote:
      "Combining the topical peptides with the Daily Cellular Greens completely transformed my skin texture. Zero irritation.",
  },
  {
    name: "Daniela R.",
    verified: "Verified Subscriber",
    product: "Deep Restore Magnesium Elixir",
    quote:
      "No melatonin fog in the morning—just deep sleep and visibly calmer under-eyes. Easily my favorite D2C brand.",
  },
];
