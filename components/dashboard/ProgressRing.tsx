"use client";
import { motion } from "framer-motion";
import CountUp from "../motion/CountUp";

export default function ProgressRing({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="ring" role="img" aria-label={`${pct}% complete`}>
      <svg viewBox="0 0 58 58" aria-hidden="true">
        <circle cx="29" cy="29" r="24" fill="none" stroke="rgba(150,165,255,.13)" strokeWidth="5" />
        <motion.circle cx="29" cy="29" r="24" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: pct / 100 }} transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }} />
      </svg>
      <b aria-hidden="true"><CountUp value={pct} suffix="%" /></b>
    </div>
  );
}
