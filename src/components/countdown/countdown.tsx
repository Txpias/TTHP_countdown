"use client";

import { CountdownDate } from "./countdown-date";
import { CountdownHero } from "./countdown-hero";
import { CountdownTimer } from "./countdown-timer";
import { useCountdown } from "./use-countdown";
import { BASSLINES_COUNTDOWN, RAVI_COUNTDOWN } from "@/data/events";

export function Countdown() {
  const { title, targetDate } = RAVI_COUNTDOWN;
  const remaining = useCountdown(targetDate);
  const completed = remaining?.isComplete ?? false;

  return (
    <section
      className="mx-auto w-full max-w-350 text-center"
      aria-labelledby="countdown-heading"
    >
      <CountdownHero title={title} completed={completed} />
      <CountdownTimer remaining={remaining} />
      <CountdownDate targetDate={targetDate} />
      <div role="status" className="sr-only">
        {completed ? "Ajastin on päättynyt. Odotus on ohi." : ""}
      </div>
    </section>
  );
}
