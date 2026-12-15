import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "./components/header";
import { Motion } from "./components/motion";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./scenes.css";
import "./hero.css";
import "./edition.css";
import "./exhibition.css";
import "./sequence.css";
import "./master.css";

const reading = localFont({
  src: "./fonts/manrope.woff2",
  variable: "--font-reading",
  weight: "200 800",
  display: "swap",
});

const editorial = localFont({
  src: "./fonts/archivo-editorial.woff2",
  variable: "--font-editorial",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title: { default: "JerryCodes — Independent web development studio", template: "%s | JerryCodes" },
  description: "We design and build websites, interactive experiences and custom web applications at JerryCodes, an independent creative development studio.",
  openGraph: { type: "website", siteName: "JerryCodes", images: process.env.SITE_URL ? [{ url: "/studio/aperture.webp", width: 1672, height: 941 }] : undefined },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${reading.variable} ${editorial.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
