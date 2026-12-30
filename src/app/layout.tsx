import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VELORA Botanicals | Clinical Skincare & Daily Longevity D2C Store",
  description:
    "High-speed headless Shopify & D2C storefront for clinical peptide skincare and daily cellular supplements. Subscribe & save 20% with free express shipping.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FAF8F5] text-stone-900">{children}</body>
    </html>
  );
}
