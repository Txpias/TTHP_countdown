"use client"
import Link from "next/link";
import { TthpLogo } from "./tthp-logo";
import { motion } from "motion/react";

export default function Header() {
  return (
    <motion.header 
    initial={{ opacity: 0, x: -500 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1}}
    
    className="mx-auto flex w-full px-5 py-0 my-0 items-center justify-between sticky top-0 z-50">
      <Link
        className="inline-flex items-center gap-2.5 text-[#f5f7fa] no-underline"
        href="https://www.tthp.fi/"
        aria-label="TTHP — etusivu"
        rel="noopener noreferrer"
        target="_blank"
      >
        <TthpLogo className="size-24 animate-pulse!" />
      </Link>
    </motion.header>
  );
}
