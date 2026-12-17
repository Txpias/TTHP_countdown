import { Countdown } from "@/components/countdown/countdown";
import MeloPlayer from "@/components/melo-player";

export default function Home() {
  return (
    <div>
       <MeloPlayer collapse={true} />
      <Countdown />
    </div>
  );
}
