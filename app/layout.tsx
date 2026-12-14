import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "./components/header";
import { Motion } from "./components/motion";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./scenes.css";
import "./hero.css";
import "./edition.css";

const display = localFont({
  src: "./fonts/bricolage.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
});

const text = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-text",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title: { default: "JerryCodes — Independent web development studio", template: "%s | JerryCodes" },
  description: "JerryCodes is the independent web development studio of Suriya. Explore interactive websites, creative frontend development, and selected work.",
  openGraph: { type: "website", siteName: "JerryCodes", images: process.env.SITE_URL ? [{ url: "/studio/aperture.webp", width: 1672, height: 941 }] : undefined },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
