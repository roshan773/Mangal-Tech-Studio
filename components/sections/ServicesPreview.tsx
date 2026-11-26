import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/content/services";
import { Button } from "@/components/ui/Button";

export const ServicesPreview: React.FC = () => {
  // Preview top 4 services
  const previewServices = services.slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-forest border-t border-cream/10">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              WHAT WE DELIVER
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-cream tracking-tight">
              Services Built for Indian Sellers<span className="text-accent">.</span>
            </h2>
          </div>
          <Button href="/services" variant="secondary" size="md">
            View All 6 Services <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {previewServices.map((service) => (
            <div
              key={service.id}
              className="bg-forest-surface/70 rounded-card border border-cream/15 p-6 sm:p-8 space-y-5 hover:border-cream/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Best For: {service.bestFor}
                </span>
                <h3 className="font-serif font-bold text-2xl text-cream">
                  {service.title}
                </h3>
                <p className="text-sm text-cream/75 leading-relaxed font-sans">
                  {service.shortDescription}
                </p>

                <ul className="space-y-2 pt-2 text-xs text-cream/80">
                  {service.deliverables.slice(0, 3).map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-cream/10">
                <Button
                  href={`/order?service=${service.slug}`}
                  variant="outline"
                  size="sm"
                  className="w-full justify-between"
                >
                  <span>Order with this style</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
