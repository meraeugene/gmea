# GMEA Website

A statically generated Next.js website for GMEA Electronics & CCTV, GMEA Sunpower Solutions, and GMEA Rentals.

## Technology

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Phosphor Icons

Every public service route is generated as complete HTML at build time. Interactive filters and product dialogs hydrate on the client.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Lead chatbot email

Copy `.env.example` to `.env.local` and provide the Gmail SMTP sender and a newly generated Google app password. The chatbot sends Electronics, Solar, and Rentals requests to `INQUIRY_TO_EMAIL`, including the selected category, service, and callback number. Configure the same environment variables in Vercel before deploying; never commit `.env.local`.

## Production

The canonical production origin is `https://www.gmeamarketing.online`. Set it explicitly before building so canonical URLs, structured data, the sitemap, and Open Graph URLs remain consistent:

```bash
NEXT_PUBLIC_SITE_URL=https://www.gmeamarketing.online
```

On Windows PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_URL="https://www.gmeamarketing.online"
npm.cmd run build
npm.cmd start
```

The hosting platform must support Next.js. Vercel configures its production URL automatically; other platforms should set `NEXT_PUBLIC_SITE_URL`.

### Vercel

The included `vercel.json` selects the Next.js framework preset and clears any legacy Vite `dist` output override. If the existing Vercel project still displays Vite in its dashboard, open **Settings → Build and Deployment** and confirm:

- Framework Preset: `Next.js`
- Build Command: `npm run build` or the Next.js default
- Output Directory: override disabled

## Routes

| Route | Page |
| --- | --- |
| `/` | Cagayan de Oro service overview |
| `/electronics` | Electronics and CCTV services |
| `/cctv` | CCTV installation and support |
| `/fire-alarm-fdas` | Fire alarm and FDAS installation |
| `/fiber-network-installation` | Fiber, structured cabling, LAN, and Wi-Fi |
| `/solar` | Solar products and projects |
| `/rental` | Backhoe and dump truck rentals |
| `/backhoe-rental` | Backhoe rental and excavation |
| `/dump-truck-rental` | Dump truck rental and hauling |
| `/services` | Permanent redirect to `/` |
| `/sitemap.xml` | Generated XML sitemap |
| `/robots.txt` | Generated crawler rules |

## SEO

- Static HTML for every public page
- Route-specific titles, descriptions, canonicals, and social metadata
- Local business, organization, collection-page, service, breadcrumb, FAQ, and item-list JSON-LD
- Generated sitemap, robots file, manifest, and real 404 page
- Responsive AVIF/WebP image optimization through `next/image`
- Semantic headings, crawlable local-service content, and internal links

## Content

Company details, filters, products, projects, and certificate paths are in `src/data/companies.js`. Focused landing-page content is in `src/data/services.js`. Business identity and site-wide SEO settings are in `src/data/site.js`.

## Google indexing checklist

After deployment:

1. Complete the Google Search Console property verification.
2. Submit `https://www.gmeamarketing.online/sitemap.xml`.
3. Inspect and request indexing for the homepage and each focused service page.
4. Complete Google Business Profile verification with the same name, address, phone numbers, website, and service coverage published here.
5. Monitor page indexing, search queries, impressions, clicks, mobile usability, and Core Web Vitals.
