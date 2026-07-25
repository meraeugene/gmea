import Image from "next/image";
import Link from "next/link";
import { companyList } from "../data/companies.js";

export function ServicesPage() {
  return (
    <main className="grid min-h-screen min-h-dvh content-center gap-[clamp(30px,5vw,44px)] bg-slate-100 px-[var(--gutter)] py-[clamp(44px,8vw,104px)]">
      <header className="mx-auto w-full max-w-215 text-center">
        <p className="text-[11px] font-extrabold uppercase tracking-[.28em] text-blue-700 sm:text-xs">GMEA MARKETING</p>
        <h1 className="mt-3 text-[clamp(36px,6vw,74px)] font-black leading-[.95] tracking-[-.055em] text-slate-900">CHOOSE A SERVICE</h1>
      </header>

      <section className="mx-auto grid w-full max-w-270 grid-cols-1 items-center gap-[clamp(18px,3vw,42px)] sm:grid-cols-2 lg:grid-cols-3" aria-label="GMEA companies">
        {companyList.map((company, index) => (
          <div className="sm:last:col-span-2 sm:last:w-1/2 sm:last:justify-self-center lg:last:col-span-1 lg:last:w-full" key={company.path}>
            <Link className="block w-full cursor-pointer rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue-600" href={company.path} prefetch aria-label={`Open ${company.label}`}>
              <Image
                className="block h-auto w-full rounded-2xl border border-slate-200 shadow-[0_12px_34px_rgba(11,29,46,.08)] transition-shadow hover:shadow-[0_16px_38px_rgba(11,29,46,.12)]"
                src={company.logo}
                alt={`${company.label} services`}
                width={company.logoWidth}
                height={company.logoHeight}
                sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 45vw, 340px"
                preload={index === 0}
              />
            </Link>
          </div>
        ))}
      </section>
    </main>
  );
}
