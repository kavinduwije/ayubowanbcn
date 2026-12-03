import { test } from "node:test";
import assert from "node:assert/strict";
import { buildQuoteMessages, type PaymentQuote } from "../lib/quote-messages.ts";
import { quoteTextFields, validateQuoteText } from "../lib/quote-validation.ts";

const now = Date.parse("2026-10-24T10:00:00Z");
const quote: PaymentQuote = {
  id: "AYQ-1234567890ABCDEF", inquiry_id: "AYB-123456ABCDEF", title: "Gaudí & Barcelona for two",
  provider_name: "Example experienced guide", provider_contact: "guide@example.invalid",
  itinerary: "Meet at 10:00. Two guests.\nGuiding €120 + transport €60.25 = €180.25, taxes included.",
  terms: "Full payment due now. Cancellation/refund terms as agreed in writing. No tickets included.",
  amount_cents: 18025, status: "open", created_at: new Date(now).toISOString(),
  expires_at: now / 1000 + 3 * 86400, payment_url: `https://ayubowanbarcelona.es/payment/#${"a".repeat(64)}`,
  payment_intent: null, refunded_cents: 0, refund_pending_cents: 0, refund_problem: 0,
};
const recipient = { name: "Example Traveller", email: "traveller@example.invalid", phone: "+94771234567" };

test("email and WhatsApp include all saved quote details and the exact private link", () => {
  const drafts = buildQuoteMessages(quote, recipient, "live", now);
  for (const body of [drafts.emailText, drafts.whatsappText]) {
    for (const value of [recipient.name, quote.title, quote.id, "€180.25", quote.provider_name, quote.provider_contact, quote.itinerary, quote.terms, quote.payment_url, "3 days from issue", "hola@ayubowanbarcelona.es"]) assert.ok(body.includes(value), value);
  }
  assert.match(drafts.emailText, /Full total in EUR: €180.25\nBook Now: https:/);
  assert.match(drafts.emailHtml, /€180.25<\/strong><\/p><p[^>]*><a [^>]*>Book Now<\/a>/);
  assert.match(drafts.emailText, /27 October 2026 at 11:00 \(Barcelona time\)/);
  assert.equal((drafts.emailHtml.match(/<a /g) || []).length, 1);
});

test("HTML escapes traveller and administrator text while retaining line breaks", () => {
  const drafts = buildQuoteMessages({ ...quote, title: '<img src=x onerror="alert(1)">', provider_contact: '" onclick="bad', itinerary: "<script>bad</script>\nA & B", terms: "<a href='javascript:bad'>bad</a>" }, { ...recipient, name: "<svg onload=bad>" }, "live", now);
  assert.doesNotMatch(drafts.emailHtml, /<script|<img|<svg|href='javascript:/);
  assert.ok(drafts.emailHtml.includes("&lt;script&gt;bad&lt;/script&gt;<br>A &amp; B"));
  assert.ok(drafts.emailText.includes('<img src=x onerror="alert(1)">'));
});

test("expired and non-payable quotes cannot produce new payment messages", () => {
  for (const status of ["paid", "cancelled", "refunded", "partially_refunded", "disputed"]) assert.throws(() => buildQuoteMessages({ ...quote, status }, recipient, "live", now));
  assert.throws(() => buildQuoteMessages(quote, recipient, "live", quote.expires_at * 1000));
});

test("invalid payment URLs are rejected and Spanish private links are retained", () => {
  for (const payment_url of ["javascript:alert(1)", `https://evil.invalid/payment/#${"a".repeat(64)}`, "https://ayubowanbarcelona.es/payment/#missing", `https://ayubowanbarcelona.es/payment/?injected=1#${"a".repeat(64)}`]) assert.throws(() => buildQuoteMessages({ ...quote, payment_url }, recipient, "live", now));
  const payment_url = quote.payment_url.replace("/payment/", "/es/payment/");
  assert.ok(buildQuoteMessages({ ...quote, payment_url }, recipient, "live", now).emailHtml.includes(`href="${payment_url}"`));
});

test("sandbox drafts are clearly identified and live drafts omit test wording", () => {
  const testDraft = buildQuoteMessages(quote, recipient, "test", now);
  assert.match(testDraft.subject, /^\[TEST\]/);
  for (const body of [testDraft.emailHtml, testDraft.emailText, testDraft.whatsappText]) assert.ok(body.includes("sandbox payment link; no real payment"));
  assert.doesNotMatch(buildQuoteMessages(quote, recipient, "live", now).emailText, /TEST QUOTE|sandbox/);
});

test("quote validation identifies short, oversized and whitespace-padded fields before submission", () => {
  const values = { title: quote.title, providerName: quote.provider_name, providerContact: quote.provider_contact, itinerary: quote.itinerary, terms: quote.terms };
  assert.equal(validateQuoteText(values), null);
  for (const field of quoteTextFields) {
    for (const value of [" ".repeat(field.min) + "x ", "x".repeat(field.max + 1), null]) {
      const issue = validateQuoteText({ ...values, [field.name]: value });
      assert.equal(issue?.field, field.name);
      assert.ok(issue?.message.startsWith(field.label));
      assert.doesNotMatch(issue?.message || "", /Invalid text length/);
    }
  }
  assert.match(validateQuoteText({ ...values, terms: "  Pay now   " })!.message, /currently 7/);
  assert.equal(validateQuoteText({ ...values, providerName: "ආයුබෝවන්", itinerary: "😀".repeat(20) }), null);
});
