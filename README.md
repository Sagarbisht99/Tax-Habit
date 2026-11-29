# Tax Habit Advisory

Marketing and lead-generation website for **Tax Habit Advisory** — an Indian accounting and compliance firm.

> **Small Habit, Big Impact** · [taxhabit.in](https://taxhabit.in)

The site covers GST filing and registration, income tax returns, TDS, bookkeeping, company incorporation and business advisory services for startups, MSMEs and growing businesses across India. All content is served from static JSON — no database is required.

## Tech stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **React 19** + **TypeScript**
- **Tailwind CSS 4** (via `@tailwindcss/turbopack`)
- **TanStack Query 5** for client-side mutation state
- **Nodemailer** for enquiry emails
- Self-hosted **Figtree** variable font
- Groq API (optional) for the "CA Wala" chatbot, with a built-in fallback

## Features

- 18 service pages, 10 blog articles, FAQ, terms, privacy and sitemap pages
- Static content in `data/content.json`, typed accessors in `lib/content.ts`
- Quote popup opened from every CTA via a `taxhabit:open-popup` custom event
- Contact and quote forms with validation, loading/error/success states and email delivery
- "CA Wala" AI assistant with a full-screen mobile chat experience
- Floating call, WhatsApp and service marquee widgets
- SEO: per-page canonical, Open Graph, Twitter cards, JSON-LD (`AccountingService`, `WebSite`, `Service`, `Article`, `FAQPage`, `BreadcrumbList`), `robots.txt`, `sitemap.xml` and web manifest
- Responsive layouts verified from 320px to 1440px, reduced-motion support
- Security headers (`nosniff`, `Referrer-Policy`, `SAMEORIGIN`, `Permissions-Policy`)

## Getting started

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
cp .env.example .env.local   # then fill in your values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Environment variables are read from `.env.local` locally and must also be configured on the hosting platform. `.env*` files are git-ignored — secrets are never committed.

| Variable | Purpose |
| --- | --- |
| `GROQ_API_KEY` | Groq key for the CA Wala chatbot (optional; fallback replies are used when missing) |
| `SMTP_HOST` | SMTP host, e.g. `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port, usually `587` |
| `SMTP_USER` | SMTP login email |
| `SMTP_PASS` | Gmail app password (not your regular account password) |
| `CONTACT_EMAIL` | Fallback recipient address |
| `TO_EMAILS` | Comma-separated enquiry recipients |
| `CC_EMAIL` | Comma-separated CC recipients |

When SMTP is not configured, the contact API logs the enquiry and returns a successful demo response so the UI still works in development.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project structure

```text
app/
  api/contact/route.ts    # Nodemailer enquiry endpoint
  api/chat/route.ts       # CA Wala assistant endpoint
  services/[slug]/        # 18 static service pages
  blog/[slug]/            # 10 static articles
  robots.ts, sitemap.ts, manifest.ts
components/               # Header, footer, forms, widgets, animations
data/content.json         # All site content
lib/                      # Typed content accessors and SEO helper
public/images/            # Local images and logos
```

## Contact

- Phone / WhatsApp: **+91 80765 69863**
- Email: **taxhabitsolutions@gmail.com**
- Address: **A1-228 madhu vihar new delhi dwarka sec 3**

## Deployment

Build with `npm run build` and deploy the standard Next.js output (for example on Vercel). Add all environment variables from the table above to the hosting dashboard so enquiry emails work in production.
