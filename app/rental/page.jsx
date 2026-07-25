import { CompanyPage } from "../../src/views/CompanyPage.jsx";
import { JsonLd } from "../../src/components/JsonLd.jsx";
import { companies } from "../../src/data/companies.js";
import { companyJsonLd, routeMetadata, seo } from "../../src/data/site.js";

export const metadata = routeMetadata("rental", "/rental");

export default function RentalPage() {
  return (
    <>
      <JsonLd data={companyJsonLd(companies.rental, "/rental", seo.rental.description)} />
      <CompanyPage company={companies.rental} />
    </>
  );
}
