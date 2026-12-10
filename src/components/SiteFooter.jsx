import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { organization } from "../data/site.js";

const serviceLinks = [
  { href: "/cctv", label: "CCTV Installation" },
  { href: "/fire-alarm-fdas", label: "Fire Alarm & FDAS" },
  { href: "/fiber-network-installation", label: "Fiber & Network Installation" },
  { href: "/solar", label: "Solar Panel Installation" },
  { href: "/backhoe-rental", label: "Backhoe Rental" },
  { href: "/dump-truck-rental", label: "Dump Truck Rental" },
];

const companyLinks = [
  { href: "/electronics", label: "GMEA Electronics" },
  { href: "/solar", label: "GMEA Solar" },
  { href: "/rental", label: "GMEA Rentals" },
];

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#06182c] px-[var(--gutter)] pt-16 pb-8 text-white/60">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(40%_60%_at_0%_0%,rgba(37,124,235,.18),transparent_70%)]" aria-hidden="true" />

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <Image className="size-9 rounded-lg" src="/assets/gmea-logo.jpg" alt="" width={72} height={72} />
              <span className="text-base font-bold tracking-[-.01em]">GMEA</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6">
              Electronics, solar energy, and heavy equipment rental from Cagayan de Oro, serving projects across Visayas and Mindanao.
            </p>
          </div>

          <nav aria-label="Footer company links">
            <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-white/40">Companies</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link className="transition-colors hover:text-white" href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer service links">
            <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-white/40">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link className="transition-colors hover:text-white" href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-white/40">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <MapPin aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-white/40" />
                <address className="not-italic leading-6">
                  {organization.address.streetAddress}<br />
                  {organization.address.addressLocality}, {organization.address.addressRegion}
                </address>
              </li>
              {organization.phones.map((phone, index) => (
                <li key={phone} className="flex items-center gap-2.5">
                  <Phone aria-hidden="true" size={17} className="shrink-0 text-white/40" />
                  <a className="text-white transition-colors hover:text-blue-300" href={`tel:${phone}`}>{organization.displayPhones[index]}</a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <EnvelopeSimple aria-hidden="true" size={17} className="shrink-0 text-white/40" />
                <a className="break-all transition-colors hover:text-white" href={`mailto:${organization.email}`}>{organization.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {organization.name}</p>
          <p>Service coverage: Visayas and Mindanao</p>
        </div>
      </div>
    </footer>
  );
}
