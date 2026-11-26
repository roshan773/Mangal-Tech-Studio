"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioItems } from "@/content/portfolio";
import { BeforeAfterSlider } from "@/components/portfolio/BeforeAfterSlider";
import { Button } from "@/components/ui/Button";

export const BeforeAfterShowcase: React.FC = () => {
  // Use first 3 portfolio items for the home showcase tabs
  const showcaseItems = portfolioItems.slice(0, 3);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentItem = showcaseItems[selectedIndex];

  return (
    <section className="py-20 md:py-28 bg-forest">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-cream/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              REAL BEFORE & AFTER COMPARISON
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-cream tracking-tight">
              See the Transformation<span className="text-accent">.</span>
            </h2>
            <p className="text-sm sm:text-base text-cream/70 max-w-xl mt-2 font-sans">
              Drag the interactive handle across each product to inspect how flat phone snapshots become high-converting commercial photography.
            </p>
          </div>

          {/* Selectable Thumbnail / Tabs */}
          <div className="flex flex-wrap gap-2">
            {showcaseItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setSelectedIndex(idx)}
                className={`text-xs px-4 py-2 rounded-full font-medium transition-all ${
                  selectedIndex === idx
                    ? "bg-accent text-forest-darkest font-semibold shadow-sm"
                    : "bg-forest-surface text-cream/80 hover:text-cream border border-cream/15"
                }`}
              >
                {item.title.split(" ")[0]} ({item.category.split(" ")[0]})
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Showcase Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <BeforeAfterSlider
              beforeImage={currentItem.before}
              afterImage={currentItem.after}
              beforeAlt={`${currentItem.title} before photo`}
              afterAlt={`${currentItem.title} studio transformation`}
              beforeLabel="ORDINARY PHONE PHOTO"
              afterLabel="STUDIO TRANSFORMATION"
              className="max-h-[560px]"
            />
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-forest-surface/70 p-6 sm:p-8 rounded-card border border-cream/15 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Case Showcase
              </span>
              <h3 className="font-serif font-bold text-2xl text-cream">
                {currentItem.title}
              </h3>
              <p className="text-sm text-cream/80 leading-relaxed font-sans">
                {currentItem.description}
              </p>

              <div className="pt-2 border-t border-cream/10 text-xs text-cream/70 space-y-2">
                <div>
                  <span className="text-accent font-semibold">Deliverables:</span>{" "}
                  {currentItem.deliverables}
                </div>
                <div>
                  <span className="text-accent font-semibold">Integrity:</span>{" "}
                  100% original labels, logo, and physical dimensions preserved.
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <Button href="/order" variant="primary" size="md">
                  Order Visuals for Your Product
                </Button>
                <Link
                  href="/portfolio"
                  className="text-xs text-cream/70 hover:text-accent font-medium flex items-center gap-1 justify-center transition-colors"
                >
                  View All Portfolio Showcases <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
