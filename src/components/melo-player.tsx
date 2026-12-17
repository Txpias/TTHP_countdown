"use client";
import { useState } from "react";
import { useMobile } from "@/lib/use-mobile";
import { Track, MusicPlayer } from "./ui/music-player";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { songs } from "@/data/songs";
import Toast from "./toast";

type MeloPlayerProps = {
  collapse?: boolean;
}

export default function MeloPlayer({ collapse }: MeloPlayerProps) {
  const playlist: Track []= songs();

  const isMobile = useMobile();
  const [showToast, setShowToast] = useState(false);

  const handleLikedChange = (liked: boolean) => {
    if (!liked)
      setShowToast(false)
    else{
      setShowToast(true);
    }
  };

    return (
      <>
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
          useCollapsed={isMobile || collapse}
          onLikedChange={handleLikedChange}
          onTrackChange={(track, index) => {
            //setShowToast(false);
          }}
        />
      </motion.div>
      <Toast visible={showToast && !isMobile && !collapse} />
      </>
    );
}
