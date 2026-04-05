import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "success" | "warning" | "info";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium tracking-wider uppercase rounded-full",
        {
          "bg-charcoal/10 text-charcoal": variant === "default",
          "bg-gold/10 text-gold-dark": variant === "gold",
          "bg-green-50 text-green-700": variant === "success",
          "bg-yellow-50 text-yellow-700": variant === "warning",
          "bg-blue-50 text-blue-700": variant === "info",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
