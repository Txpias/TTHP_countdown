import { motion } from "motion/react";

export function TthpLogoVideo() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 500 , z: 1000}}
      animate={{ opacity: 1, y: 0 , z: 0 }}
      transition={{ duration: 1 }}
      className="mx-auto mb-4 xl:mt-5 h-56 w-56 overflow-visible sm:mb-10">
      <video
        className="size-full scale-[1.75] object-cover mix-blend-lighten"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Pyörivä TTHP-logo"
      >
        <source
          src="/TTHP_logo_chrome_pyoriva-transparent.webm"
          type="video/webm"
        />
        <source src="/TTHP_logo_chrome_pyoriva.mp4" type="video/mp4" />
        <source
          src="/TTHP_logo_chrome_pyoriva.mov"
          type="video/quicktime"
        />
      </video>
    </motion.div>
  );
}
