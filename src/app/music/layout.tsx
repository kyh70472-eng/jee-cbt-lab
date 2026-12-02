import type { Metadata, Viewport } from "next";
import "@/components/music/music.css";

export const metadata: Metadata = {
  title: "Nyxify — Music for the way you listen",
  description:
    "Nyxify is a full-featured music player: real streaming audio, playlists, search, queue, and a now-playing panel. Built with Next.js and React.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function MusicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
