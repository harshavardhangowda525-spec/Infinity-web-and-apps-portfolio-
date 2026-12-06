"use client";
import { useState } from "react";
import Logo from "../site/Logo";
import { client } from "@/lib/dashboard-data";

const items = [
  { label: "Overview", icon: <><rect x="3" y="3" width="7" height="9" rx="2" /><rect x="14" y="3" width="7" height="5" rx="2" /><rect x="14" y="12" width="7" height="9" rx="2" /><rect x="3" y="16" width="7" height="5" rx="2" /></> },
  { label: "Projects", icon: <path d="M3 7h18M3 12h18M3 17h12" /> },
  { label: "Analytics", icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /> },
  { label: "Invoices", icon: <><path d="M6 3h9l4 4v14H6z" /><path d="M9 12h6M9 16h6" /></> },
  { label: "Messages", icon: <path d="M4 5h16v11H8l-4 4z" />, badge: 3 },
  { label: "Settings", icon: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" /></> },
];

export default function Sidebar() {
  const [active, setActive] = useState("Overview");
  return (
    <aside className="side" aria-label="Dashboard navigation">
      <Logo />
      {items.map((it) => (
        <button key={it.label} type="button" className={`nv${active === it.label ? " act" : ""}`} aria-current={active === it.label ? "page" : undefined} onClick={() => setActive(it.label)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{it.icon}</svg>
          {it.label}
          {it.badge ? <span className="badge" aria-label={`${it.badge} unread`}>{it.badge}</span> : null}
        </button>
      ))}
      <div className="help">
        <strong>Next demo</strong>
        <p>Thursday, 4:00 pm with your project lead, {client.lead}.</p>
        <button type="button" className="btn btn-ghost btn-small">Add to calendar</button>
      </div>
    </aside>
  );
}
