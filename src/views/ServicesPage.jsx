import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import { companyList } from "../data/companies.js";
import { serviceCards } from "../data/services.js";
import { organization } from "../data/site.js";

export function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#06182c] text-white" aria-labelledby="companies-heading">
        <Image
          className="-z-20 object-cover opacity-30"
          src="/assets/products/electronics/data-center-server-room.webp"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_80%_0%,rgba(37,124,235,.35),transparent_70%),linear-gradient(180deg,rgba(6,24,44,.55)_0%,#06182c_92%)]" aria-hidden="true" />

        <div className="mx-auto max-w-6xl px-[var(--gutter)]">
          <header className="flex items-center justify-between py-6">
            <Link href="/" className="flex items-center gap-2.5 text-sm font-bold tracking-[-.01em]">
              <Image className="size-8 rounded-lg" src="/assets/gmea-logo.jpg" alt="" width={64} height={64} priority />
              GMEA
            </Link>
            <a className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur transition-colors hover:bg-white/10 hover:text-white" href={`tel:${organization.phones[0]}`}>
              <Phone aria-hidden="true" size={15} weight="bold" />
              {organization.displayPhones[0]}
            </a>
          </header>

          <div className="pt-[clamp(56px,11vw,140px)] pb-[clamp(40px,6vw,72px)]">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/70 backdrop-blur">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Serving Visayas and Mindanao
            </p>
            <h1 className="mt-6 max-w-3xl text-[clamp(38px,6vw,72px)] font-bold leading-[.98] tracking-[-.05em]" id="companies-heading">
              Browse GMEA Services in Cagayan de Oro
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-7 text-white/60">
              Electronics, solar, and heavy equipment rental for homes, businesses, and jobsites.
            </p>
          </div>

          <div className="grid gap-3 pb-[clamp(48px,7vw,88px)] sm:grid-cols-3">
            {companyList.map((company) => (
              <Link
                key={company.path}
                href={company.path}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.06] p-4 backdrop-blur-md transition-colors hover:border-white/25 hover:bg-white/[.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Image className="size-12 shrink-0 rounded-xl object-cover" src={company.logo} alt="" width={96} height={96} priority />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{company.navLabel}</span>
                  <span className="mt-0.5 block truncate text-xs text-white/50">{company.signature}</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={18} className="shrink-0 text-white/40 transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative px-[var(--gutter)] py-[clamp(64px,10vw,128px)]" aria-labelledby="services-heading">
        <div className="dot-grid absolute inset-x-0 top-0 h-80 -z-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-blue-700">Services</p>
              <h2 className="mt-3 text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.05] tracking-[-.04em]" id="services-heading">What we do</h2>
            </div>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {serviceCards.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 pr-5 transition-[border-color,box-shadow] hover:border-slate-300 hover:shadow-[0_12px_32px_rgba(6,24,44,.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span className="relative size-18 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <Image className="object-cover transition-transform duration-300 group-hover:scale-105" src={service.image} alt="" fill sizes="72px" />
                  </span>
                  <span className="min-w-0 flex-1 text-lg font-semibold tracking-[-.02em]">{service.title}</span>
                  <ArrowRight aria-hidden="true" size={20} className="shrink-0 text-slate-300 transition-[color,transform] group-hover:translate-x-1 group-hover:text-slate-950" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="px-[var(--gutter)] pb-[clamp(64px,9vw,112px)]" aria-labelledby="about-gmea-heading">
        <div className="relative isolate mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-[#06182c] px-[clamp(24px,5vw,56px)] py-[clamp(36px,5vw,56px)] text-white sm:flex-row sm:items-center">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_100%_100%,rgba(37,124,235,.45),transparent_70%)]" aria-hidden="true" />
          <div className="hero-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
          <div>
            <h2 className="text-[clamp(24px,3vw,34px)] font-bold tracking-[-.035em]" id="about-gmea-heading">Electronics contractor in Cagayan de Oro</h2>
            <p className="mt-2 max-w-md text-white/60">Tell us about your project and we&rsquo;ll prepare a quotation.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#06182c] transition-colors hover:bg-blue-50"
              href={`mailto:${organization.email}?subject=${encodeURIComponent("GMEA project quotation request")}`}
            >
              Request a quotation
            </a>
            <a className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10" href={`tel:${organization.phones[0]}`}>
              Call us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
