import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const FinalCta: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-forest-darkest relative overflow-hidden border-t border-cream/10">
      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <span className="text-xs uppercase tracking-widest text-accent font-semibold block">
          READY TO ELEVATE YOUR STORE?
        </span>

        <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-cream tracking-tight max-w-2xl mx-auto leading-tight">
          Your products deserve a <span className="italic text-accent">studio</span>
          <span className="text-accent">.</span>
        </h2>

        <p className="text-base sm:text-lg text-cream/80 max-w-xl mx-auto font-sans leading-relaxed">
          Send us your phone photos today and receive magazine-grade commercial visuals in 24 to 48 hours. No studio bookings, no shipping hassle.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/order" variant="primary" size="lg" className="w-full sm:w-auto">
            Order Now <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            href={siteConfig.whatsapp.url}
            external
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </Button>
        </div>

        <p className="text-xs text-cream/50 pt-2 font-sans">
          Starts at ₹499 &bull; Revisions on request &bull; Pan-India Service
        </p>
      </div>
    </section>
  );
};
