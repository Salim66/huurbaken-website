# Huurbaken Website

Premium bilingual (English / Dutch) marketing site for **Huurbaken** — a fictional German company that buys rented homes and buildings directly from owners.

Primary goal: convert property-owner visitors into qualified leads via a multi-step inquiry form.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS 4
- next-intl (EN / NL)
- Lucide icons

## Brand identity

### Logo files

| File | Use |
|------|-----|
| `public/logo.svg` | Full wordmark |
| `public/logo-mark.svg` | Square mark |
| `public/favicon.svg` | Favicon |

### Colors

| Token | Hex |
|-------|-----|
| Deep Forest Green | `#183D35` |
| Dark Green | `#102C27` |
| Warm Cream | `#F7F5EF` |
| Soft White | `#FFFFFF` |
| Muted Gold | `#C5A46D` |
| Body Text | `#535B56` |

### Fonts

- **Manrope** — headings
- **Inter** — body / UI

## Pages

- `/en` · `/nl` — Home
- `/en/how-it-works` · `/nl/how-it-works`
- `/en/about` · `/nl/about`
- `/en/faq` · `/nl/faq`
- `/en/contact` · `/nl/contact`
- `/en/privacy` · `/nl/privacy`
- `/en/imprint` · `/nl/imprint` (Impressum)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Form backend

`POST /api/inquiry` validates and logs lead payloads.

**Production requirement:** connect the route to email (e.g. Resend) or CRM before live use. Success messaging already discloses the demo logging behaviour.

Optional env:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## Deploy

Deploy to Vercel (or any HTTPS Next.js host). Push the repository and attach the project for a live HTTPS URL.
# huurbaken-website
