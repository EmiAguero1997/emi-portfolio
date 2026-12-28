"use client";
import { MotionConfig, motion } from "framer-motion";

/** Slides its content into place on scroll. Content stays visible without JS. */
export default function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ y: 28 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: "easeOut" }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
