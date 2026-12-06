import type { Metadata, Viewport } from "next";
import { Unbounded, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { studio } from "@/lib/content";
import CustomCursor from "@/components/motion/CustomCursor";
import "./globals.css";

const unbounded = Unbounded({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-unbounded", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-hanken", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${studio.name} | Websites, apps & dashboards`, template: `%s | ${studio.name}` },
  description: studio.tagline,
  openGraph: { title: studio.name, description: studio.tagline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#06070F", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${hanken.variable} ${mono.variable}`}>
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
