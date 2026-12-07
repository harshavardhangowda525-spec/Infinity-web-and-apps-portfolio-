import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/site/Logo";
import { studio } from "@/lib/content";

export const metadata: Metadata = { title: "Client portal", robots: { index: false } };

const whatsappText = encodeURIComponent(`Hi ${studio.name}, I'm a client and I'd like access to the client portal.`);

export default function Portal() {
  return (
    <div className="portal">
      <div className="wrap portal-top">
        <Logo />
        <Link className="btn btn-ghost btn-small" href="/">← Back to website</Link>
      </div>
      <main className="wrap portal-main">
        <section className="portal-card">
          <span className="mono">Client portal</span>
          <h1>Your project, in one place.</h1>
          <p>
            Clients with an active project get a private portal to follow progress, see milestones and demos,
            check site analytics and download invoices.
          </p>
          <p>
            Your login is set up when your project starts. If you’re working with us and don’t have access yet,
            message us and we’ll send your invite.
          </p>
          <div className="ctas">
            <a className="btn btn-primary" href={`https://wa.me/${studio.whatsapp}?text=${whatsappText}`} target="_blank" rel="noreferrer">
              Request access on WhatsApp <span className="arr">→</span>
            </a>
            <a className="btn btn-ghost" href={`mailto:${studio.email}?subject=${encodeURIComponent("Client portal access")}`}>Email {studio.email}</a>
          </div>
        </section>
        <ul className="portal-list" aria-label="What the portal includes">
          <li><b>Progress</b><span>Live status of each project and sprint</span></li>
          <li><b>Milestones</b><span>Dates for designs, demos, beta and launch</span></li>
          <li><b>Analytics</b><span>Visitors, orders and app installs</span></li>
          <li><b>Invoices</b><span>Every invoice and payment in one list</span></li>
        </ul>
      </main>
    </div>
  );
}
