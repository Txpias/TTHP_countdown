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
            title: "Rakkaus ei asu täällä",
            artist: "Melo",
            artwork: "/songs/Melo.png",
            duration: 183,
            url: "/songs/meloRakkaus.mp3",
          },
          {
            id: "3",
            title: "Flute tune",
            artist: "Jaycut",
            artwork: "/songs/flute.png",
            duration: 323,
            url: "/songs/flutetune.mp3",
          }, {
            id: "4",
            title: "Kuusamo",
            artist: "Danny",
            artwork: "/songs/kuusamo.png",
            duration: 266,
            url: "/songs/Kuusamo.mp3",
          },
          {
            id: "5",
            title: "Tästä se lähtee!",
            artist: "Nyrkkitappelu",
            artwork: "/songs/tästä-se-lähtee.png",
            duration: 152,
            url: "/songs/tästä-se-lähtee!.mp3",
          },{
            id: "6",
            title: "Dream",
            artist: "Mansa",
            artwork: "/songs/mansa-dream.png",
            duration: 131,
            url: "/songs/mansa-dream.mp3",
          }
    ] as Track[];
}