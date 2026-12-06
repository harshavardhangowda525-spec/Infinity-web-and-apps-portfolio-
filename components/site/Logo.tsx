import Link from "next/link";
import { studio } from "@/lib/content";

const PATH = "M21 6c-4-5-7-8-11-8a8 8 0 0 0 0 16c4 0 7-3 11-8s7-8 11-8a8 8 0 0 1 0 16c-4 0-7-3-11-8z";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link className="logo" href={href} aria-label={`${studio.name} home`}>
      <svg viewBox="-1 -6 44 24" aria-hidden="true">
        <path className="loop-bg" d={PATH} />
        <path className="loop" d={PATH} />
      </svg>
      {studio.shortName}
    </Link>
  );
}
