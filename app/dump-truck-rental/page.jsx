import { ServiceLandingPage } from "../../src/components/ServiceLandingPage.jsx";
import { focusedServices } from "../../src/data/services.js";
import { routeMetadata } from "../../src/data/site.js";

const service = focusedServices.dumpTruck;

export const metadata = routeMetadata(service.seoKey, service.path);

export default function DumpTruckRentalPage() {
  return <ServiceLandingPage service={service} />;
}
