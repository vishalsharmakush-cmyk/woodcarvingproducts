"use client";

import { useRef, useState, useCallback } from "react";

interface Props {
  src: string;
  alt: string;
  zoom?: number;      // default 3×
  lensSize?: number;  // diameter in px, default 180
}

export function ImageMagnifier({ src, alt, zoom = 3, lensSize = 180 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const half = lensSize / 2;

  const [lens, setLens] = useState<{
    visible: boolean;
    x: number;
    y: number;
    w: number;
    h: number;
  }>({ visible: false, x: 0, y: 0, w: 0, h: 0 });

  const calculate = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = Math.max(half, Math.min(rect.width  - half, clientX - rect.left));
      const y = Math.max(half, Math.min(rect.height - half, clientY - rect.top));

      setLens({ visible: true, x, y, w: rect.width, h: rect.height });
    },
    [half]
  );

  const handleMouseMove  = (e: React.MouseEvent) => calculate(e.clientX, e.clientY);
  const handleMouseLeave = ()                     => setLens((l) => ({ ...l, visible: false }));
  const handleTouchMove  = (e: React.TouchEvent) => { const t = e.touches[0]; calculate(t.clientX, t.clientY); };
  const handleTouchEnd   = ()                     => setLens((l) => ({ ...l, visible: false }));

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Base image */}
      <img src={src} alt={alt} className="w-full h-full object-cover" draggable={false} />

      {lens.visible && (
        <>
          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-obsidian/10 pointer-events-none" />

          {/* Lens circle */}
          <div
            className="absolute pointer-events-none rounded-full border-2 border-gold/60 overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.15),0_8px_32px_rgba(0,0,0,0.3)]"
            style={{
              width:  lensSize,
              height: lensSize,
              left:   lens.x - half,
              top:    lens.y - half,
            }}
          >
            {/*
              Zoomed image inside the lens.
              Sized to zoom × container so object-cover applies identical
              cropping as the main image — then translated so the cursor
              point sits exactly at the lens centre.
              left = half - x*zoom  →  position x*zoom aligns to lens centre
            */}
            <img
              src={src}
              alt=""
              aria-hidden
              draggable={false}
              style={{
                position: "absolute",
                width:    lens.w * zoom,
                height:   lens.h * zoom,
                objectFit: "cover",
                left:     half - lens.x * zoom,
                top:      half - lens.y * zoom,
              }}
            />
          </div>

          {/* Crosshair dot */}
          <div
            className="absolute pointer-events-none w-1.5 h-1.5 rounded-full bg-gold/80 -translate-x-1/2 -translate-y-1/2"
            style={{ left: lens.x, top: lens.y }}
          />
        </>
      )}
    </div>
  );
}
