import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { buildInquiryEmail, DELIVERY_ERROR, isSameOrigin, validateInquiry } from "../../../src/lib/inquiries.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_LENGTH = 4096;

function json(body, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function getMailConfig() {
  const requiredKeys = [
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_SECURE",
    "SMTP_USER",
    "SMTP_APP_PASSWORD",
    "INQUIRY_TO_EMAIL",
  ];

  if (requiredKeys.some((key) => !process.env[key]?.trim())) return null;

  const port = Number(process.env.SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null;

  return {
    host: process.env.SMTP_HOST.trim(),
    port,
    secure: process.env.SMTP_SECURE.trim().toLowerCase() === "true",
    user: process.env.SMTP_USER.trim(),
    password: process.env.SMTP_APP_PASSWORD.replaceAll(" ", "").trim(),
    recipient: process.env.INQUIRY_TO_EMAIL.trim(),
  };
}

export async function POST(request) {
  if (!isSameOrigin(request.headers.get("origin"), request.nextUrl.origin)) {
    return json({ ok: false, error: DELIVERY_ERROR }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_LENGTH) {
    return json({ ok: false, error: "Invalid request." }, 413);
  }

  let payload;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_LENGTH) return json({ ok: false, error: "Invalid request." }, 413);
    payload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Silently accept bot-filled forms without sending an email.
  if (typeof payload.website === "string" && payload.website.trim()) {
    return json({ ok: true });
  }

  const inquiry = validateInquiry(payload);
  if (!inquiry.ok) return json({ ok: false, error: inquiry.error }, 400);

  const mailConfig = getMailConfig();
  if (!mailConfig) return json({ ok: false, error: DELIVERY_ERROR }, 500);

  const message = buildInquiryEmail(inquiry);
  const transporter = nodemailer.createTransport({
    host: mailConfig.host,
    port: mailConfig.port,
    secure: mailConfig.secure,
    auth: { user: mailConfig.user, pass: mailConfig.password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transporter.sendMail({
      from: `GMEA Website <${mailConfig.user}>`,
      to: mailConfig.recipient,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
  } catch {
    return json({ ok: false, error: DELIVERY_ERROR }, 500);
  }

  return json({ ok: true });
}
