# Infinity Web & Apps

Portfolio website and client dashboard for Infinity Web & Apps, a studio that builds websites, mobile apps, web apps and dashboards.

Built with Next.js 15 (App Router), React 19, TypeScript and Framer Motion.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Studio website: animated infinity-loop hero, services, selected work, process, testimonial, contact form |
| `/dashboard` | Client dashboard: KPIs, traffic chart, project progress, milestones, live activity, invoices |
| `/api/contact` | Receives contact form enquiries (POST) |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts: `npm run build`, `npm start`, `npm run typecheck`.

## Editing content

- Website copy, stats, services, projects and the testimonial: `lib/content.ts`
- Dashboard sample data: `lib/dashboard-data.ts`
- Service photos: `public/images/services/` (free photos from Unsplash)
- Colours, fonts and layout: `app/globals.css` (tokens at the top)

Items marked `PLACEHOLDER` in `lib/content.ts` should be replaced with real studio details.

## Still to wire up

- **Contact form:** `app/api/contact/route.ts` validates enquiries and writes them to the server log. Connect an email service (e.g. Resend) or a database (e.g. Supabase) to receive them.
- **Client dashboard:** shows sample data and has no login yet. Add authentication and load each client's real data.

## Motion and accessibility

All animation respects the visitor's "reduce motion" setting. The particle hero pauses when it scrolls out of view.
