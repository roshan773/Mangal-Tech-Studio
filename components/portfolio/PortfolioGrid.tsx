"use client";

import React, { useState } from "react";
import { portfolioItems, PortfolioCategory } from "@/content/portfolio";
import { BeforeAfterSlider } from "@/components/portfolio/BeforeAfterSlider";
import { FilterChips } from "@/components/portfolio/FilterChips";

export const PortfolioGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Chips */}
      <div className="flex justify-center">
        <FilterChips
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </div>

      {/* Grid of Matched Before/After Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col bg-forest-surface/60 rounded-card border border-cream/15 p-4 overflow-hidden group hover:border-cream/30 transition-all duration-300"
          >
            {/* The Draggable BeforeAfterSlider Component */}
            <BeforeAfterSlider
              beforeImage={item.before}
              afterImage={item.after}
              beforeAlt={`${item.title} - original phone snapshot`}
              afterAlt={`${item.title} - Mangala Tech Studio transformation`}
              beforeLabel="RAW PHOTO"
              afterLabel="STUDIO"
              className="w-full"
            />

            {/* Metadata */}
            <div className="pt-4 flex flex-col justify-between flex-grow space-y-2">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-accent font-semibold">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg text-cream font-bold mt-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-cream/70 line-clamp-2 mt-1.5 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-cream/10 text-[11px] text-cream/50">
                <span className="text-cream/80 font-medium">Deliverables:</span>{" "}
                {item.deliverables}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
