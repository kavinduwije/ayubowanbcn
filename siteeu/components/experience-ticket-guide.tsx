import { ArrowUpRight, Ticket } from "lucide-react";
import type { ExperienceTicketGuide } from "@/lib/experiences";
import { textFor, type Locale } from "@/lib/site-config";

export function ExperienceTickets({ guide, locale }: { guide: ExperienceTicketGuide; locale: Locale }) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  const reviewedDate = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${guide.reviewedAt}T00:00:00Z`));
  const currency = new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-IE", {
    style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2,
  });

  return <section className="ticket-guide" aria-label={t("Official attraction ticket guide", "Guía de entradas oficiales")}>
    <div className="ticket-guide-heading">
      <span className="ticket-guide-icon" aria-hidden="true"><Ticket size={21}/></span>
      <div><span className="eyebrow">{t("A LITTLE HELP WITH YOUR BUDGET", "UNA AYUDA PARA TU PRESUPUESTO")}</span><h4>{t("Your ticket guide.", "Tu guía de entradas.")}</h4></div>
    </div>
    <p className="ticket-guide-intro">{t("Plan these admissions separately from your private host. Follow each official link to choose your visit and check the final price.", "Presupuesta estas entradas aparte del anfitrión privado. Sigue los enlaces oficiales para elegir tu visita y comprobar el precio final.")}</p>
    <ul className={`ticket-options${guide.options.length === 3 ? " ticket-options-three" : ""}`}>
      {guide.options.map(option => <li className="ticket-option" key={option.title.en}>
        <div className="ticket-option-top"><h5>{option.title[locale]}</h5><div className="ticket-price"><span>{option.priceType === "from" ? t("From", "Desde") : option.priceType === "online" ? t("Online", "Online") : option.priceType === "variable" ? t("Live price", "Precio actual") : t("Admission", "Entrada")}</span><strong>{option.priceType === "free" ? t("Free", "Gratis") : option.price === null ? t("Varies", "Variable") : currency.format(option.price)}</strong></div></div>
        <p>{option.description[locale]}</p>
        <a href={option.url} target="_blank" rel="noopener noreferrer" aria-label={`${option.priceType === "free" ? t("Official details", "Información oficial") : t("Official tickets", "Entradas oficiales")} · ${option.title[locale]} · ${t("opens in a new tab", "abre en otra pestaña")}`}>{option.priceType === "free" ? t("Official details", "Información oficial") : t("Official tickets", "Entradas oficiales")}<ArrowUpRight size={15} aria-hidden="true"/></a>
      </li>)}
    </ul>
    {guide.note && <p className="ticket-guide-note">{guide.note[locale]}</p>}
    <p className="ticket-guide-reviewed">{t("Checked", "Revisado")}{" "}<time dateTime={guide.reviewedAt}>{reviewedDate}</time>{" · "}{t("EUR per person. Prices, age discounts and availability may change; confirm any booking fees at the official checkout. Tickets are separate unless your written quote includes them.", "EUR por persona. Los precios, descuentos por edad y disponibilidad pueden cambiar; confirma los gastos de gestión en el pago oficial. Entradas aparte salvo inclusión en el presupuesto escrito.")}</p>
  </section>;
}
