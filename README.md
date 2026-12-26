# Cadence — Next.js SaaS Landing Page

A marketing landing page for a fictional SaaS company, built with the **Next.js App Router** and React Server Components, plus small client components for interactive UI.

## Features

- Responsive navigation with a mobile menu toggle (`app/components/Navbar.jsx`)
- Hero section with product UI preview and trust bar
- Six-card features grid
- Interactive monthly/annual pricing toggle (`app/components/PricingSection.jsx`)
- Testimonials and an accessible FAQ accordion (`app/components/FaqList.jsx`)
- Call-to-action banner and footer
- Second route `/pricing` demonstrating App Router navigation

## Environment Variables

Copy the committed `.env.example` file to `.env` to customize the site:

```bash
cp .env.example .env
# PowerShell: Copy-Item .env.example .env
```

`.env` is listed in `.gitignore` and is never committed; only `.env.example` is tracked. Next.js only exposes variables prefixed with `NEXT_PUBLIC_` to the browser.

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_NAME` | `Cadence` | Product name used in metadata, navbar, and footer |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URL used for Next.js `metadataBase` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@cadence.example` | Recipient for the call-to-action `mailto:` link |

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:3000` for the landing page and `http://localhost:3000/pricing` for the dedicated pricing page.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production app |
| `npm run start` | Serve the production build |

## Project Structure

```text
app/
  layout.jsx                 # Root layout and metadata
  page.jsx                   # Landing page (Server Component)
  globals.css                # Global styles
  pricing/page.jsx           # /pricing route
  components/
    Navbar.jsx               # Client component: navigation + mobile menu
    PricingSection.jsx       # Client component: billing toggle
    FaqList.jsx              # Client component: FAQ accordion
next.config.mjs
jsconfig.json
```

This is a front-end demo; CTAs link to sections or a placeholder `mailto:` address.
