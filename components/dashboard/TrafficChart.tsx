"use client";
import { motion } from "framer-motion";
import { useMemo, useRef, useState, type PointerEvent } from "react";
import { trafficSeries } from "@/lib/dashboard-data";

const W = 720, H = 260, PL = 44, PR = 30, PT = 16, PB = 30, MAX = 3000;
const ORDER_SCALE = 20;

const smooth = (pts: [number, number][]) =>
  pts.map((p, i) => {
    if (!i) return `M${p[0]} ${p[1]}`;
    const q = pts[i - 1], cx = (q[0] + p[0]) / 2;
    return `C${cx} ${q[1]} ${cx} ${p[1]} ${p[0]} ${p[1]}`;
  }).join(" ");

const fmtDay = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(iso + "T00:00:00").toLocaleDateString("en-US", opts).toUpperCase();

export default function TrafficChart() {
  const [days, setDays] = useState<7 | 30>(30);
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const all = useMemo(() => trafficSeries(), []);
  const data = all.slice(all.length - days);

  const x = (i: number) => PL + (i / (data.length - 1)) * (W - PL - PR);
  const y = (v: number) => PT + (1 - v / MAX) * (H - PT - PB);
  const vp = data.map((d, i) => [x(i), y(d.visitors)] as [number, number]);
  const op = data.map((d, i) => [x(i), y(d.orders * ORDER_SCALE)] as [number, number]);
  const vd = smooth(vp), od = smooth(op), last = vp[vp.length - 1];
  const every = days > 10 ? 5 : 1;

  const onMove = (e: PointerEvent<SVGRectElement>) => {
    const r = svgRef.current!.getBoundingClientRect();
    const sx = ((e.clientX - r.left) / r.width) * W;
    setHover(Math.max(0, Math.min(data.length - 1, Math.round(((sx - PL) / (W - PL - PR)) * (data.length - 1)))));
  };

  return (
    <div className="panel">
      <div className="ph-row">
        <h2>Traffic, last {days} days</h2>
        <div className="legend">
          <span><i style={{ background: "var(--cobalt)" }} />Visitors</span>
          <span><i style={{ background: "var(--amber)" }} />Orders ×{ORDER_SCALE}</span>
        </div>
        <div className="tabs" role="group" aria-label="Date range">
          {([7, 30] as const).map((d) => (
            <button key={d} type="button" aria-pressed={days === d} onClick={() => { setDays(d); setHover(null); }}>{d}d</button>
          ))}
        </div>
      </div>
      <div className="chart-wrap">
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Daily visitors and orders over the last ${days} days`} key={days}>
          <defs>
            <linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5B7CFF" stopOpacity=".45" /><stop offset="1" stopColor="#5B7CFF" stopOpacity="0" /></linearGradient>
            <linearGradient id="lineg" x1="0" x2="1"><stop offset="0" stopColor="#5B7CFF" /><stop offset=".6" stopColor="#B07CFF" /><stop offset="1" stopColor="#FF9A5C" /></linearGradient>
          </defs>
          {[0, 1000, 2000, 3000].map((t) => (
            <g key={t}>
              <line x1={PL} x2={W - PR} y1={y(t)} y2={y(t)} stroke="rgba(150,165,255,.1)" />
              <text x={PL - 8} y={y(t) + 3} textAnchor="end">{t ? `${t / 1000}k` : "0"}</text>
            </g>
          ))}
          {data.map((d, i) => (i % every === 0 || i === data.length - 1) && (
            <text key={d.date} x={x(i)} y={H - 8} textAnchor="middle">{fmtDay(d.date, { month: "short", day: "numeric" })}</text>
          ))}
          <motion.path d={`${vd} L${x(data.length - 1)} ${y(0)} L${PL} ${y(0)}Z`} fill="url(#area)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.6 }} />
          <motion.path d={od} fill="none" stroke="#FF9A5C" strokeOpacity=".9" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }} />
          <motion.path d={vd} fill="none" stroke="url(#lineg)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: [0.2, 0.8, 0.2, 1] }} />
          <motion.circle cx={last[0]} cy={last[1]} fill="#FF9A5C" opacity={0.25} animate={{ r: [5, 14, 5] }} transition={{ duration: 2, repeat: Infinity }} />
          <circle cx={last[0]} cy={last[1]} r="4.5" fill="#FF9A5C" />
          {hover !== null && (
            <>
              <line x1={x(hover)} x2={x(hover)} y1={PT} y2={y(0)} stroke="rgba(238,240,250,.35)" strokeDasharray="3 4" />
              <circle cx={x(hover)} cy={y(data[hover].visitors)} r="5" fill="#EEF0FA" />
            </>
          )}
          <rect x={PL} y={0} width={W - PL - PR} height={H} fill="transparent" onPointerMove={onMove} onPointerLeave={() => setHover(null)} />
        </svg>
        {hover !== null && (
          <div className="tip" style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(data[hover].visitors) / H) * 100}%` }}>
            {data[hover].visitors.toLocaleString()} visitors · {data[hover].orders} orders
            <small>{fmtDay(data[hover].date, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</small>
          </div>
        )}
      </div>
    </div>
  );
}
