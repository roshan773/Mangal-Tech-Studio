import React, { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  children: ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  external,
  children,
  className,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none rounded-pill active:scale-[0.98]";

  const sizeStyles = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-sm px-5 py-2.5 gap-2",
    lg: "text-base px-6 py-3.5 gap-2.5 shadow-sm",
  };

  const variantStyles = {
    primary:
      "bg-accent hover:bg-accent-hover text-forest-darkest font-semibold shadow-sm hover:shadow-accent/25 hover:shadow-md",
    secondary:
      "bg-forest-light hover:bg-forest text-cream border border-cream/15 hover:border-cream/30",
    outline:
      "border border-cream/30 hover:border-cream text-cream hover:bg-cream/10",
    ghost: "text-cream/80 hover:text-cream hover:bg-cream/5",
  };

  const computedClass = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={computedClass}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={computedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={computedClass} {...props}>
      {children}
    </button>
  );
};
