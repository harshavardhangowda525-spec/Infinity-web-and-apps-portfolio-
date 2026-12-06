"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { initialActivity } from "@/lib/dashboard-data";

type Item = { id: number; icon: string; text: string; when: string };

/** Simulated realtime feed. Replace the interval with a realtime subscription (e.g. Supabase) when wired up. */
export default function ActivityFeed() {
  const reduced = useReducedMotion();
  const [items, setItems] = useState<Item[]>(initialActivity.map((a, i) => ({ ...a, id: i })));
  const counter = useRef({ id: 100, order: 4822, k: 0 });

  useEffect(() => {
    if (reduced) return;
    const extra = [
      () => ({ icon: "₹", text: `New order #${counter.current.order++} · Single origin sampler` }),
      () => ({ icon: "↗", text: "Checkout conversion up 0.4 pts in the last hour" }),
      () => ({ icon: "★", text: "New 5★ review on the App Store" }),
      () => ({ icon: "✓", text: "Lighthouse score 98 on the latest deploy" }),
    ];
    const id = setInterval(() => {
      const c = counter.current;
      const next = extra[c.k++ % extra.length]();
      setItems((cur) => [{ ...next, id: c.id++, when: "just now" }, ...cur.map((x, i) => (i === 0 ? { ...x, when: "1 min ago" } : x))].slice(0, 6));
    }, 3800);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div className="panel">
      <div className="ph-row"><h2>Live activity</h2><span className="status s-live">Realtime</span></div>
      <ul className="feed" aria-live="polite">
        <AnimatePresence initial={false}>
          {items.map((a) => (
            <motion.li key={a.id} layout initial={{ opacity: 0, y: -14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
              <span className="ic" aria-hidden="true">{a.icon}</span>
              <div><p>{a.text}</p><small>{a.when}</small></div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
