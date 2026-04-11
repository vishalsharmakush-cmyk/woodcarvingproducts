"use client";

import { useRef } from "react";
import { Camera, Image as ImageIcon } from "lucide-react";
import { compressImage } from "@/lib/utils";

const MAX_SIZE_MB = 10;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

interface Props {
  onFile: (file: File) => void;
  onError?: (message: string) => void;
  uploading?: boolean;
  label?: string;
}

/**
 * Upload button with two options:
 * - Rear camera (capture="environment") — opens native camera on mobile
 * - Gallery     — pick existing photo from device
 */
export function SmartUpload({ onFile, onError, uploading = false, label = "Add Photo" }: Props) {
  const rearRef  = useRef<HTMLInputElement>(null);
  const gallRef  = useRef<HTMLInputElement>(null);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    e.target.value = "";

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type) && !file.type.startsWith("image/")) {
        onError?.("Invalid file type. Only JPEG, PNG, WebP, and AVIF are allowed.");
        continue;
      }
      try {
        const compressed = await compressImage(file);
        onFile(compressed);
      } catch {
        onError?.("Could not process image. Please try a different file.");
      }
    }
  };

  if (uploading) {
    return (
      <div className="flex items-center gap-2 text-silver text-sm animate-pulse">
        <div className="w-4 h-4 rounded-full border-2 border-silver/30 border-t-silver animate-spin" />
        Uploading…
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {label && (
        <p className="text-xs uppercase tracking-wider text-ash">{label}</p>
      )}

      <div className="flex flex-wrap gap-2">
        {/* Rear camera — best for product shots */}
        <button
          type="button"
          onClick={() => rearRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2.5 border border-silver/30 text-sm text-ash hover:border-gold/50 hover:text-obsidian transition-colors"
          title="Open rear camera (best quality for products)"
        >
          <Camera className="w-4 h-4 text-gold" />
          Rear Camera
        </button>

        {/* Gallery */}
        <button
          type="button"
          onClick={() => gallRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2.5 border border-silver/30 text-sm text-ash hover:border-gold/50 hover:text-obsidian transition-colors"
          title="Choose from gallery"
        >
          <ImageIcon className="w-4 h-4 text-silver" />
          Gallery
        </button>
      </div>

      <p className="text-[10px] text-silver/70">
        Gallery se multiple photos ek saath select kar sakte ho · Max 10 MB · JPEG / PNG / WebP
      </p>

      {/* Hidden inputs */}
      <input
        ref={rearRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleChange}
      />
      {/* multiple — allows selecting several gallery photos at once */}
      <input
        ref={gallRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
