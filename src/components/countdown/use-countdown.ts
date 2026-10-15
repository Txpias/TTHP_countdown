"use client";

import { useEffect, useState } from "react";
import { getTimeRemaining } from "@/lib/countdown";

export function useCountdown(targetDate: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setNow(Date.now());
    const initial = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return now === null ? null : getTimeRemaining(targetDate, now);
}
