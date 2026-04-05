import { cn } from "@/lib/utils";
import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label htmlFor={id} className="block text-sm tracking-wide uppercase text-ash">
            {label}
          </label>
        )}
        <textarea
          id={id}
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-silver/30 pb-3 pt-1",
            "text-obsidian placeholder:text-silver/50 resize-none",
            "focus:border-gold focus:outline-none transition-colors duration-300",
            error && "border-rosewood",
            className
          )}
          rows={4}
          {...props}
        />
        {error && <p className="text-sm text-rosewood">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
export { Textarea };
