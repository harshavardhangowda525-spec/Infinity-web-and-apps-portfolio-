# Infinity Web & Apps

Portfolio website and client dashboard for Infinity Web & Apps, a studio that builds websites, mobile apps, web apps and dashboards.

Built with Next.js 15 (App Router), React 19, TypeScript and Framer Motion.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Studio website: animated infinity-loop hero, services, selected work, process, testimonial, contact form |
| `/portal` | Client portal page: explains access and links to WhatsApp / email to request it |
| `/api/contact` | Backup log of enquiries (the form itself opens WhatsApp) |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts: `npm run build`, `npm start`, `npm run typecheck`.

## Editing content

- Website copy, stats, services, projects and the testimonial: `lib/content.ts`
- WhatsApp number and email: `studio` in `lib/content.ts`
- Service photos: `public/images/services/` (free photos from Unsplash)
- Colours, fonts and layout: `app/globals.css` (tokens at the top)

Items marked `PLACEHOLDER` in `lib/content.ts` should be replaced with real studio details.

## Still to wire up

- **Contact form:** opens WhatsApp with the enquiry pre-filled; a copy is written to the server log by `app/api/contact/route.ts`.
- **Client portal:** `/portal` explains access. A real login and per-client data are not built yet.

## Motion and accessibility

All animation respects the visitor's "reduce motion" setting. The particle hero pauses when it scrolls out of view.
