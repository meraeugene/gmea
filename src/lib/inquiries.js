import { getInquirySelection, normalizePhilippineMobile } from "../data/inquiryOptions.js";

export const PHONE_ERROR = "Please enter a valid Philippine mobile number.";
export const DELIVERY_ERROR = "We could not send your request. Please try again.";

export function validateInquiry(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "Please select a valid inquiry option." };
  }

  const selection = getInquirySelection(payload.category, payload.service);
  if (!selection) {
    return { ok: false, error: "Please select a valid inquiry option." };
  }

  const phone = normalizePhilippineMobile(payload.phone);
  if (!phone) return { ok: false, error: PHONE_ERROR };

  return {
    ok: true,
    categoryId: payload.category,
    serviceId: payload.service,
    categoryLabel: selection.category.label,
    serviceLabel: selection.service.label,
    phone,
  };
}

export function isSameOrigin(origin, requestOrigin) {
  if (!origin || !requestOrigin) return false;

  try {
    return new URL(origin).origin === new URL(requestOrigin).origin;
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function buildInquiryEmail(inquiry, submittedAt = new Date()) {
  const timestamp = submittedAt.toISOString();
  const subject = `Website inquiry: ${inquiry.categoryLabel} - ${inquiry.serviceLabel}`;
  const text = [
    "A visitor requested a callback from the GMEA website.",
    "",
    `Category: ${inquiry.categoryLabel}`,
    `Service: ${inquiry.serviceLabel}`,
    `Mobile number: ${inquiry.phone}`,
    `Submitted: ${timestamp}`,
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;color:#0b1d2e;line-height:1.6">
      <h2 style="margin:0 0 16px">New GMEA website inquiry</h2>
      <p>A visitor requested a callback from the GMEA website.</p>
      <table style="border-collapse:collapse">
        <tr><td style="padding:4px 16px 4px 0"><strong>Category</strong></td><td>${escapeHtml(inquiry.categoryLabel)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0"><strong>Service</strong></td><td>${escapeHtml(inquiry.serviceLabel)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0"><strong>Mobile number</strong></td><td><a href="tel:${escapeHtml(inquiry.phone)}">${escapeHtml(inquiry.phone)}</a></td></tr>
        <tr><td style="padding:4px 16px 4px 0"><strong>Submitted</strong></td><td>${escapeHtml(timestamp)}</td></tr>
      </table>
    </div>
  `.trim();

  return { subject, text, html };
}
