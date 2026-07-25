import { useEffect } from "react";
import { companies } from "../data/companies.js";

const DEFAULT_SEO = {
  title: "GMEA | Electronics, Solar & Heavy Equipment Rental",
  description: "GMEA provides electronics and CCTV systems, solar energy solutions, and reliable backhoe and dump truck rentals for projects in the Philippines.",
  keywords: "GMEA, GMEA Philippines, GMEA Marketing Corporation, electronics solutions, CCTV installation, solar installation Philippines, heavy equipment rental Philippines",
};

const SEO_BY_PATH = {
  "/": DEFAULT_SEO,
  "/services": DEFAULT_SEO,
  "/electronics": {
    title: "CCTV, Electronics & Security Systems | GMEA Philippines",
    description: "GMEA Electronics & CCTV provides security cameras, access control, fire alarms, networking, automation, and communications solutions in the Philippines.",
    keywords: "GMEA Electronics, CCTV installation Philippines, security camera systems, access control, fire alarm system, structured cabling, network installation",
  },
  "/solar": {
    title: "Solar Energy Systems & Installation | GMEA Sunpower",
    description: "Explore GMEA Sunpower solar energy systems for Philippine homes and businesses, including hybrid solar packages, batteries, inverters, and installation.",
    keywords: "GMEA Sunpower, solar installation Philippines, solar panels Philippines, hybrid solar system, home solar package, business solar energy",
  },
  "/rental": {
    title: "Backhoe & Dump Truck Rental Philippines | GMEA Rentals",
    description: "Rent two dependable backhoe options and a six-wheel dump truck from GMEA Rentals for excavation, site preparation, construction, and hauling projects.",
    keywords: "GMEA Rentals, backhoe rental Philippines, dump truck rental Philippines, heavy equipment rental, excavation equipment rental, construction equipment rental, hauling services",
  },
};

function setMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

export function Seo({ pathname }) {
  useEffect(() => {
    const seo = SEO_BY_PATH[pathname] || DEFAULT_SEO;
    const origin = window.location.origin;
    const canonicalPath = pathname === "/services" ? "/" : pathname;
    const canonicalUrl = `${origin}${canonicalPath}`;
    const activeCompany = Object.values(companies).find((company) => company.path === pathname);

    document.title = seo.title;
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[name="keywords"]', "content", seo.keywords);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.head.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: activeCompany?.label || "GMEA Marketing Corporation",
      url: canonicalUrl,
      logo: `${origin}${activeCompany?.logo || "/assets/gmea-logo.jpg"}`,
      email: "gmeamarketingcorp@gmail.com",
      telephone: ["+639171708400", "+639688537341"],
      description: seo.description,
      areaServed: { "@type": "Country", name: "Philippines" },
      ...(activeCompany && {
        makesOffer: activeCompany.products.map((product) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: product.name,
            image: `${origin}${product.image}`,
            serviceType: product.category,
          },
        })),
      }),
    };

    let script = document.getElementById("gmea-structured-data");
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "gmea-structured-data";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [pathname]);

  return null;
}
