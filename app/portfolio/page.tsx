import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Before & After Portfolio | AI Product Photography Transformations",
  description:
    "Inspect our before-and-after product photography portfolio. See how raw, badly lit mobile phone photos are converted into clean, premium studio-style commercial imagery.",
  openGraph: {
    title: "Before & After Portfolio | Mangala Tech Studio",
    description:
      "Real before/after comparisons of raw phone photos transformed into commercial studio photography.",
    images: ["/portfolio/botanical-serum-after.jpg"],
  },
};

export default function PortfolioPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            REAL BEFORE / AFTER SHOWCASE
          </span>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-cream tracking-tight">
            Our Work<span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-cream/75 font-sans leading-relaxed">
            Drag the handle on any card below to compare the original unedited phone photograph on the left with the final commercial studio visual on the right.
          </p>
        </div>

        {/* Portfolio Grid */}
        <PortfolioGrid />
      </div>

      <div className="mt-20">
        <FinalCta />
      </div>
    </div>
  );
}
