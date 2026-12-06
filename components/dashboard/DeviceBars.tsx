"use client";
import { motion } from "framer-motion";
import { devices } from "@/lib/dashboard-data";

export default function DeviceBars() {
  return (
    <div className="devices">
      {devices.map((d, i) => (
        <div className="dv" key={d.label}>
          <span>{d.label}</span>
          <div className="tr"><motion.i initial={{ width: 0 }} animate={{ width: `${d.pct}%` }} transition={{ duration: 1.4, delay: 0.3 + i * 0.1, ease: [0.2, 0.8, 0.2, 1] }} /></div>
          <b>{d.pct}%</b>
        </div>
      ))}
    </div>
  );
}
