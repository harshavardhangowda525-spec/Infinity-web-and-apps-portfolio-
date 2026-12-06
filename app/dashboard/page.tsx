import type { Metadata } from "next";
import Sidebar from "@/components/dashboard/Sidebar";
import KpiCard from "@/components/dashboard/KpiCard";
import TrafficChart from "@/components/dashboard/TrafficChart";
import ProgressRing from "@/components/dashboard/ProgressRing";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import DeviceBars from "@/components/dashboard/DeviceBars";
import { client, kpis, milestones, projects, invoices } from "@/lib/dashboard-data";

export const metadata: Metadata = { title: "Client dashboard", robots: { index: false } };

const statusClass = { build: "s-build", review: "s-review", live: "s-live" } as const;
const statusText = { build: "Staging build", review: "In review", live: "Live" } as const;

export default function Dashboard() {
  return (
    <div className="dash">
      <Sidebar />
      <main className="main">
        <div className="top">
          <div>
            <h1>Good morning, {client.name}</h1>
            <p>Here’s how {client.company} is doing this week. <span className="sample">Sample data</span></p>
          </div>
          <div className="r">
            <label className="search"><span aria-hidden="true">⌕</span><input type="search" placeholder="Search projects, files…" aria-label="Search projects and files" /><kbd>⌘K</kbd></label>
            <div className="avatar" aria-label={`Signed in as ${client.name}`}>{client.initials}</div>
          </div>
        </div>

        <div className="kpis">
          {kpis.map((k, i) => <KpiCard key={k.label} {...k} index={i} />)}
        </div>

        <div className="grid2">
          <TrafficChart />
          <div className="panel">
            <div className="ph-row"><h2>Your projects</h2><span className="mono">{projects.filter((p) => p.pct < 100).length} active</span></div>
            <div className="projs">
              {projects.map((p) => (
                <div className="prj" key={p.name}>
                  <ProgressRing pct={p.pct} color={p.color} />
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.detail}</p>
                    <span className={`status ${statusClass[p.status]}`}>{statusText[p.status]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid3">
          <div className="panel">
            <div className="ph-row"><h2>Milestones</h2><span className="mono">Rewards app</span></div>
            <ol className="tl">
              {milestones.map((m) => (
                <li key={m.label} className={m.state}><span>{m.label}</span><time>{m.date}</time></li>
              ))}
            </ol>
          </div>
          <ActivityFeed />
          <div className="panel">
            <div className="ph-row"><h2>Visitors by device</h2></div>
            <DeviceBars />
            <div className="ph-row" style={{ margin: "22px 0 6px" }}><h2>Invoices</h2></div>
            <table className="inv">
              <tbody>
                {invoices.map((v) => (
                  <tr key={v.id}>
                    <td>{v.id} · {v.label}</td>
                    <td><span className={`status ${v.status === "paid" ? "s-live" : "s-review"}`}>{v.statusText}</span></td>
                    <td>{v.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
