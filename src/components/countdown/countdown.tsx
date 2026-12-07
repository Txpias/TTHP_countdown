"use client";

import { BASSLINES_COUNTDOWN } from "@/lib/countdown";
import { CountdownDate } from "./countdown-date";
import { CountdownHero } from "./countdown-hero";
import { CountdownTimer } from "./countdown-timer";
import { useCountdown } from "./use-countdown";
import { TthpLogoVideo } from "../tthp/tthp-logo-video";

export function Countdown() {
  const { title, targetDate } = BASSLINES_COUNTDOWN;
  const remaining = useCountdown(targetDate);
  const completed = remaining?.isComplete ?? false;

  return (
    <section
      className="mx-auto w-full max-w-350 text-center"
      aria-labelledby="countdown-heading"
    >
      <TthpLogoVideo />
      <CountdownHero title={title} completed={completed} />
      <CountdownTimer remaining={remaining} />
      <CountdownDate targetDate={targetDate} />
      <div role="status" className="sr-only">
        {completed ? "Ajastin on päättynyt. Odotus on ohi." : ""}
      </div>
    </section>
  );
}
