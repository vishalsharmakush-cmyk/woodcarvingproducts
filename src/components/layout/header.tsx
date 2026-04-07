"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/collections/living-room", label: "Collections" },
  { href: "/custom", label: "Custom Design" },
  { href: "/our-craft", label: "Our Craft" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-700",
        scrolled
          ? "bg-obsidian/95 backdrop-blur-md py-4"
          : "bg-transparent py-6"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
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
              className="text-ivory/70 text-sm tracking-[0.15em] uppercase hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/custom"
            className="text-sm tracking-[0.15em] uppercase border border-gold/50 text-gold px-5 py-2 hover:bg-gold hover:text-obsidian transition-all duration-500"
          >
            Start Your Design
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-ivory"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-obsidian/98 backdrop-blur-xl animate-fade-in">
          <div className="px-6 py-8 space-y-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-ivory/80 text-lg tracking-wide hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/custom"
              onClick={() => setMobileOpen(false)}
              className="block text-center text-sm tracking-[0.15em] uppercase border border-gold/50 text-gold px-5 py-3 hover:bg-gold hover:text-obsidian transition-all duration-500"
            >
              Start Your Design
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
