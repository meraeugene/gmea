import "../src/styles.css";
import { Archivo } from "next/font/google";
import { RouteEffects } from "../src/components/RouteEffects.jsx";
import { JsonLd } from "../src/components/JsonLd.jsx";
import { SiteFooter } from "../src/components/SiteFooter.jsx";
import { LeadChatbot } from "../src/components/LeadChatbot.jsx";
import { localBusinessJsonLd, seo, siteUrl } from "../src/data/site.js";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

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
    <html className={archivo.variable} lang="en-PH">
      <body className={archivo.className}>
        <JsonLd data={localBusinessJsonLd()} />
        <RouteEffects />
        {children}
        <SiteFooter />
        <LeadChatbot />
      </body>
    </html>
  );
}
