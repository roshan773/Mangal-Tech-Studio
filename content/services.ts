export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  bestFor: string;
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    id: "studio-style",
    slug: "studio",
    title: "Studio-Style Product Images",
    shortDescription:
      "Clean, minimalist backdrops, architectural pedestals, soft studio lighting, and realistic contact shadows.",
    bestFor: "D2C brands, hero website headers, packaging launches, and catalog listings.",
    deliverables: [
      "Solid, neutral, or marble studio podiums",
      "Directional softbox and rim lighting parity",
      "Natural contact shadows and reflections",
      "High-resolution 300 DPI exports",
    ],
  },
  {
    id: "lifestyle-scenes",
    slug: "lifestyle",
    title: "Lifestyle & Scene Backgrounds",
    shortDescription:
      "Aspirational, context-rich scenes (marble bathrooms, wooden dining tables, sunlit rooms, earthy botanicals) that tell a story.",
    bestFor: "Instagram feeds, promotional banners, Facebook ads, and product lookbooks.",
    deliverables: [
      "Natural lifestyle context tailored to brand mood",
      "Harmonious ambient shadows and light bounce",
      "Curated prop balance that spotlights your product",
      "Multiple crop ratios (1:1, 4:5, 16:9)",
    ],
  },
  {
    id: "marketplace-ready",
    slug: "marketplace",
    title: "Marketplace-Ready Images",
    shortDescription:
      "Pure white background cutouts strictly conforming to Amazon, Flipkart, Meesho, and Shopify specifications.",
    bestFor: "E-commerce sellers, Meesho/Flipkart listings, multi-SKU retail catalogs.",
    deliverables: [
      "100% pure white (#FFFFFF) backgrounds",
      "Compliant margins, dimensions, and aspect ratios",
      "Subtle ground shadow to avoid looking flat or clipped",
      "Optimized for high zoom quality on mobile screens",
    ],
  },
  {
    id: "social-creatives",
    slug: "social",
    title: "Social Media Creatives",
    shortDescription:
      "High-engagement product creatives, Instagram reel covers, seasonal sale graphics, and conversion-optimized ad creatives.",
    bestFor: "Instagram brands, WhatsApp status promotions, and Meta/Google ad campaigns.",
    deliverables: [
      "Vertical 9:16 and 4:5 portrait formats",
      "Vibrant, thumb-stopping color palettes",
      "Campaign and promotional aesthetics",
      "Ready-to-post graphics with room for headline text",
    ],
  },
  {
    id: "bulk-catalogue",
    slug: "bulk",
    title: "Bulk Catalogue Processing (50+ Images)",
    shortDescription:
      "High-throughput volume image generation with rigorous manual QC across entire manufacturer or wholesaler inventories.",
    bestFor: "Manufacturers, jewelry distributors, apparel brands with large seasonal lines.",
    deliverables: [
      "Batch consistency across lighting and perspective",
      "Volume-discounted unit pricing",
      "Organized folder archives ready for bulk inventory upload",
      "Dedicated creative producer and expedited turnaround",
    ],
  },
  {
    id: "website-design",
    slug: "webdesign",
    title: "Website Design & Development",
    shortDescription:
      "Bespoke, high-converting Shopify, Next.js, and WooCommerce storefront design engineered for Indian consumer brands.",
    bestFor: "D2C brands seeking a modern, fast storefront that turns visitors into buyers.",
    deliverables: [
      "Mobile-first responsive UX and custom visual theme",
      "Lightning-fast load speeds and seamless checkout flows",
      "Full integration of your new studio product photography",
      "WhatsApp ordering and Razorpay/Cashfree payment setup",
    ],
  },
];
