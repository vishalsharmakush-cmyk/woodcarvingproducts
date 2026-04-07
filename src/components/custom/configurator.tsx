"use client";

import { useState } from "react";
import { StepFurnitureType } from "./step-furniture-type";
import { StepStyle } from "./step-style";
import { StepWood } from "./step-wood";
import { StepBudget } from "./step-budget";
import { StepUpload } from "./step-upload";
import { StepDescription } from "./step-description";
import { StepContact } from "./step-contact";
import type { CustomFormData } from "@/lib/types";
import { cn } from "@/lib/utils";

const STEPS = [
  "Furniture Type",
  "Style",
  "Wood",
  "Budget",
  "Inspiration",
  "Vision",
  "Contact",
] as const;

const INITIAL_DATA: CustomFormData = {
  furnitureType: "",
  style: "",
  woodType: "",
  budget: "",
  description: "",
  imageFile: null,
  name: "",
  phone: "",
  city: "",
};

export function Configurator() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<CustomFormData>(INITIAL_DATA);

  const update = (fields: Partial<CustomFormData>) => {
    setData((prev) => ({ ...prev, ...fields }));
  };

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-4">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-500",
                  i < step
                    ? "bg-gold text-obsidian"
                    : i === step
                    ? "border-2 border-gold text-gold"
                    : "border border-silver/30 text-silver"
                )}
              >
                {i < step ? "✓" : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "hidden sm:block w-12 lg:w-20 h-px mx-2 transition-colors duration-500",
                    i < step ? "bg-gold" : "bg-silver/20"
                  )}
                />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-xs tracking-[0.2em] uppercase text-ash">
          Step {step + 1} of {STEPS.length} — {STEPS[step]}
        </p>
      </div>

      {/* Step Content */}
      <div className="min-h-[400px]">
        {step === 0 && (
          <StepFurnitureType
            value={data.furnitureType}
            onChange={(v) => update({ furnitureType: v })}
            onNext={next}
          />
        )}
        {step === 1 && (
          <StepStyle
            value={data.style}
            onChange={(v) => update({ style: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 2 && (
          <StepWood
            value={data.woodType}
            onChange={(v) => update({ woodType: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 3 && (
          <StepBudget
            value={data.budget}
            onChange={(v) => update({ budget: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 4 && (
          <StepUpload
            value={data.imageFile}
            onChange={(f) => update({ imageFile: f })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 5 && (
          <StepDescription
            value={data.description}
            onChange={(v) => update({ description: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 6 && (
          <StepContact data={data} onUpdate={update} onBack={back} />
        )}
      </div>
    </div>
  );
}
