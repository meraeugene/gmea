import { CertificatesSection } from "../../src/components/CertificatesSection.jsx";
import { JsonLd } from "../../src/components/JsonLd.jsx";
import { ServiceDetails } from "../../src/components/ServiceDetails.jsx";
import { SolarBrands } from "../../src/components/SolarBrands.jsx";
import { SolarProjects } from "../../src/components/SolarProjects.jsx";
import { CompanyPage } from "../../src/views/CompanyPage.jsx";
import { certificates, companies } from "../../src/data/companies.js";
import { focusedServices } from "../../src/data/services.js";
import { routeMetadata, servicePageJsonLd } from "../../src/data/site.js";

const service = focusedServices.solar;

export const metadata = routeMetadata(service.seoKey, service.path);

export default function SolarPage() {
  return (
    <>
      <JsonLd data={servicePageJsonLd(service)} />
      <CompanyPage company={companies.solar}>
        <SolarBrands />
        <SolarProjects />
        <CertificatesSection certificates={certificates} />
        <ServiceDetails service={service} standalone />
      </CompanyPage>
    </>
  );
}
