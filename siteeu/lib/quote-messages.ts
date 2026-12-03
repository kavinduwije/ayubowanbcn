export type PaymentQuote = {
  id: string; inquiry_id: string; title: string; provider_name: string; provider_contact: string;
  itinerary: string; terms: string; amount_cents: number; status: string; expires_at: number;
  created_at: string; payment_url: string; payment_intent: string | null;
  refunded_cents: number; refund_pending_cents: number; refund_problem: number;
};
export type QuoteRecipient = { name: string; email: string; phone: string };
export type QuoteMessageKind = "email" | "whatsapp";

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]!));

export function quoteIsShareable(quote: PaymentQuote, now = Date.now()) {
  return quote.status === "open" && quote.expires_at * 1000 > now;
}

export function buildQuoteMessages(quote: PaymentQuote, recipient: QuoteRecipient, mode: string, now = Date.now()) {
  if (!quoteIsShareable(quote, now)) throw new Error("Only an open, unexpired quote can be shared. Create a new quote if needed.");
  const url = new URL(quote.payment_url);
  if (url.origin !== "https://ayubowanbarcelona.es" || !["/payment/", "/es/payment/"].includes(url.pathname)
    || !/^#[a-f0-9]{64}$/.test(url.hash) || url.search || url.username || url.password) {
    throw new Error("This quote has an invalid payment link. Refresh the studio before sharing it.");
  }
  const total = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(quote.amount_cents / 100);
  const expiry = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long", timeStyle: "short", timeZone: "Europe/Madrid",
  }).format(new Date(quote.expires_at * 1000));
  const days = Math.round((quote.expires_at * 1000 - Date.parse(quote.created_at)) / 86400000);
  const validity = `${days} ${days === 1 ? "day" : "days"} from issue; until ${expiry} (Barcelona time)`;
  const testNote = mode === "test" ? "TEST QUOTE — sandbox payment link; no real payment.\n\n" : "";
  const subject = `${mode === "test" ? "[TEST] " : ""}Your Ayubowan Barcelona quote — ${quote.title}`;
  const sections: [string, string][] = [
    ["Experienced tour guide’s name", quote.provider_name],
    ["Provider’s business contact", quote.provider_contact],
    ["Agreed itinerary, inclusions & price breakdown", quote.itinerary],
    ["Booking, cancellation & refund terms", quote.terms],
    ["Quote valid for", validity],
  ];
  const introduction = `Hello ${recipient.name},\n\nThank you for planning your experience with Ayubowan Barcelona. Here is your agreed booking quote.`;
  const closing = "Please review your itinerary and booking terms using your private link before paying. If you have any questions, reply to us before booking.\n\nWarm wishes,\nThe Ayubowan Barcelona team\nhola@ayubowanbarcelona.es";
  const emailText = `${testNote}${introduction}\n\nBooking title: ${quote.title}\nQuote reference: ${quote.id}\nFull total in EUR: ${total}\nBook Now: ${quote.payment_url}\n\n${sections.map(([label, value]) => `${label}\n${value}`).join("\n\n")}\n\n${closing}`;
  const whatsappText = `${testNote}Hello ${recipient.name},\n\nYour Ayubowan Barcelona booking quote is ready.\n\n*Booking title:* ${quote.title}\n*Quote reference:* ${quote.id}\n*Full total in EUR:* ${total}\n*Book Now:*\n${quote.payment_url}\n\n${sections.map(([label, value]) => `*${label}*\n${value}`).join("\n\n")}\n\n${closing}`;
  const paragraph = (value: string) => escapeHtml(value).replaceAll("\n", "<br>");
  // Only escaped text and the validated private payment URL enter the rich email.
  // Inline styles survive pasting into email clients; plain text is copied alongside HTML.
  const emailHtml = `<div style="font-family:Arial,sans-serif;color:#402231;line-height:1.7;max-width:640px">${testNote ? `<p><strong>${paragraph(testNote.trim())}</strong></p>` : ""}<p>${paragraph(introduction)}</p><h2 style="font-size:24px">${escapeHtml(quote.title)}</h2><p>Quote reference: ${escapeHtml(quote.id)}</p><p style="margin-bottom:8px">Full total in EUR<br><strong style="font-size:28px">${total}</strong></p><p style="margin-top:0;margin-bottom:24px"><a href="${escapeHtml(quote.payment_url)}" style="display:inline-block;background:#402231;color:#ffffff;padding:12px 26px;border-radius:6px;text-decoration:none;font-weight:bold">Book Now</a></p>${sections.map(([label, value]) => `<p><strong>${escapeHtml(label)}</strong><br>${paragraph(value)}</p>`).join("")}<p>${paragraph(closing)}</p></div>`;
  return { subject, emailText, emailHtml, whatsappText };
}
