import Image from "next/image";
import Link from "next/link";
import { companyList } from "../data/companies.js";
import { serviceCards } from "../data/services.js";
import { organization } from "../data/site.js";

export function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="border-b border-slate-200 bg-white px-[var(--gutter)] py-[clamp(64px,10vw,132px)]">
        <div className="mx-auto max-w-330">
          <p className="text-xs font-black uppercase tracking-[.24em] text-blue-700">GMEA Marketing Corporation</p>
          <h1 className="mt-5 max-w-6xl text-[clamp(42px,7vw,92px)] font-black leading-[.92] tracking-[-.06em] text-slate-950">
            Electronics contractor in Cagayan de Oro
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
            GMEA delivers CCTV, fire alarm and FDAS, fiber and network installation, solar power systems, backhoe rental, and dump truck rental from Cagayan de Oro for serviceable projects across Visayas and Mindanao.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="rounded-lg bg-slate-950 px-5 py-3 text-sm font-black text-white" href={`tel:${organization.phones[0]}`}>Call {organization.displayPhones[0]}</a>
            <a className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slate-900" href={`mailto:${organization.email}?subject=${encodeURIComponent("GMEA project quotation request")}`}>Request a quotation</a>
          </div>
        </div>
      </section>

      <section className="px-[var(--gutter)] py-[clamp(54px,8vw,104px)]" aria-labelledby="services-heading">
        <div className="mx-auto max-w-330">
          <header className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[.2em] text-blue-700">Local and regional services</p>
            <h2 className="mt-3 text-[clamp(34px,5vw,62px)] font-bold leading-none tracking-[-.05em] text-slate-950" id="services-heading">Solutions for properties, businesses, and jobsites</h2>
            <p className="mt-5 text-lg leading-7 text-slate-600">Choose a service to see available solutions, project steps, service coverage, common questions, and quotation details.</p>
          </header>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {serviceCards.map((service) => (
              <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(11,29,46,.07)]" key={service.href}>
                <div className="relative h-56 bg-slate-200">
                  <Image className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" src={service.image} alt={service.imageAlt} fill sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 46vw, 410px" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold tracking-[-.035em] text-slate-950">{service.title}</h3>
                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">{service.description}</p>
                  <Link className="mt-5 inline-flex font-black text-blue-700 hover:underline" href={service.href}>View {service.title.toLowerCase()} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white px-[var(--gutter)] py-[clamp(48px,7vw,84px)]" aria-labelledby="companies-heading">
        <div className="mx-auto max-w-330">
          <header className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[.2em] text-blue-700">Three GMEA service groups</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-.04em] text-slate-950" id="companies-heading">Browse every product and service</h2>
          </header>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {companyList.map((company) => (
              <Link className="rounded-2xl border border-slate-200 bg-slate-50 p-3 transition-shadow hover:shadow-lg" href={company.path} key={company.path}>
                <Image className="h-auto w-full rounded-xl" src={company.logo} alt={`${company.label} products and services`} width={company.logoWidth} height={company.logoHeight} sizes="(max-width: 767px) calc(100vw - 48px), 30vw" />
                <span className="block px-3 py-4 text-center text-sm font-black text-slate-900">Open {company.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
