import type { Metadata, Viewport } from "next";
import "./xm6.css";

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, Perfected.",
  description:
    "Flagship wireless noise cancelling, re-engineered for a world that never stops. An interactive teardown of the WH-1000XM6 — scroll to explode every component.",
  keywords: [
    "Sony",
    "WH-1000XM6",
    "noise cancelling",
    "headphones",
    "scrollytelling",
  ],
  openGraph: {
    title: "Sony WH-1000XM6 | Silence, Perfected.",
    description:
      "Scroll to disassemble the flagship. Adaptive noise cancelling, QN3 processing, 30mm carbon fiber drivers.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function SonyRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-white antialiased">
        {children}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </body>
    </html>
  );
}
