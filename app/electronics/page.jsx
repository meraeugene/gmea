import { CompanyPage } from "../../src/views/CompanyPage.jsx";
import { CertificatesSection } from "../../src/components/CertificatesSection.jsx";
import { ElectronicsSolutions } from "../../src/components/ElectronicsSolutions.jsx";
import { HubServiceLinks } from "../../src/components/HubServiceLinks.jsx";
import { JsonLd } from "../../src/components/JsonLd.jsx";
import { companies, electronicsCertificates } from "../../src/data/companies.js";
import { electronicsServiceLinks } from "../../src/data/services.js";
import { companyJsonLd, routeMetadata, seo } from "../../src/data/site.js";

export const metadata = routeMetadata("electronics", "/electronics");

export default function ElectronicsPage() {
  return (
    <>
      <JsonLd data={companyJsonLd(companies.electronics, "/electronics", seo.electronics.description)} />
      <CompanyPage company={companies.electronics}>
        <ElectronicsSolutions />
        <CertificatesSection certificates={electronicsCertificates} />
        <HubServiceLinks
          title="CCTV, fire alarm, fiber, and networking"
          description="View detailed service information for GMEA's core electronics installation work in Cagayan de Oro and serviceable projects across Visayas and Mindanao."
          services={electronicsServiceLinks}
        />
      </CompanyPage>
    </>
  );
}
