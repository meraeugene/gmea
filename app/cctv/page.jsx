import { ServiceLandingPage } from "../../src/components/ServiceLandingPage.jsx";
import { focusedServices } from "../../src/data/services.js";
import { routeMetadata } from "../../src/data/site.js";

const service = focusedServices.cctv;

export const metadata = routeMetadata(service.seoKey, service.path);

export default function CctvPage() {
  return <ServiceLandingPage service={service} />;
}
