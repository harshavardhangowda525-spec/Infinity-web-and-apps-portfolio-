/**
 * All website copy lives here so it can be edited in one place.
 * Everything marked PLACEHOLDER should be replaced with real studio details.
 */

export const studio = {
  name: "Infinity Web & Apps",
  shortName: "Infinity",
  tagline: "A design and engineering studio for websites, mobile apps and dashboards.",
  email: "hello@infinitywebapps.example", // PLACEHOLDER
  bookingNote: "2 build slots open for Q1 2027", // PLACEHOLDER
  /** WhatsApp number that receives enquiries: country code + number, digits only (e.g. 91 for India). */
  whatsapp: "916360471652",
};

export const heroWords = ["websites", "mobile apps", "web apps", "dashboards"];

// PLACEHOLDER figures
export const stats = [
  { value: 140, suffix: "+", label: "Products launched" },
  { value: 38, label: "Apps in the stores" },
  { value: 4.9, decimals: 1, suffix: "★", label: "Average client rating" },
  { value: 99.98, decimals: 2, suffix: "%", label: "Hosted uptime" },
];

export const stack = [
  "React & Next.js",
  "Swift & Kotlin",
  "Flutter",
  "Node & Postgres",
  "Figma design systems",
  "Supabase",
  "Stripe payments",
  "Core Web Vitals",
];

export const services = [
  {
    title: "Websites that convert",
    body: "Marketing sites and e-commerce stores that load in under a second and are easy for your team to edit.",
    tags: ["Next.js", "CMS", "SEO"],
    label: "WEB",
    image: "/images/services/websites.jpg",
    alt: "Laptop on a desk showing website code",
  },
  {
    title: "Mobile apps",
    body: "Native-feeling iOS and Android apps from one codebase, shipped through App Store and Play review.",
    tags: ["iOS", "Android", "Flutter"],
    label: "iOS · ANDROID",
    image: "/images/services/mobile-apps.jpg",
    alt: "Smartphone home screen full of apps",
  },
  {
    title: "Web apps & dashboards",
    body: "Portals, SaaS products and internal tools with real-time data, roles and permissions.",
    tags: ["SaaS", "Realtime", "Auth"],
    label: "SAAS",
    image: "/images/services/dashboards.jpg",
    alt: "Analytics dashboard with charts on a dark screen",
  },
  {
    title: "Brand & UI systems",
    body: "Logos, design tokens and component libraries that keep every screen consistent as you grow.",
    tags: ["Figma", "Tokens", "Motion"],
    label: "DESIGN",
    image: "/images/services/brand-ui.jpg",
    alt: "Colour swatches and sketches for a brand palette",
  },
];

export type ProjectMock = "store" | "phones" | "dashboard" | "booking";

// PLACEHOLDER projects
export const projects: {
  name: string;
  summary: string;
  kind: string;
  year: number;
  mock: ProjectMock;
  background: string;
  accent: string;
}[] = [
  { name: "Kora Coffee", summary: "E-commerce site and subscriptions · +62% online orders", kind: "WEB", year: 2026, mock: "store", background: "linear-gradient(140deg,#3b2a1f,#1a1210)", accent: "linear-gradient(120deg,#c9773f,#5d2f1a)" },
  { name: "Halo Fitness", summary: "iOS & Android training app · 4.8★ on 12k reviews", kind: "APP", year: 2026, mock: "phones", background: "linear-gradient(140deg,#13254a,#0a0f20)", accent: "linear-gradient(160deg,#5B7CFF,#2a3a8a)" },
  { name: "Northwind Fleet", summary: "Live logistics dashboard for 900 vehicles", kind: "WEB APP", year: 2025, mock: "dashboard", background: "linear-gradient(140deg,#102a26,#08120f)", accent: "#3DDC97" },
  { name: "Lumen Clinic", summary: "Patient booking web app · 30% fewer no-shows", kind: "WEB APP", year: 2025, mock: "booking", background: "linear-gradient(140deg,#2a1838,#110a18)", accent: "linear-gradient(120deg,#B07CFF,#5B7CFF)" },
];

export const process = [
  { title: "Discover", body: "Workshops, user interviews and a clear scope with a fixed quote.", when: "WEEKS 1–2" },
  { title: "Design", body: "Clickable prototypes you can test on your own phone before we write code.", when: "WEEKS 3–5" },
  { title: "Build", body: "Weekly demos, a live staging link and progress you can track in your dashboard.", when: "WEEKS 6–12" },
  { title: "Launch & grow", body: "Store submission, analytics, and a monthly improvement plan.", when: "ONGOING" },
];

// PLACEHOLDER testimonial
export const testimonial = {
  quote: "They shipped our app in eleven weeks and the dashboard meant I never had to chase anyone for an update.",
  name: "Priya Raman",
  role: "Founder, Halo Fitness",
  retention: 92,
};

export const projectTypes = ["Website", "Mobile app", "Web app", "Dashboard"];
