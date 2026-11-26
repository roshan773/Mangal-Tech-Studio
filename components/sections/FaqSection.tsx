import React from "react";
import { faqs } from "@/content/faq";
import { Accordion } from "@/components/ui/Accordion";

export const FaqSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-forest border-t border-cream/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            COMMON QUESTIONS
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-cream tracking-tight">
            Frequently Asked Questions<span className="text-accent">.</span>
          </h2>
          <p className="text-sm sm:text-base text-cream/70 font-sans">
            Everything you need to know about photo requirements, delivery times, revisions, and usage rights.
          </p>
        </div>

        <div className="bg-forest-surface/70 rounded-card border border-cream/15 p-6 sm:p-10 shadow-lg">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
};
