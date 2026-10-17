"use client";
import { useMobile } from "@/lib/use-mobile";
import { Track, MusicPlayer } from "./ui/music-player";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function MeloPlayer() {
  const melo: Track = {
    id: "1",
    title: "Emperor longsleeve",
    artist: "Melo",
    artwork: "/Melo.png",
    duration: 199,
    url: "/Emperor.mp3", // local or remote URL
  };

  const isMobile = useMobile();

    return (
      <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1}}
          transition={{delay: 2 }}
      >
        <MusicPlayer
          currentTrack={melo}
          showEqualizer={true}
          accentColor="var(--foreground)"
          className={cn(isMobile ? "top-2" : "top-8 right-5", "fixed z-50")}
          useCollapsed={isMobile}
        />
      </motion.div>
    );
}