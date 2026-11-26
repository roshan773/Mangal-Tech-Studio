import type { Metadata } from "next";
import { Check, ShieldAlert, Sparkles, HeartHandshake } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About Mangala Tech Studio | Founder Story & Philosophy",
  description:
    "Why Mangala Tech Studio was built: making high-end studio product visuals accessible for Indian sellers on Amazon, Flipkart, Meesho, and Instagram.",
};

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24 space-y-20">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            FOUNDER-LED & BUILT IN INDIA
          </span>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-cream tracking-tight">
            Our Story & Values<span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-cream/75 font-sans leading-relaxed">
            Why we started Mangala Tech Studio and how we help Indian small businesses look like funded D2C brands.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-cream/80 font-sans leading-relaxed">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-cream tracking-tight">
              The Reality of Traditional Photography for Indian Sellers
            </h2>
            <p>
              Across India, hundreds of thousands of incredible entrepreneurs make handmade jewellery, craft skincare formulas, design apparel, and source specialty goods. Yet when they launch on Amazon, Flipkart, Meesho, or Instagram, their products compete against VC-backed brands with ₹50,000 photoshoot budgets.
            </p>
            <p>
              Traditional commercial studios demand studio rent, prop stylists, professional lighting directors, and risky courier shipping. On the other hand, generic consumer AI image generators frequently hallucinate: they change container shapes, invent fake labels, and smudge logos.
            </p>
            <p className="font-medium text-cream border-l-2 border-accent pl-4">
              Mangala Tech Studio was born to fix this. We combine the speed of AI-assisted scene generation with human commercial art direction and strict quality control.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-forest-surface p-8 rounded-card border border-cream/15 space-y-6 shadow-xl">
              <span className="text-xs font-semibold text-accent uppercase tracking-wider block">
                Our Three Core Pillars
              </span>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-cream">
                      Accuracy to the Real Product
                    </h3>
                    <p className="text-xs text-cream/70 leading-relaxed font-sans mt-0.5">
                      Your customer receives exactly what they see. Labels, typography, logos, and packaging shapes stay 100% faithful to the original.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-cream">
                      Fair, Accessible Pricing
                    </h3>
                    <p className="text-xs text-cream/70 leading-relaxed font-sans mt-0.5">
                      Fixed packages starting from ₹499 in INR without expensive retainers or subscription traps.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-cream">
                      Speed Built for E-commerce
                    </h3>
                    <p className="text-xs text-cream/70 leading-relaxed font-sans mt-0.5">
                      Delivered in 24 to 48 hours directly to your inbox and WhatsApp so you can launch promotions immediately.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What We Will NEVER Do Section */}
        <div className="bg-forest-surface/40 rounded-card border border-cream/15 p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">
              OUR INTEGRITY GUARANTEE
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-cream">
              What We Will Never Do<span className="text-accent">.</span>
            </h2>
            <p className="text-xs sm:text-sm text-cream/70 font-sans">
              Clear boundaries that protect your brand and customer trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 font-sans text-xs sm:text-sm">
            <div className="flex items-start gap-3 bg-forest-darkest/60 p-4 rounded-md border border-cream/10">
              <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cream block">Never alter your product design:</strong>
                <span className="text-cream/70">
                  We will never change your bottle dimensions, invent fake labels, or alter your product colors.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-forest-darkest/60 p-4 rounded-md border border-cream/10">
              <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cream block">Never resell or publish your images:</strong>
                <span className="text-cream/70">
                  Your source product photographs and final renders belong strictly to you. We never share them without your written consent.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-forest-darkest/60 p-4 rounded-md border border-cream/10">
              <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cream block">Never use raw uninspected AI:</strong>
                <span className="text-cream/70">
                  Every deliverable is reviewed and retouched by a real digital artist before you ever see it.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-forest-darkest/60 p-4 rounded-md border border-cream/10">
              <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cream block">Never lock you into subscriptions:</strong>
                <span className="text-cream/70">
                  No hidden monthly fees, recurring billing, or credit expiration. You pay only when you have items to photograph.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FinalCta />
    </div>
  );
}
