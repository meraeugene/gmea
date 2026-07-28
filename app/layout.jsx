import "../src/styles.css";
import { RouteEffects } from "../src/components/RouteEffects.jsx";
import { JsonLd } from "../src/components/JsonLd.jsx";
import { SiteFooter } from "../src/components/SiteFooter.jsx";
import { localBusinessJsonLd, seo, siteUrl } from "../src/data/site.js";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.home.title,
  description: seo.home.description,
  applicationName: "GMEA",
  category: "business",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/assets/gmea-logo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/assets/gmea-logo.jpg", type: "image/jpeg" }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-PH">
      <body>
        <JsonLd data={localBusinessJsonLd()} />
        <RouteEffects />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
