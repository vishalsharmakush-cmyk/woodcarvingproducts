"use client";

import { STYLES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepStyle({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Choose your style
      </h2>
      <p className="text-ash text-center mb-12">
        Each style reflects a different philosophy of craft and design
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {STYLES.map((s) => (
          <button
            key={s.value}
            onClick={() => {
              onChange(s.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "p-8 border text-left transition-all duration-300 hover:border-gold group",
              value === s.value
                ? "border-gold bg-gold/5"
                : "border-silver/20"
            )}
          >
            <h3 className="font-heading text-xl text-obsidian mb-3 group-hover:text-gold transition-colors">
              {s.label}
            </h3>
            <p className="text-sm text-ash leading-relaxed">
              {s.description}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-start">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
      </div>
    </div>
  );
}
