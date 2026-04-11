"use client";

import { useRef, useState, useCallback } from "react";

interface Props {
  src: string;
  alt: string;
  zoom?: number;       // default 3×
  lensSize?: number;   // diameter in px, default 160
}

export function ImageMagnifier({
  src,
  alt,
  zoom = 3,
  lensSize = 160,
}: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [lens, setLens] = useState<{
    visible: boolean;
    x: number;        // lens center X relative to container
    y: number;        // lens center Y relative to container
    bgX: number;      // background-position X
    bgY: number;      // background-position Y
    w: number;        // container width (for background-size)
    h: number;        // container height (for background-size)
  }>({ visible: false, x: 0, y: 0, bgX: 0, bgY: 0, w: 0, h: 0 });

  const half = lensSize / 2;

  const calculate = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      const img = imgRef.current;
      if (!container || !img) return;

      const rect = container.getBoundingClientRect();

      // Cursor position relative to container
      let x = clientX - rect.left;
      let y = clientY - rect.top;

      // Clamp so lens never overflows image edges
      x = Math.max(half, Math.min(rect.width  - half, x));
      y = Math.max(half, Math.min(rect.height - half, y));

      // Background size = container * zoom (in px), so cursor position maps correctly
      // bgX/bgY offset the background so the hovered point is centred in the lens
      const bgX = -(x * zoom - half);
      const bgY = -(y * zoom - half);

      setLens({ visible: true, x, y, bgX, bgY, w: rect.width, h: rect.height });
    },
    [zoom, half]
  );

  const handleMouseMove = (e: React.MouseEvent) => calculate(e.clientX, e.clientY);
  const handleMouseLeave = () => setLens((l) => ({ ...l, visible: false }));

  // Touch support (single finger)
  const handleTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0];
    calculate(t.clientX, t.clientY);
  };
  const handleTouchEnd = () => setLens((l) => ({ ...l, visible: false }));

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden select-none cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Base image */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        draggable={false}
      />

      {/* Magnifier lens */}
      {lens.visible && (
        <>
          {/* Dark vignette over rest of image */}
          <div className="absolute inset-0 bg-obsidian/10 pointer-events-none" />

          {/* Lens circle */}
          <div
            className="absolute pointer-events-none rounded-full border-2 border-gold/60 shadow-[0_0_0_1px_rgba(0,0,0,0.15),0_8px_32px_rgba(0,0,0,0.3)] overflow-hidden"
            style={{
              width:  lensSize,
              height: lensSize,
              left:   lens.x - half,
              top:    lens.y - half,
              backgroundImage:    `url(${src})`,
              backgroundRepeat:   "no-repeat",
              backgroundSize:     `${lens.w * zoom}px ${lens.h * zoom}px`,
              backgroundPosition: `${lens.bgX}px ${lens.bgY}px`,
            }}
          />

          {/* Gold crosshair dot at cursor centre */}
          <div
            className="absolute pointer-events-none w-1.5 h-1.5 rounded-full bg-gold/80 -translate-x-1/2 -translate-y-1/2"
            style={{ left: lens.x, top: lens.y }}
          />
        </>
      )}
    </div>
  );
}
