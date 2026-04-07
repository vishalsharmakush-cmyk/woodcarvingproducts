import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory pt-28">
      <div className="text-center">
        <h1 className="font-heading text-7xl text-obsidian mb-4">404</h1>
        <p className="text-ash text-lg mb-8">This page doesn&apos;t exist</p>
        <Link
          href="/"
          className="text-sm tracking-[0.2em] uppercase border-b border-gold text-gold pb-2 hover:text-gold-light transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
