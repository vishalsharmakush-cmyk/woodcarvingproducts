"use client";

import { FURNITURE_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
}

export function StepFurnitureType({ value, onChange, onNext }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        What are you looking for?
      </h2>
      <p className="text-ash text-center mb-12">
        Select the type of furniture you&apos;d like us to craft for you
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {FURNITURE_TYPES.map((ft) => (
          <button
            key={ft.value}
            onClick={() => {
              onChange(ft.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "p-6 border text-center transition-all duration-300 hover:border-gold",
              value === ft.value
                ? "border-gold bg-gold/5 text-obsidian"
                : "border-silver/20 text-ash"
            )}
          >
            <span className="text-sm font-medium">{ft.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
