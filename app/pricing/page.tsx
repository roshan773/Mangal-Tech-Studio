import type { Metadata } from "next";
import { Check, MessageCircle } from "lucide-react";
import { pricingPlans } from "@/content/pricing";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Pricing Plans & Packages in INR",
  description:
    "Transparent pricing for studio product photography starting at ₹499. Includes 5 to 50+ images, commercial license, revisions, and rapid 24-48h delivery.",
};

export default function PricingPage() {
  return (
    <div className="py-16 md:py-24 space-y-20">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            CLEAR & HONEST PRICING
          </span>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-cream tracking-tight">
            Plans for Growing Indian Brands<span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-cream/75 font-sans leading-relaxed">
            No hidden retouching fees or monthly lock-in contracts. Pay per bundle, review proofs, and download commercial high-res assets.
          </p>
        </div>

        {/* 3 Main Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-card border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                plan.highlighted
                  ? "bg-forest-surface border-accent shadow-2xl shadow-accent/10 ring-1 ring-accent"
                  : "bg-forest-surface/40 border-cream/15 hover:border-cream/30"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-forest-darkest font-semibold text-[11px] uppercase tracking-wider px-3.5 py-0.5 rounded-full shadow-md">
                  Most Chosen Plan
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h2 className="font-serif font-bold text-2xl text-cream">
                    {plan.name}
                  </h2>
                  <p className="text-xs text-cream/60 mt-1 min-h-[32px] leading-relaxed font-sans">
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

                <ul className="space-y-3 pt-4 border-t border-cream/10 text-xs text-cream/80 font-sans">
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
                  Order {plan.name}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom / Bulk Catalogue Block */}
        <div className="bg-forest-surface/70 rounded-card border border-cream/20 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              HIGH-VOLUME DISCOUNTS
            </span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-cream">
              Need 50+ Images or Bulk Catalog Processing?
            </h3>
            <p className="text-xs sm:text-sm text-cream/70 leading-relaxed font-sans">
              We offer dedicated volume rates for wholesalers, jewellery distributors, and catalog launches. Talk directly with our creative lead for custom quotes and pipeline scheduling.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <Button
              href={siteConfig.whatsapp.url}
              external
              variant="primary"
              size="lg"
              className="gap-2"
            >
              <MessageCircle className="w-4 h-4 text-forest-darkest" />
              <span>Talk to Us on WhatsApp</span>
            </Button>
          </div>
        </div>

        {/* Payment & Invoice Note */}
        <div className="border border-cream/10 rounded-card p-6 bg-forest-darkest/60 text-xs text-cream/60 space-y-2 font-sans">
          <p className="font-semibold text-cream/80">
            Payment & Invoice Details:
          </p>
          <p>
            We accept all Indian digital payment methods including UPI (Google Pay, PhonePe, Paytm, BHIM), Net Banking (NEFT/IMPS), and official business GST invoices. You will receive proof previews for review before final master image release.
          </p>
        </div>
      </div>

      <FaqSection />
      <FinalCta />
    </div>
  );
}
