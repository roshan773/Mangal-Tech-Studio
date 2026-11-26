import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest-darkest border-t border-cream/10 pt-16 pb-12 text-cream/70 text-sm">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/10">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 relative shrink-0">
                <Image
                  src="/logo.svg"
                  alt="Mangala Tech Studio Logo"
                  width={32}
                  height={32}
                  className="w-full h-full"
                />
              </div>
              <span className="font-serif font-bold text-lg text-cream tracking-tight">
                Mangala Tech Studio<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-cream/70 max-w-sm leading-relaxed">
              AI product photography service based in India. We turn ordinary, badly lit phone photos into clean, premium, studio-style product images for Indian sellers.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-cream/80 hover:text-accent transition-colors"
              >
                <Instagram className="w-4 h-4 text-accent" strokeWidth={1.5} />
                <span>{siteConfig.instagram.handle}</span>
              </a>
              <a
                href={siteConfig.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-cream/80 hover:text-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-accent" strokeWidth={1.5} />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-cream uppercase tracking-wider font-sans">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/portfolio" className="hover:text-accent transition-colors">
                  Before / After Portfolio
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Services & Deliverables
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-accent transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Our Studio
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-accent transition-colors text-accent">
                  Place an Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplaces */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold text-cream uppercase tracking-wider font-sans">
              Marketplaces We Support
            </h4>
            <div className="flex flex-wrap gap-2 pt-1">
              {siteConfig.marketplaces.map((m) => (
                <span
                  key={m}
                  className="text-xs px-2.5 py-1 rounded-md bg-forest-surface border border-cream/10 text-cream/80"
                >
                  {m}
                </span>
              ))}
            </div>
            <p className="text-xs text-cream/50 pt-2 leading-relaxed">
              Standard turnaround within 24 to 48 hours across India. Images delivered with commercial license.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Pan-India Service</span>
            <span>&bull;</span>
            <a
              href={siteConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream flex items-center gap-1"
            >
              Support: {siteConfig.whatsapp.number} <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
