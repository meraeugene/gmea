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

## Production

Set the public production URL before building so canonical URLs, structured data, the sitemap, and Open Graph URLs use the real domain:

```bash
NEXT_PUBLIC_SITE_URL=https://www.your-gmea-domain.com
```

On Windows PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_URL="https://www.your-gmea-domain.com"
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
| `/` | GMEA service selection |
| `/electronics` | Electronics and CCTV services |
| `/solar` | Solar products and projects |
| `/rental` | Backhoe and dump truck rentals |
| `/services` | Permanent redirect to `/` |
| `/cctv` | Permanent redirect to `/electronics` |
| `/sitemap.xml` | Generated XML sitemap |
| `/robots.txt` | Generated crawler rules |

## SEO

- Static HTML for every public page
- Route-specific titles, descriptions, keywords, canonicals, and social metadata
- Organization, collection-page, service, and item-list JSON-LD
- Generated sitemap, robots file, manifest, and real 404 page
- Responsive AVIF/WebP image optimization through `next/image`
- Semantic headings and crawlable links

## Content

Company details, filters, products, projects, and certificate paths are in `src/data/companies.js`. Site-wide SEO settings are in `src/data/site.js`.
