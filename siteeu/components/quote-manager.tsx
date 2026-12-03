"use client";
import { useRef, useState } from "react";
import { Check, Copy, CreditCard, LoaderCircle, Mail, MessageCircle } from "lucide-react";
import { QuoteMessageDraft } from "./quote-message-draft";
import { quoteIsShareable, type PaymentQuote, type QuoteMessageKind, type QuoteRecipient } from "../lib/quote-messages";
import { quoteTextFields, validateQuoteText } from "../lib/quote-validation";
export type { PaymentQuote } from "../lib/quote-messages";

export function QuoteManager({inquiryId,recipient,csrf,quotes,ready,mode,onChange}:{
  inquiryId:string;recipient:QuoteRecipient;csrf:string;quotes:PaymentQuote[];ready:boolean;mode:string;onChange:()=>Promise<void>;
}) {
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [copied,setCopied]=useState("");
  const [cancel,setCancel]=useState("");
  const [createdQuote,setCreatedQuote]=useState<PaymentQuote|null>(null);
  const [draft,setDraft]=useState<{id:string;kind:QuoteMessageKind}|null>(null);
  const creating=useRef(false);
  const allQuotes=createdQuote&&!quotes.some(quote=>quote.id===createdQuote.id)?[createdQuote,...quotes]:quotes;
  const active=allQuotes.some(quote=>["open","paid","partially_refunded","disputed"].includes(quote.status));
  const draftQuote=allQuotes.find(quote=>quote.id===draft?.id);

  async function create(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(creating.current)return;
    const form=event.currentTarget;
    const data=new FormData(form);
    const textIssue=validateQuoteText(Object.fromEntries(data));
    if(textIssue){
      setError(textIssue.message);
      const field=form.elements.namedItem(textIssue.field) as HTMLInputElement|HTMLTextAreaElement|null;
      field?.setCustomValidity(textIssue.message);field?.focus();field?.reportValidity();return;
    }
    for(const field of quoteTextFields)data.set(field.name,String(data.get(field.name)).trim());
    creating.current=true;setBusy(true);setError("");
    const action=(event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement|null;
    const kind=action?.value;
    try{
      const payload={inquiryId,title:data.get("title"),providerName:data.get("providerName"),providerContact:data.get("providerContact"),itinerary:data.get("itinerary"),terms:data.get("terms"),amount:data.get("amount"),validDays:Number(data.get("validDays")),confirmed:data.get("confirmed")==="on"};
      const response=await fetch("/api/studio/quotes",{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify(payload)});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||"Could not create quote.");
      setCreatedQuote(result.quote);
      if(kind==="email"||kind==="whatsapp")setDraft({id:result.id,kind});
      form.reset();
      try{await onChange();}catch{setError("Your quote was created. Could not refresh the list; refresh the studio before making further changes.");}
    }catch(failure){setError(failure instanceof Error?failure.message:"Could not create quote.");}
    finally{creating.current=false;setBusy(false);}
  }
  async function cancelQuote(id:string){
    setBusy(true);setError("");
    try{
      const response=await fetch("/api/studio/quotes",{method:"DELETE",headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},body:JSON.stringify({id})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Could not cancel quote.");
      setCancel("");setDraft(null);if(createdQuote?.id===id)setCreatedQuote(null);await onChange();
    }catch(failure){setError(failure instanceof Error?failure.message:"Could not cancel quote.");}finally{setBusy(false);}
  }
  async function copy(quote:PaymentQuote){
    try{await navigator.clipboard.writeText(quote.payment_url);setCopied(quote.id);}
    catch{setError("Select and copy the private link below.");}
  }
  function generate(quote:PaymentQuote,kind:QuoteMessageKind){
    setError("");
    if(!quoteIsShareable(quote)){setError("This quote has expired or is no longer open. Refresh the studio and create a new quote if needed.");return;}
    setDraft({id:quote.id,kind});
  }
  return <section className="quote-manager" aria-label={`Payment quotes for ${inquiryId}`}>
    <h3><CreditCard size={18}/>Booking quotes & payments</h3>
    {allQuotes.filter(quote=>quote.refund_pending_cents>0||quote.refund_problem>0).map(quote=><p className="small-note" key={`refund-${quote.id}`}>{quote.id}: {quote.refund_pending_cents>0?`€${(quote.refund_pending_cents/100).toFixed(2)} refund processing. `:""}{quote.refund_problem>0?"A refund failed or was cancelled. ":""}Check Stripe and contact the traveller. Only succeeded refunds count as returned funds.</p>)}
    {allQuotes.map(quote=><div className="owner-quote" key={quote.id}>
      <div className="owner-quote-heading"><strong>{quote.title}</strong><span className={`payment-badge payment-badge-${quote.status}`}>{quote.status.replaceAll("_"," ")}</span></div>
      <p>{quote.id} · {new Intl.NumberFormat("en-IE",{style:"currency",currency:"EUR"}).format(quote.amount_cents/100)} · {quote.provider_name}</p>
      {quote.refunded_cents>0&&<p>Refund recorded: €{(quote.refunded_cents/100).toFixed(2)}</p>}
      {quote.status==="open"&&<>
        <label className="quote-link-label">Private traveller link<input aria-label={`Private link ${quote.id}`} readOnly value={quote.payment_url} onFocus={event=>event.target.select()}/></label>
        <div className="quote-actions">
          <button type="button" className="button button-outline" onClick={()=>void copy(quote)}><Copy size={14}/>{copied===quote.id?"Copied":"Copy quote link"}</button>
          <button type="button" className="button button-outline" disabled={busy||!ready||!quoteIsShareable(quote)} onClick={()=>generate(quote,"email")}><Mail size={14}/>Generate email</button>
          <button type="button" className="button button-outline" disabled={busy||!ready||!quoteIsShareable(quote)} onClick={()=>generate(quote,"whatsapp")}><MessageCircle size={14}/>Generate WhatsApp message</button>
          {cancel===quote.id?<><span>Disable this unpaid quote?</span><button type="button" className="button button-dark" disabled={busy} onClick={()=>void cancelQuote(quote.id)}>Yes, cancel quote</button><button type="button" className="text-link" onClick={()=>setCancel("")}>Keep quote</button></>:<button type="button" className="text-link" disabled={busy} onClick={()=>setCancel(quote.id)}>Cancel unpaid quote</button>}
        </div>
        <p className="small-note">Valid until {new Date(quote.expires_at*1000).toLocaleString("en-GB",{timeZone:"Europe/Madrid"})} Barcelona time. Share only with this traveller. Creating a quote does not send a message.</p>
        {draft?.id===quote.id&&draftQuote&&ready&&quoteIsShareable(quote)&&<QuoteMessageDraft key={`${quote.id}-${draft.kind}`} quote={draftQuote} recipient={recipient} mode={mode} kind={draft.kind} onClose={()=>setDraft(null)}/>}
      </>}
      {quote.payment_intent&&<a className="text-link" href={`https://dashboard.stripe.com/${mode==="test"?"test/":""}payments/${quote.payment_intent}`} target="_blank" rel="noreferrer">View payment / manage refund in Stripe ↗</a>}
    </div>)}
    {!active&&ready?<details className="quote-create">
      <summary>Create an agreed booking quote {mode==="test"?"(test mode)":"(live payments)"}</summary>
      <form className="quote-form" onSubmit={create} onInput={event=>{
        const field=event.target;
        if(field instanceof HTMLInputElement||field instanceof HTMLTextAreaElement)field.setCustomValidity("");
        setError("");
      }}>
        <p>This creates a full-price quote sold by TIPSTOTRIP TECHNOLOGIES S.L. Confirm the provider and written terms first. Guide payments are managed separately.</p>
        <div className="form-grid">
          <label>Booking title<input name="title" aria-label="Booking title" aria-describedby={`${inquiryId}-title-hint`} required minLength={5} maxLength={160} placeholder="Your private Barcelona day"/><small id={`${inquiryId}-title-hint`} className="quote-field-hint">5–160 characters.</small></label>
          <label>Full total in EUR<input name="amount" inputMode="decimal" pattern="[0-9]+(\.[0-9]{1,2})?" required placeholder="180.00"/></label>
          <label>Experienced tour guide’s name<input name="providerName" aria-label="Experienced tour guide’s name" aria-describedby={`${inquiryId}-providerName-hint`} required minLength={2} maxLength={160}/><small id={`${inquiryId}-providerName-hint`} className="quote-field-hint">2–160 characters.</small></label>
          <label>Provider’s business contact<input name="providerContact" aria-label="Provider’s business contact" aria-describedby={`${inquiryId}-providerContact-hint`} required minLength={5} maxLength={254} placeholder="Business email or phone"/><small id={`${inquiryId}-providerContact-hint`} className="quote-field-hint">5–254 characters. Use a business email or phone.</small></label>
          <label className="full-width">Agreed itinerary, inclusions & price breakdown<textarea name="itinerary" aria-label="Agreed itinerary, inclusions & price breakdown" aria-describedby={`${inquiryId}-itinerary-hint`} required minLength={20} maxLength={6000} rows={5} placeholder="Date, meeting point, duration, guests, language, inclusions/exclusions, total including applicable taxes and fees…"/><small id={`${inquiryId}-itinerary-hint`} className="quote-field-hint">20–6,000 characters. Include the agreed route, inclusions and full price breakdown.</small></label>
          <label className="full-width">Booking, cancellation & refund terms<textarea name="terms" aria-label="Booking, cancellation & refund terms" aria-describedby={`${inquiryId}-terms-hint`} required minLength={30} maxLength={6000} rows={5} placeholder="Full payment due now. Specify traveller/provider cancellations, rescheduling, no-shows, refund amounts/timing and support. Use your reviewed terms."/><small id={`${inquiryId}-terms-hint`} className="quote-field-hint">30–6,000 characters. Include payment, cancellation and refund terms.</small></label>
          <label>Quote valid for<select name="validDays" aria-label="Quote valid for" defaultValue="3">{[1,3,7,14].map(days=><option key={days} value={days}>{days} {days===1?"day":"days"}</option>)}</select></label>
        </div>
        <label className="consent"><input name="confirmed" type="checkbox" required/><span>I have confirmed provider availability, the total price including applicable taxes/fees, and these booking/cancellation terms. TIPSTOTRIP sells this booking and is responsible for paying the provider.</span></label>
        <p className="small-note">Generating either message also creates this private quote once, with its payment link. Review the draft, then copy and send it yourself. Nothing is sent automatically.</p>
        <div className="quote-actions">
          <button type="submit" className="button button-dark" disabled={busy}>{busy?<LoaderCircle size={16} className="spinner"/>:<Check size={16}/>}Create private quote</button>
          <button type="submit" value="email" className="button button-outline" disabled={busy}><Mail size={16}/>Generate email</button>
          <button type="submit" value="whatsapp" className="button button-outline" disabled={busy}><MessageCircle size={16}/>Generate WhatsApp message</button>
        </div>
      </form>
    </details>:!ready?<p className="small-note">Payable quotes require Stripe configuration and an open enquiry.</p>:null}
    {error&&<p role="alert" className="form-error">{error}</p>}
  </section>;
}
