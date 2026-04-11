"use client";

import { useRef, useState, useCallback } from "react";

interface Props {
  src: string;
  alt: string;
  zoom?: number;
  lensSize?: number;
}

export function ImageMagnifier({ src, alt, zoom = 4, lensSize = 200 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const half = lensSize / 2;

  const [pos, setPos] = useState<{
    x: number; y: number; w: number; h: number; show: boolean;
  }>({ x: 0, y: 0, w: 0, h: 0, show: false });

  const onMove = useCallback((clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({
      x: Math.max(half, Math.min(r.width  - half, clientX - r.left)),
      y: Math.max(half, Math.min(r.height - half, clientY - r.top)),
      w: r.width,
      h: r.height,
      show: true,
    });
  }, [half]);

  const onLeave = useCallback(() => setPos(p => ({ ...p, show: false })), []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none cursor-crosshair"
      onMouseMove={e => onMove(e.clientX, e.clientY)}
      onMouseLeave={onLeave}
      onTouchMove={e => { const t = e.touches[0]; onMove(t.clientX, t.clientY); }}
      onTouchEnd={onLeave}
    >
      {/* Main image */}
      <img src={src} alt={alt} className="w-full h-full object-cover" draggable={false} />

      {pos.show && (
        <>
          {/* Dim the rest of the image slightly */}
          <div className="absolute inset-0 bg-black/25 pointer-events-none" />

          {/* Lens circle */}
          <div
            className="absolute pointer-events-none rounded-full overflow-hidden border-[3px] border-gold/80 shadow-[0_0_0_1px_rgba(0,0,0,0.2),0_8px_40px_rgba(0,0,0,0.4)]"
            style={{ width: lensSize, height: lensSize, left: pos.x - half, top: pos.y - half }}
          >
            {/*
              Place the full-size image inside the lens, offset so the cursor
              sits at the lens centre. Then scale(zoom) from the cursor point —
              CSS keeps the cursor at the centre while zooming everything around it.
            */}
            <img
              src={src}
              alt=""
              aria-hidden
              draggable={false}
              style={{
                position:        "absolute",
                width:           pos.w,
                height:          pos.h,
                objectFit:       "cover",
                left:            half - pos.x,
                top:             half - pos.y,
                transform:       `scale(${zoom})`,
                transformOrigin: `${pos.x}px ${pos.y}px`,
              }}
            />
          </div>

          {/* Gold dot at cursor centre */}
          <div
            className="absolute pointer-events-none w-2 h-2 rounded-full bg-gold border border-white/60 -translate-x-1/2 -translate-y-1/2"
            style={{ left: pos.x, top: pos.y }}
          />
        </>
      )}
    </div>
  );
}
