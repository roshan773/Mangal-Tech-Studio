import type { Metadata } from "next";
import { services } from "@/content/services";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { ArrowRight, Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Studio Deliverables",
  description:
    "Explore studio-style imagery, lifestyle scenes, marketplace-ready cutouts, social media creatives, and bulk catalog processing for Indian e-commerce sellers.",
};

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24 space-y-20">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            SERVICES & DELIVERABLES
          </span>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-cream tracking-tight">
            Commercial Studio Services<span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-cream/75 font-sans leading-relaxed">
            Every service includes brand-aligned art direction, photorealistic lighting, natural shadows, and human artist quality review.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="bg-forest-surface/70 rounded-card border border-cream/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-cream/35 transition-all duration-300"
            >
              <div className="space-y-4">
                <span className="text-xs font-semibold text-accent font-sans uppercase tracking-wider">
                  0{idx + 1} &bull; Best for {service.bestFor.split(",")[0]}
                </span>
                <h2 className="font-serif font-bold text-2xl text-cream">
                  {service.title}
                </h2>
                <p className="text-xs sm:text-sm text-cream/75 leading-relaxed font-sans">
                  {service.shortDescription}
                </p>

                <div className="pt-3 border-t border-cream/10 space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-cream/50 font-semibold block">
                    What you get:
                  </span>
                  <ul className="space-y-2 text-xs text-cream/80 font-sans">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-cream/10">
                <Button
                  href={`/order?service=${service.slug}`}
                  variant="primary"
                  size="sm"
                  className="w-full justify-between"
                >
                  <span>Order with this service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table: Traditional Studio Shoot vs Mangala Tech Studio */}
        <div className="bg-forest-surface/50 rounded-card border border-cream/15 p-6 sm:p-10 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">
              HONEST COMPARISON
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-cream">
              Traditional Studio vs. Mangala Tech Studio<span className="text-accent">.</span>
            </h2>
            <p className="text-xs sm:text-sm text-cream/70 font-sans">
              Why Indian D2C and marketplace sellers are switching from physical shoots to our managed service.
            </p>
          </div>

          <div className="overflow-x-auto pt-4">
            <table className="w-full text-left text-xs sm:text-sm text-cream/80 border-collapse">
              <thead>
                <tr className="border-b border-cream/15 text-cream">
                  <th className="py-3 px-4 font-serif font-bold text-base">Aspect</th>
                  <th className="py-3 px-4 font-serif font-bold text-base text-cream/60">
                    Traditional Studio Shoot
                  </th>
                  <th className="py-3 px-4 font-serif font-bold text-base text-accent">
                    Mangala Tech Studio
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream/10 font-sans">
                <tr>
                  <td className="py-4 px-4 font-semibold text-cream">Inventory Shipping</td>
                  <td className="py-4 px-4 text-cream/60 flex items-center gap-1.5">
                    <X className="w-4 h-4 text-red-400 shrink-0" />
                    <span>Requires courier packing, insurance & risk of breakage</span>
                  </td>
                  <td className="py-4 px-4 text-cream font-medium">
                    <span className="flex items-center gap-1.5 text-accent">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      <span>Zero shipping. Snap photos with your phone and upload</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-cream">Turnaround Time</td>
                  <td className="py-4 px-4 text-cream/60">
                    Typically 2 to 4 weeks (scheduling, booking, delivery)
                  </td>
                  <td className="py-4 px-4 text-cream font-medium">
                    <span className="text-accent font-semibold">24 to 48 hours</span> standard delivery
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-cream">Cost per SKU</td>
                  <td className="py-4 px-4 text-cream/60">
                    ₹5,000 to ₹25,000+ (studio rent, photographer, assistant)
                  </td>
                  <td className="py-4 px-4 text-cream font-medium">
                    <span className="text-accent font-semibold">Starts at ₹499</span> for 5 studio images
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-cream">Background Flexibility</td>
                  <td className="py-4 px-4 text-cream/60">
                    Fixed to the physical sets and props rented on that day
                  </td>
                  <td className="py-4 px-4 text-cream font-medium">
                    Infinite options (marble podiums, cozy hearth, botanical)
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-cream">Product Accuracy</td>
                  <td className="py-4 px-4 text-cream/60">
                    Manual dust, fingerprints, and glare issues on physical lens
                  </td>
                  <td className="py-4 px-4 text-cream font-medium">
                    Flawless edge isolation, label retention & human artist review
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <FinalCta />
    </div>
  );
}
