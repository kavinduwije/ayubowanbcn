"use client";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, Check, CheckCircle2, Copy, LoaderCircle, Mail, Minus, Plus, ShieldCheck, Users } from "lucide-react";
import { experiences } from "@/lib/experiences";
import { localPath, siteConfig, textFor, whatsappUrl, type Locale } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { trackMetaEvent } from "@/lib/meta-pixel";
import {
  emptyEnquiry, enquiryAnalyticsParams, enquiryPayload, todayString, validateEnquiry,
  type EnquiryErrors, type EnquiryField, type EnquirySource, type EnquiryValues,
} from "@/lib/enquiry";
import { WhatsAppIcon } from "./whatsapp-icon";

const FIELD_ORDER: EnquiryField[] = ["name", "contact", "dateFrom", "dateTo", "guests", "experience", "message", "consent"];

export function EnquiryForm({ locale, source, experience = "", heading = true }: {
  locale: Locale; source: EnquirySource; experience?: string; heading?: boolean;
}) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  const id = useId();
  const [values, setValues] = useState<EnquiryValues>(() => emptyEnquiry(experience));
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [today, setToday] = useState("");
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState<{ reference: string; method: EnquiryValues["contactMethod"]; name: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);
  const requestId = useRef("");
  const form = useRef<HTMLFormElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);

  // The minimum date is set after hydration so static HTML never carries a stale "today".
  useEffect(() => setToday(todayString()), []);
  const errors: EnquiryErrors = validateEnquiry(values, locale, today || "0000-00-00");
  const visible = (field: EnquiryField) => (submitted || touched[field]) ? errors[field] : undefined;
  const set = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => setValues(current => ({ ...current, [key]: value }));
  const blur = (field: EnquiryField) => () => setTouched(current => ({ ...current, [field]: true }));
  const fieldProps = (field: EnquiryField) => ({
    "aria-invalid": visible(field) ? true : undefined,
    "aria-describedby": visible(field) ? `${id}-${field}-error` : undefined,
  });
  const errorText = (field: EnquiryField) => visible(field)
    ? <p className="enquiry-field-error" id={`${id}-${field}-error`}>{visible(field)}</p> : null;

  function start() {
    if (started.current) return;
    started.current = true;
    trackEvent("form_start", { form_location: source, experience: values.experience || "not_sure", language: locale });
  }

  const chosen = experiences.find(item => item.slug === values.experience);
  const dates = values.dateFrom ? `${values.dateFrom}${values.dateTo && values.dateTo !== values.dateFrom ? ` → ${values.dateTo}` : ""}${values.flexible ? t(" (flexible)", " (flexibles)") : ""}` : values.flexible ? t("flexible dates", "fechas flexibles") : "";
  const chatText = [
    t("Ayubowan! I’d love help planning Barcelona.", "¡Ayubowan! Me gustaría ayuda para planear Barcelona."),
    chosen && `${t("Experience", "Experiencia")}: ${chosen[locale].title}`,
    dates && `${t("Dates", "Fechas")}: ${dates}`,
    `${t("Group", "Grupo")}: ${values.guests}`,
  ].filter(Boolean).join("\n");
  const chat = whatsappUrl(chatText);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    start();
    setSubmitted(true); setServerError("");
    const current = validateEnquiry(values, locale, today || todayString());
    const first = FIELD_ORDER.find(field => current[field]);
    if (first) {
      trackEvent("form_error", { form_location: source, error_type: "validation", error_field: first, language: locale });
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
      return;
    }
    requestId.current ||= crypto.randomUUID();
    setSending(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiryPayload(values, locale, requestId.current, source)), signal: AbortSignal.timeout(20000),
      });
      const data = await response.json().catch(() => ({})) as { reference?: string; error?: string };
      if (!response.ok || !data.reference) throw new Error(data.error || t("We couldn’t send your enquiry. Please try again, or message us on WhatsApp.", "No pudimos enviar tu consulta. Inténtalo de nuevo o escríbenos por WhatsApp."));
      trackEvent("generate_lead", enquiryAnalyticsParams(values, locale, source));
      trackMetaEvent("Lead", { category: "experience", eventId: `lead-${requestId.current}` });
      setSuccess({ reference: data.reference, method: values.contactMethod, name: values.name.trim().split(/\s+/)[0] });
      requestId.current = "";
      requestAnimationFrame(() => successHeading.current?.focus());
    } catch (failure) {
      trackEvent("form_error", { form_location: source, error_type: "server", language: locale });
      setServerError(failure instanceof Error && failure.name !== "TimeoutError" ? failure.message : t("The connection took too long. Your details are still here; please try again.", "La conexión tardó demasiado. Tus datos siguen aquí; inténtalo de nuevo."));
    } finally { setSending(false); }
  }

  if (success) {
    const followUp = whatsappUrl(t(`Ayubowan! My enquiry reference is ${success.reference}.`, `¡Ayubowan! Mi referencia de consulta es ${success.reference}.`));
    return <div className="enquiry-form enquiry-success" data-track-location={source} role="status">
      <span className="enquiry-success-icon"><CheckCircle2 size={34} aria-hidden="true"/></span>
      <span className="eyebrow">{t("AYUBOWAN. AND THANK YOU.", "AYUBOWAN. Y GRACIAS.")}</span>
      <h3 ref={successHeading} tabIndex={-1}>{t(`Thank you, ${success.name}.`, `Gracias, ${success.name}.`)} <em>{t("Your enquiry is with us.", "Ya tenemos tu consulta.")}</em></h3>
      <p>{success.method === "whatsapp"
        ? t("We usually reply on WhatsApp within 24 hours with ideas, availability and a clear quote.", "Normalmente te respondemos por WhatsApp en 24 horas con ideas, disponibilidad y un presupuesto claro.")
        : t("We usually reply by email within 24 hours with ideas, availability and a clear quote. Please check your spam folder too.", "Normalmente te respondemos por correo en 24 horas con ideas, disponibilidad y un presupuesto claro. Revisa también la carpeta de spam.")}</p>
      <div className="reference-box"><span>{t("Your enquiry reference", "Referencia de la consulta")}</span><strong>{success.reference}</strong><button type="button" aria-label={t("Copy reference", "Copiar referencia")} onClick={async () => { try { await navigator.clipboard.writeText(success.reference); setCopied(true); } catch { setCopied(false); } }}>{copied ? <Check size={18}/> : <Copy size={18}/>}</button></div>
      <p className="enquiry-reassurance"><ShieldCheck size={16} aria-hidden="true"/>{t("This is an enquiry, not a booking. No payment has been taken.", "Es una consulta, no una reserva. No se ha realizado ningún cobro.")}</p>
      <div className="enquiry-actions">
        {followUp && <a className="button button-whatsapp" href={followUp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18}/>{t("Continue on WhatsApp", "Seguir por WhatsApp")}</a>}
        <a className="button button-outline" href={localPath("/experiences", locale)}>{t("Keep exploring", "Sigue explorando")}<ArrowRight size={17}/></a>
      </div>
    </div>;
  }

  const contactIsEmail = values.contactMethod === "email";
  return <form ref={form} className="enquiry-form" data-track-location={source} noValidate onSubmit={submit} onFocusCapture={start} aria-labelledby={heading ? `${id}-title` : undefined} aria-label={heading ? undefined : t("Travel enquiry", "Consulta de viaje")}>
    {heading && <div className="enquiry-heading">
      <span className="eyebrow">{t("A QUICK HELLO", "UN SALUDO RÁPIDO")}</span>
      <h3 id={`${id}-title`}>{chosen ? t("Ask about this trip.", "Pregunta por este viaje.") : t("Tell us about your trip.", "Cuéntanos tu viaje.")}</h3>
      <p>{t("Four quick details. A real person replies, usually within 24 hours.", "Cuatro datos rápidos. Te responde una persona real, normalmente en 24 horas.")}</p>
    </div>}

    <div className="enquiry-grid">
      <label className="enquiry-field" htmlFor={`${id}-name`}>
        <span>{t("Your name", "Tu nombre")}</span>
        <input id={`${id}-name`} data-field="name" name="name" value={values.name} onChange={event => set("name", event.target.value)} onBlur={blur("name")} autoComplete="name" maxLength={100} placeholder={t("e.g. Nimali Perera", "p. ej. Lucía García")} {...fieldProps("name")}/>
        {errorText("name")}
      </label>

      <div className="enquiry-field">
        <span id={`${id}-contact-label`}>{t("How should we reply?", "¿Cómo te respondemos?")}</span>
        <div className="enquiry-toggle" role="radiogroup" aria-labelledby={`${id}-contact-label`}>
          {(["whatsapp", "email"] as const).map(method => <button key={method} type="button" role="radio" aria-checked={values.contactMethod === method} className={values.contactMethod === method ? "active" : ""}
            onClick={() => { setValues(current => ({ ...current, contactMethod: method, contact: "" })); setTouched(current => ({ ...current, contact: false })); }}>
            {method === "whatsapp" ? <><WhatsAppIcon size={15}/>WhatsApp</> : <><Mail size={15} aria-hidden="true"/>{t("Email", "Correo")}</>}
          </button>)}
        </div>
        <input data-field="contact" aria-labelledby={`${id}-contact-label`} name={contactIsEmail ? "email" : "phone"} type={contactIsEmail ? "email" : "tel"} inputMode={contactIsEmail ? "email" : "tel"} autoComplete={contactIsEmail ? "email" : "tel"}
          value={values.contact} onChange={event => set("contact", event.target.value)} onBlur={blur("contact")} maxLength={contactIsEmail ? 254 : 32}
          placeholder={contactIsEmail ? "you@example.com" : "+94 77 123 4567"} {...fieldProps("contact")}/>
        {errorText("contact")}
      </div>

      <fieldset className="enquiry-field enquiry-dates">
        <legend><CalendarDays size={14} aria-hidden="true"/>{t("When are you visiting?", "¿Cuándo nos visitas?")}</legend>
        <div className="enquiry-date-pair">
          <label htmlFor={`${id}-from`}><small>{t("First day", "Primer día")}</small>
            <input id={`${id}-from`} data-field="dateFrom" type="date" min={today || undefined} value={values.dateFrom} onChange={event => set("dateFrom", event.target.value)} onBlur={blur("dateFrom")} {...fieldProps("dateFrom")}/></label>
          <label htmlFor={`${id}-to`}><small>{t("Last day", "Último día")} <span className="optional">{t("Optional", "Opcional")}</span></small>
            <input id={`${id}-to`} data-field="dateTo" type="date" min={values.dateFrom || today || undefined} value={values.dateTo} onChange={event => set("dateTo", event.target.value)} onBlur={blur("dateTo")} {...fieldProps("dateTo")}/></label>
        </div>
        <label className="enquiry-check"><input type="checkbox" checked={values.flexible} onChange={event => set("flexible", event.target.checked)}/><span>{t("My dates are flexible", "Mis fechas son flexibles")}</span></label>
        {errorText("dateFrom")}{errorText("dateTo")}
      </fieldset>

      <div className="enquiry-field">
        <span id={`${id}-guests-label`}><Users size={14} aria-hidden="true"/>{t("Group size", "Tamaño del grupo")}</span>
        <div className="enquiry-stepper" role="group" aria-labelledby={`${id}-guests-label`}>
          <button type="button" data-field="guests" aria-label={t("One fewer traveller", "Un viajero menos")} disabled={values.guests <= 1} onClick={() => set("guests", Math.max(1, values.guests - 1))}><Minus size={16}/></button>
          <output aria-live="polite">{values.guests} {t(values.guests === 1 ? "traveller" : "travellers", values.guests === 1 ? "viajero" : "viajeros")}</output>
          <button type="button" aria-label={t("One more traveller", "Un viajero más")} disabled={values.guests >= 20} onClick={() => set("guests", Math.min(20, values.guests + 1))}><Plus size={16}/></button>
        </div>
        {errorText("guests")}
      </div>

      <label className="enquiry-field enquiry-wide" htmlFor={`${id}-experience`}>
        <span>{t("Which experience or package?", "¿Qué experiencia o paquete?")} <span className="optional">{t("Optional", "Opcional")}</span></span>
        <select id={`${id}-experience`} data-field="experience" value={values.experience} onChange={event => set("experience", event.target.value)}>
          <option value="">{t("Not sure yet · help me choose", "Aún no lo sé · ayúdame a elegir")}</option>
          {experiences.map(item => <option key={item.slug} value={item.slug}>{item[locale].title}</option>)}
        </select>
      </label>

      <label className="enquiry-field enquiry-wide" htmlFor={`${id}-message`}>
        <span>{t("Anything else?", "¿Algo más?")} <span className="optional">{t("Optional", "Opcional")}</span></span>
        <textarea id={`${id}-message`} data-field="message" rows={3} maxLength={1500} value={values.message} onChange={event => set("message", event.target.value)} onBlur={blur("message")} placeholder={t("Interests, hotel area, children’s ages, food preferences… Please don’t include medical details.", "Intereses, zona del hotel, edades de los niños, comidas… No incluyas datos médicos.")} {...fieldProps("message")}/>
        {errorText("message")}
      </label>
    </div>

    <div className="honeypot" aria-hidden="true"><label htmlFor={`${id}-website`}>Website</label><input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={event => set("website", event.target.value)}/></div>

    <label className="enquiry-check enquiry-consent">
      <input type="checkbox" data-field="consent" checked={values.consent} onChange={event => set("consent", event.target.checked)} {...fieldProps("consent")}/>
      <span>{t("I agree my details are used only to reply to this enquiry, as explained in the", "Acepto que mis datos se usen solo para responder a esta consulta, según la")} <a href={localPath("/privacy", locale)} target="_blank" rel="noopener noreferrer">{t("privacy notice", "política de privacidad")}</a>. {t("No marketing.", "Sin publicidad.")}</span>
    </label>
    {errorText("consent")}

    {serverError && <p className="form-error" role="alert">{serverError}</p>}

    <div className="enquiry-actions">
      <button className="button button-dark enquiry-submit" type="submit" disabled={sending}>
        {sending ? <LoaderCircle className="spinner" size={18}/> : null}
        {sending ? t("Sending…", "Enviando…") : t("Send enquiry", "Enviar consulta")}
        {!sending && <ArrowRight size={18}/>}
      </button>
      {chat && <a className="button button-whatsapp" href={chat} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18}/>{t("WhatsApp us", "Escríbenos por WhatsApp")}</a>}
    </div>
    <p className="enquiry-reassurance"><ShieldCheck size={16} aria-hidden="true"/>{t("We usually reply within 24 hours. No payment, no commitment.", "Normalmente respondemos en 24 horas. Sin pago ni compromiso.")}</p>
    <p className="enquiry-fallback">{t("Prefer email?", "¿Prefieres el correo?")} <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></p>
  </form>;
}
