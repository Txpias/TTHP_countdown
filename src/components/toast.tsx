"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function Toast({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            className={cn("fixed top-8 xl:right-3/5 z-50")}
            role="status"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50, rotateX: 720 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Image
              src="/peukku-alex.jpg"
              alt="Tykkäys lisätty"
              width={400}
              height={300}
              loading="eager"
              className="h-auto w-75 min-[1300px]:w-100 max-w-full rounded-xl"
            />
          </motion.div>
          <motion.div
            className={cn("max-[1850px]:hidden fixed top-8 left-3/5 z-50")}
            role="status"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50, rotateX: 720 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Image
              src="/peukku-alex.jpg"
              alt="Tykkäys lisätty"
              width={400}
              height={300}
              loading="eager"
              className="h-auto max-w-full rounded-xl"
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
