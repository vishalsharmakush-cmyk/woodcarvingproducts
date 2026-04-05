import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HYS Woodcarved Furniture & Home Decors | Luxury Handcrafted Furniture",
  description:
    "Experience the art of Saharanpur woodcarving. Bespoke luxury furniture handcrafted by master artisans for the world's most discerning homes.",
  keywords: ["luxury furniture", "woodcarved", "Saharanpur", "handcrafted", "bespoke"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
