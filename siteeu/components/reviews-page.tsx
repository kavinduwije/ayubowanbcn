"use client";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, Camera, CheckCircle2, LoaderCircle, LockKeyhole, Trash2 } from "lucide-react";
import { Fireworks } from "./fireworks";
import { ReviewAvatar } from "./review-avatar";
import { emptyReview, REVIEW_MAX, reviewFields, validateReview, type PublicReview, type ReviewField, type ReviewValues } from "@/lib/reviews";
import { localPath, textFor, type Locale } from "@/lib/site-config";

/** Crop to a small square JPEG in the browser: quick to upload, and it drops location data stored in the photo. */
async function squarePhoto(file: File): Promise<string> {
  const source = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
  const image = new Image();
  image.src = source;
  await image.decode();
  const side = Math.min(image.naturalWidth, image.naturalHeight);
  if (!side) throw new Error("Empty image");
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 320;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("No canvas");
  context.fillStyle = "#fff"; context.fillRect(0, 0, 320, 320);
  context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, 320, 320);
  return canvas.toDataURL("image/jpeg", 0.85);
}

export function ReviewsSection({ locale }: { locale: Locale }) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  const [reviews, setReviews] = useState<PublicReview[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    void fetch("/api/reviews").then(async response => {
      if (!response.ok) throw new Error();
      setReviews((await response.json() as { reviews: PublicReview[] }).reviews);
    }).catch(() => setFailed(true));
  }, []);
  const date = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { month: "long", year: "numeric" });
  return <div className="container reviews-layout">
    <section aria-labelledby="reviews-list-title" className="reviews-list-section">
      <h2 id="reviews-list-title">{t("What travellers say", "Lo que cuentan los viajeros")}</h2>
      {failed ? <p className="reviews-note" role="alert">{t("We couldn’t load the reviews. Please refresh the page.", "No pudimos cargar las reseñas. Actualiza la página.")}</p>
        : reviews === null ? <p className="reviews-note" role="status"><LoaderCircle className="spinner" size={18} aria-hidden="true"/>{t("Loading reviews…", "Cargando reseñas…")}</p>
        : reviews.length === 0 ? <div className="reviews-empty"><h3>{t("The first page is yours.", "La primera página es tuya.")}</h3><p>{t("No reviews yet. If you have travelled with us, tell the next guest what it was like.", "Todavía no hay reseñas. Si has viajado con nosotros, cuéntaselo a quien venga después.")}</p></div>
        : <ul className="reviews-list">{reviews.map(item => <li key={item.id}>
          <p>{item.review}</p>
          <div className="review-author"><ReviewAvatar firstName={item.firstName} lastName={item.lastName} src={item.hasPhoto ? `/api/reviews/photo?id=${item.id}` : undefined}/><div><strong>{item.firstName} {item.lastName}</strong><time dateTime={item.createdAt.slice(0, 10)}>{date.format(new Date(item.createdAt))}</time></div></div>
        </li>)}</ul>}
    </section>
    <ReviewForm locale={locale}/>
  </div>;
}

function ReviewForm({ locale }: { locale: Locale }) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  const id = useId();
  const [values, setValues] = useState<ReviewValues>(emptyReview);
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<ReviewField, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const requestId = useRef("");
  const form = useRef<HTMLFormElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const errors = validateReview(values, locale);
  const shown = (field: ReviewField) => submitted || touched[field] ? errors[field] : undefined;
  const props = (field: ReviewField) => ({
    id: `${id}-${field}`, "data-field": field, onBlur: () => setTouched(current => ({ ...current, [field]: true })),
    "aria-invalid": shown(field) ? true : undefined, "aria-describedby": shown(field) ? `${id}-${field}-error` : undefined,
  });
  const message = (field: ReviewField) => shown(field) ? <p className="enquiry-field-error" id={`${id}-${field}-error`}>{shown(field)}</p> : null;
  const input = (field: "firstName" | "lastName" | "email" | "phone", label: string, type: string, autoComplete: string, maxLength: number) =>
    <label className="enquiry-field" htmlFor={`${id}-${field}`}><span>{label}</span><input {...props(field)} type={type} name={field} autoComplete={autoComplete} maxLength={maxLength} required value={values[field]} onChange={event => { const { value } = event.target; setValues(current => ({ ...current, [field]: value })); }}/>{message(field)}</label>;

  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setPhotoError("");
    try { setPhoto(await squarePhoto(file)); }
    catch { setPhotoError(t("We couldn’t open that picture. Please try a JPG or PNG.", "No pudimos abrir esa imagen. Prueba con JPG o PNG.")); }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSubmitted(true); setError("");
    const first = reviewFields.find(field => errors[field]);
    if (first) { requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()); return; }
    requestId.current ||= crypto.randomUUID();
    setSending(true);
    try {
      const response = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, photo: photo.split(",")[1] ?? "", locale, requestId: requestId.current }), signal: AbortSignal.timeout(30000) });
      const data = await response.json().catch(() => ({})) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) throw new Error(data.error || t("We couldn’t send your review. Please try again.", "No pudimos enviar tu reseña. Inténtalo de nuevo."));
      setDone(true);
      requestAnimationFrame(() => doneHeading.current?.focus());
    } catch (failure) {
      const network = failure instanceof TypeError || (failure instanceof Error && failure.name === "TimeoutError");
      setError(network || !(failure instanceof Error) ? t("The connection failed. Your review is still here, so please try again.", "Falló la conexión. Tu reseña sigue aquí; inténtalo de nuevo.") : failure.message);
    } finally { setSending(false); }
  }

  if (done) return <div className="enquiry-form enquiry-success" id="write-a-review" role="status"><Fireworks/><span className="enquiry-success-icon"><CheckCircle2 size={34} aria-hidden="true"/></span><h3 ref={doneHeading} tabIndex={-1}>{t(`Thank you, ${values.firstName.trim()}.`, `Gracias, ${values.firstName.trim()}.`)}</h3><p>{t("Your review was sent successfully. It will appear on this page once our team has checked it.", "Tu reseña se ha enviado correctamente. Aparecerá en esta página cuando nuestro equipo la revise.")}</p></div>;
  return <form ref={form} id="write-a-review" className="enquiry-form review-form" noValidate onSubmit={submit} aria-labelledby={`${id}-title`}>
    <div className="enquiry-heading"><h2 id={`${id}-title`}>{t("Write a review", "Escribe una reseña")}</h2></div>
    <div className="review-photo">
      <ReviewAvatar firstName={values.firstName} lastName={values.lastName} src={photo || undefined}/>
      <div><strong>{t("Profile picture (optional)", "Foto de perfil (opcional)")}</strong><p>{t("Without one, we show your initials.", "Si no la añades, mostramos tus iniciales.")}</p>
        <input ref={picker} type="file" accept="image/*" hidden onChange={choosePhoto} aria-label={t("Profile picture", "Foto de perfil")}/>
        <div className="review-photo-actions"><button type="button" onClick={() => picker.current?.click()}><Camera size={16} aria-hidden="true"/>{photo ? t("Change picture", "Cambiar foto") : t("Upload a picture", "Subir una foto")}</button>{photo && <button type="button" onClick={() => setPhoto("")}><Trash2 size={16} aria-hidden="true"/>{t("Remove", "Quitar")}</button>}</div>
        {photoError && <p className="enquiry-field-error" role="alert">{photoError}</p>}</div>
    </div>
    <div className="enquiry-grid">
      {input("firstName", t("First name", "Nombre"), "text", "given-name", 60)}
      {input("lastName", t("Last name", "Apellido"), "text", "family-name", 60)}
      {input("email", t("Email address", "Correo electrónico"), "email", "email", 254)}
      {input("phone", t("Telephone number", "Teléfono"), "tel", "tel", 32)}
      <p className="review-private enquiry-wide"><LockKeyhole size={15} aria-hidden="true"/>{t("Your email and telephone number are never shown on the website.", "Tu correo y tu teléfono nunca se muestran en la web.")}</p>
      <label className="enquiry-field enquiry-wide" htmlFor={`${id}-review`}><span>{t("Your review", "Tu reseña")}</span><textarea {...props("review")} name="review" rows={5} maxLength={REVIEW_MAX} required value={values.review} onChange={event => { const { value } = event.target; setValues(current => ({ ...current, review: value })); }}/>{message("review")}</label>
    </div>
    <label className="enquiry-check enquiry-consent"><input type="checkbox" {...props("consent")} checked={values.consent} onChange={event => { const { checked } = event.target; setValues(current => ({ ...current, consent: checked })); }}/><span>{t("You may publish my name, picture and review on this website. I have read the ", "Podéis publicar mi nombre, foto y reseña en esta web. He leído el ")}<a href={localPath("/privacy", locale)}>{t("privacy notice", "aviso de privacidad")}</a>.</span></label>
    {message("consent")}
    <div className="review-trap" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={event => { const { value } = event.target; setValues(current => ({ ...current, website: value })); }}/></label></div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="enquiry-actions"><button className="button button-dark" disabled={sending}>{sending ? <><LoaderCircle className="spinner" size={18} aria-hidden="true"/>{t("Sending…", "Enviando…")}</> : <>{t("Send review", "Enviar reseña")}<ArrowRight size={18} aria-hidden="true"/></>}</button></div>
  </form>;
}
