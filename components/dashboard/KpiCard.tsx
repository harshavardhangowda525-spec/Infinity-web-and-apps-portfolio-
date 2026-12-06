"use client";
import { motion } from "framer-motion";
import { useId } from "react";
import CountUp from "../motion/CountUp";

type Props = { label: string; value: number; decimals?: number; suffix?: string; delta: string; up: boolean; good: boolean; spark: number[]; color: string; index: number };

export default function KpiCard({ label, value, decimals, suffix, delta, up, good, spark, color, index }: Props) {
  const id = useId().replace(/:/g, "");
  const w = 200, h = 44, mn = Math.min(...spark), mx = Math.max(...spark);
  const pts = spark.map((v, i) => [(i / (spark.length - 1)) * w, h - 4 - ((v - mn) / (mx - mn || 1)) * (h - 10)]);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1];

  return (
    <motion.div
      className="panel kpi"
      style={{ ["--sheen-delay" as string]: `${index * 1.5}s` }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="lbl">{label}</div>
      <div className="val"><CountUp value={value} decimals={decimals} suffix={suffix} duration={1.4} /></div>
      <span className={`delta ${good ? "good" : "bad"}`}>{up ? "▲" : "▼"} {delta}</span>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`sg${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity=".35" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={`${d} L${w} ${h} L0 ${h}Z`} fill={`url(#sg${id})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} />
        <motion.path d={d} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }} />
        <circle cx={last[0] - 3} cy={last[1]} r="3" fill={color} />
      </svg>
    </motion.div>
  );
}
