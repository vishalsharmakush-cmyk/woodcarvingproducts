"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepDescription({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Describe your vision
      </h2>
      <p className="text-ash text-center mb-12">
        Tell us about the look, the feeling, the details you imagine.
        The more you share, the closer we get to your dream.
      </p>

      <div className="max-w-lg mx-auto">
        <Textarea
          id="description"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="I envision a grand dining table with intricate floral carvings along the edges, seating eight, with a warm honey finish..."
          rows={6}
        />
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
        <Button onClick={onNext} variant={value.trim() ? "primary" : "outline"}>
          {value.trim() ? "Continue" : "Skip This Step"}
        </Button>
      </div>
    </div>
  );
}
