// Quick on-page enquiry: pure validation and payload helpers shared by the
// form component and tests. The server (php/core.php) re-validates everything.
import { experiences } from "./experiences.ts";

export type ContactChoice = "whatsapp" | "email";
export type EnquiryValues = {
  name: string;
  contactMethod: ContactChoice;
  contact: string;
  dateFrom: string;
  dateTo: string;
  flexible: boolean;
  guests: number;
  experience: string; // "" = not sure yet
  message: string;
  consent: boolean;
  website: string; // honeypot
};
export type EnquiryField = "name" | "contact" | "dateFrom" | "dateTo" | "guests" | "experience" | "message" | "consent";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;
export const ENQUIRY_SOURCES = ["hero_dialog", "home_contact", "experience_page", "guide_page", "plan_page"] as const;
export type EnquirySource = (typeof ENQUIRY_SOURCES)[number];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function todayString(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function realDate(value: string): boolean {
  if (!DATE.test(value)) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export function phoneDigits(value: string): number {
  return value.replace(/\D/g, "").length;
}

export function emptyEnquiry(experience = ""): EnquiryValues {
  return {
    name: "", contactMethod: "whatsapp", contact: "", dateFrom: "", dateTo: "", flexible: false, guests: 2,
    experience: experiences.some(item => item.slug === experience) ? experience : "",
    message: "", consent: false, website: "",
  };
}

export function validateEnquiry(values: EnquiryValues, locale: "en" | "es", today = todayString()): EnquiryErrors {
  const t = (en: string, es: string) => locale === "es" ? es : en;
  const errors: EnquiryErrors = {};
  const name = values.name.trim();
  if (name.length < 2 || name.length > 100) errors.name = t("Please tell us your name.", "Indícanos tu nombre.");
  const contact = values.contact.trim();
  if (values.contactMethod === "email") {
    if (!contact) errors.contact = t("Add your email so we can reply.", "Añade tu correo para poder responderte.");
    else if (!EMAIL.test(contact) || contact.length > 254) errors.contact = t("That email doesn’t look right. Please check it.", "Ese correo no parece correcto. Revísalo.");
  } else {
    if (!contact) errors.contact = t("Add your WhatsApp number so we can reply.", "Añade tu número de WhatsApp para poder responderte.");
    else if (!/^[+\d\s()\-]*$/.test(contact) || phoneDigits(contact) < 7 || phoneDigits(contact) > 15 || contact.length > 32)
      errors.contact = t("Use your number with country code, e.g. +34 611 211 754.", "Usa tu número con prefijo, p. ej. +34 611 211 754.");
  }
  if (!values.flexible && !values.dateFrom) errors.dateFrom = t("Choose a date, or tick “My dates are flexible”.", "Elige una fecha o marca «Mis fechas son flexibles».");
  if (values.dateFrom && (!realDate(values.dateFrom) || values.dateFrom < today)) errors.dateFrom = t("Choose a date from today onwards.", "Elige una fecha a partir de hoy.");
  if (values.dateTo) {
    if (!values.dateFrom) errors.dateTo = t("Add the first day too.", "Añade también el primer día.");
    else if (!realDate(values.dateTo) || values.dateTo < values.dateFrom) errors.dateTo = t("The last day must be after the first.", "El último día debe ser posterior al primero.");
  }
  if (!Number.isInteger(values.guests) || values.guests < 1 || values.guests > 20) errors.guests = t("Choose 1 to 20 travellers.", "Elige de 1 a 20 viajeros.");
  if (values.experience && !experiences.some(item => item.slug === values.experience)) errors.experience = t("Choose an experience from the list.", "Elige una experiencia de la lista.");
  if (values.message.trim().length > 1500) errors.message = t("Please keep your message under 1,500 characters.", "Tu mensaje debe tener menos de 1.500 caracteres.");
  if (!values.consent) errors.consent = t("Please confirm we may use your details to reply.", "Confirma que podemos usar tus datos para responderte.");
  return errors;
}

/** Shape the existing /api/inquiries endpoint accepts. */
export function enquiryPayload(values: EnquiryValues, locale: "en" | "es", requestId: string, source: EnquirySource) {
  const contact = values.contact.trim();
  return {
    name: values.name.trim(),
    email: values.contactMethod === "email" ? contact : "",
    phone: values.contactMethod === "whatsapp" ? contact : "",
    date: values.dateFrom,
    dateTo: values.dateFrom ? values.dateTo : "",
    flexible: values.flexible,
    guests: values.guests,
    language: locale === "es" ? "Spanish" : "English",
    vehicle: "walking",
    experiences: values.experience ? [values.experience] : [],
    message: values.message.trim(),
    consent: values.consent,
    locale,
    website: values.website,
    requestId,
    source,
  };
}

/** GA4 parameters for generate_lead / form_start. Deliberately no name, email, phone or message. */
export function enquiryAnalyticsParams(values: Pick<EnquiryValues, "experience" | "guests" | "flexible" | "contactMethod">, locale: "en" | "es", source: EnquirySource) {
  const item = experiences.find(entry => entry.slug === values.experience);
  return {
    form_location: source,
    experience: item?.slug ?? "not_sure",
    experience_category: item?.category ?? "",
    group_size: values.guests,
    flexible_dates: values.flexible,
    contact_method: values.contactMethod,
    language: locale,
  };
}
