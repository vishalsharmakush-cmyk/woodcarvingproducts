"use client";

import { useRef, useState, useCallback } from "react";

interface Props {
  src: string;
  alt: string;
  zoom?: number;      // default 3×
  lensSize?: number;  // diameter in px, default 160
}

export function ImageMagnifier({ src, alt, zoom = 3, lensSize = 160 }: Props) {
  const imgRef       = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const half         = lensSize / 2;

  const [lens, setLens] = useState<{
    visible: boolean;
    x: number;
    y: number;
    bgX: number;
    bgY: number;
    bsW: number;
    bsH: number;
  }>({ visible: false, x: 0, y: 0, bgX: 0, bgY: 0, bsW: 0, bsH: 0 });

  const calculate = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      const img       = imgRef.current;
      if (!container || !img) return;

      const rect = container.getBoundingClientRect();
      const W    = rect.width;
      const H    = rect.height;

      // Cursor position relative to container, clamped inside edges
      let x = Math.max(half, Math.min(W - half, clientX - rect.left));
      let y = Math.max(half, Math.min(H - half, clientY - rect.top));

      // --- object-cover geometry ---
      // figure out how the image is actually rendered inside the container
      const natW  = img.naturalWidth  || W;
      const natH  = img.naturalHeight || H;
      const scale = Math.max(W / natW, H / natH);     // object-cover scale
      const rW    = natW * scale;                      // rendered image width
      const rH    = natH * scale;                      // rendered image height
      const offX  = (W - rW) / 2;                     // horizontal offset (negative = cropped)
      const offY  = (H - rH) / 2;                     // vertical   offset (negative = cropped)

      // Background size in the lens = rendered image × zoom
      const bsW = rW * zoom;
      const bsH = rH * zoom;

      // Map cursor to position inside the rendered image, then scale by zoom
      // and offset so that point is centred in the lens
      const bgX = -((x - offX) * zoom - half);
      const bgY = -((y - offY) * zoom - half);

      setLens({ visible: true, x, y, bgX, bgY, bsW, bsH });
    },
    [zoom, half]
  );

  const handleMouseMove  = (e: React.MouseEvent)  => calculate(e.clientX, e.clientY);
  const handleMouseLeave = ()                      => setLens((l) => ({ ...l, visible: false }));
  const handleTouchMove  = (e: React.TouchEvent)  => { const t = e.touches[0]; calculate(t.clientX, t.clientY); };
  const handleTouchEnd   = ()                      => setLens((l) => ({ ...l, visible: false }));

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

      {lens.visible && (
        <>
          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-obsidian/10 pointer-events-none" />

          {/* Lens circle — background mirrors exact object-cover geometry × zoom */}
          <div
            className="absolute pointer-events-none rounded-full border-2 border-gold/60 shadow-[0_0_0_1px_rgba(0,0,0,0.15),0_8px_32px_rgba(0,0,0,0.3)] overflow-hidden"
            style={{
              width:              lensSize,
              height:             lensSize,
              left:               lens.x - half,
              top:                lens.y - half,
              backgroundImage:    `url(${src})`,
              backgroundRepeat:   "no-repeat",
              backgroundSize:     `${lens.bsW}px ${lens.bsH}px`,
              backgroundPosition: `${lens.bgX}px ${lens.bgY}px`,
            }}
          />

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
