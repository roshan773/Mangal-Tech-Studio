export interface PortfolioItem {
  id: string;
  title: string;
  category: "Electronics" | "Cosmetics and Perfume" | "Jewellery" | "Fashion" | "Food";
  before: string;
  after: string;
  description: string;
  deliverables: string;
}

export const portfolioCategories = [
  "All",
  "Cosmetics and Perfume",
  "Jewellery",
  "Electronics",
  "Fashion",
  "Food",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "botanical-serum",
    title: "Lumière Radiance Botanical Serum",
    category: "Cosmetics and Perfume",
    before: "/portfolio/botanical-serum-before.jpg",
    after: "/portfolio/botanical-serum-after.jpg",
    description:
      "Converted a phone snapshot on a plain white tabletop into a sunlit travertine podium showcase with water reflections and botanical accents.",
    deliverables: "Podium Setup, Water Refraction, Crisp Label Retention",
  },
  {
    id: "emerald-pendant",
    title: "18K Heritage Emerald Pendant",
    category: "Jewellery",
    before: "/portfolio/emerald-pendant-before.jpg",
    after: "/portfolio/emerald-pendant-after.jpg",
    description:
      "Draped over dark emerald velvet and travertine stone with directional rim lighting and sharp facet sparkle.",
    deliverables: "Velvet Display, Prismatic Facet Sparkle, 100% Geometry Match",
  },
  {
    id: "cream-jar",
    title: "Hydra-Luxe Ceramide Moisturizer",
    category: "Cosmetics and Perfume",
    before: "/portfolio/cream-jar-before.jpg",
    after: "/portfolio/cream-jar-after.jpg",
    description:
      "Simple desk photo transformed into a beauty editorial setup with soft morning light and realistic glass caustics.",
    deliverables: "Luxury Lighting, Frosted Glass Shader, Soft Texture Highlights",
  },
  {
    id: "minimalist-watch",
    title: "Vanguard Chronograph Wristwatch",
    category: "Electronics",
    before: "/portfolio/minimalist-watch-before.jpg",
    after: "/portfolio/minimalist-watch-after.jpg",
    description:
      "Casual flat lay elevated to a dark architectural slate podium with high-contrast metallic edge lighting.",
    deliverables: "Brushed Steel Highlights, Dark Moody Lighting, Dial Clarity",
  },
  {
    id: "malabar-coffee",
    title: "Monsoon Malabar Single-Origin Coffee",
    category: "Food",
    before: "/portfolio/malabar-coffee-before.jpg",
    after: "/portfolio/malabar-coffee-after.jpg",
    description:
      "Raw pouch snapshot placed into an artisanal café setting with fresh roasted coffee beans and morning sunbeams.",
    deliverables: "Sensory Café Setting, Warm Sunbeam Glow, Matte Pouch Texture",
  },
  {
    id: "leather-tote",
    title: "Vachetta Tan Handcrafted Leather Tote",
    category: "Fashion",
    before: "/portfolio/leather-tote-before.jpg",
    after: "/portfolio/leather-tote-after.jpg",
    description:
      "Cardboard floor shot re-architected on a warm stone plinth with editorial fashion styling.",
    deliverables: "Leather Grain Preservation, Brass Hardware Sheen, Editorial Tone",
  },
];
