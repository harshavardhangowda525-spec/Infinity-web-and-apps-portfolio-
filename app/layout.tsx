import type { Metadata, Viewport } from "next";
import { MotionConfig } from "framer-motion";
import { studio } from "@/lib/content";
import CustomCursor from "@/components/motion/CustomCursor";
import "./globals.css";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;800&family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";

export const metadata: Metadata = {
  title: { default: `${studio.name} | Websites, apps & dashboards`, template: `%s | ${studio.name}` },
  description: studio.tagline,
  openGraph: { title: studio.name, description: studio.tagline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#06070F", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <linearGradient id="infinity-gradient" x1="0" x2="1">
              <stop offset="0" stopColor="#5B7CFF" />
              <stop offset="1" stopColor="#FF9A5C" />
            </linearGradient>
          </defs>
        </svg>
        <MotionConfig reducedMotion="user">
          {children}
          <CustomCursor />
        </MotionConfig>
      </body>
    </html>
  );
}
