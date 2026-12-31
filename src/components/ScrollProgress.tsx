"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, rgba(255,255,255,0.4), var(--stage-accent), #ffffff)",
      }}
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left"
    />
  );
}
