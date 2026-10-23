"use client";
import { useMobile } from "@/lib/use-mobile";
import { Track, MusicPlayer } from "./ui/music-player";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { songs } from "@/data/songs";

export default function MeloPlayer() {
  const playlist: Track []= songs();

  const isMobile = useMobile();

    return (
      <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1}}
          transition={{delay: 2 }}
      >
        <MusicPlayer
          currentTrack={playlist[0]}
          queue={playlist}
          showEqualizer={true}
          accentColor="var(--primary)"
          className={cn(isMobile ? "top-0" : "top-8 right-5", "fixed z-30")}
          useCollapsed={isMobile}
        />
      </motion.div>
    );
}