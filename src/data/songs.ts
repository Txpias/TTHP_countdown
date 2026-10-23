import { Track } from "@/components/ui/music-player";

export function songs() {
    return [
          {
            id: "1",
            title: "Emperor longsleeve",
            artist: "Melo",
            artwork: "/songs/Melo.png",
            duration: 199,
            url: "/songs/Emperor.mp3",
          },
          {
            id: "2",
            title: "Flute tune",
            artist: "Jaycut",
            artwork: "/songs/flute.png",
            duration: 323,
            url: "/songs/flutetune.mp3",
          }
    ] as Track[];
}