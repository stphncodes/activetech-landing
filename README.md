# Active Technologies landing site

Marketing site for Active Technologies, built with Next.js (App Router), React 19 and Tailwind CSS 4.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Environment variables

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, Open Graph tags, sitemap and robots. Read at build time, so rebuild after changing it. |
| `RESEND_API_KEY` | Sending form emails through [Resend](https://resend.com). |
| `CONTACT_FROM_EMAIL` | Sender address for all form emails. Must be on a domain verified in Resend. |
| `CONTACT_TO_EMAIL` | Inbox that receives Contact form messages. Separate several addresses with commas. |
| `HIRE_TALENT_TO_EMAIL` | Inbox that receives Hire a Talent requests. Optional; defaults to `operations@activetechconsult.com`. |

If the Resend variables are missing, the forms show a "not configured" message instead of sending.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Forms

- **Contact** (`/contact`) posts to `src/app/api/contact/route.ts`, which validates the input and sends the email through Resend.
- **Hire a Talent** (`/hire-a-talent`) posts to `src/app/api/hire-talent/route.ts`, which does the same and delivers to the operations inbox.
- **Outsource Project** (`/outsource-project`) posts to a Google Form (`src/hooks/useOutsource.ts`).

## Project layout

- `src/app/` - routes, root layout, global styles, sitemap, robots, manifest and the contact API route
- `src/components/` - page sections, forms, layout and shadcn/ui components
- `src/config/site.ts` - site name, URL and social links used for SEO
- `src/lib/metadata.ts` - helper for per-page metadata

Tailwind is configured in `src/app/globals.css` (colors, breakpoints and animations live in the `@theme` block); there is no `tailwind.config.js`.

## Deploying to Hostinger

The contact form needs a server, so deploy as a Node.js app (Hostinger Node.js web app hosting or a VPS), not as static files.

1. Set the environment variables above in the hosting panel.
2. Build command: `npm run build`
3. Start command: `npm start` (Next.js listens on the `PORT` the host provides)
