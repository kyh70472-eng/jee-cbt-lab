"use client";

import MusicApp from "@/components/music/MusicApp";
import { PlayerProvider } from "@/components/music/PlayerProvider";

export default function MusicPage() {
  return (
    <PlayerProvider>
      <MusicApp />
    </PlayerProvider>
  );
}
