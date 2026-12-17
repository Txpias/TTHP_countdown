import { motion } from "motion/react";
import SwooshText from "../kokonutui/swoosh-text";
import Image from "next/image";
import RaviHero from "../heros/ravi-hero";
import { useMobile } from "@/lib/use-mobile";

type CountdownHeroProps = {
  title: string;
  completed: boolean;
};

export function CountdownHero({ title, completed }: CountdownHeroProps) {
  const isMobile = useMobile();
  return (
    <div>
      {!isMobile && (
        <motion.div
          initial={{
            opacity: 0,
            y: -70,
            x: 60,
            scale: 0.3,
            rotateZ: 0,
            filter: "blur(5px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateZ: 0,
            filter: "blur(0px)",
          }}
          transition={{ delay: 4, duration: 3, ease: "easeOut" }}
          className="fixed inset-x-0 top-0 z-40 flex justify-center"
        >
          <Image
            src="/heponaama.png"
            alt="Virnistävä hevonen"
            width={400}
            height={300}
            className="h-auto w-72 max-w-full rounded-xl"
            loading="eager"
          />
        </motion.div>
      )}
      {completed ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <SwooshText text={title} />
          </motion.div>
          <br />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-center"
          >
            <Image
              src="/pojat-nauttii.jpg"
              alt="TTHP-logo"
              width={400}
              height={300}
              className="mx-auto mt-4 h-auto"
              loading="eager"
            />
            <Image
              src="/big-hand-shot.jpg"
              alt="TTHP-logo"
              width={400}
              height={300}
              className="mx-auto mt-4 h-auto"
            />
          </motion.div>
        </>
      ) : (
        <div className="flex flex-col w-full mt-1 mb-1">
          <RaviHero />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <SwooshText text={title} />
          </motion.div>
        </div>
      )}
    </div>
  );
}
