"use client";
import { useEffect, useRef, useState } from "react";
import { Copy, Mail, MessageCircle, X } from "lucide-react";
import { buildQuoteMessages, type PaymentQuote, type QuoteMessageKind, type QuoteRecipient } from "../lib/quote-messages";

export function QuoteMessageDraft({ quote, recipient, mode, kind, onClose }: {
  quote: PaymentQuote; recipient: QuoteRecipient; mode: string; kind: QuoteMessageKind; onClose: () => void;
}) {
  const [notice, setNotice] = useState("");
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start" });
  }, []);
  let messages: ReturnType<typeof buildQuoteMessages>;
  try { messages = buildQuoteMessages(quote, recipient, mode); }
  catch (error) { return <p role="alert" className="form-error">{error instanceof Error ? error.message : "Could not generate this draft."}</p>; }
  async function copy(format: "subject" | "text" | "email") {
    setNotice("");
    try {
      const current = buildQuoteMessages(quote, recipient, mode);
      if (format === "subject") {
        await navigator.clipboard.writeText(current.subject); setNotice("Subject copied.");
      } else if (format === "email" && typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({
          "text/html": new Blob([current.emailHtml], { type: "text/html" }),
          "text/plain": new Blob([current.emailText], { type: "text/plain" }),
        })]);
        setNotice("Email copied with the Book Now button. Paste into your email composer; formatting depends on your email client.");
      } else {
        await navigator.clipboard.writeText(kind === "email" ? current.emailText : current.whatsappText);
        setNotice(kind === "email" ? "Email text copied, including the Book Now payment link." : "WhatsApp message copied, including the payment link.");
      }
    } catch {
      setNotice("Could not copy automatically. Select and copy the draft text below. If the quote has expired, refresh before sharing.");
    }
  }
  return <section ref={panel} tabIndex={-1} className="quote-message-draft" aria-label={kind === "email" ? "Generated email" : "Generated WhatsApp message"}>
    <div className="quote-draft-heading"><h4>{kind === "email" ? <Mail size={18}/> : <MessageCircle size={18}/>} {kind === "email" ? "Your email draft" : "Your WhatsApp draft"}</h4><button type="button" className="quote-draft-close" onClick={onClose} aria-label="Close message draft"><X size={18}/></button></div>
    <p className="small-note">{kind === "email" ? `Send from hola@ayubowanbarcelona.es to ${recipient.email}. Copy the subject and email into your email client.` : `Copy and paste into your WhatsApp conversation with ${recipient.name}${recipient.phone ? ` (${recipient.phone})` : ""}.` } Nothing has been sent.</p>
    {kind === "email" && <><label className="quote-link-label">Email subject<input readOnly value={messages.subject} onFocus={event => event.target.select()}/></label><div className="quote-actions"><button type="button" className="button button-outline" onClick={() => void copy("subject")}><Copy size={14}/>Copy subject</button></div><div className="quote-email-preview" aria-label="Email preview" dangerouslySetInnerHTML={{ __html: messages.emailHtml }}/></>}
    <label className="quote-draft-text-label">{kind === "email" ? "Plain-text email (manual copy)" : "WhatsApp message"}<textarea aria-label={kind === "email" ? "Plain-text email (manual copy)" : "WhatsApp message"} readOnly rows={14} value={kind === "email" ? messages.emailText : messages.whatsappText} onFocus={event => event.target.select()}/></label>
    <div className="quote-actions">{kind === "email" && <button type="button" className="button button-dark" onClick={() => void copy("email")}><Copy size={14}/>Copy email with Book Now button</button>}<button type="button" className={`button ${kind === "whatsapp" ? "button-dark" : "button-outline"}`} onClick={() => void copy("text")}><Copy size={14}/>{kind === "email" ? "Copy plain text" : "Copy WhatsApp message"}</button></div>
    <p className="small-note" role="status">{notice}</p>
  </section>;
}
