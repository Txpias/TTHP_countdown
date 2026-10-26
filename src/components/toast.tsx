"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

export default function Toast({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
    <motion.div
      key="like-toast"
      className="flex items-center justify-center fixed top-5 z-50"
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
          className="rounded-xl"
        />
    </motion.div>
      )}
    </AnimatePresence>
  );
}
