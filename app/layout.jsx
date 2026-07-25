import "../src/styles.css";
import { RouteEffects } from "../src/components/RouteEffects.jsx";
import { JsonLd } from "../src/components/JsonLd.jsx";
import { organization, seo, siteUrl } from "../src/data/site.js";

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

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: organization.name,
      url: siteUrl,
      logo: `${siteUrl}/assets/gmea-logo.jpg`,
      email: organization.email,
      telephone: organization.phones,
      areaServed: { "@type": "Country", name: "Philippines" },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "GMEA",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-PH",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-PH">
      <body>
        <JsonLd data={organizationJsonLd} />
        <RouteEffects />
        {children}
      </body>
    </html>
  );
}
