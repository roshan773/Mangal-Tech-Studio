import React from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { pricingPlans } from "@/content/pricing";
import { Button } from "@/components/ui/Button";

export const PricingPreview: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-forest-darkest border-t border-cream/10">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            TRANSPARENT PRICING
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-cream tracking-tight">
            Simple, Fair Plans in INR<span className="text-accent">.</span>
          </h2>
          <p className="text-sm sm:text-base text-cream/70 font-sans">
            No recurring subscriptions or hidden retouching fees. Pay per bundle with revisions and commercial license included.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-card border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                plan.highlighted
                  ? "bg-forest-surface border-accent shadow-xl shadow-accent/5 ring-1 ring-accent"
                  : "bg-forest-surface/40 border-cream/15 hover:border-cream/30"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-forest-darkest font-semibold text-[11px] uppercase tracking-wider px-3 py-0.5 rounded-full shadow-sm">
                  Most Chosen
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="font-serif font-bold text-2xl text-cream">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-cream/60 mt-1 min-h-[32px] leading-relaxed">
                    {plan.tagline}
                  </p>
                </div>

                <div className="pt-2 border-t border-cream/10 flex items-baseline gap-2">
                  <span className="font-serif font-extrabold text-4xl sm:text-5xl text-cream">
                    {plan.price}
                  </span>
                  <span className="text-xs text-cream/60 font-sans">
                    / {plan.imageCount.split(" ")[0]} images
                  </span>
                </div>

                <div className="text-xs text-accent font-medium">
                  Delivery in {plan.turnaround}
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-cream/10 text-xs text-cream/80">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-cream/10">
                <Button
                  href={`/order?plan=${plan.id}`}
                  variant={plan.highlighted ? "primary" : "secondary"}
                  size="md"
                  className="w-full"
                >
                  Choose {plan.name} Plan
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Details */}
        <div className="text-center pt-4">
          <Link
            href="/pricing"
            className="text-sm text-cream/70 hover:text-accent font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Compare full plan details & bulk catalogue discounts</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
