"use client";

import { SmartUpload } from "@/components/ui/smart-upload";
import { Button } from "@/components/ui/button";

interface Props {
  value: File | null;
  onChange: (f: File | null) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepUpload({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Share your inspiration
      </h2>
      <p className="text-ash text-center mb-12">
        Upload a photo that captures the look or feel you envision. This is optional.
      </p>

      <div className="max-w-md mx-auto">
        <SmartUpload
          onFile={(file) => onChange(file)}
          label="Inspiration Image"
        />
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
        <Button onClick={onNext} variant={value ? "primary" : "outline"}>
          {value ? "Continue" : "Skip This Step"}
        </Button>
      </div>
    </div>
  );
}
