import { testimonial } from "@/lib/content";
import Reveal from "../motion/Reveal";
import CountUp from "../motion/CountUp";

export default function Testimonial() {
  return (
    <section className="block tight">
      <Reveal className="wrap quote">
        <div className="score">
          <span className="mono">Client retention</span>
          <strong className="grad"><CountUp value={testimonial.retention} suffix="%" /></strong>
          <p>of clients keep working with us after launch.</p>
        </div>
        <figure style={{ margin: 0 }}>
          <blockquote>“{testimonial.quote}”</blockquote>
          <figcaption><cite>{testimonial.name}, {testimonial.role}</cite></figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
