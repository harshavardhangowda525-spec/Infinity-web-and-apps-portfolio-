"use client";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import type { ComponentProps, PointerEvent } from "react";

const spring = { stiffness: 220, damping: 18, mass: 0.5 };

function useMagnet(strength = 0.3) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, spring), sy = useSpring(y, spring);
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength * 1.3);
  };
  const onPointerLeave = () => { x.set(0); y.set(0); };
  return { style: { x: sx, y: sy }, onPointerMove, onPointerLeave };
}

/** A link that leans toward the pointer. */
export function MagneticLink(props: ComponentProps<typeof motion.a>) {
  const m = useMagnet();
  return <motion.a {...m} {...props} />;
}

/** A button that leans toward the pointer. */
export function MagneticButton(props: ComponentProps<typeof motion.button>) {
  const m = useMagnet();
  return <motion.button {...m} {...props} />;
}
