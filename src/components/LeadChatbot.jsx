"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CaretLeft, ChatCircleDots, CheckCircle, Circuitry, Phone, Sun, Tractor, X } from "@phosphor-icons/react";
import { inquiryCategories, inquiryCategoryIds, normalizePhilippineMobile } from "../data/inquiryOptions.js";

const categoryStyle = {
  electronics: {
    icon: Circuitry,
    iconClass: "bg-blue-100 text-blue-700",
    borderClass: "hover:border-blue-400 hover:bg-blue-50",
  },
  solar: {
    icon: Sun,
    iconClass: "bg-amber-100 text-amber-700",
    borderClass: "hover:border-amber-400 hover:bg-amber-50",
  },
  rentals: {
    icon: Tractor,
    iconClass: "bg-yellow-100 text-yellow-800",
    borderClass: "hover:border-yellow-500 hover:bg-yellow-50",
  },
};

function SelectionSummary({ categoryId, serviceId }) {
  const category = inquiryCategories[categoryId];
  const service = category?.services.find((item) => item.id === serviceId);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
      <span className="font-bold text-slate-950">{category?.label}</span>
      {service && <span className="text-slate-500"> · {service.label}</span>}
    </div>
  );
}

export function LeadChatbot() {
  const panelId = useId();
  const headingId = useId();
  const launcherRef = useRef(null);
  const headingRef = useRef(null);
  const phoneRef = useRef(null);
  const panelRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("category");
  const [categoryId, setCategoryId] = useState(null);
  const [serviceId, setServiceId] = useState(null);
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const category = categoryId ? inquiryCategories[categoryId] : null;

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeChat();
    };
    const handlePointerDown = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) closeChat();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const focusTimer = window.setTimeout(() => {
      if (step === "phone") phoneRef.current?.focus();
      else headingRef.current?.focus();
    }, 0);

    return () => window.clearTimeout(focusTimer);
  }, [open, step]);

  function openChat() {
    setOpen(true);
  }

  function closeChat() {
    setOpen(false);
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  }

  function startOver() {
    setStep("category");
    setCategoryId(null);
    setServiceId(null);
    setPhone("");
    setWebsite("");
    setStatus("idle");
    setError("");
  }

  function selectCategory(id) {
    setCategoryId(id);
    setServiceId(null);
    setError("");
    setStep("service");
  }

  function selectService(id) {
    setServiceId(id);
    setError("");
    setStep("phone");
  }

  function goBack() {
    setError("");
    setStatus("idle");
    if (step === "phone") {
      setServiceId(null);
      setStep("service");
    } else if (step === "service") {
      setCategoryId(null);
      setStep("category");
    }
  }

  async function submitInquiry(event) {
    event.preventDefault();
    if (status === "submitting") return;

    const normalizedPhone = normalizePhilippineMobile(phone);
    if (!normalizedPhone) {
      setError("Please enter a valid Philippine mobile number.");
      phoneRef.current?.focus();
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: categoryId, service: serviceId, phone: normalizedPhone, website }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || "We could not send your request. Please try again.");
      }

      setPhone("");
      setWebsite("");
      setStatus("success");
      setStep("success");
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError.message || "We could not send your request. Please try again.");
    }
  }

  return (
    <>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          aria-label="Ask GMEA"
          className="fixed bottom-4 right-4 z-70 flex min-h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#071d35] p-3 font-black sm:px-5 text-white shadow-[0_16px_45px_rgba(7,29,53,.32)] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue-500 sm:bottom-6 sm:right-6"
          aria-expanded="false"
          aria-controls={panelId}
          onClick={openChat}
        >
          <ChatCircleDots aria-hidden="true" size={25} weight="fill" />
          <span className="hidden sm:inline">Ask GMEA</span>
        </button>
      )}

      {open && (
        <>
          <div className="fixed inset-0 z-60 cursor-pointer bg-slate-950/35 backdrop-blur-[1px] sm:hidden" aria-hidden="true" />
          <aside
            ref={panelRef}
            id={panelId}
            className="lead-chat-panel fixed inset-x-3 bottom-3 z-70 flex max-h-[calc(100dvh-24px)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_rgba(7,29,53,.28)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[400px]"
            role="dialog"
            aria-modal="false"
            aria-labelledby={headingId}
          >
            <header className="flex shrink-0 items-center justify-between bg-[#071d35] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-white/12">
                  <ChatCircleDots aria-hidden="true" size={24} weight="fill" />
                </span>
                <div>
                  <p className="font-black leading-tight">GMEA Assistant</p>
                  <p className="mt-0.5 text-xs text-blue-200">Choose a service for a callback</p>
                </div>
              </div>
              <button type="button" className="grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-white" aria-label="Close chatbot" onClick={closeChat}>
                <X aria-hidden="true" size={22} weight="bold" />
              </button>
            </header>

            <div className="overflow-y-auto overscroll-contain p-5 sm:p-6">
              {step === "category" && (
                <div className="lead-chat-step">
                  <p className="text-xs font-black uppercase tracking-[.16em] text-blue-700">Welcome</p>
                  <h2 ref={headingRef} id={headingId} tabIndex={-1} className="mt-2 text-xl font-black tracking-[-.03em] text-slate-950 outline-none">What can we help you with?</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Select a category to see the services available.</p>
                  <div className="mt-5 grid gap-3">
                    {inquiryCategoryIds.map((id) => {
                      const item = inquiryCategories[id];
                      const Icon = categoryStyle[id].icon;
                      return (
                        <button key={id} type="button" className={`flex min-h-17 items-center gap-4 rounded-2xl border border-slate-200 p-3 text-left transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${categoryStyle[id].borderClass}`} onClick={() => selectCategory(id)}>
                          <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${categoryStyle[id].iconClass}`}><Icon aria-hidden="true" size={25} weight="fill" /></span>
                          <span>
                            <strong className="block text-base text-slate-950">{item.label}</strong>
                            <span className="mt-0.5 block text-xs leading-5 text-slate-500">View service options</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === "service" && category && (
                <div className="lead-chat-step">
                  <p className="text-xs font-black uppercase tracking-[.16em] text-blue-700">{category.label}</p>
                  <h2 ref={headingRef} id={headingId} tabIndex={-1} className="mt-2 text-xl font-black tracking-[-.03em] text-slate-950 outline-none">What are you interested in?</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>
                  <div className="mt-5 grid gap-2.5">
                    {category.services.map((service) => (
                      <button key={service.id} type="button" className="min-h-13 rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-bold text-slate-800 transition-colors hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500" onClick={() => selectService(service.id)}>
                        {service.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === "phone" && category && serviceId && (
                <div className="lead-chat-step">
                  <p className="text-xs font-black uppercase tracking-[.16em] text-blue-700">Callback request</p>
                  <h2 ref={headingRef} id={headingId} tabIndex={-1} className="mt-2 text-xl font-black tracking-[-.03em] text-slate-950 outline-none">What number should we call?</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Enter a Philippine mobile number. Our team will contact you about your selection.</p>
                  <div className="mt-4"><SelectionSummary categoryId={categoryId} serviceId={serviceId} /></div>
                  <form className="mt-5" onSubmit={submitInquiry} noValidate>
                    <label className="text-sm font-bold text-slate-800" htmlFor={`${panelId}-phone`}>Mobile number</label>
                    <div className="relative mt-2">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" size={20} />
                      <input
                        ref={phoneRef}
                        id={`${panelId}-phone`}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        className="min-h-13 w-full rounded-xl border border-slate-300 bg-white py-3 pr-4 pl-11 text-base text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-3 focus:ring-blue-100"
                        placeholder="09XX XXX XXXX"
                        value={phone}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? `${panelId}-error` : `${panelId}-hint`}
                        onChange={(event) => { setPhone(event.target.value); setError(""); setStatus("idle"); }}
                      />
                    </div>
                    <p id={`${panelId}-hint`} className="mt-2 text-xs leading-5 text-slate-500">We only use this number to respond to your inquiry.</p>
                    <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
                      <label htmlFor={`${panelId}-website`}>Website</label>
                      <input id={`${panelId}-website`} type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                    </div>
                    {error && <p id={`${panelId}-error`} className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700" role="alert">{error}</p>}
                    <button type="submit" disabled={status === "submitting"} className="mt-5 min-h-13 w-full rounded-xl bg-[#071d35] px-5 py-3 text-sm font-black text-white transition-colors hover:bg-[#0b4f99] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-wait disabled:opacity-65">
                      {status === "submitting" ? "Sending request…" : "Request a callback"}
                    </button>
                  </form>
                </div>
              )}

              {step === "success" && (
                <div className="lead-chat-step py-5 text-center">
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700"><CheckCircle aria-hidden="true" size={38} weight="fill" /></span>
                  <h2 ref={headingRef} id={headingId} tabIndex={-1} className="mt-5 text-xl font-black tracking-[-.03em] text-slate-950 outline-none">Your request was sent</h2>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">Thank you. The GMEA team will contact you about your inquiry.</p>
                  <button type="button" className="mt-6 min-h-12 rounded-xl bg-[#071d35] px-5 py-3 text-sm font-black text-white hover:bg-[#0b4f99] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500" onClick={startOver}>Start a new inquiry</button>
                </div>
              )}
            </div>

            {step !== "category" && step !== "success" && (
              <footer className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3">
                <button type="button" className="flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-slate-700 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-blue-500" onClick={goBack}><CaretLeft aria-hidden="true" size={17} weight="bold" /> Back</button>
                <button type="button" className="min-h-10 rounded-lg px-2 text-sm font-bold text-blue-700 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-500" onClick={startOver}>Start over</button>
              </footer>
            )}
          </aside>
        </>
      )}
    </>
  );
}
