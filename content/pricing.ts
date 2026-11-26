export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  rawPrice: number;
  highlighted?: boolean;
  tagline: string;
  imageCount: string;
  features: string[];
  turnaround: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "₹499",
    rawPrice: 499,
    tagline: "Ideal for testing a single new SKU or updating a key product listing.",
    imageCount: "5 Studio Images",
    turnaround: "24-48 Hours",
    features: [
      "5 Studio-Style Product Images",
      "1 Product / SKU",
      "Clean Podiums or Neutral Studio Backdrops",
      "Lighting & Natural Shadow Physics",
      "Full Commercial Usage Rights Included",
      "Revisions on Request",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "₹1,799",
    rawPrice: 1799,
    highlighted: true,
    tagline: "Our most chosen plan for active Amazon, Meesho, and Instagram brands.",
    imageCount: "20 Studio & Lifestyle Images",
    turnaround: "24-48 Hours",
    features: [
      "20 Studio & Lifestyle Product Images",
      "Up to 3 Products / SKUs",
      "Studio Podiums + Aspirational Lifestyle Scenes",
      "Marketplace White Background Crops (Amazon / Flipkart)",
      "Instagram Feed (4:5) & Story (9:16) Crops Included",
      "Full Commercial Usage Rights Included",
      "Priority WhatsApp Creative Support",
      "Unlimited Revisions on Request",
    ],
  },
  {
    id: "catalogue",
    name: "Catalogue",
    price: "₹3,999",
    rawPrice: 3999,
    tagline: "Built for brands scaling catalog ranges, festive collections, and ad runs.",
    imageCount: "50 Images + Multi-Scene",
    turnaround: "48-72 Hours",
    features: [
      "50 Premium Studio & Lifestyle Images",
      "Up to 10 Products / SKUs",
      "Multi-angle compositions & detail macro visuals",
      "Custom Scene Environments tailored to your Brand Book",
      "Bulk export bundles for Shopify, Amazon, and Meesho",
      "Dedicated Creative Lead & Priority Turnaround",
      "Full Commercial Usage Rights Included",
      "Unlimited Revisions on Request",
    ],
  },
];
