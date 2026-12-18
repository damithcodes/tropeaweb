import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/fraunces-normal.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/fraunces-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-display",
  adjustFontFallback: "Times New Roman",
});

const body = localFont({
  src: "./fonts/manrope-normal.woff2",
  variable: "--font-body",
  weight: "400 800",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL || // set automatically by Netlify
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Tropea — White Coconut Oil",
  description:
    "Tropea white coconut oil from Morawaka — pure, natural, healthy. 750 ml Rs. 1,260, 500 ml Rs. 860, free delivery on 3 x 750 ml, island-wide delivery. Order on WhatsApp 074 119 3166. Website crafted by NebultaX.",
  openGraph: {
    title: "Tropea — White Coconut Oil",
    description: "Pure · Natural · Healthy. 750 ml Rs. 1,260 · 500 ml Rs. 860 · Free delivery on 3 x 750 ml.",
    images: ["/images/detail-hero-wide.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
