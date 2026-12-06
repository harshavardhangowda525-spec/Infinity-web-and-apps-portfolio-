/**
 * Sample data for the client dashboard.
 * Replace with real data from your backend (e.g. Supabase) when wiring up client accounts.
 */

export const client = { name: "Aanya", initials: "AK", company: "Kora Coffee", lead: "Sam" };

export const kpis = [
  { label: "Site visitors", value: 48210, delta: "12.4%", up: true, good: true, spark: [12, 14, 13, 17, 16, 19, 18, 22, 21, 25, 24, 28], color: "#5B7CFF" },
  { label: "Online orders", value: 1836, delta: "8.1%", up: true, good: true, spark: [8, 9, 8, 11, 10, 10, 12, 13, 12, 14, 15, 16], color: "#B07CFF" },
  { label: "App installs", value: 9412, delta: "21.7%", up: true, good: true, spark: [3, 4, 6, 5, 8, 9, 11, 10, 13, 15, 17, 20], color: "#FF9A5C" },
  { label: "Checkout drop-off", value: 18.2, decimals: 1, suffix: "%", delta: "2.3 pts", up: false, good: true, spark: [26, 25, 26, 24, 23, 24, 22, 21, 21, 20, 19, 18], color: "#3DDC97" },
];

export type DayPoint = { date: string; visitors: number; orders: number };

/** Deterministic 30-day sample series ending on the given date. */
export function trafficSeries(end = new Date(2026, 10, 30)): DayPoint[] {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const out: DayPoint[] = [];
  for (let i = 0; i < 30; i++) {
    const base = 1150 + i * 32 + Math.sin(i / 2.2) * 180;
    const weekend = i % 7 === 5 || i % 7 === 6 ? 260 : 0;
    const d = new Date(end);
    d.setDate(end.getDate() - (29 - i));
    out.push({
      date: d.toISOString().slice(0, 10),
      visitors: Math.round(base + weekend + rnd() * 160),
      orders: Math.round((base + weekend) / 26 + rnd() * 8),
    });
  }
  return out;
}

export const projects = [
  { name: "Kora website v3", detail: "QA & content load", pct: 82, color: "#5B7CFF", status: "build" as const },
  { name: "Kora rewards app", detail: "Sprint 4 of 7", pct: 54, color: "#FF9A5C", status: "review" as const },
  { name: "Brand refresh", detail: "Delivered 12 Nov", pct: 100, color: "#3DDC97", status: "live" as const },
];

export const milestones = [
  { label: "Wireframes approved", date: "OCT 14", state: "done" as const },
  { label: "UI design signed off", date: "NOV 02", state: "done" as const },
  { label: "Beta on TestFlight", date: "DEC 09", state: "now" as const },
  { label: "Store submission", date: "JAN 06", state: "next" as const },
  { label: "Public launch", date: "JAN 20", state: "next" as const },
];

export const initialActivity = [
  { icon: "₹", text: "New order #4821 · 2× Cold brew pack", when: "just now" },
  { icon: "↗", text: "Homepage hit 1,000 visitors today", when: "2 min ago" },
  { icon: "✓", text: "Sam deployed rewards app build 0.9.4 to staging", when: "8 min ago" },
  { icon: "★", text: "New 5★ review on Google Play", when: "14 min ago" },
  { icon: "₹", text: "New order #4820 · Ethiopia Guji 500g", when: "21 min ago" },
  { icon: "✉", text: "Sam: “Beta invite list is ready for you to check.”", when: "35 min ago" },
];

export const devices = [
  { label: "Mobile", pct: 68 },
  { label: "Desktop", pct: 27 },
  { label: "Tablet", pct: 5 },
];

export const invoices = [
  { id: "INV-0412", label: "Sprint 4", status: "due" as const, statusText: "Due Dec 15", amount: "₹2,40,000" },
  { id: "INV-0398", label: "Sprint 3", status: "paid" as const, statusText: "Paid", amount: "₹2,40,000" },
];
