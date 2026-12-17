"use client";
import { useMobile } from "@/lib/use-mobile";
import Image from "next/image";
import { motion } from "motion/react";
import { TthpLogoVideo } from "../tthp/tthp-logo-video";
export default function RaviHero() {
  const isMobile = useMobile();
  return (
    <div>
      {isMobile ? (
        <div className="flex flex-col items-center justify-center mt-5 mb-6">
        <div className="flex items-center justify-between mt-10 md:mt-5">
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0, rotateZ:-15 }}
            transition={{ delay: 2, duration: 2 }}
          >
            <Image
              src="/ravihepo.png"
              width={400}
              height={225}
              alt="Ravihevonen ja ohjastaja"
              loading="eager"
              className="h-auto w-75 min-[1300px]:w-100 max-w-full rounded-xl animate-bounce"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0, rotateZ:15 }}
            transition={{ delay: 2, duration: 2 }}
          >
            <div className="animate-bounce">
              <Image
                src="/ravihepo.png"
                width={400}
                height={225}
                alt="Ravihevonen ja ohjastaja"
                loading="eager"
                className="h-auto w-75 min-[1300px]:w-100 max-w-full rounded-xl rotate-y-180"
              />
            </div>
          </motion.div>
        </div>
        <TthpLogoVideo />
        </div>
      ) : (
        <div className="flex items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0, rotateZ:-15 }}
            transition={{ delay: 2, duration: 2 }}
          >
            <Image
              src="/ravihepo.png"
              width={400}
              height={225}
              alt="Ravihevonen ja ohjastaja"
              loading="eager"
              className="h-auto w-75 min-[1300px]:w-100 max-w-full rounded-xl animate-bounce"
            />
          </motion.div>
          <TthpLogoVideo />
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0, rotateZ:15 }}
            transition={{ delay: 2, duration: 2 }}
          >
            <div className="animate-bounce">
              <Image
                src="/ravihepo.png"
                width={400}
                height={225}
                alt="Ravihevonen ja ohjastaja"
                loading="eager"
                className="h-auto w-75 min-[1300px]:w-100 max-w-full rounded-xl rotate-y-180"
              />
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
