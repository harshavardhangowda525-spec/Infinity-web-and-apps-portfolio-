"use client";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";

/** A card that tilts in 3D toward the pointer, with a spotlight and photo parallax driven by CSS variables. */
export default function TiltCard({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 16 }), sry = useSpring(ry, { stiffness: 160, damping: 16 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--px", `${(0.5 - x) * 14}px`);
    el.style.setProperty("--py", `${(0.5 - y) * 14}px`);
    if (!reduced) { ry.set((x - 0.5) * 12); rx.set((0.5 - y) * 12); }
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.article
      ref={ref}
      className={`card ${className}`}
      style={{ rotateX: srx, rotateY: sry }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.article>
  );
}
