import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import { companyList } from "../data/companies.js";
import { serviceCards } from "../data/services.js";
import { organization } from "../data/site.js";

export function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <div className="mx-auto max-w-5xl px-[var(--gutter)]">
        <header className="flex items-center justify-between py-6">
          <Link href="/" className="text-sm font-black tracking-[-.02em]">GMEA</Link>
          <a className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950" href={`tel:${organization.phones[0]}`}>
            <Phone aria-hidden="true" size={16} weight="bold" />
            {organization.displayPhones[0]}
          </a>
        </header>

        <section className="pt-[clamp(48px,10vw,120px)] pb-[clamp(48px,8vw,96px)]" aria-labelledby="companies-heading">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-slate-400">GMEA Marketing Corporation</p>
          <h1 className="mt-5 max-w-3xl text-[clamp(34px,5vw,60px)] font-bold leading-[1.02] tracking-[-.045em]" id="companies-heading">
            Browse GMEA Services in Cagayan de Oro
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-7 text-slate-500">
            Electronics, solar, and equipment rental for properties, businesses, and jobsites across Visayas and Mindanao.
          </p>
        </section>

        <section aria-label="GMEA companies" className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
          {companyList.map((company) => (
            <Link
              key={company.path}
              href={company.path}
              className="group flex items-center gap-4 bg-white p-5 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
            >
              <Image className="size-14 shrink-0 rounded-xl object-cover" src={company.logo} alt="" width={112} height={112} priority />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">{company.navLabel}</span>
                <span className="mt-0.5 block truncate text-xs text-slate-500">{company.signature}</span>
              </span>
              <ArrowUpRight aria-hidden="true" size={18} className="shrink-0 text-slate-300 transition-colors group-hover:text-slate-950" />
            </Link>
          ))}
        </section>

        <section className="py-[clamp(64px,10vw,128px)]" aria-labelledby="services-heading">
          <h2 className="text-xs font-semibold uppercase tracking-[.2em] text-slate-400" id="services-heading">Services</h2>
          <ul className="mt-6 border-t border-slate-200">
            {serviceCards.map((service) => (
              <li key={service.href} className="border-b border-slate-200">
                <Link
                  href={service.href}
                  className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span className="text-[clamp(20px,2.4vw,28px)] font-semibold tracking-[-.03em] transition-transform duration-200 group-hover:translate-x-1">
                    {service.title}
                  </span>
                  <ArrowUpRight aria-hidden="true" size={22} className="shrink-0 text-slate-300 transition-colors group-hover:text-slate-950" />
                  <span className="sr-only">View {service.title.toLowerCase()}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col items-start justify-between gap-6 border-t border-slate-200 py-[clamp(48px,7vw,80px)] sm:flex-row sm:items-center" aria-labelledby="about-gmea-heading">
          <div>
            <h2 className="text-2xl font-bold tracking-[-.03em]" id="about-gmea-heading">Electronics contractor in Cagayan de Oro</h2>
            <p className="mt-2 text-sm text-slate-500">Tell us about your project and we&rsquo;ll send a quotation.</p>
          </div>
          <a
            className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            href={`mailto:${organization.email}?subject=${encodeURIComponent("GMEA project quotation request")}`}
          >
            Request a quotation
          </a>
        </section>
      </div>
    </main>
  );
}
