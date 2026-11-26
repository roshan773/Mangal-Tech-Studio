import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

export const WhatsAppButton: React.FC = () => {
  return (
    <aside
      aria-label="Direct WhatsApp Support"
      className="fixed bottom-6 right-6 z-40"
    >
      <a
        href={siteConfig.whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mangala Tech Studio on WhatsApp"
        className="group flex items-center gap-2.5 bg-forest-surface/90 hover:bg-forest hover:border-accent/60 backdrop-blur-md border border-cream/20 text-cream px-4 py-2.5 rounded-full shadow-lg transition-all duration-200 select-none hover:shadow-accent/20 hover:scale-[1.02]"
      >
        <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
          <MessageCircle className="w-4 h-4 fill-current" />
        </span>
        <div className="flex flex-col text-left pr-1">
          <span className="text-[10px] text-cream/60 font-sans tracking-wider uppercase leading-none">
            Have a question?
          </span>
          <span className="text-xs font-semibold text-cream group-hover:text-accent transition-colors mt-0.5">
            Chat on WhatsApp
          </span>
        </div>
      </a>
    </aside>
  );
};
