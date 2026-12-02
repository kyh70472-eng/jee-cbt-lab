"use client";

import { usePathname } from "next/navigation";
import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import Spotlight from "@/components/Spotlight";
import KineticBg from "@/components/KineticBg";
import SmoothScroll from "@/components/SmoothScroll";
import VelocitySkew from "@/components/VelocitySkew";

export function isImmersive(pathname: string | null) {
  return !!pathname && (pathname.startsWith("/music") || pathname.startsWith("/chempyq"));
}

/** All the site-wide intro / cursor / background effects — skipped in app routes. */
export function SiteChrome() {
  const pathname = usePathname();
  if (isImmersive(pathname)) return null;
  return (
    <>
      <Loader />
      <ScrollProgress />
      <CustomCursor />
      <Spotlight />
      <KineticBg />
    </>
  );
}

/** Page transition shell: smooth scroll + skew only on the marketing site. */
export function RouteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isImmersive(pathname)) return <>{children}</>;
  return (
    <VelocitySkew>
      <SmoothScroll>{children}</SmoothScroll>
    </VelocitySkew>
  );
}
