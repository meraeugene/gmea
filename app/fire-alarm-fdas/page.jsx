import { ServiceLandingPage } from "../../src/components/ServiceLandingPage.jsx";
import { focusedServices } from "../../src/data/services.js";
import { routeMetadata } from "../../src/data/site.js";

const service = focusedServices.fdas;

export const metadata = routeMetadata(service.seoKey, service.path);

export default function FireAlarmFdasPage() {
  return <ServiceLandingPage service={service} />;
}
