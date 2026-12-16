import Link from "next/link";
import { organization } from "../data/site.js";

const serviceLinks = [
  { href: "/cctv", label: "CCTV Installation" },
  { href: "/fire-alarm-fdas", label: "Fire Alarm & FDAS" },
  { href: "/fiber-network-installation", label: "Fiber & Network Installation" },
  { href: "/solar", label: "Solar Panel Installation" },
  { href: "/backhoe-rental", label: "Backhoe Rental" },
  { href: "/dump-truck-rental", label: "Dump Truck Rental" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-[var(--gutter)] pt-12 pb-24 text-slate-300 sm:pb-12">
      <div className="mx-auto grid max-w-330 gap-10 md:grid-cols-[1.2fr_.8fr_1fr]">
        <div>
          <p className="text-xs font-black uppercase tracking-[.2em] text-blue-400">GMEA Marketing Corporation</p>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-400">
            Electronics, solar energy, and heavy equipment rental solutions based in Cagayan de Oro and serving projects across Visayas and Mindanao.
          </p>
        </div>

        <nav aria-label="Footer service links">
          <h2 className="text-sm font-bold text-white">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link className="transition-colors hover:text-white" href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">Contact GMEA</h2>
          <address className="mt-4 text-sm not-italic leading-6 text-slate-400">
            {organization.address.streetAddress}<br />
            {organization.address.addressLocality}, {organization.address.addressRegion}
          </address>
          <div className="mt-4 grid gap-1 text-sm">
            {organization.phones.map((phone, index) => (
              <a className="w-fit font-semibold text-white hover:text-blue-300" href={`tel:${phone}`} key={phone}>
                {organization.displayPhones[index]}
              </a>
            ))}
            <a className="mt-1 break-all text-blue-300 hover:text-blue-200" href={`mailto:${organization.email}`}>{organization.email}</a>
          </div>
          <p className="mt-4 text-xs text-slate-500">Service coverage: Visayas and Mindanao</p>
        </div>
      </div>
    </footer>
  );
}
