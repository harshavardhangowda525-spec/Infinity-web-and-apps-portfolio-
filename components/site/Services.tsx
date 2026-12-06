import Image from "next/image";
import { services } from "@/lib/content";
import Reveal from "../motion/Reveal";
import TiltCard from "../motion/TiltCard";

export default function Services() {
  return (
    <section className="block" id="services">
      <div className="wrap">
        <Reveal className="head">
          <h2>Everything a product needs, under one loop.</h2>
          <p>Strategy, design, engineering and growth stay in the same team, so nothing gets lost between handoffs.</p>
        </Reveal>
        <div className="svc">
          {services.map((s, i) => (
            <TiltCard key={s.title} delay={i * 0.09}>
              <figure className="shotimg">
                <Image src={s.image} alt={s.alt} fill sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 300px" />
                <span className="lbl">{s.label}</span>
              </figure>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className="tags">{s.tags.map((t) => <i key={t}>{t}</i>)}</div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
