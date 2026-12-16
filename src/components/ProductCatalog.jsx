import { ArrowRight } from "@phosphor-icons/react";
import Image from "next/image";
import { contactForTheme } from "../data/site.js";

export function ProductCatalog({ company, filter, products, onFilter, onSelect }) {
  const solar = company.theme === "solar";
  const contact = contactForTheme(company.theme);

  return (
    <section
      className="mx-auto mt-4 w-[min(1320px,calc(100%-2*var(--gutter)))] rounded-xl border border-slate-200 bg-white/95 px-[clamp(16px,4vw,58px)] py-[clamp(34px,6vw,82px)] shadow-[0_24px_58px_rgba(11,29,46,.1)] sm:mt-8"
      id="products"
    >
      <header className="mb-7">
        <span className="text-[11px] font-black uppercase tracking-[.22em] text-[var(--brand-accent-dark)]">{company.signature}</span>
        <h1 className="mt-4 text-[clamp(32px,4vw,52px)] font-bold leading-[1.04] tracking-[-.04em] text-[var(--brand-dark)]">{company.heading}</h1>
        {company.description && (
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{company.description}</p>
        )}
        {company.catalogCta && (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="rounded-lg bg-[var(--brand-dark)] px-5 py-3 text-sm font-black text-[var(--active-text)]" href={`tel:${contact.phones[0]}`}>Call for a quotation</a>
            <a className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-black text-[var(--brand-dark)]" href={`mailto:${contact.email}?subject=${encodeURIComponent("Solar panel installation quotation")}`}>Email GMEA</a>
          </div>
        )}
      </header>

      <div className="scrollbar-none mb-6 flex gap-2 overflow-x-auto border-t border-slate-200 pt-4" role="tablist" aria-label="Product categories">
        {company.filters.map((item) => (
          <button
            key={item}
            type="button"
            className={`min-h-10 shrink-0 cursor-pointer rounded-lg border px-4 py-2 text-xs font-extrabold transition-colors ${filter === item ? "border-[var(--brand-dark)] bg-[var(--brand-dark)] text-[var(--active-text)]" : "border-slate-200 bg-white text-slate-500 hover:border-[var(--brand-accent)] hover:text-[var(--brand-dark)]"}`}
            onClick={() => onFilter(item)}
            role="tab"
            aria-selected={filter === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <article
              key={product.name}
              className="min-w-0 cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(11,29,46,.06)] transition-[border-color,box-shadow] hover:border-[var(--brand-accent)] hover:shadow-[0_14px_32px_rgba(11,29,46,.1)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--brand-accent)]"
              role="button"
              tabIndex="0"
              aria-label={`View details for ${product.name}`}
              onClick={() => onSelect(product)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(product);
                }
              }}
            >
              {solar ? <SolarPackageCard product={product} index={index} company={company} onSelect={onSelect} /> : (<>
              <div className="relative h-[220px] overflow-hidden bg-slate-100 sm:h-[245px]">
                <Image
                  className="object-cover"
                  src={product.image}
                  alt={`${product.name} from ${company.label}`}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 44vw, 380px"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
              </div>
              <div className="p-5.5">
                <h2 className="min-h-13 text-xl font-bold leading-snug tracking-[-.025em] text-[var(--brand-dark)]">{product.name}</h2>
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                  <strong className="text-base text-[var(--brand-accent-dark)]">{product.price}</strong>
                  <button className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-xs font-black text-[var(--brand-dark)]" type="button" onClick={(event) => { event.stopPropagation(); onSelect(product); }}>
                    View details <ArrowRight />
                  </button>
                </div>
              </div>
              </>)}
            </article>
          ))}
      </div>
    </section>
  );
}

function SolarPackageCard({ product, index, company, onSelect }) {
  return (
    <>
      <div className="relative h-[300px] overflow-hidden bg-white sm:h-[330px]">
        <Image
          className="object-contain object-bottom"
          src={product.image}
          alt={`${product.name} from ${company.label}`}
          fill
          sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 44vw, 380px"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
        />
        <span className="absolute top-4 left-4 rounded-md bg-[var(--brand-dark)] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-white">Package {index + 1}</span>
      </div>
      <div className="p-5.5">
        <p className="flex items-baseline gap-1.5 text-[var(--brand-dark)]">
          <span className="text-5xl font-black leading-none tracking-[-.05em]">{product.kw}</span>
          <span className="text-2xl font-black tracking-[-.03em]">kW</span>
        </p>
        <h2 className="mt-1 text-sm font-extrabold uppercase tracking-[.08em] text-[var(--brand-dark)]">Hybrid Solar System</h2>
        <dl className="mt-4 grid grid-cols-3 divide-x divide-slate-200 rounded-lg border border-slate-200 text-center">
          {[...product.specs, { value: "Included", label: "Installation" }].map((spec) => (
            <div className="px-2 py-3" key={spec.label}>
              <dt className="sr-only">{spec.label}</dt>
              <dd className="text-sm font-black leading-tight text-[var(--brand-dark)]">{spec.value}</dd>
              <dd className="mt-1 text-[10px] font-bold uppercase tracking-[.08em] text-slate-500">{spec.label}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <strong className="text-sm text-[var(--brand-accent-dark)]">{product.price}</strong>
          <button className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-xs font-black text-[var(--brand-dark)]" type="button" onClick={(event) => { event.stopPropagation(); onSelect(product); }}>
            View details <ArrowRight />
          </button>
        </div>
      </div>
    </>
  );
}
