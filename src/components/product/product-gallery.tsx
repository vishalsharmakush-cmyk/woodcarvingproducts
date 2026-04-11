"use client";

import Image from "next/image";
import { getImageUrl } from "@/lib/utils";
import { useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

const ZOOM = 3;

interface CursorState {
  x: number;        // 0-1 ratio across image width
  y: number;        // 0-1 ratio across image height
  rect: DOMRect | null;
  show: boolean;
}

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreen, setFullscreen]   = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchMoved   = useRef(false);

  const [cursor, setCursor] = useState<CursorState>({
    x: 0.5, y: 0.5, rect: null, show: false,
  });

  /* ── Desktop mouse handlers ─────────────────────────────── */
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setCursor({
      x:    Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
      y:    Math.max(0, Math.min(1, (e.clientY - r.top)  / r.height)),
      rect: r,
      show: true,
    });
  }, []);

  const onMouseLeave = useCallback(() => setCursor(c => ({ ...c, show: false })), []);

  /* ── Mobile touch handlers ──────────────────────────────── */
  const onTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    touchMoved.current = false;
    const t  = e.touches[0];
    const el = containerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setCursor({
      x:    Math.max(0, Math.min(1, (t.clientX - r.left) / r.width)),
      y:    Math.max(0, Math.min(1, (t.clientY - r.top)  / r.height)),
      rect: r,
      show: false, // show only after drag starts
    });
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    touchMoved.current = true;
    const t  = e.touches[0];
    const el = containerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setCursor({
      x:    Math.max(0, Math.min(1, (t.clientX - r.left) / r.width)),
      y:    Math.max(0, Math.min(1, (t.clientY - r.top)  / r.height)),
      rect: r,
      show: true,
    });
  }, []);

  const onTouchEnd = useCallback(() => {
    setCursor(c => ({ ...c, show: false }));
    if (!touchMoved.current) {
      setFullscreen(true); // quick tap → fullscreen lightbox
    }
  }, []);

  /* ── Early return ───────────────────────────────────────── */
  if (images.length === 0) {
    return (
      <div className="aspect-square bg-pearl flex items-center justify-center">
        <span className="text-silver/40 font-heading text-4xl">HYS</span>
      </div>
    );
  }

  const activeUrl = getImageUrl(images[activeIndex]);

  /* ── Crosshair box on main image (desktop) ─────────────── */
  const boxW    = 100 / ZOOM;
  const boxH    = 100 / ZOOM;
  const boxLeft = Math.max(0, Math.min(100 - boxW, cursor.x * 100 - boxW / 2));
  const boxTop  = Math.max(0, Math.min(100 - boxH, cursor.y * 100 - boxH / 2));

  /* ── Zoom panel image position (shared math) ───────────── */
  const zoomImg = cursor.rect ? {
    w:    cursor.rect.width  * ZOOM,
    h:    cursor.rect.height * ZOOM,
    left: cursor.rect.width  / 2 - cursor.x * cursor.rect.width  * ZOOM,
    top:  cursor.rect.height / 2 - cursor.y * cursor.rect.height * ZOOM,
  } : null;

  /* ── Mobile bottom panel dimensions ────────────────────── */
  // Panel height = 50vw (approx half the image height on mobile)
  const mobilePanelH = cursor.rect ? cursor.rect.width * 0.55 : 200;
  const mobileImgL   = cursor.rect
    ? (typeof window !== "undefined" ? window.innerWidth : cursor.rect.width) / 2
      - cursor.x * cursor.rect.width * ZOOM
    : 0;
  const mobileImgT   = mobilePanelH / 2 - cursor.y * (cursor.rect?.height ?? 0) * ZOOM;

  return (
    <div className="space-y-4">
      {/* ── Main image ──────────────────────────────────────── */}
      <div
        ref={containerRef}
        className="aspect-square overflow-hidden bg-pearl relative select-none"
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={() => { if (!touchMoved.current) setFullscreen(true); }}
        style={{ cursor: cursor.show ? "crosshair" : "zoom-in" }}
      >
        <img
          src={activeUrl}
          alt={`${name} — Image ${activeIndex + 1}`}
          className="w-full h-full object-cover"
          draggable={false}
        />

        {/* Crosshair selection box — desktop only */}
        {cursor.show && (
          <div
            className="absolute pointer-events-none border border-gold/70 bg-white/8 hidden lg:block"
            style={{
              left:   `${boxLeft}%`,
              top:    `${boxTop}%`,
              width:  `${boxW}%`,
              height: `${boxH}%`,
            }}
          />
        )}

        {/* Hints */}
        <div className="lg:hidden absolute bottom-3 left-3 bg-obsidian/60 text-ivory text-[10px] tracking-wider uppercase px-2 py-1 pointer-events-none select-none">
          Touch &amp; drag to inspect · Tap for full view
        </div>
        <div className="hidden lg:block absolute bottom-3 left-3 bg-obsidian/60 text-ivory text-[10px] tracking-wider uppercase px-2 py-1 pointer-events-none select-none">
          Hover to inspect · Click for full view
        </div>
      </div>

      {/* ── Thumbnails ──────────────────────────────────────── */}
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

      {/* ── Desktop zoom panel ──────────────────────────────── */}
      {/* Fixed, appears to the right of the main image */}
      {cursor.show && cursor.rect && zoomImg && (
        <div
          className="fixed z-50 overflow-hidden bg-pearl border border-gold/20 shadow-[0_8px_60px_rgba(0,0,0,0.28)] hidden lg:block"
          style={{
            left:   cursor.rect.right + 16,
            top:    cursor.rect.top,
            width:  cursor.rect.width,
            height: cursor.rect.height,
          }}
        >
          <img
            src={activeUrl}
            alt=""
            aria-hidden
            draggable={false}
            style={{
              position:  "absolute",
              width:     zoomImg.w,
              height:    zoomImg.h,
              objectFit: "cover",
              left:      zoomImg.left,
              top:       zoomImg.top,
            }}
          />
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent pointer-events-none" />
          <div className="absolute bottom-3 right-3 bg-obsidian/60 text-ivory text-[10px] tracking-wider uppercase px-2 py-1 pointer-events-none">
            {ZOOM}× Detail
          </div>
        </div>
      )}

      {/* ── Mobile zoom panel ───────────────────────────────── */}
      {/* Fixed bottom sheet — appears on touch-drag, hides on lift */}
      {cursor.show && cursor.rect && (
        <div
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden overflow-hidden bg-pearl border-t border-gold/30 shadow-[0_-8px_40px_rgba(0,0,0,0.22)]"
          style={{ height: mobilePanelH }}
        >
          <img
            src={activeUrl}
            alt=""
            aria-hidden
            draggable={false}
            style={{
              position:  "absolute",
              width:     cursor.rect.width * ZOOM,
              height:    cursor.rect.height * ZOOM,
              objectFit: "cover",
              left:      mobileImgL,
              top:       mobileImgT,
            }}
          />
          {/* Gold top line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent pointer-events-none" />
          {/* Label */}
          <div className="absolute top-2 right-3 bg-obsidian/60 text-ivory text-[10px] tracking-wider uppercase px-2 py-1 pointer-events-none">
            {ZOOM}× Detail
          </div>
        </div>
      )}

      {/* ── Fullscreen lightbox ──────────────────────────────── */}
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
