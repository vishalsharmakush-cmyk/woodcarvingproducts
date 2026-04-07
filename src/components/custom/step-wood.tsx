"use client";

import { WOOD_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepWood({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Select your wood
      </h2>
      <p className="text-ash text-center mb-12">
        The soul of your furniture begins with the timber
      </p>

      <div className="space-y-4">
        {WOOD_TYPES.map((w) => (
          <button
            key={w.value}
            onClick={() => {
              onChange(w.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "w-full p-6 border flex items-center justify-between transition-all duration-300 hover:border-gold group",
              value === w.value
                ? "border-gold bg-gold/5"
                : "border-silver/20"
            )}
          >
            <div className="text-left">
              <h3 className="font-heading text-lg text-obsidian group-hover:text-gold transition-colors">
                {w.label}
              </h3>
              <p className="text-sm text-ash mt-1">{w.description}</p>
            </div>
            <div
              className={cn(
                "w-5 h-5 rounded-full border-2 flex-shrink-0 ml-4 transition-all",
                value === w.value
                  ? "border-gold bg-gold"
                  : "border-silver/40"
              )}
            />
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
