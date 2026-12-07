"use client";
import { useEffect, useRef, useState } from "react";

/** A ring that trails the pointer and grows over interactive elements. Desktop only. */
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current!;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    let running = false;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; if (!running) { running = true; tick(); } };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      el.classList.toggle("big", !!t?.closest("a,button,.proj,.chip"));
    };
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      el.style.transform = `translate(${x}px, ${y}px)`;
      if (Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1) { running = false; return; }
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); };
  }, [enabled]);

  return enabled ? <div ref={ref} className="cursor" aria-hidden="true" /> : null;
}
