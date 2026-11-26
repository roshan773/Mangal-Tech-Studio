import React from "react";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { BeforeAfterShowcase } from "@/components/sections/BeforeAfterShowcase";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  // Structured JSON-LD schema for LocalBusiness / Organization & FAQ
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://mangaltechstudio.vercel.app/#organization",
        name: "Mangala Tech Studio",
        url: "https://mangaltechstudio.vercel.app",
        logo: "https://mangaltechstudio.vercel.app/logo.svg",
        description:
          "AI-assisted product photography service based in India. We turn ordinary smartphone product photos into clean, premium, studio-style visuals.",
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        priceRange: "₹499 - ₹3999",
        telephone: "+919974832889",
        sameAs: ["https://instagram.com/mangala_tech_studio"],
      },
      {
        "@type": "WebSite",
        "@id": "https://mangaltechstudio.vercel.app/#website",
        url: "https://mangaltechstudio.vercel.app",
        name: "Mangala Tech Studio",
        publisher: {
          "@id": "https://mangaltechstudio.vercel.app/#organization",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustStrip />
      <BeforeAfterShowcase />
      <HowItWorks />
      <ServicesPreview />
      <PricingPreview />
      <FaqSection />
      <FinalCta />
    </>
  );
}
