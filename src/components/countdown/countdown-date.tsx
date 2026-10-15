import { CalendarDays } from "lucide-react";
import { motion } from "motion/react";
const dateFormatter = new Intl.DateTimeFormat("fi-FI", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Helsinki",
});

export function CountdownDate({ targetDate }: { targetDate: string }) {
  const date = new Date(targetDate);

  return (
    <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 2, type: "spring" }}
    className="mt-7 flex items-center justify-center gap-2 text-2xl leading-relaxed sm:text-xl text-muted-foreground">
      <CalendarDays className="size-6 text-muted-foreground" aria-hidden="true" />
      <time dateTime={targetDate}>{dateFormatter.format(date)}</time>
    </motion.div>
  );
}
