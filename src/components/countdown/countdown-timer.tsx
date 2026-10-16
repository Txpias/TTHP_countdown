import type { TimeRemaining } from "@/lib/countdown";
import { motion } from "motion/react";

const units = [
  { key: "days", label: "PÄIVÄÄ" },
  { key: "hours", label: "TUNTIA" },
  { key: "minutes", label: "MINUUTTIA" },
  { key: "seconds", label: "SEKUNTIA" },
] as const;

type CountdownTimerProps = {
  remaining: TimeRemaining | null;
};

export function CountdownTimer({ remaining }: CountdownTimerProps) {
  const completed = remaining?.isComplete ?? false;

  return (
    <div 
        className="relative mt-10 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:delay-75 motion-reduce:animate-none sm:mt-13">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      className="mb-3 flex items-center justify-between px-px">
        <span className="font-mono text-sm tracking-[1px] text-[#97a2b4] sm:text-xl sm:tracking-[1.25px]">
          {completed ? "SEKOILU ALKANUT! 🤪😈😍🔥🍻💀" : "LÄHTÖÖN AIKAA JÄLJELLÄ 😈"}
        </span>
        <span className="inline-flex items-center gap-1.75 font-mono text-[8px] tracking-[1px] text-[#68a9ff] sm:text-xl sm:tracking-[1.25px] animate-pulse!">
          <span className="size-1.25 rounded-full bg-[#68a9ff]" />
          {completed ? "MENNÄÄ🔥" : "LIVE"}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="grid grid-cols-4 border border-[#252d3a] bg-[#0b0f16b8] shadow-[0_12px_40px_#00000030] backdrop-blur-[5px]"
        role="timer"
        aria-live="off"
        aria-label={getTimerLabel(remaining)}
      >
        {units.map(({ key, label }) => {
          const isSeconds = key === "seconds";

          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{delay: 1.5 + units.findIndex(u => u.key === key) * 0.1, duration: 0.8 }}
              className={`flex min-w-0 flex-col items-center justify-center px-1.25 py-5.75 sm:px-3 sm:py-7 ${isSeconds ? "bg-[linear-gradient(145deg,#0a1a30,#0a1220)]" : ""} ${key !== "days" ? "border-l border-[#252d3a]" : ""}`}
              key={key}
            >
              <span
                className={`block pr-0.5 text-[clamp(33px,10.6vw,44px)] leading-[1.15] font-normal tracking-[-2px] text-[#f6f8fb] tabular-nums sm:pr-1.75 sm:text-[clamp(54px,8.5vw,116px)] sm:tracking-[-7px] ${isSeconds ? "text-accent-blue" : ""}`}
                aria-hidden="true"
              >
                {remaining ? String(remaining[key]).padStart(2, "0") : "--"}
              </span>
              <span
                className={`mt-2.5 font-mono text-[8px] leading-snug tracking-[0.4px] text-[#aab4c2] sm:mt-3.25 sm:text-[10px] sm:tracking-[2.1px] ${isSeconds ? "text-[#69aaff]" : ""}`}
                aria-hidden="true"
              >
                {label}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

function getTimerLabel(remaining: TimeRemaining | null) {
  if (!remaining) return "Ajastinta ladataan";

  return `${remaining.days} päivää, ${remaining.hours} tuntia, ${remaining.minutes} minuuttia ja ${remaining.seconds} sekuntia jäljellä`;
}
