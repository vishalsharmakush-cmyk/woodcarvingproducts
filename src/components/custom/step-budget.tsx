"use client";

import { BUDGET_RANGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepBudget({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Your investment range
      </h2>
      <p className="text-ash text-center mb-12">
        This helps our artisans recommend the right materials and level of detail
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {BUDGET_RANGES.map((b) => (
          <button
            key={b.value}
            onClick={() => {
              onChange(b.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "p-6 border text-center transition-all duration-300 hover:border-gold",
              value === b.value
                ? "border-gold bg-gold/5 text-obsidian"
                : "border-silver/20 text-ash"
            )}
          >
            <span className="text-base font-medium">{b.label}</span>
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
