"use client";
import { useRef, type KeyboardEvent } from "react";
import { projects, type ProjectMock } from "@/lib/content";
import Reveal from "../motion/Reveal";
import { MagneticButton } from "../motion/Magnetic";

function Mock({ mock, accent }: { mock: ProjectMock; accent: string }) {
  if (mock === "phones")
    return (
      <>
        <div className="m-phone l" style={{ left: "14%", ["--pg" as string]: accent }} />
        <div className="m-phone r" style={{ left: "52%", top: "14%", ["--pg" as string]: "linear-gradient(160deg,#FF9A5C,#B07CFF)" }} />
      </>
    );
  if (mock === "dashboard")
    return (
      <div className="scr">
        <div className="tb"><i /><i /><i /></div>
        <div className="m-side"><i /><i /><i /><i /></div>
        <div className="m-main">
          <i /><i /><i />
          <svg viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M0 50 C30 40 40 20 70 28 S120 10 140 18 S180 6 200 4" fill="none" stroke={accent} strokeWidth="2.5" /></svg>
        </div>
      </div>
    );
  return (
    <div className="scr">
      <div className="tb"><i /><i /><i /></div>
      <div className="m-hero" style={{ background: accent }}><b /></div>
      <div className="m-row">{mock === "store" ? <><i /><i /><i /></> : <><i /><i /></>}</div>
    </div>
  );
}

export default function Work() {
  const rail = useRef<HTMLDivElement>(null);
  const step = (dir: number) => {
    const r = rail.current; if (!r) return;
    const card = r.querySelector<HTMLElement>(".proj");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    r.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 18), behavior: reduced ? "auto" : "smooth" });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  return (
    <section className="block tight" id="work">
      <div className="wrap">
        <Reveal className="head">
          <h2>Selected work</h2>
          <div className="work-ctrl">
            <MagneticButton className="icon-btn" onClick={() => step(-1)} aria-label="Previous project">←</MagneticButton>
            <MagneticButton className="icon-btn" onClick={() => step(1)} aria-label="Next project">→</MagneticButton>
          </div>
        </Reveal>
        <Reveal>
          <div className="rail" ref={rail} tabIndex={0} onKeyDown={onKey} aria-label="Projects" role="region">
            {projects.map((p) => (
              <article className="proj" key={p.name}>
                <div className="shot" style={{ background: p.background }}><Mock mock={p.mock} accent={p.accent} /></div>
                <div className="proj-meta">
                  <div><h3>{p.name}</h3><p>{p.summary}</p></div>
                  <span className="yr">{p.kind} · {p.year}</span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
