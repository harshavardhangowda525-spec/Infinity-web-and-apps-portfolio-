"use client";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { process } from "@/lib/content";
import Reveal from "../motion/Reveal";

/** Four steps joined by a line that draws itself as the section scrolls through the viewport. */
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const offset = useTransform(progress, (p) => 1 - p);
  const [active, setActive] = useState(-1);
  useMotionValueEvent(progress, "change", (p) => setActive(Math.floor(p * 3 + 0.02)));

  return (
    <section className="block tight" id="process">
      <div className="wrap">
        <Reveal className="head">
          <h2>How a project moves</h2>
          <p>A typical app goes from kickoff to launch in 10 to 14 weeks. After launch the loop starts again.</p>
        </Reveal>
        <div className="proc" ref={ref}>
          <svg className="line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M34 10 H966" stroke="rgba(150,165,255,.18)" strokeWidth="2" fill="none" />
            <motion.path d="M34 10 H966" stroke="url(#infinity-gradient)" strokeWidth="2.5" fill="none" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: offset }} />
          </svg>
          <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {process.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.09} className={`step${i <= active ? " on" : ""}`}>
                <div className="n" aria-hidden="true">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="wk">{s.when}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
