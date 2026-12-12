import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { companyList } from "../data/companies.js";
import { serviceCards } from "../data/services.js";
import { organization } from "../data/site.js";

export function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="border-b border-slate-200 bg-white px-[var(--gutter)] py-[clamp(52px,8vw,96px)]" aria-labelledby="companies-heading">
        <div className="mx-auto max-w-330">
          <header className="max-w-4xl">
            <p className="text-xs font-black uppercase tracking-[.22em] text-blue-700">GMEA Marketing Corporation</p>
            <h1 className="mt-4 text-[clamp(34px,4.6vw,58px)] font-black leading-[1.02] tracking-[-.045em] text-slate-950" id="companies-heading">Browse GMEA Services in Cagayan de Oro</h1>
            <p className="mt-5 max-w-3xl text-lg leading-7 text-slate-600">Choose GMEA Electronics, Sunpower Solutions, or Rentals to browse the products and services available for your property, business, or jobsite.</p>
          </header>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {companyList.map((company) => (
              <Link className="rounded-2xl border border-slate-200 bg-slate-50 p-3 transition-[border-color,box-shadow,transform] hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue-600" href={company.path} key={company.path}>
                <Image className="h-auto w-full rounded-xl" src={company.logo} alt={`${company.label} products and services`} width={company.logoWidth} height={company.logoHeight} sizes="(max-width: 767px) calc(100vw - 48px), 30vw" priority />
                <span className="block px-3 py-4 text-center text-sm font-black text-slate-900">Open {company.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[var(--gutter)] py-[clamp(54px,8vw,104px)]" aria-labelledby="services-heading">
        <div className="mx-auto max-w-330">
          <header className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[.2em] text-blue-700">Local and regional services</p>
            <h2 className="mt-3 text-[clamp(30px,4vw,48px)] font-bold leading-[1.05] tracking-[-.04em] text-slate-950" id="services-heading">Solutions for properties, businesses, and jobsites</h2>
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
                  <Link className="group/link mt-5 inline-flex items-center gap-1.5 font-black text-blue-700 hover:underline" href={service.href}>View {service.title.toLowerCase()} <ArrowRight aria-hidden="true" size={17} weight="bold" className="transition-transform group-hover/link:translate-x-0.5" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-950 px-[var(--gutter)] py-[clamp(52px,7vw,88px)] text-white" aria-labelledby="about-gmea-heading">
        <div className="mx-auto grid max-w-330 items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-black uppercase tracking-[.22em] text-blue-400">About GMEA</p>
            <h2 className="mt-4 max-w-5xl text-[clamp(30px,4vw,48px)] font-black leading-[1.05] tracking-[-.04em]" id="about-gmea-heading">Electronics contractor in Cagayan de Oro</h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              GMEA delivers CCTV, fire alarm and FDAS, fiber and network installation, solar power systems, backhoe rental, and dump truck rental from Cagayan de Oro for serviceable projects across Visayas and Mindanao.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:max-w-64 lg:flex-col">
            <a className="rounded-lg bg-white px-5 py-3 text-center text-sm font-black text-slate-950" href={`tel:${organization.phones[0]}`}>Call {organization.displayPhones[0]}</a>
            <a className="rounded-lg border border-slate-600 px-5 py-3 text-center text-sm font-black text-white hover:border-slate-400" href={`mailto:${organization.email}?subject=${encodeURIComponent("GMEA project quotation request")}`}>Request a quotation</a>
          </div>
        </div>
      </section>
    </main>
  );
}
