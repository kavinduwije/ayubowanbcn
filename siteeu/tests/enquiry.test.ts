import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyEnquiry, enquiryAnalyticsParams, enquiryPayload, validateEnquiry, type EnquiryValues } from "../lib/enquiry.ts";
import { inquirySchema } from "../lib/booking.ts";

const TODAY = "2026-12-07";
const valid = (patch: Partial<EnquiryValues> = {}): EnquiryValues => ({
  ...emptyEnquiry("montserrat"), name: "Nimali Perera", contactMethod: "whatsapp", contact: "+94 77 123 4567",
  dateFrom: "2027-03-10", consent: true, ...patch,
});

test("a complete WhatsApp enquiry has no errors", () => {
  assert.deepEqual(validateEnquiry(valid(), "en", TODAY), {});
});

test("an empty form flags name, contact, date and consent in English and Spanish", () => {
  const blank = emptyEnquiry();
  assert.deepEqual(Object.keys(validateEnquiry(blank, "en", TODAY)).sort(), ["consent", "contact", "dateFrom", "name"]);
  assert.match(validateEnquiry(blank, "es", TODAY).contact!, /WhatsApp/);
  assert.match(validateEnquiry({ ...blank, contactMethod: "email" }, "es", TODAY).contact!, /correo/);
});

test("contact must match the chosen method", () => {
  for (const contact of ["123", "+34 abc", "1".repeat(16)]) assert.ok(validateEnquiry(valid({ contact }), "en", TODAY).contact, contact);
  assert.ok(validateEnquiry(valid({ contactMethod: "email", contact: "not-an-email" }), "en", TODAY).contact);
  assert.equal(validateEnquiry(valid({ contactMethod: "email", contact: "nimali@example.com" }), "en", TODAY).contact, undefined);
});

test("dates: flexible may skip a date; past, impossible and reversed ranges are rejected", () => {
  assert.equal(validateEnquiry(valid({ dateFrom: "", flexible: true }), "en", TODAY).dateFrom, undefined);
  assert.ok(validateEnquiry(valid({ dateFrom: "2026-12-06" }), "en", TODAY).dateFrom);
  assert.ok(validateEnquiry(valid({ dateFrom: "2027-02-30" }), "en", TODAY).dateFrom);
  assert.ok(validateEnquiry(valid({ dateTo: "2027-03-01" }), "en", TODAY).dateTo);
  assert.ok(validateEnquiry(valid({ dateFrom: "", flexible: true, dateTo: "2027-03-01" }), "en", TODAY).dateTo);
  assert.equal(validateEnquiry(valid({ dateTo: "2027-03-14" }), "en", TODAY).dateTo, undefined);
});

test("group size, unknown experiences and long messages are rejected", () => {
  for (const guests of [0, 21, 2.5]) assert.ok(validateEnquiry(valid({ guests }), "en", TODAY).guests);
  assert.ok(validateEnquiry(valid({ experience: "nope" }), "en", TODAY).experience);
  assert.ok(validateEnquiry(valid({ message: "x".repeat(1501) }), "en", TODAY).message);
  assert.equal(emptyEnquiry("unknown-slug").experience, "");
});

test("payload fits the shared endpoint schema for WhatsApp, email and not-sure enquiries", () => {
  for (const values of [valid(), valid({ contactMethod: "email", contact: "nimali@example.com", dateTo: "2027-03-12" }),
    valid({ experience: "", dateFrom: "", flexible: true })]) {
    const payload = enquiryPayload(values, "es", crypto.randomUUID(), "home_contact");
    const parsed = inquirySchema.safeParse(payload);
    assert.equal(parsed.success, true, JSON.stringify(parsed.error?.issues));
    assert.equal(payload.language, "Spanish");
    assert.equal(payload.email === "" ? payload.phone !== "" : true, true);
  }
});

test("the shared schema still requires a contact method and keeps planner rules", () => {
  const base = enquiryPayload(valid(), "en", crypto.randomUUID(), "experience_page");
  assert.equal(inquirySchema.safeParse({ ...base, phone: "" }).success, false);
  assert.equal(inquirySchema.safeParse({ ...base, date: "", flexible: false }).success, false);
  assert.equal(inquirySchema.safeParse({ ...base, experiences: [], source: "" }).success, false);
  assert.equal(inquirySchema.safeParse({ ...base, source: "Bad Source" }).success, false);
});

test("analytics params carry no personal data", () => {
  const params = enquiryAnalyticsParams(valid({ message: "secret +94771234567" }), "en", "experience_page");
  assert.deepEqual(params, { form_location: "experience_page", experience: "montserrat", experience_category: "day-trip", group_size: 2, flexible_dates: false, contact_method: "whatsapp", language: "en" });
  assert.equal(enquiryAnalyticsParams(valid({ experience: "" }), "en", "hero_dialog").experience, "not_sure");
});
