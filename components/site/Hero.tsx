"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { heroWords, stats, studio } from "@/lib/content";
import InfinityCanvas from "./InfinityCanvas";
import RotatingWord from "./RotatingWord";
import Logo from "./Logo";
import CountUp from "../motion/CountUp";
import { MagneticLink } from "../motion/Magnetic";

const ease = [0.2, 0.8, 0.2, 1] as const;
const line = (i: number) => ({
  initial: { y: "105%", rotate: 4 },
  animate: { y: "0%", rotate: 0 },
  transition: { duration: 1.1, delay: 0.12 * i, ease },
});
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease },
});

export default function Hero() {
  return (
    <header className="hero">
      <InfinityCanvas />
      <nav className="nav" aria-label="Main">
        <div className="wrap">
          <Logo />
          <ul>
            <li><a href="#services">Services</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#process">Process</a></li>
            <li><Link href="/dashboard">Client login</Link></li>
          </ul>
          <MagneticLink className="btn btn-primary" href="#contact">Start a project <span className="arr">→</span></MagneticLink>
        </div>
      </nav>

      <div className="wrap hero-in">
        <motion.div className="eyebrow" {...fade(0.1)}><b>NOW BOOKING</b><span>{studio.bookingNote}</span></motion.div>
        <h1>
          <span className="ln"><motion.span {...line(0)}>We build</motion.span></span>
          <span className="ln"><motion.span {...line(1)}><RotatingWord words={heroWords} /></motion.span></span>
          <span className="ln"><motion.span {...line(2)}>that never stop.</motion.span></span>
        </h1>
        <motion.p className="lead" {...fade(0.5)}>
          {studio.name} is a design and engineering studio. We take products from first sketch to App Store, then keep improving them long after launch.
        </motion.p>
        <motion.div className="ctas" {...fade(0.65)}>
          <MagneticLink className="btn btn-primary" href="#contact">Book a discovery call <span className="arr">→</span></MagneticLink>
          <MagneticLink className="btn btn-ghost" href="#work">See our work</MagneticLink>
        </motion.div>
        <motion.div className="stats" {...fade(0.8)}>
          {stats.map((s) => (
            <div key={s.label}>
              <strong><CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} /></strong>
              <small>{s.label}</small>
            </div>
          ))}
        </motion.div>
      </div>
    </header>
  );
}
