"use client";

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  PointerEvent as ReactPointerEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  priority?: boolean;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeAlt = "Original raw unedited product photo",
  afterAlt = "Mangala Tech Studio commercial visual output",
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  className,
  priority = false,
}) => {
  const [position, setPosition] = useState<number>(50);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  // Sweep intro animation once when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasAnimatedRef.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          // Sweep from 50 -> 30 -> 70 -> 50
          setTimeout(() => setPosition(32), 250);
          setTimeout(() => setPosition(68), 750);
          setTimeout(() => setPosition(50), 1250);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = clientX - rect.left;
    let newPos = (relativeX / rect.width) * 100;
    if (newPos < 0) newPos = 0;
    if (newPos > 100) newPos = 100;
    setPosition(newPos);
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    setIsInteracting(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isInteracting) return;
    updatePosition(e.clientX);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    setIsInteracting(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 2;
      setPosition((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 2;
      setPosition((prev) => Math.min(100, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      role="slider"
      aria-label="Before and after product photography comparison slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-card select-none cursor-ew-resize bg-forest-darkest border border-cream/15 group outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
      style={{ touchAction: "pan-y" }}
    >
      {/* 1. Underlying: AFTER Image (Commercial Studio Visual) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          className="object-cover"
        />
        {/* AFTER Label Badge */}
        <div className="absolute top-3 right-3 z-10 pointer-events-none">
          <span className="bg-forest-darkest/90 backdrop-blur-md text-accent border border-accent/30 text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {afterLabel}
          </span>
        </div>
      </div>

      {/* 2. Top Clamped: BEFORE Image (Original Unedited Photo) */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none transition-[clip-path] duration-75 ease-out"
        style={{
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          className="object-cover"
        />
        {/* BEFORE Label Badge */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="bg-forest-darkest/85 backdrop-blur-md text-cream/90 border border-cream/20 text-[10px] sm:text-xs font-medium px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {beforeLabel}
          </span>
        </div>
      </div>

      {/* 3. Slider Handle Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-cream shadow-[0_0_12px_rgba(0,0,0,0.5)] z-20 pointer-events-none transition-[left] duration-75 ease-out"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-cream text-forest-darkest shadow-xl flex items-center justify-center border-2 border-accent transition-transform group-hover:scale-110">
          <MoveHorizontal className="w-4 h-4 text-forest-darkest" strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
};
