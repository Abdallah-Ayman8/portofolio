"use client";

import { motion } from "motion/react";

export default function MotionReveal({ children, delay = 0 }) {
  return (
    <motion.div
      className="motion-reduce:transform-none! motion-reduce:opacity-100!"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
