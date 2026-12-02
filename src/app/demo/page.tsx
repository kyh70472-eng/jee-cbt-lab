import type { Metadata } from "next";
import BlackHoleHeroSectionDemo from "@/components/demo";

export const metadata: Metadata = {
  title: "Black Hole Hero | Demo",
  description:
    "Standalone preview of the ray-marched black hole hero section.",
};

export default function DemoPage() {
  return <BlackHoleHeroSectionDemo />;
}
