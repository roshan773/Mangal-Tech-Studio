import React from "react";
import { siteConfig } from "@/content/site";
import { Check } from "lucide-react";

export const TrustStrip: React.FC = () => {
  return (
    <section className="border-y border-cream/10 bg-forest-darkest/60 py-6">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Quick Facts */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-cream/70 font-medium">
            {siteConfig.quickFacts.map((fact) => (
              <div key={fact} className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                <span>{fact}</span>
              </div>
            ))}
          </div>

          {/* Marketplaces Wordmarks */}
          <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold tracking-wider text-cream/40 uppercase">
            {siteConfig.marketplaces.map((item) => (
              <span key={item} className="hover:text-cream/70 transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
