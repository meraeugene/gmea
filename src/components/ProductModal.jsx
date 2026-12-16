import { useEffect, useRef } from "react";
import { EnvelopeSimple, Phone, X } from "@phosphor-icons/react";
import Image from "next/image";
import { contactForTheme } from "../data/site.js";
import { SolarBrandLists } from "./SolarBrands.jsx";

export function ProductModal({ product, company, onClose }) {
  const onCloseRef = useRef(onClose);
  const pressStartedOnBackdrop = useRef(false);
  onCloseRef.current = onClose;

  // Lock page scroll once while the modal is open, without the page jumping sideways
  useEffect(() => {
    const { overflow, paddingRight } = document.body.style;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const closeOnEscape = (event) => event.key === "Escape" && onCloseRef.current();

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const emailSubject = encodeURIComponent(`Inquiry: ${product.name}`);
  const solar = company.theme === "solar";
  const contact = contactForTheme(company.theme);

  return (
    <div className="fixed inset-0 z-100 grid place-items-center bg-slate-950/70 p-2.5 backdrop-blur-md sm:p-4 md:p-6"
      onPointerDown={(event) => { pressStartedOnBackdrop.current = event.target === event.currentTarget; }}
      onClick={(event) => { if (pressStartedOnBackdrop.current && event.target === event.currentTarget) onClose(); pressStartedOnBackdrop.current = false; }}
    >
      <div
        className="relative grid max-h-[calc(100dvh-20px)] w-full max-w-[980px] grid-cols-1 overflow-y-auto overscroll-contain rounded-xl border border-slate-300 bg-white shadow-[0_28px_80px_rgba(0,0,0,.28)] sm:max-h-[calc(100dvh-32px)] sm:rounded-2xl md:max-h-[calc(100dvh-48px)] md:grid-cols-[minmax(280px,.95fr)_minmax(0,1.05fr)] [content-visibility:visible]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button className="absolute right-4 top-4 z-2 grid size-10 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white/95 text-xl text-[var(--brand-dark)] shadow-md hover:border-[var(--brand-accent)]" type="button" onClick={onClose} aria-label="Close product details" autoFocus><X aria-hidden="true" weight="bold" /></button>

        <div className="relative h-[clamp(190px,34dvh,280px)] overflow-hidden bg-slate-100 md:h-auto md:min-h-[520px]">
          <Image className={solar ? "object-contain" : "object-cover"} src={product.image} alt="" fill sizes="(max-width: 767px) 100vw, 480px" />
        </div>

        <div className="self-center px-5 py-7 sm:px-7 sm:py-9 md:px-10 lg:px-12 lg:py-13">
          <span className="text-[10px] font-black uppercase tracking-[.14em] text-[var(--brand-accent-dark)]">{company.label}</span>
          <h2 className="mr-9 mt-3 mb-4.5 text-[clamp(27px,4vw,46px)] font-bold leading-[1.04] tracking-[-.045em] text-[var(--brand-dark)]" id="product-modal-title">{product.name}</h2>
          {product.details?.length > 0 && (
            <ul className="mb-5.5 list-disc pl-5 text-[var(--brand-dark)] marker:text-[var(--brand-accent)]">
              {product.details.map((detail) => <li className="my-2 leading-relaxed" key={detail}>{detail}</li>)}
            </ul>
          )}
          {solar && <div className="mb-6"><SolarBrandLists compact /></div>}
          <p className="mb-6 text-sm leading-relaxed text-slate-500">Talk directly with our team for availability, recommendations, and project requirements.</p>

          <div className="grid grid-cols-1 border-t border-slate-200 sm:grid-cols-2" aria-label="GMEA contact information">
            <ContactLink href={`tel:${contact.phones[0]}`} label="Phone" value={contact.displayPhones[0]} icon={<Phone weight="fill" />} />
            <ContactLink href={`mailto:${contact.email}?subject=${emailSubject}`} label="Email" value={contact.email} icon={<EnvelopeSimple weight="fill" />} email />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactLink({ href, label, value, icon, email = false }) {
  return (
    <a className={`${email ? "border-t sm:col-span-2" : ""} flex min-w-0 items-center gap-3 border-slate-200 py-4.5 pr-4 text-[var(--brand-dark)] transition-colors hover:text-[var(--brand-accent-dark)]`} href={href}>
      <span className="shrink-0 text-2xl text-[var(--brand-accent-dark)]">{icon}</span>
      <span className="min-w-0">
        <small className="mb-1 block text-[10px] font-extrabold uppercase tracking-[.11em] text-slate-500">{label}</small>
        <strong className={`${email ? "whitespace-nowrap text-sm sm:text-base" : "text-lg"} block tracking-[-.02em]`}>{value}</strong>
      </span>
    </a>
  );
}
