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
    keywords: [
      "GMEA Marketing Corporation",
      "electronics contractor CDO",
      "CCTV installation CDO",
      "CDO CCTV",
      "solar panel installation CDO",
      "CDO solar panel",
      "FDAS installation CDO",
      "fiber optic installation CDO",
      "backhoe rental CDO",
      "dump truck rental CDO",
    ],
  },
  electronics: {
    title: "Electronics Services Cagayan de Oro | GMEA",
    description: "GMEA is an electronics contractor in Cagayan de Oro for CCTV, fire alarm and FDAS, fiber optics, structured cabling, networking, access control, and automation.",
    keywords: [
      "electronics contractor Cagayan de Oro",
      "electronics contractor CDO",
      "electronics services CDO",
      "CCTV installer CDO",
      "FDAS contractor CDO",
      "structured cabling CDO",
      "network installation CDO",
      "access control installation CDO",
    ],
  },
  cctv: {
    title: "CCTV Installation CDO | GMEA",
    description: "GMEA provides CDO CCTV installation, maintenance, repair, and IP camera solutions for homes, offices, and commercial sites in Cagayan de Oro.",
    keywords: [
      "CCTV installation CDO",
      "CDO CCTV",
      "CCTV installer Cagayan de Oro",
      "CCTV installation Cagayan de Oro",
      "security camera installation CDO",
      "IP camera installation CDO",
      "CCTV maintenance CDO",
      "CCTV repair CDO",
      "home CCTV CDO",
      "commercial CCTV CDO",
    ],
  },
  fdas: {
    title: "Fire Alarm & FDAS Installation Cagayan de Oro | GMEA",
    description: "GMEA supplies, installs, inspects, and maintains fire alarm and fire detection and alarm systems for buildings in Cagayan de Oro.",
    keywords: [
      "FDAS installation CDO",
      "fire alarm installation CDO",
      "FDAS contractor Cagayan de Oro",
      "fire detection system CDO",
      "addressable fire alarm CDO",
      "conventional fire alarm CDO",
      "fire alarm maintenance CDO",
      "FDAS inspection CDO",
    ],
  },
  fiberNetwork: {
    title: "Fiber Optic & Network Installation CDO | GMEA",
    description: "Fiber optic installation, splicing, testing, structured cabling, LAN, Wi-Fi, and business network setup in Cagayan de Oro.",
    keywords: [
      "fiber optic installation CDO",
      "fiber optic splicing CDO",
      "network installation CDO",
      "structured cabling CDO",
      "LAN installation Cagayan de Oro",
      "business Wi-Fi installation CDO",
      "network cabling contractor CDO",
      "fiber optic testing CDO",
    ],
  },
  solar: {
    title: "CDO Solar Panel Installation | GMEA",
    description: "GMEA designs and installs residential and commercial hybrid, off-grid, and grid-tied solar power systems in Cagayan de Oro and across Visayas and Mindanao.",
    keywords: [
      "CDO solar panel",
      "solar panel installation CDO",
      "solar installer Cagayan de Oro",
      "solar power system CDO",
      "residential solar CDO",
      "commercial solar CDO",
      "hybrid solar system CDO",
      "off-grid solar CDO",
      "grid-tied solar CDO",
      "solar panel price CDO",
    ],
  },
  rental: {
    title: "Heavy Equipment Rental Cagayan de Oro | GMEA",
    description: "Backhoe and dump truck rental for excavation, site preparation, construction, and hauling projects in Cagayan de Oro and across Visayas and Mindanao.",
    keywords: [
      "heavy equipment rental CDO",
      "equipment rental Cagayan de Oro",
      "backhoe rental CDO",
      "dump truck rental CDO",
      "excavation services CDO",
      "earthmoving equipment CDO",
      "construction equipment rental CDO",
      "hauling services CDO",
    ],
  },
  backhoe: {
    title: "Backhoe Rental CDO with Operator | GMEA",
    description: "Request a backhoe rental quotation for excavation, trenching, land clearing, and site development in Cagayan de Oro and nearby project areas.",
    keywords: [
      "CDO backhoe rental",
      "backhoe rental CDO",
      "backhoe rental Cagayan de Oro",
      "backhoe with operator CDO",
      "excavation service CDO",
      "trenching service CDO",
      "land clearing CDO",
      "compact backhoe rental CDO",
    ],
  },
  dumpTruck: {
    title: "Dump Truck Rental Cagayan de Oro | GMEA",
    description: "Dump truck rental with driver for soil, gravel, debris, and construction hauling in Cagayan de Oro and nearby project areas.",
    keywords: [
      "dump truck rental CDO",
      "CDO dump truck rental",
      "dump truck rental Cagayan de Oro",
      "dump truck with driver CDO",
      "hauling services CDO",
      "gravel hauling CDO",
      "soil hauling CDO",
      "construction debris hauling CDO",
    ],
  },
};

// Link-preview image per page: each company's own logo (1200x630 for Facebook/Messenger).
const shareImages = {
  electronics: { url: "/assets/og/og-electronics.jpg", width: 1200, height: 630, alt: "GMEA Electronics" },
  solar: { url: "/assets/og/og-solar.jpg", width: 1200, height: 630, alt: "GMEA Sunpower Solutions" },
  rental: { url: "/assets/og/og-rental.jpg", width: 1200, height: 630, alt: "GMEA Rental" },
};
const shareImageByPage = {
  electronics: "electronics", cctv: "electronics", fdas: "electronics", fiberNetwork: "electronics",
  solar: "solar",
  rental: "rental", backhoe: "rental", dumpTruck: "rental",
};
const defaultShareImage = { url: "/assets/gmea-logo.jpg", width: 1536, height: 1024, alt: "GMEA Marketing Corporation" };

export function routeMetadata(key, path) {
  const page = seo[key];
  const shareImage = shareImages[shareImageByPage[key]] ?? defaultShareImage;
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
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [shareImage.url],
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
