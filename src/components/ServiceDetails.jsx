import Link from "next/link";
import { contactForTheme } from "../data/site.js";

export function ServiceDetails({ service, standalone = false }) {
  const emailSubject = encodeURIComponent(`Quotation request: ${service.serviceName}`);
  const contact = contactForTheme(service.theme);

  const content = (
    <>
      <section className="px-[clamp(20px,5vw,72px)] py-[clamp(48px,6vw,80px)]" aria-labelledby={`${service.seoKey}-solutions-heading`}>
        <p className="text-xs font-black uppercase tracking-[.18em] text-[var(--brand-accent-dark)]">Available solutions</p>
        <h2 className="mt-3 max-w-3xl text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.05] tracking-[-.04em] text-[var(--brand-dark)]" id={`${service.seoKey}-solutions-heading`}>{service.solutionsTitle}</h2>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {service.solutions.map((solution) => (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6" key={solution.title}>
              <h3 className="text-xl font-bold tracking-[-.025em] text-[var(--brand-dark)]">{solution.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{solution.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid border-t border-slate-200 lg:grid-cols-2">
        <div className="px-[clamp(20px,5vw,72px)] py-[clamp(44px,6vw,72px)]">
          <p className="text-xs font-black uppercase tracking-[.18em] text-[var(--brand-accent-dark)]">Suitable projects</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-.04em] text-[var(--brand-dark)]">Where this service can help</h2>
          <ul className="mt-6 grid gap-3 text-slate-700">
            {service.useCases.map((useCase) => (
              <li className="flex gap-3" key={useCase}><span className="font-black text-[var(--brand-accent-dark)]" aria-hidden="true">•</span>{useCase}</li>
            ))}
          </ul>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 px-[clamp(20px,5vw,72px)] py-[clamp(44px,6vw,72px)] lg:border-t-0 lg:border-l">
          <p className="text-xs font-black uppercase tracking-[.18em] text-[var(--brand-accent-dark)]">Service coverage</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-.04em] text-[var(--brand-dark)]">Based in Cagayan de Oro</h2>
          <p className="mt-5 leading-7 text-slate-600">GMEA is based in Pueblo Upper Carmen, Cagayan de Oro City. Project availability extends across Visayas and Mindanao, subject to the requested work, mobilization, schedule, and site conditions.</p>
        </div>
      </section>

      <section className="border-t border-slate-200 px-[clamp(20px,5vw,72px)] py-[clamp(48px,6vw,80px)]" aria-labelledby={`${service.seoKey}-process-heading`}>
        <p className="text-xs font-black uppercase tracking-[.18em] text-[var(--brand-accent-dark)]">How it works</p>
        <h2 className="mt-3 text-[clamp(28px,3.5vw,42px)] font-bold tracking-[-.04em] text-[var(--brand-dark)]" id={`${service.seoKey}-process-heading`}>From inquiry to project delivery</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {service.process.map((step, index) => (
            <li className="rounded-xl border border-slate-200 p-6" key={step.title}>
              <span className="text-sm font-black text-[var(--brand-accent-dark)]">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-bold text-[var(--brand-dark)]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-slate-200 bg-[var(--brand-dark)] px-[clamp(20px,5vw,72px)] py-[clamp(44px,6vw,72px)] text-[var(--active-text)]">
        <p className="text-xs font-black uppercase tracking-[.18em] opacity-70">Why GMEA</p>
        <h2 className="mt-3 text-3xl font-bold tracking-[-.04em]">Coordinated local project support</h2>
        <p className="mt-5 max-w-4xl leading-7 opacity-85">{service.trust}</p>
      </section>

      <section className="border-t border-slate-200 px-[clamp(20px,5vw,72px)] py-[clamp(48px,6vw,80px)]" aria-labelledby={`${service.seoKey}-faq-heading`}>
        <p className="text-xs font-black uppercase tracking-[.18em] text-[var(--brand-accent-dark)]">Common questions</p>
        <h2 className="mt-3 text-[clamp(28px,3.5vw,42px)] font-bold tracking-[-.04em] text-[var(--brand-dark)]" id={`${service.seoKey}-faq-heading`}>{service.serviceName} FAQs</h2>
        <div className="mt-8 grid gap-4">
          {service.faqs.map((faq) => (
            <details className="group rounded-xl border border-slate-200 bg-white p-5 open:bg-slate-50" key={faq.question}>
              <summary className="cursor-pointer list-none pr-6 font-bold text-[var(--brand-dark)]">{faq.question}</summary>
              <p className="mt-4 max-w-4xl leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-[clamp(20px,5vw,72px)] py-[clamp(48px,6vw,76px)]">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-[var(--brand-accent-dark)]">Request a quotation</p>
            <h2 className="mt-3 text-[clamp(28px,3.5vw,42px)] font-bold tracking-[-.04em] text-[var(--brand-dark)]">Tell us about your project</h2>
            <p className="mt-5 max-w-4xl leading-7 text-slate-600">{service.quoteNote}</p>
          </div>
          <div className="flex flex-col gap-2 lg:min-w-58">
            {contact.phones.map((phone, index) => (
              <a className="rounded-lg bg-[var(--brand-dark)] px-5 py-3 text-center text-sm font-black text-[var(--active-text)]" href={`tel:${phone}`} key={phone}>{contact.displayPhones[index]}</a>
            ))}
            <a className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-center text-sm font-black text-[var(--brand-dark)]" href={`mailto:${contact.email}?subject=${emailSubject}`}>Email for a quote</a>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-6 text-sm font-bold">
          <span className="text-slate-500">Related services:</span>
          {service.related.map((link) => <Link className="text-[var(--brand-accent-dark)] hover:underline" href={link.href} key={link.href}>{link.label}</Link>)}
        </div>
      </section>
    </>
  );

  if (!standalone) return content;

  return (
    <article className="mx-auto mt-[clamp(34px,5vw,72px)] mb-[clamp(48px,8vw,96px)] w-[min(1320px,calc(100%-2*var(--gutter)))] overflow-hidden rounded-xl border border-slate-200 bg-white/95 shadow-[0_24px_58px_rgba(11,29,46,.1)]">
      {content}
    </article>
  );
}
