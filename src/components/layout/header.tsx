"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/collections/living-room", label: "Collections", segment: "collections" },
  { href: "/custom", label: "Custom Design", segment: "custom" },
  { href: "/our-craft", label: "Our Craft", segment: "our-craft" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (segment: string) => pathname.startsWith(`/${segment}`);

  // Transparent only on the homepage before scroll — all other pages get the solid header immediately
  const isHome = pathname === "/";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-700",
          !isHome || scrolled || mobileOpen
            ? "bg-obsidian/95 backdrop-blur-md py-4"
            : "bg-transparent py-6"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group relative z-50">
            <span className="font-heading text-2xl text-ivory tracking-wider">
              HYS
            </span>
            <span className="hidden sm:inline text-ivory/40 text-xs tracking-[0.25em] uppercase ml-3">
              Woodcarved Luxury
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm tracking-[0.15em] uppercase transition-colors duration-300",
                  isActive(link.segment)
                    ? "text-gold"
                    : "text-ivory/85 hover:text-gold"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/custom"
              className="text-sm tracking-[0.15em] uppercase border border-gold text-gold px-5 py-2 hover:bg-gold hover:text-obsidian transition-all duration-500"
            >
              Start Your Design
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-ivory relative z-50"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen drawer — behind header (z-30) so toggle button stays on top */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-obsidian flex flex-col px-8 pb-12 pt-24 animate-fade-in-slow">
          {/* Ambient top accent */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <nav className="flex-1 flex flex-col justify-center space-y-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "font-heading text-4xl sm:text-5xl transition-colors duration-300",
                  isActive(link.segment) ? "text-gold" : "text-ivory hover:text-gold"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/custom"
            onClick={() => setMobileOpen(false)}
            className="block text-center text-sm tracking-[0.15em] uppercase border border-gold text-gold px-5 py-4 hover:bg-gold hover:text-obsidian transition-all duration-500"
          >
            Start Your Design
          </Link>

          {/* Ambient bottom accent */}
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        </div>
      )}
    </>
  );
}
