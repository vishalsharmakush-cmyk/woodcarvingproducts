import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label htmlFor={id} className="block text-sm tracking-wide uppercase text-ash">
            {label}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-silver/30 pb-3 pt-1",
            "text-obsidian placeholder:text-silver/50",
            "focus:border-gold focus:outline-none transition-colors duration-300",
            error && "border-rosewood",
            className
          )}
          {...props}
        />
        {error && <p className="text-sm text-rosewood">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
export { Input };
