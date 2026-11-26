"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Lazy-load the 3D Canvas strictly on client side
const DynamicHeroScene = dynamic(
  () => import("@/components/three/HeroScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[380px] sm:min-h-[440px] flex items-center justify-center relative rounded-card overflow-hidden bg-forest-surface/40 border border-cream/10">
        <Image
          src="/portfolio/botanical-serum-after.jpg"
          alt="Studio Product Lighting Preview"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-darkest via-forest-darkest/40 to-transparent" />
      </div>
    ),
  }
);

export const Hero: React.FC = () => {
  const [shouldRender3D, setShouldRender3D] = useState<boolean>(false);

  useEffect(() => {
    // Check reduced motion & small screens
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    if (!prefersReducedMotion && !isMobile) {
      setShouldRender3D(true);
    }
  }, []);

  return (
    <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      {/* Subtle Ambient Background Gradient */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-forest-light/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-surface border border-cream/15 text-xs text-cream/90">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>AI Product Photography Service for Indian Brands</span>
            </div>

            <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-cream tracking-tight leading-[1.12]">
              From Simple to <span className="italic text-accent">Studio</span>
              <span className="text-accent">.</span>
            </h1>

            <p className="text-base sm:text-lg text-cream/80 max-w-xl leading-relaxed font-sans">
              We turn ordinary, badly lit phone photos into clean, premium, studio-style product visuals with lighting, shadows, and podiums. Designed for Amazon, Meesho, Flipkart, and Instagram sellers.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button href="/order" variant="primary" size="lg">
                Order Now <ArrowRight className="w-4 h-4" />
              </Button>
              <Button href="/portfolio" variant="secondary" size="lg">
                See Before / After
              </Button>
            </div>

            {/* Key Value Micro-Facts */}
            <div className="pt-8 border-t border-cream/10 grid grid-cols-3 gap-4 text-xs sm:text-sm">
              <div>
                <div className="font-serif font-bold text-xl text-cream">24-48h</div>
                <div className="text-cream/60">Rapid Turnaround</div>
              </div>
              <div>
                <div className="font-serif font-bold text-xl text-cream">₹499</div>
                <div className="text-cream/60">Plans start at</div>
              </div>
              <div>
                <div className="font-serif font-bold text-xl text-cream">100%</div>
                <div className="text-cream/60">Product Fidelity</div>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Podium Moment / Poster */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-card overflow-hidden border border-cream/15 bg-forest-surface/50 shadow-2xl p-2 sm:p-4">
              {shouldRender3D ? (
                <DynamicHeroScene />
              ) : (
                <div className="w-full h-full min-h-[360px] sm:min-h-[420px] relative rounded-card overflow-hidden">
                  <Image
                    src="/portfolio/botanical-serum-after.jpg"
                    alt="Mangala Tech Studio Commercial Lighting Sample"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-darkest/90 via-transparent to-transparent flex items-end p-6">
                    <span className="text-xs text-cream/90 font-medium bg-forest-darkest/80 px-3 py-1.5 rounded-full border border-cream/10">
                      Studio-Style Lighting & Podium
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
