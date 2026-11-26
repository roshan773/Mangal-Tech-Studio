"use client";

import React, { useState } from "react";
import { portfolioCategories, PortfolioCategory } from "@/content/portfolio";
import { cn } from "@/lib/utils";

interface FilterChipsProps {
  activeCategory: PortfolioCategory;
  onSelectCategory: (cat: PortfolioCategory) => void;
  className?: string;
}

export const FilterChips: React.FC<FilterChipsProps> = ({
  activeCategory,
  onSelectCategory,
  className,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Filter portfolio projects by category"
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {portfolioCategories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(cat)}
            className={cn(
              "text-xs sm:text-sm px-4 py-2 rounded-full font-medium transition-all duration-200 border",
              isActive
                ? "bg-accent text-forest-darkest border-accent font-semibold shadow-sm"
                : "bg-forest-surface/70 hover:bg-forest-surface text-cream/80 border-cream/15 hover:border-cream/30"
            )}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};
