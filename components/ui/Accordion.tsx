"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, className }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className={cn("divide-y divide-cream/10", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="py-4">
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between text-left py-2 text-base sm:text-lg font-medium text-cream hover:text-accent transition-colors gap-4"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-cream/60 transition-transform duration-300 shrink-0",
                  isOpen && "rotate-180 text-accent"
                )}
                strokeWidth={1.5}
              />
            </button>
            {isOpen && (
              <div className="pt-2 pb-3 text-sm sm:text-base text-cream/70 leading-relaxed font-sans pr-6">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
