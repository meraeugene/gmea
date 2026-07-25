import { CompanyPage } from "../../src/views/CompanyPage.jsx";
import { CertificatesSection } from "../../src/components/CertificatesSection.jsx";
import { SolarProjects } from "../../src/components/SolarProjects.jsx";
import { JsonLd } from "../../src/components/JsonLd.jsx";
import { certificates, companies } from "../../src/data/companies.js";
import { companyJsonLd, routeMetadata, seo } from "../../src/data/site.js";

export const metadata = routeMetadata("solar", "/solar");

export default function SolarPage() {
  return (
    <>
      <JsonLd data={companyJsonLd(companies.solar, "/solar", seo.solar.description)} />
      <CompanyPage company={companies.solar}>
        <SolarProjects />
        <CertificatesSection certificates={certificates} />
      </CompanyPage>
    </>
  );
}
