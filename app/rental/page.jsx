import { CompanyPage } from "../../src/views/CompanyPage.jsx";
import { HubServiceLinks } from "../../src/components/HubServiceLinks.jsx";
import { JsonLd } from "../../src/components/JsonLd.jsx";
import { companies } from "../../src/data/companies.js";
import { rentalServiceLinks } from "../../src/data/services.js";
import { companyJsonLd, routeMetadata, seo } from "../../src/data/site.js";

export const metadata = routeMetadata("rental", "/rental");

export default function RentalPage() {
  return (
    <>
      <JsonLd data={companyJsonLd(companies.rental, "/rental", seo.rental.description)} />
      <CompanyPage company={companies.rental}>
        <HubServiceLinks
          title="Backhoe and dump truck rental"
          description="Review equipment uses, project information, service coverage, and quotation requirements for excavation and hauling work."
          services={rentalServiceLinks}
        />
      </CompanyPage>
    </>
  );
}
