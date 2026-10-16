import { motion } from "motion/react";
import SwooshText from "../kokonutui/swoosh-text";
import Image from "next/image";

type CountdownHeroProps = {
  title: string;
  completed: boolean;
};

export function CountdownHero({ title, completed }: CountdownHeroProps) {
  return (
    <div>
      <h1
        id="countdown-heading"
        className="mx-auto pt-6 max-w-4xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-7xl"
      >
        {completed ? (
          <>
          <span className="hidden sm:inline-block">
              Odotus on ohi.
            </span>
            <br />
            <span className="text-primary">Tänään mennään!</span>
            <br />
            <div className="flex flex-col md:flex-row items-center justify-center">
            <Image
              src="/pojat-nauttii.jpg"
              alt="TTHP-logo"
              width={400}
              height={400}
              className="mx-auto mt-4"
            />
            <Image
              src="/big-hand-shot.jpg"
              alt="TTHP-logo"
              width={400}
              height={400}
              className="mx-auto mt-4"
            />

            </div>
          </>
        ) : (
          <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <SwooshText text={title} />
          </motion.div>
          </>
        )}
      </h1>
    </div>
  );
}
