import Image from "next/image";
import Link from "next/link";
import { CompanySwitcher } from "./CompanySwitcher.jsx";
import { JsonLd } from "./JsonLd.jsx";
import { ServiceDetails } from "./ServiceDetails.jsx";
import { contactForTheme, servicePageJsonLd } from "../data/site.js";

export function ServiceLandingPage({ service }) {
  const emailSubject = encodeURIComponent(`Quotation request: ${service.serviceName}`);
  const contact = contactForTheme(service.theme);

  return (
    <main className={`company-page company-page--${service.theme} flow-root min-h-screen`}>
      <JsonLd data={servicePageJsonLd(service)} />
      <CompanySwitcher activePath={service.parentPath} />

      <article className="mx-auto my-4 w-[min(1320px,calc(100%-2*var(--gutter)))] overflow-hidden rounded-2xl border border-slate-200 bg-white/97 shadow-[0_24px_58px_rgba(11,29,46,.12)] sm:my-8">
        <header className="grid items-center gap-0 lg:grid-cols-[1.08fr_.92fr]">
          <div className="px-[clamp(20px,5vw,72px)] py-[clamp(48px,7vw,92px)]">
            <nav className="mb-7 text-xs font-bold text-slate-500" aria-label="Breadcrumb">
              <Link className="hover:text-[var(--brand-dark)]" href="/">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link className="hover:text-[var(--brand-dark)]" href={service.parentPath}>{service.parentLabel}</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{service.serviceName}</span>
            </nav>
            <p className="text-xs font-black uppercase tracking-[.2em] text-[var(--brand-accent-dark)]">{service.eyebrow}</p>
            <h1 className="mt-4 text-[clamp(34px,4.6vw,58px)] font-black leading-[1.02] tracking-[-.045em] text-[var(--brand-dark)]">{service.h1}</h1>
            <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{service.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="rounded-lg bg-[var(--brand-dark)] px-5 py-3 text-sm font-black text-[var(--active-text)] shadow-sm" href={`tel:${contact.phones[0]}`}>Call for a quotation</a>
              <a className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-black text-[var(--brand-dark)]" href={`mailto:${contact.email}?subject=${emailSubject}`}>Email GMEA</a>
            </div>
          </div>
          <div className="relative min-h-72 self-stretch bg-slate-100 lg:min-h-140">
            <Image className="object-cover" src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 1023px) 100vw, 46vw" />
          </div>
        </header>

        <div className="border-t border-slate-200">
          <ServiceDetails service={service} />
        </div>
      </article>
    </main>
  );
}
