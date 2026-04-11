"use client";

import Image from "next/image";
import { getImageUrl } from "@/lib/utils";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreen, setFullscreen]   = useState(false);

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-pearl flex items-center justify-center">
        <span className="text-silver/40 font-heading text-4xl">HYS</span>
      </div>
    );
  }

  const activeUrl = getImageUrl(images[activeIndex]);

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div
        className="aspect-square overflow-hidden bg-pearl relative cursor-zoom-in"
        onClick={() => setFullscreen(true)}
      >
        <img
          src={activeUrl}
          alt={`${name} — Image ${activeIndex + 1}`}
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute bottom-3 left-3 bg-obsidian/60 text-ivory text-[10px] tracking-wider uppercase px-2 py-1 pointer-events-none select-none">
          Click to view full
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "w-20 h-20 flex-shrink-0 overflow-hidden transition-all duration-300",
                i === activeIndex
                  ? "ring-2 ring-gold opacity-100"
                  : "opacity-60 hover:opacity-90"
              )}
            >
              <Image
                src={getImageUrl(img)}
                alt={`${name} thumbnail ${i + 1}`}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen lightbox */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/95 flex items-center justify-center p-4 animate-fade-in-slow"
          onClick={() => setFullscreen(false)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-ivory/10 flex items-center justify-center hover:bg-ivory/20 transition-colors text-ivory"
            onClick={() => setFullscreen(false)}
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={activeUrl}
            alt={name}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
