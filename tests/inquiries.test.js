import assert from "node:assert/strict";
import test from "node:test";
import { inquiryCategoryIds, normalizePhilippineMobile } from "../src/data/inquiryOptions.js";
import { buildInquiryEmail, isSameOrigin, validateInquiry } from "../src/lib/inquiries.js";

test("normalizes supported Philippine mobile formats", () => {
  assert.equal(normalizePhilippineMobile("0917 123 4567"), "+639171234567");
  assert.equal(normalizePhilippineMobile("639171234567"), "+639171234567");
  assert.equal(normalizePhilippineMobile("+63 (917) 123-4567"), "+639171234567");
});

test("rejects malformed, landline, and foreign phone numbers", () => {
  for (const value of ["", "0917123456", "0881234567", "+14155552671", "0917-ABC-4567"]) {
    assert.equal(normalizePhilippineMobile(value), null);
  }
});

test("accepts every configured category and service combination", () => {
  for (const category of inquiryCategoryIds) {
    const services = {
      electronics: ["cctv-security", "fire-alarm-fdas", "fiber-networking", "access-control-automation", "other-electronics"],
      solar: ["home-solar", "business-solar", "hybrid-solar-package", "solar-consultation"],
      rentals: ["full-size-backhoe", "compact-backhoe", "six-wheel-dump-truck", "other-rental"],
    }[category];

    for (const service of services) {
      assert.equal(validateInquiry({ category, service, phone: "09171234567" }).ok, true);
    }
  }
});

test("rejects invalid category and service combinations", () => {
  assert.equal(validateInquiry({ category: "solar", service: "cctv-security", phone: "09171234567" }).ok, false);
  assert.equal(validateInquiry({ category: "unknown", service: "home-solar", phone: "09171234567" }).ok, false);
});

test("checks the exact request origin", () => {
  assert.equal(isSameOrigin("https://www.gmeamarketing.online", "https://www.gmeamarketing.online/api/inquiries"), true);
  assert.equal(isSameOrigin("https://example.com", "https://www.gmeamarketing.online/api/inquiries"), false);
  assert.equal(isSameOrigin(null, "https://www.gmeamarketing.online/api/inquiries"), false);
});

test("builds email content from the validated inquiry", () => {
  const inquiry = validateInquiry({ category: "solar", service: "home-solar", phone: "09171234567" });
  const message = buildInquiryEmail(inquiry, new Date("2026-08-21T03:00:00.000Z"));

  assert.match(message.subject, /Solar - Home Solar/);
  assert.match(message.text, /\+639171234567/);
  assert.match(message.text, /2026-08-21T03:00:00.000Z/);
  assert.match(message.html, /tel:\+639171234567/);
});
