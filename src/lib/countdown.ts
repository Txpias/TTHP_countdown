// Midnight in Helsinki (UTC+02:00 in November).
export const DEFAULT_COUNTDOWN = {
  title: "Ensilumet 2026",
  targetDate: "2026-11-18T09:00:00+02:00",
};

export const BASSLINES_COUNTDOWN = {
  title: "Basslines 2027",
  targetDate: "2027-02-18T16:00:00+02:00",
};


export function getTimeRemaining(target: string, now: number) {
  const timestamp = Date.parse(target);
  const totalSeconds = Number.isFinite(timestamp)
    ? Math.max(0, Math.ceil((timestamp - now) / 1000))
    : 0;
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isComplete: totalSeconds === 0,
  };
}

export type TimeRemaining = ReturnType<typeof getTimeRemaining>;
