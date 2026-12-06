import Link from "next/link";
import { studio } from "@/lib/content";

export default function Footer() {
  return (
    <>
      <div className="big-word" aria-hidden="true">INFINITY</div>
      <footer className="site">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {studio.name}</span>
          <span>Websites · Mobile apps · Web apps · Dashboards · <Link href="/dashboard">Client login</Link></span>
          <span>Service photos from <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a></span>
        </div>
      </footer>
    </>
  );
}
