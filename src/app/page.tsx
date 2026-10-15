import { Countdown } from "@/components/countdown/countdown";
import Header from "@/components/header";

export default async function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-5">
      <Header />
      <Countdown />
    </div>
  );
}
