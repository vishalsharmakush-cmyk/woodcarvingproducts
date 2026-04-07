import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-obsidian">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 scale-[1.04]"
          style={{ backgroundImage: "url('/images/hero.jpg')" }}
        />
        {/* Layered gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/20 to-obsidian/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/30 via-transparent to-obsidian/30" />
      </div>

      {/* Ambient gold accent — top edge */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <p className="text-gold text-[10px] tracking-[0.5em] uppercase mb-8 animate-fade-in">
          Saharanpur&apos;s Finest Woodcraft
        </p>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory leading-[1.05] mb-8 animate-fade-in animate-delay-1">
          The Art of Living,
          <br />
          <span className="text-gold italic">Carved in Wood</span>
        </h1>

        <p className="text-ivory/50 text-lg sm:text-xl max-w-2xl mx-auto mb-12 animate-fade-in animate-delay-2 leading-relaxed">
          Bespoke furniture handcrafted by master artisans for the world&apos;s
          most discerning homes
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in animate-delay-3">
          <Link
            href="/collections/living-room"
            className="text-xs tracking-[0.25em] uppercase bg-gold text-obsidian px-10 py-4 hover:bg-gold-light transition-all duration-500 hover:shadow-[0_8px_32px_rgba(198,161,91,0.35)]"
          >
            Explore Collections
          </Link>
          <Link
            href="/custom"
            className="text-xs tracking-[0.25em] uppercase border border-ivory/30 text-ivory px-10 py-4 hover:border-gold hover:text-gold transition-all duration-500"
          >
            Design Your Own
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-in animate-delay-5">
        <span className="text-[9px] tracking-[0.4em] uppercase text-ivory/30">Scroll</span>
        <div className="relative w-px h-14 bg-ivory/10 overflow-hidden">
          <div className="absolute top-0 left-0 w-full bg-gradient-to-b from-gold/60 to-transparent h-1/2 animate-[fade-in-up_2s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Bottom ambient line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
}
