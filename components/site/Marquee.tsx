import { stack } from "@/lib/content";

export default function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className="marquee" aria-label="Technologies we use">
      <div className="track">
        {items.map((s, i) => <span key={i} aria-hidden={i >= stack.length}>{s}</span>)}
      </div>
    </div>
  );
}
