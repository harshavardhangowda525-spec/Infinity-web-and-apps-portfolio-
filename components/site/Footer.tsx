import Link from "next/link";
import { studio } from "@/lib/content";

export default function Footer() {
  return (
    <>
      <div className="big-word" aria-hidden="true">INFINITY</div>
      <footer className="site">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {studio.name}</span>
          <span><a href={`mailto:${studio.email}`}>{studio.email}</a> · <Link href="/portal">Client portal</Link></span>
          <span>Service photos from <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a></span>
        </div>
      </footer>
    </>
  );
}
