import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export function HubServiceLinks({ title, description, services }) {
  return (
    <section className="mx-auto mt-[clamp(34px,5vw,72px)] mb-[clamp(48px,8vw,96px)] w-[min(1320px,calc(100%-2*var(--gutter)))] rounded-xl border border-slate-200 bg-white/95 px-[clamp(16px,4vw,54px)] py-[clamp(34px,5vw,68px)] shadow-[0_24px_56px_rgba(11,29,46,.1)]">
      <header className="max-w-3xl">
        <p className="text-xs font-black uppercase tracking-[.18em] text-[var(--brand-accent-dark)]">Explore focused services</p>
        <h2 className="mt-3 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.05] tracking-[-.04em] text-[var(--brand-dark)]">{title}</h2>
        <p className="mt-5 leading-7 text-slate-600">{description}</p>
      </header>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <article className="overflow-hidden rounded-xl border border-slate-200 bg-white" key={service.path}>
            <div className="relative h-48 bg-slate-100">
              <Image className="object-cover" src={service.image} alt={service.imageAlt} fill sizes="(max-width: 767px) calc(100vw - 64px), 380px" />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-[var(--brand-dark)]">{service.serviceName}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{service.intro}</p>
              <Link className="group mt-5 inline-flex items-center gap-1.5 text-sm font-black text-[var(--brand-accent-dark)] hover:underline" href={service.path}>View service details <ArrowRight aria-hidden="true" size={16} weight="bold" className="transition-transform group-hover:translate-x-0.5" /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
