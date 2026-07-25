import { CompanyPage } from "../../src/views/CompanyPage.jsx";
import { CertificatesSection } from "../../src/components/CertificatesSection.jsx";
import { JsonLd } from "../../src/components/JsonLd.jsx";
import { companies, electronicsCertificates } from "../../src/data/companies.js";
import { companyJsonLd, routeMetadata, seo } from "../../src/data/site.js";

export const metadata = routeMetadata("electronics", "/electronics");

export default function ElectronicsPage() {
  return (
    <>
      <JsonLd data={companyJsonLd(companies.electronics, "/electronics", seo.electronics.description)} />
      <CompanyPage company={companies.electronics}>
        <CertificatesSection certificates={electronicsCertificates} />
      </CompanyPage>
    </>
  );
}
