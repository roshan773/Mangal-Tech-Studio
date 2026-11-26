"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300 w-full",
          isScrolled
            ? "bg-forest-darkest/90 backdrop-blur-md border-b border-cream/10 py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 relative shrink-0">
              <Image
                src="/logo.svg"
                alt="Mangala Tech Studio Logo"
                width={36}
                height={36}
                className="w-full h-full"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg text-cream tracking-tight group-hover:text-accent transition-colors leading-none">
                Mangala Tech Studio<span className="text-accent">.</span>
              </span>
              <span className="text-[10px] text-cream/60 tracking-wider font-sans uppercase mt-1">
                From Simple to Studio
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-accent",
                    isActive ? "text-accent font-semibold" : "text-cream/80"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-4">
            <Button href="/order" variant="primary" size="sm">
              Order Now <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-cream hover:text-accent focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-forest-darkest/98 backdrop-blur-xl flex flex-col justify-between p-6 pt-24 md:hidden animate-in fade-in duration-200">
          <nav className="flex flex-col gap-6 text-xl font-serif">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "py-2 border-b border-cream/10 transition-colors",
                  pathname === link.href ? "text-accent" : "text-cream/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-4 pt-6 border-t border-cream/10">
            <Button href="/order" variant="primary" size="lg" className="w-full">
              Order Now <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              href={siteConfig.whatsapp.url}
              external
              variant="secondary"
              size="lg"
              className="w-full"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
