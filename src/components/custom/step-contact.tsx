"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { submitCustomRequest } from "@/actions/custom-requests";
import { uploadImage } from "@/actions/upload";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  FURNITURE_TYPES,
  STYLES,
  WOOD_TYPES,
  BUDGET_RANGES,
} from "@/lib/constants";
import type { CustomFormData } from "@/lib/types";

interface Props {
  data: CustomFormData;
  onUpdate: (fields: Partial<CustomFormData>) => void;
  onBack: () => void;
}

function getLabel(
  list: readonly { value: string; label: string }[],
  value: string
): string {
  return list.find((i) => i.value === value)?.label ?? value;
}

export function StepContact({ data, onUpdate, onBack }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = data.name.trim() && data.phone.trim();

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);

    try {
      let imageUrl: string | null = null;

      if (data.imageFile) {
        const formData = new FormData();
        formData.append("file", data.imageFile);
        imageUrl = await uploadImage(formData);
      }

      await submitCustomRequest({
        name: data.name,
        phone: data.phone,
        city: data.city,
        furniture_type: data.furnitureType,
        style: data.style,
        wood_type: data.woodType,
        budget: data.budget,
        description: data.description,
        image_url: imageUrl,
      });

      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or contact us directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl({
    type: "custom",
    furnitureType: getLabel(FURNITURE_TYPES, data.furnitureType),
    style: getLabel(STYLES, data.style),
    woodType: getLabel(WOOD_TYPES, data.woodType),
    budget: getLabel(BUDGET_RANGES, data.budget),
    description: data.description,
    name: data.name,
  });

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl text-gold">✓</span>
        </div>
        <h2 className="font-heading text-3xl text-obsidian mb-4">
          Your Vision Has Been Received
        </h2>
        <p className="text-ash max-w-md mx-auto mb-10">
          Our design consultant will review your requirements and reach out shortly.
          For an instant conversation:
        </p>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Button size="lg">
            Continue on WhatsApp
          </Button>
        </a>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Almost there
      </h2>
      <p className="text-ash text-center mb-12">
        Share your contact details so our design consultant can reach you
      </p>

      <div className="max-w-md mx-auto space-y-8">
        <Input
          id="name"
          label="Your Name"
          value={data.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          placeholder="e.g. Priya Sharma"
          required
        />
        <Input
          id="phone"
          label="Phone / WhatsApp Number"
          value={data.phone}
          onChange={(e) => onUpdate({ phone: e.target.value })}
          placeholder="e.g. +91 98765 43210"
          type="tel"
          required
        />
        <Input
          id="city"
          label="City (optional)"
          value={data.city}
          onChange={(e) => onUpdate({ city: e.target.value })}
          placeholder="e.g. Mumbai"
        />

        {error && (
          <p className="text-sm text-rosewood text-center">{error}</p>
        )}

        <Button
          size="lg"
          className="w-full"
          onClick={handleSubmit}
          disabled={!canSubmit || submitting}
        >
          {submitting ? "Submitting..." : "Submit & Connect on WhatsApp"}
        </Button>

        <p className="text-center text-xs text-silver">
          Your information is only used to discuss your custom furniture request
        </p>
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
