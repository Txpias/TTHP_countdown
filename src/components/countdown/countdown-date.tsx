import { CalendarDays, Clock9 } from "lucide-react";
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
    transition={{ delay: 2 , duration: 0.8 }}
    className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xl leading-relaxed sm:text-xl text-muted-foreground">
      <span className="flex items-center gap-2">
        <CalendarDays className="size-5 text-muted-foreground" aria-hidden="true" />
        <time dateTime={targetDate}>{dateFormatter.format(date)}</time>
      </span>
      <span className="flex items-center gap-2">
        <Clock9 className="size-5 text-muted-foreground" aria-hidden="true" />
        <time dateTime={targetDate}>{date.toLocaleTimeString("fi-FI", { hour: "numeric", minute: "2-digit",timeZone: "Europe/Helsinki", })}</time>
      </span>
    </motion.div>
  );
}
