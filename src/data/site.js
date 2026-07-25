const fallbackUrl = "http://localhost:3000";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : fallbackUrl)
).replace(/\/$/, "");

export const organization = {
  name: "GMEA Marketing Corporation",
  email: "gmeamarketingcorp@gmail.com",
  phones: ["+639171708400", "+639688537341"],
};

export const seo = {
  home: {
    title: "GMEA | Electronics, Solar & Heavy Equipment Rental",
    description: "GMEA provides electronics and CCTV systems, solar energy solutions, and reliable backhoe and dump truck rentals for projects in the Philippines.",
    keywords: ["GMEA", "GMEA Philippines", "GMEA Marketing Corporation", "CCTV installation Philippines", "solar installation Philippines", "heavy equipment rental Philippines"],
  },
  electronics: {
    title: "CCTV, Electronics & Security Systems | GMEA Philippines",
    description: "GMEA Electronics & CCTV provides security cameras, access control, fire alarms, networking, automation, and communications solutions in the Philippines.",
    keywords: ["GMEA Electronics", "CCTV installation Philippines", "security camera systems", "access control", "fire alarm system", "structured cabling", "network installation"],
  },
  solar: {
    title: "Solar Energy Systems & Installation | GMEA Sunpower",
    description: "Explore GMEA Sunpower solar energy systems for Philippine homes and businesses, including hybrid solar packages, batteries, inverters, and installation.",
    keywords: ["GMEA Sunpower", "solar installation Philippines", "solar panels Philippines", "hybrid solar system", "home solar package", "business solar energy"],
  },
  rental: {
    title: "Backhoe & Dump Truck Rental Philippines | GMEA Rentals",
    description: "Rent two dependable backhoe options and a six-wheel dump truck from GMEA Rentals for excavation, construction, site preparation, and hauling projects.",
    keywords: ["GMEA Rentals", "backhoe rental Philippines", "dump truck rental Philippines", "heavy equipment rental", "excavation equipment rental", "construction equipment rental"],
  },
};

export function routeMetadata(key, path) {
  const page = seo[key];
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_PH",
      siteName: "GMEA",
      url: path,
      title: page.title,
      description: page.description,
      images: [{ url: "/assets/gmea-logo.jpg", width: 1536, height: 1024, alt: "GMEA Marketing Corporation" }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/assets/gmea-logo.jpg"],
    },
  };
}

export function companyJsonLd(company, path, description) {
  return {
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
        "@type": "CollectionPage",
        "@id": `${siteUrl}${path}#page`,
        url: `${siteUrl}${path}`,
        name: company.heading,
        description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: company.products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: product.name,
              serviceType: product.category,
              image: `${siteUrl}${product.image}`,
              provider: { "@id": `${siteUrl}/#organization` },
              areaServed: { "@type": "Country", name: "Philippines" },
            },
          })),
        },
      },
    ],
  };
}
