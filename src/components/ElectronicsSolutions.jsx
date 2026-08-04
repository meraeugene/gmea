import Image from "next/image";
import { electronicsSolutions } from "../data/companies.js";

export function ElectronicsSolutions() {
  return (
    <section className="mx-auto mt-[clamp(34px,5vw,72px)] w-[min(1320px,calc(100%-2*var(--gutter)))] rounded-xl border border-slate-200 bg-white/95 px-[clamp(16px,4vw,46px)] py-[clamp(34px,4vw,56px)] shadow-[0_24px_58px_rgba(11,29,46,.1)]" aria-labelledby="electronics-solutions-heading">
      <header className="mb-8 max-w-3xl">
        <span className="text-[11px] font-black uppercase tracking-[.18em] text-blue-700">Connected infrastructure</span>
        <h2 className="my-3 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.05] tracking-[-.04em] text-[#071d35]" id="electronics-solutions-heading">Electronics Infrastructure Solutions</h2>
        <p className="max-w-2xl leading-7 text-slate-600">Professional server room, fiber optic, structured cabling, wireless, telecom, and cable management solutions for reliable business connectivity.</p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {electronicsSolutions.map((solution) => (
          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_28px_rgba(11,29,46,.08)]" key={solution.image}>
            <Image
              className="block h-auto w-full"
              src={solution.image}
              alt={solution.alt}
              width={solution.width}
              height={solution.height}
              sizes="(max-width: 639px) calc(100vw - 64px), (max-width: 1279px) 44vw, 380px"
            />
            <figcaption className="sr-only">{solution.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
