import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "./components/Header";
import "./globals.css";

// Optimized font loading with Next.js
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yoursite.com';

export const metadata: Metadata = {
  title: "Kredox Reality | Premium Properties in Delhi",
  description:
    "Curated residential and commercial properties in prime Delhi locations. Discreet advisory for discerning clients.",
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body className="bg-[#0B1320] text-white antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
