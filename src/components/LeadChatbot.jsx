"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowCounterClockwise, CaretLeft, CaretRight, ChatCircleDots, CheckCircle, Circuitry, PaperPlaneTilt, Phone, Sun, Tractor, X } from "@phosphor-icons/react";
import { inquiryCategories, inquiryCategoryIds, normalizePhilippineMobile } from "../data/inquiryOptions.js";

const categoryStyle = {
  electronics: {
    icon: Circuitry,
    iconClass: "bg-blue-50 text-blue-700",
    borderClass: "hover:border-blue-400 hover:bg-blue-50",
  },
  solar: {
    icon: Sun,
    iconClass: "bg-amber-50 text-amber-600",
    borderClass: "hover:border-amber-400 hover:bg-amber-50",
  },
  rentals: {
    icon: Tractor,
    iconClass: "bg-yellow-50 text-yellow-700",
    borderClass: "hover:border-yellow-500 hover:bg-yellow-50",
  },
};

function SelectionSummary({ categoryId, serviceId }) {
  const category = inquiryCategories[categoryId];
  const service = category?.services.find((item) => item.id === serviceId);

  return (
    <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-[#06182c] px-4 py-2.5 text-sm text-white">
      <span className="font-semibold">{category?.label}</span>
      {service && <span className="text-white/60"> · {service.label}</span>}
    </div>
  );
}

export function LeadChatbot() {
  const panelId = useId();
  const headingId = useId();
  const launcherRef = useRef(null);
  const headingRef = useRef(null);
  const phoneRef = useRef(null);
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
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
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

  const stepIndex = { category: 0, service: 1, phone: 2, success: 3 }[step];

  return (
    <>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          className="group fixed bottom-4 right-4 z-70 flex items-center gap-3 rounded-full border border-white/10 bg-[#06182c] py-2 pr-5 pl-2 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(6,24,44,.35)] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue-500 sm:bottom-6 sm:right-6"
          aria-expanded="false"
          aria-controls={panelId}
          onClick={openChat}
        >
          <span className="relative grid size-10 place-items-center rounded-full bg-white/10">
            <ChatCircleDots aria-hidden="true" size={22} weight="fill" />
            <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full border-2 border-[#06182c] bg-emerald-400" aria-hidden="true" />
          </span>
          <span>Ask GMEA</span>
        </button>
      )}

      {open && (
        <>
          <div className="fixed inset-0 z-60 cursor-pointer bg-slate-950/40 backdrop-blur-[2px] sm:hidden" aria-hidden="true" onClick={closeChat} />
          <aside
            id={panelId}
            className="lead-chat-panel fixed inset-x-3 bottom-3 z-70 flex max-h-[calc(100dvh-24px)] flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_30px_90px_rgba(6,24,44,.32)] ring-1 ring-slate-900/5 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[390px]"
            role="dialog"
            aria-modal="false"
            aria-labelledby={headingId}
          >
            <header className="relative isolate shrink-0 overflow-hidden bg-[#06182c] px-5 pt-5 pb-4 text-white">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_100%_0%,rgba(37,124,235,.45),transparent_70%)]" aria-hidden="true" />
              <div className="hero-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="relative">
                    <Image className="size-10 rounded-xl" src="/assets/gmea-logo.jpg" alt="" width={80} height={80} />
                    <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-[#06182c] bg-emerald-400" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-tight">GMEA Assistant</p>
                    <p className="mt-0.5 text-xs text-white/55">Request a callback in 3 steps</p>
                  </div>
                </div>
                <button type="button" className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white" aria-label="Close chatbot" onClick={closeChat}>
                  <X aria-hidden="true" size={18} weight="bold" />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((index) => (
                  <span key={index} className={`h-1 rounded-full transition-colors ${index <= stepIndex ? "bg-white" : "bg-white/15"}`} />
                ))}
              </div>
            </header>

            <div className="overflow-y-auto overscroll-contain bg-slate-50/60 p-5">
              {step === "category" && (
                <div className="lead-chat-step">
                  <div className="rounded-2xl rounded-tl-md bg-white p-4 shadow-[0_1px_2px_rgba(6,24,44,.06)] ring-1 ring-slate-900/5">
                    <h2 ref={headingRef} id={headingId} tabIndex={-1} className="text-base font-semibold tracking-[-.02em] text-slate-950 outline-none">Hi! What can we help you with?</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">Pick a category to see available services.</p>
                  </div>
                  <div className="mt-4 grid gap-2">
                    {inquiryCategoryIds.map((id) => {
                      const item = inquiryCategories[id];
                      const Icon = categoryStyle[id].icon;
                      return (
                        <button key={id} type="button" className="group flex items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-200 transition-[box-shadow,background-color] hover:ring-slate-300 hover:shadow-[0_8px_24px_rgba(6,24,44,.08)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500" onClick={() => selectCategory(id)}>
                          <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${categoryStyle[id].iconClass}`}><Icon aria-hidden="true" size={21} weight="fill" /></span>
                          <span className="flex-1 text-sm font-semibold text-slate-900">{item.label}</span>
                          <CaretRight aria-hidden="true" size={16} weight="bold" className="text-slate-300 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-slate-900" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === "service" && category && (
                <div className="lead-chat-step">
                  <div className="rounded-2xl rounded-tl-md bg-white p-4 shadow-[0_1px_2px_rgba(6,24,44,.06)] ring-1 ring-slate-900/5">
                    <p className="text-xs font-semibold text-blue-700">{category.label}</p>
                    <h2 ref={headingRef} id={headingId} tabIndex={-1} className="mt-1 text-base font-semibold tracking-[-.02em] text-slate-950 outline-none">What are you interested in?</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{category.description}</p>
                  </div>
                  <div className="mt-4 grid gap-2">
                    {category.services.map((service) => (
                      <button key={service.id} type="button" className="group flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-left text-sm font-medium text-slate-800 ring-1 ring-slate-200 transition-[box-shadow] hover:ring-slate-300 hover:shadow-[0_8px_24px_rgba(6,24,44,.08)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500" onClick={() => selectService(service.id)}>
                        {service.label}
                        <CaretRight aria-hidden="true" size={15} weight="bold" className="shrink-0 text-slate-300 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-slate-900" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === "phone" && category && serviceId && (
                <div className="lead-chat-step">
                  <div className="rounded-2xl rounded-tl-md bg-white p-4 shadow-[0_1px_2px_rgba(6,24,44,.06)] ring-1 ring-slate-900/5">
                    <h2 ref={headingRef} id={headingId} tabIndex={-1} className="text-base font-semibold tracking-[-.02em] text-slate-950 outline-none">What number should we call?</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">Enter a Philippine mobile number and our team will contact you.</p>
                  </div>
                  <div className="mt-3 flex justify-end"><SelectionSummary categoryId={categoryId} serviceId={serviceId} /></div>
                  <form className="mt-4" onSubmit={submitInquiry} noValidate>
                    <label className="text-xs font-semibold text-slate-600" htmlFor={`${panelId}-phone`}>Mobile number</label>
                    <div className="relative mt-1.5">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" size={18} />
                      <input
                        ref={phoneRef}
                        id={`${panelId}-phone`}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        className="min-h-12 w-full rounded-xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-base text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-3 focus:ring-blue-100"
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
                    {error && <p id={`${panelId}-error`} className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">{error}</p>}
                    <button type="submit" disabled={status === "submitting"} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#06182c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b3a6b] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-wait disabled:opacity-65">
                      {status === "submitting" ? "Sending request…" : <>Request a callback <PaperPlaneTilt aria-hidden="true" size={16} weight="fill" /></>}
                    </button>
                  </form>
                </div>
              )}

              {step === "success" && (
                <div className="lead-chat-step py-6 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50"><CheckCircle aria-hidden="true" size={32} weight="fill" /></span>
                  <h2 ref={headingRef} id={headingId} tabIndex={-1} className="mt-5 text-lg font-semibold tracking-[-.02em] text-slate-950 outline-none">Your request was sent</h2>
                  <p className="mx-auto mt-1.5 max-w-xs text-sm leading-6 text-slate-500">Thank you. The GMEA team will contact you about your inquiry.</p>
                  <button type="button" className="mt-6 min-h-11 rounded-full bg-[#06182c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b3a6b] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500" onClick={startOver}>Start a new inquiry</button>
                </div>
              )}
            </div>

            {step !== "category" && step !== "success" && (
              <footer className="flex shrink-0 items-center justify-between border-t border-slate-100 bg-white px-4 py-3">
                <button type="button" className="group flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-500" onClick={goBack}>
                  <span className="grid size-8 place-items-center rounded-full bg-slate-100 text-slate-900 transition-colors group-hover:bg-white"><CaretLeft aria-hidden="true" size={16} weight="bold" /></span>
                  Back
                </button>
                <button type="button" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500" onClick={startOver}>
                  <ArrowCounterClockwise aria-hidden="true" size={15} weight="bold" />
                  Start over
                </button>
              </footer>
            )}
          </aside>
        </>
      )}
    </>
  );
}
