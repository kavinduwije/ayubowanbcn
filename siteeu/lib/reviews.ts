// Shared by the public form, Studio and tests. The server (php/reviews.php) validates everything again.
export type PublicReview = { id: string; firstName: string; lastName: string; review: string; hasPhoto: boolean; createdAt: string };
export type ManagedReview = PublicReview & { email: string; phone: string; status: "pending" | "published" | "hidden"; locale: string };
export type ReviewValues = { firstName: string; lastName: string; email: string; phone: string; review: string; consent: boolean; website: string };
export type ReviewField = "firstName" | "lastName" | "email" | "phone" | "review" | "consent";
export const reviewFields: ReviewField[] = ["firstName", "lastName", "email", "phone", "review", "consent"];
export const REVIEW_MIN = 10;
export const REVIEW_MAX = 1500;
export const emptyReview: ReviewValues = { firstName: "", lastName: "", email: "", phone: "", review: "", consent: false, website: "" };

/** First visible letter of each name. Segmenting keeps Sinhala and Tamil letters with their vowel signs. */
export function reviewInitials(firstName: string, lastName: string): string {
  const first = (name: string) => {
    const text = name.trim();
    if (!text) return "";
    if (typeof Intl !== "undefined" && "Segmenter" in Intl) return [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)][0].segment;
    return Array.from(text)[0];
  };
  return `${first(firstName)}${first(lastName)}`.toLocaleUpperCase();
}

export function validateReview(values: ReviewValues, locale: "en" | "es"): Partial<Record<ReviewField, string>> {
  const t = (en: string, es: string) => locale === "es" ? es : en;
  const errors: Partial<Record<ReviewField, string>> = {};
  const badName = (name: string) => !name.trim() || name.trim().length > 60 || /[<>\p{Cc}]|https?:/u.test(name);
  if (badName(values.firstName)) errors.firstName = t("Add your first name.", "Añade tu nombre.");
  if (badName(values.lastName)) errors.lastName = t("Add your last name.", "Añade tu apellido.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()) || values.email.trim().length > 254) errors.email = t("Add a valid email address.", "Añade un correo válido.");
  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "").length;
  if (!/^[+\d\s()\-]+$/.test(phone) || phone.length > 32 || digits < 7 || digits > 15) errors.phone = t("Add your number with country code, e.g. +34 611 211 754.", "Añade tu número con prefijo, p. ej. +34 611 211 754.");
  const length = values.review.trim().length;
  if (length < REVIEW_MIN) errors.review = t("Write a sentence or two about your experience.", "Escribe una o dos frases sobre tu experiencia.");
  else if (length > REVIEW_MAX) errors.review = t("Please keep your review under 1,500 characters.", "Tu reseña debe tener menos de 1.500 caracteres.");
  if (!values.consent) errors.consent = t("Please confirm we may publish your review.", "Confirma que podemos publicar tu reseña.");
  return errors;
}
