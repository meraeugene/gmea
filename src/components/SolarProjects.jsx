import Image from "next/image";
import { solarProjects } from "../data/companies.js";

export function SolarProjects() {
  return (
    <section
      className="mx-auto mt-[clamp(34px,5vw,72px)] w-[min(1320px,calc(100%-2*var(--gutter)))] overflow-hidden rounded-xl border border-slate-200 bg-white/95 px-[clamp(16px,4vw,46px)] py-[clamp(34px,4vw,56px)] shadow-[0_24px_58px_rgba(8,52,107,.1)]"
    >
      <header className="mb-6 max-w-180">
        <span className="text-[11px] font-black uppercase tracking-[.16em] text-emerald-700">Selected Installations</span>
        <h2 className="my-3 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.05] tracking-[-.04em] text-[#08346b]">Our Solar Projects</h2>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3.5">
        {solarProjects.map((project) => (
          <figure className="m-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_28px_rgba(8,52,107,.08)]" key={project.image}>
            <div className="relative h-48 sm:h-44 lg:h-[clamp(180px,18vw,240px)]">
              <Image className="object-cover" src={project.image} alt={project.title} fill sizes="(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) 44vw, 380px" />
            </div>
            <figcaption className="p-3 md:px-4 md:py-3.5">
              <strong className="block text-xs leading-snug text-[#08346b] md:text-sm">{project.title}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
