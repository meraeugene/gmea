export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.gmeamarketing.online")
).replace(/\/$/, "");

export const organization = {
  name: "GMEA Marketing Corporation",
  email: "emvpacifico@gmail.com",
  phones: ["+639161178667"],
  displayPhones: ["0916 117 8667"],
  address: {
    streetAddress: "Block 02 Lot 12 Golden Glow North Commercial, Pueblo Upper Carmen",
    addressLocality: "Cagayan de Oro City",
    addressRegion: "Misamis Oriental",
    addressCountry: "PH",
  },
  serviceAreas: ["Cagayan de Oro City", "Visayas", "Mindanao"],
};

export const categoryContacts = {
  electronics: {
    email: "emvpacifico@gmail.com",
    phones: organization.phones,
    displayPhones: organization.displayPhones,
  },
  solar: {
    email: "emvpacifico@gmail.com",
    phones: organization.phones,
    displayPhones: organization.displayPhones,
  },
  rental: {
    email: organization.email,
    phones: organization.phones,
    displayPhones: organization.displayPhones,
  },
};

export function contactForTheme(theme) {
  return categoryContacts[theme] || organization;
}

export const seo = {
  home: {
    title: "Electronics Contractor Cagayan de Oro | GMEA",
    description: "GMEA provides CCTV, FDAS, fiber and network installation, solar systems, backhoe rental, and dump truck rental from Cagayan de Oro across Visayas and Mindanao.",
  },
  electronics: {
    title: "Electronics Services Cagayan de Oro | GMEA",
    description: "GMEA is an electronics contractor in Cagayan de Oro for CCTV, fire alarm and FDAS, fiber optics, structured cabling, networking, access control, and automation.",
  },
  cctv: {
    title: "CCTV Installation Cagayan de Oro | GMEA",
    description: "Professional CCTV installation, maintenance, repair, and IP camera solutions for homes, offices, and commercial sites in Cagayan de Oro.",
  },
  fdas: {
    title: "Fire Alarm & FDAS Installation Cagayan de Oro | GMEA",
    description: "GMEA supplies, installs, inspects, and maintains fire alarm and fire detection and alarm systems for buildings in Cagayan de Oro.",
  },
  fiberNetwork: {
    title: "Fiber Optic & Network Installation CDO | GMEA",
    description: "Fiber optic installation, splicing, testing, structured cabling, LAN, Wi-Fi, and business network setup in Cagayan de Oro.",
  },
  solar: {
    title: "Solar Panel Installation Cagayan de Oro | GMEA",
    description: "GMEA designs and installs residential and commercial hybrid, off-grid, and grid-tied solar power systems in Cagayan de Oro and across Visayas and Mindanao.",
  },
  rental: {
    title: "Heavy Equipment Rental Cagayan de Oro | GMEA",
    description: "Backhoe and dump truck rental for excavation, site preparation, construction, and hauling projects in Cagayan de Oro and across Visayas and Mindanao.",
  },
  backhoe: {
    title: "Backhoe Rental CDO with Operator | GMEA",
    description: "Request a backhoe rental quotation for excavation, trenching, land clearing, and site development in Cagayan de Oro and nearby project areas.",
  },
  dumpTruck: {
    title: "Dump Truck Rental Cagayan de Oro | GMEA",
    description: "Dump truck rental with driver for soil, gravel, debris, and construction hauling in Cagayan de Oro and nearby project areas.",
  },
};

export function routeMetadata(key, path) {
  const page = seo[key];
  return {
    title: page.title,
    description: page.description,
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

function addressJsonLd() {
  return {
    "@type": "PostalAddress",
    streetAddress: organization.address.streetAddress,
    addressLocality: organization.address.addressLocality,
    addressRegion: organization.address.addressRegion,
    addressCountry: organization.address.addressCountry,
  };
}

function areasJsonLd() {
  return organization.serviceAreas.map((name) => ({ "@type": "AdministrativeArea", name }));
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${siteUrl}/#organization`,
        name: organization.name,
        url: siteUrl,
        logo: `${siteUrl}/assets/gmea-logo.jpg`,
        image: `${siteUrl}/assets/gmea-logo.jpg`,
        email: organization.email,
        telephone: organization.phones,
        address: addressJsonLd(),
        areaServed: areasJsonLd(),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "GMEA Marketing Corporation",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-PH",
      },
    ],
  };
}

export function companyJsonLd(company, path, description) {
  return {
    "@context": "https://schema.org",
    "@graph": [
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
              areaServed: areasJsonLd(),
            },
          })),
        },
      },
    ],
  };
}

export function servicePageJsonLd(service) {
  const pageUrl = `${siteUrl}${service.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: service.h1,
        description: service.intro,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${pageUrl}#service` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        inLanguage: "en-PH",
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.serviceName,
        serviceType: service.serviceType,
        description: service.intro,
        image: `${siteUrl}${service.image}`,
        url: pageUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: areasJsonLd(),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: service.parentLabel,
            item: `${siteUrl}${service.parentPath}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.serviceName,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
