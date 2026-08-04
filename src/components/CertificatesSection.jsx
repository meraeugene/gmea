import Image from "next/image";

export function CertificatesSection({ certificates }) {
  return (
    <section
      className="mx-auto mt-[clamp(34px,5vw,72px)] w-[min(1320px,calc(100%-2*var(--gutter)))] rounded-xl border border-slate-200 bg-white/95 px-[clamp(16px,4vw,54px)] py-[clamp(34px,5vw,68px)] shadow-[0_24px_56px_rgba(11,29,46,.1)]"
      id="certificates"
    >
      <header className="mb-[clamp(28px,4vw,44px)] max-w-180">
        <span className="text-[11px] font-black uppercase tracking-[.14em] text-[var(--brand-accent-dark)]">Professional development</span>
        <h2 className="my-3 text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.05] tracking-[-.04em] text-[var(--brand-dark)]">Certificates &amp; Training</h2>
      </header>
      <div className="columns-1 gap-4.5 md:columns-2 xl:columns-3">
        {certificates.map((item) => (
          <figure className="mb-4.5 break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-[0_9px_24px_rgba(11,29,46,.08)] transition-shadow hover:shadow-[0_14px_32px_rgba(11,29,46,.11)]" key={item.image}>
            <Image className="block h-auto w-full" src={item.image} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 44vw, 380px" />
          </figure>
        ))}
      </div>
    </section>
  );
}
