# Huurbaken Website

Premium bilingual (English / Dutch) marketing site for **Huurbaken** — a fictional German company that buys rented homes and buildings directly from owners.

Primary goal: convert property-owner visitors into qualified leads via a multi-step inquiry form.

**Live demo:** [https://huurbaken-website-ten.vercel.app](https://huurbaken-website-ten.vercel.app)

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS 4
- next-intl (EN / NL)
- Framer Motion
- Lucide icons
- Resend (inquiry email delivery)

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
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Resend API key |
| `INQUIRY_TO_EMAIL` | Inbox that receives inquiry notifications |
| `INQUIRY_FROM_EMAIL` | Sender address (`onboarding@resend.dev` for Resend test mode) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL |

**Resend note:** With the test sender `onboarding@resend.dev`, email is only delivered to the Resend account email. To send to any company inbox, verify a domain in Resend and set `INQUIRY_FROM_EMAIL` to an address on that domain.

## Form backend

`POST /api/inquiry` validates the multi-step inquiry payload and sends an email via Resend. The UI shows success only after a confirmed successful API response.

## Deploy (Vercel)

1. Push the repository to GitHub.
2. Import the project in Vercel (or run `npx vercel --prod`).
3. Add the environment variables above in **Project → Settings → Environment Variables**.
4. Redeploy after changing env vars.

Production URL for this challenge: [https://huurbaken-website-ten.vercel.app](https://huurbaken-website-ten.vercel.app)
