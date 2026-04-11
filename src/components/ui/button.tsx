import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-500",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          {
            "bg-gold text-obsidian hover:bg-gold-light active:bg-gold-dark":
              variant === "primary",
            "bg-obsidian text-ivory hover:bg-charcoal":
              variant === "secondary",
            "border border-gold text-gold hover:bg-gold hover:text-obsidian":
              variant === "outline",
            "text-gold hover:text-gold-light bg-transparent":
              variant === "ghost",
          },
          {
            "text-sm px-4 py-2.5": size === "sm",
            "text-sm px-6 py-3.5": size === "md",
            "text-base px-8 py-4": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
