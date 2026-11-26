"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, Palette, Wand2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    number: "01",
    title: "Send your photos",
    description:
      "Take ordinary, raw photos of your product using your mobile phone. A simple table or plain background is all we need.",
    icon: Camera,
    image: "/portfolio/botanical-serum-before.jpg",
  },
  {
    number: "02",
    title: "Choose a style",
    description:
      "Pick your desired aesthetic: clean studio podiums, warm lifestyle interior, Amazon pure white, or vibrant social media concepts.",
    icon: Palette,
    image: "/portfolio/cream-jar-before.jpg",
  },
  {
    number: "03",
    title: "We create studio visuals",
    description:
      "Our AI-assisted pipeline crafts photorealistic lighting, natural shadows, and environments, polished through rigorous human artist review.",
    icon: Wand2,
    image: "/portfolio/botanical-serum-after.jpg",
  },
  {
    number: "04",
    title: "Download and sell",
    description:
      "Receive high-resolution master images in 24-48 hours with full commercial rights. Upload directly to Amazon, Flipkart, or Instagram.",
    icon: CheckCircle2,
    image: "/portfolio/emerald-pendant-after.jpg",
  },
];

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-20 md:py-28 bg-forest-darkest border-t border-cream/10">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            Simple 4-Step Process
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-cream tracking-tight">
            How It Works<span className="text-accent">.</span>
          </h2>
          <p className="text-sm sm:text-base text-cream/70 font-sans">
            No expensive camera crews, studio rent, or risky inventory shipping. Everything is handled digitally in hours.
          </p>
        </div>

        {/* Pinned / Responsive Step Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Step Interactive Cards */}
          <div className="lg:col-span-6 space-y-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "p-6 rounded-card border transition-all duration-300 cursor-pointer flex gap-4 items-start select-none",
                    isActive
                      ? "bg-forest-surface border-accent/60 shadow-md shadow-accent/5"
                      : "bg-forest-surface/30 border-cream/10 hover:border-cream/25 hover:bg-forest-surface/50"
                  )}
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-accent text-forest-darkest font-bold"
                        : "bg-forest-light text-cream/70"
                    )}
                  >
                    {step.number}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-lg text-cream flex items-center gap-2">
                      <span>{step.title}</span>
                      {isActive && (
                        <Icon className="w-4 h-4 text-accent" strokeWidth={2} />
                      )}
                    </h3>
                    <p className="text-xs sm:text-sm text-cream/70 font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Pinned Step Visual Preview */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] rounded-card overflow-hidden border border-cream/15 bg-forest-surface/50 shadow-2xl">
              <Image
                src={STEPS[activeStep].image}
                alt={`Step ${STEPS[activeStep].number}: ${STEPS[activeStep].title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-darkest/90 via-transparent to-transparent flex items-end p-6">
                <div className="space-y-1">
                  <span className="text-[10px] text-accent font-semibold tracking-wider uppercase">
                    Step {STEPS[activeStep].number} in action
                  </span>
                  <p className="font-serif text-lg text-cream font-bold">
                    {STEPS[activeStep].title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
