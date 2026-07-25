import { ServicesPage } from "../src/views/ServicesPage.jsx";
import { routeMetadata } from "../src/data/site.js";

export const metadata = routeMetadata("home", "/");

export default function HomePage() {
  return <ServicesPage />;
}
