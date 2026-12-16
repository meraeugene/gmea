import Image from "next/image";
import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import { solarBrands } from "../data/companies.js";

function BrandRow({ title, brands, compact }) {
  return (
    <div>
      <h3 className={`${compact ? "text-[10px]" : "text-xs"} font-extrabold uppercase tracking-[.14em] text-slate-500`}>{title}</h3>
      <ul className={`mt-3 grid gap-2 ${compact ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
        {brands.map((brand) => (
          <li
            key={brand.name}
            className={`${compact ? "h-12 px-2" : "h-20 px-4"} relative grid place-items-center rounded-lg border border-slate-200 bg-white`}
          >
            {brand.logo ? (
              <span className={`${compact ? "inset-x-2 inset-y-2" : "inset-x-4 inset-y-3"} absolute`}><Image className="object-contain" src={brand.logo} alt={brand.name} fill sizes="200px" /></span>
            ) : (
              <span className={`${compact ? "text-xs" : "text-sm"} font-black tracking-[-.01em] text-[var(--brand-dark)]`}>{brand.name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SolarBrandLists({ compact = false }) {
  return (
    <div className={`grid ${compact ? "gap-4" : "gap-7"}`}>
      <BrandRow title="Inverter brands" brands={solarBrands.inverters} compact={compact} />
      <BrandRow title="Battery brands" brands={solarBrands.batteries} compact={compact} />
      <div className={`${compact ? "gap-3 p-3" : "gap-4 p-4"} flex items-center rounded-xl border border-slate-200 bg-slate-50`}>
        <span className={`${compact ? "size-9" : "size-11"} grid shrink-0 place-items-center rounded-full bg-[var(--brand-dark)] text-white`}>
          <SealCheck aria-hidden="true" weight="fill" className={compact ? "size-5" : "size-6"} />
        </span>
        <p className="min-w-0">
          <span className={`${compact ? "text-[10px]" : "text-xs"} block font-extrabold uppercase tracking-[.14em] text-slate-500`}>Warranty</span>
          <span className={`${compact ? "text-sm" : "text-base"} mt-0.5 block font-bold leading-snug text-[var(--brand-dark)]`}>{solarBrands.warranty}</span>
        </p>
      </div>
    </div>
  );
}

export function SolarBrands() {
  return (
    <section
      className="mx-auto mt-4 w-[min(1320px,calc(100%-2*var(--gutter)))] rounded-xl border border-slate-200 bg-white/95 px-[clamp(16px,4vw,58px)] py-[clamp(30px,5vw,60px)] shadow-[0_24px_58px_rgba(11,29,46,.08)] sm:mt-8"
      aria-labelledby="solar-brands-heading"
    >
      <span className="text-[11px] font-black uppercase tracking-[.22em] text-[var(--brand-accent-dark)]">Equipment options</span>
      <h2 className="mt-3 mb-7 text-[clamp(26px,3vw,38px)] font-bold leading-[1.1] tracking-[-.035em] text-[var(--brand-dark)]" id="solar-brands-heading">Inverter and battery brands we install</h2>
      <SolarBrandLists />
    </section>
  );
}
