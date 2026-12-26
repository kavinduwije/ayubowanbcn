import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/lib/site-config";
import "@/app/globals.css";
import "@/app/motion.css";
import "@/app/story.css";
import "@/app/mobile-type.css";
import { Motion } from "@/components/motion";

export const viewport: Viewport = { themeColor: "#8d153a" };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Ayubowan Barcelona | Experiences & Experienced Tour Guides", template: "%s | Ayubowan Barcelona" },
  description: "Connect with experienced tour guides in Barcelona through Ayubowan. Request Sinhala, Tamil, English or Spanish hosts, subject to availability.",
  robots: { index: siteConfig.publicLaunchReady, follow: siteConfig.publicLaunchReady, ...(siteConfig.publicLaunchReady ? { googleBot: { index: true, follow: true, "max-image-preview": "large" as const } } : {}) },
  openGraph: { type: "website", siteName: siteConfig.name, images: [{ url: "/images/barcelona.webp", width: 2000, height: 1333, alt: "Barcelona and Sagrada Família" }] },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64 96x96 256x256" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export default async function RootLayout({
  children, locale = "en",
}: Readonly<{
  children: React.ReactNode;
  locale?: "en" | "es";
}>) {
  return (
    <html lang={locale}>
      <head><link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head>
      <body suppressHydrationWarning>{children}<Motion /></body>
    </html>
  );
}
