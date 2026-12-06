"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = { value: number; decimals?: number; suffix?: string; duration?: number; className?: string };

const format = (n: number, decimals: number, suffix: string) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

/** Counts from zero to `value` when it first becomes visible. */
export default function CountUp({ value, decimals = 0, suffix = "", duration = 1.6, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [text, setText] = useState(format(reduced ? value : 0, decimals, suffix));

  useEffect(() => {
    if (!inView) return;
    if (reduced) { setText(format(value, decimals, suffix)); return; }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setText(format(v, decimals, suffix)),
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals, suffix, duration]);

  return <span ref={ref} className={className}>{text}</span>;
}
