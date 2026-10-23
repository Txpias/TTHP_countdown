"use client";
import Link from "next/link";
import { TthpLogo } from "./tthp/tthp-logo";
import { motion } from "motion/react";
import MeloPlayer from "./melo-player";
import { useMobile } from "@/lib/use-mobile";

export default function Header() {
  const isMobile = useMobile();
  return (
    <motion.header className="flex flex-1 w-full pl-5 py-0 sm:py-5 sm:pl-10 my-0 items-center justify-between sticky top-0 z-30">
      {!isMobile && 
      <Link
        className="inline-flex items-center gap-2.5 text-[#f5f7fa] no-underline"
        href="https://www.tthp.fi/"
        aria-label="TTHP — etusivu"
        rel="noopener noreferrer"
        target="_blank"
      >
        <motion.span
          initial={{ opacity: 0, x: -500, rotateY: -1440 }}
          animate={{ opacity: 1, x: 0, rotateY: 0}}
          transition={{ duration: 2 }}
        >
          <TthpLogo className="size-24 animate-pulse" />
        </motion.span>
      </Link>
      }
    </motion.header>
  );
}
