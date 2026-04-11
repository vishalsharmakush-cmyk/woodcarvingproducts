import Link from "next/link";

export function CtaSection() {
  return (
    <section className="py-(--spacing-section) bg-ivory">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="w-16 h-px bg-gold mx-auto mb-8" />
        <p className="text-gold text-xs tracking-[0.4em] uppercase mb-6">
          Your Vision, Our Craft
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-obsidian leading-tight mb-8">
          Imagine Your Dream Piece.
          <br />
          <span className="text-gold">We&apos;ll Carve It.</span>
        </h2>
        <p className="text-ash text-lg max-w-2xl mx-auto mb-12">
          From a sketch on a napkin to a masterpiece in your home. Our design
          consultants will guide you through every detail.
        </p>
        <Link
          href="/custom"
          className="inline-block text-sm tracking-[0.2em] uppercase bg-obsidian text-ivory px-10 py-5 hover:bg-graphite hover:shadow-[0_8px_32px_rgba(0,0,0,0.18)] transition-all duration-500"
        >
          Start Your Custom Design
        </Link>
      </div>
    </section>
  );
}
