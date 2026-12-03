import { ArrowUpRight, CarFront, MapPin, TrainFront } from "lucide-react";
import type { Experience } from "@/lib/experiences";
import { transportGuides, transportReviewedAt, type TransportGuide } from "@/lib/transport-guides";
import { textFor, whatsappUrl, type Locale } from "@/lib/site-config";
import { WhatsAppIcon } from "./whatsapp-icon";

export function ExperienceTransport({ experience, locale }: { experience: Experience; locale: Locale }) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  const guide: TransportGuide = transportGuides[experience.transport];
  const reviewedAt = guide.reviewedAt ?? transportReviewedAt;
  const title = experience[locale].title;
  const message = t(
    `Ayubowan! I’d like a private transport quote for “${title}”.\n\nTravel date & pickup time: \nTravellers (adults / children): \nPickup location: \nDestination / preferred route: \nOne-way or return: \nLuggage / child seats: \n\nPlease confirm the vehicle, availability and total group price, including any waiting time and return journey.`,
    `¡Ayubowan! Me gustaría un presupuesto de transporte privado para «${title}».\n\nFecha y hora de recogida: \nViajeros (adultos / niños): \nLugar de recogida: \nDestino / ruta deseada: \nSolo ida o ida y vuelta: \nEquipaje / sillas infantiles: \n\nPor favor, confirma vehículo, disponibilidad y precio total del grupo, con esperas y regreso si corresponde.`,
  );
  const href = whatsappUrl(message);
  const reviewedDate = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${reviewedAt}T00:00:00Z`));

  return <section className="transport-guide" aria-label={t("Transport costs & private ride quotes", "Costes de transporte y presupuestos privados")}>
    <div className="transport-guide-heading"><span className="transport-guide-icon" aria-hidden="true"><MapPin size={21}/></span><div><span className="eyebrow">{t("THE JOURNEY IS PART OF THE DAY", "EL CAMINO TAMBIÉN ES PARTE DEL DÍA")}</span><h4>{t("Your way there.", "Tu manera de llegar.")}</h4></div></div>
    <div className="public-transport-heading"><TrainFront size={17} aria-hidden="true"/><h5>{t("Go public. Keep it flexible.", "En transporte público, a tu ritmo.")}</h5></div>
    <ul className="transport-options">{guide.options.map(option => <li className={`transport-option${option.recommended ? " transport-option-recommended" : ""}`} key={option.title.en}>
      <div className="transport-option-heading"><h6>{option.title[locale]}</h6>{option.recommended && <span className="transport-recommended-chip">{t("Recommanded", "Recomendado")}</span>}</div><strong className="transport-fare">{option.fare[locale]}</strong><span className="transport-unit">{option.unit[locale]}</span>
      <p>{option.description[locale]}</p><a href={option.url} target="_blank" rel="noopener noreferrer" aria-label={`${t("Official fares & routes", "Tarifas y rutas oficiales")} · ${option.title[locale]} · ${t("opens in a new tab", "abre en otra pestaña")}`}>{t("Official fares & routes", "Tarifas y rutas oficiales")}<ArrowUpRight size={15} aria-hidden="true"/></a>
    </li>)}</ul>
    <p className="transport-route-note">{guide.note[locale]}</p>
    <div className="private-transport-card">
      <div className="private-transport-top"><span className="private-transport-icon" aria-hidden="true"><CarFront size={25}/></span><span>{t("PRIVATE TRANSPORT", "TRANSPORTE PRIVADO")}</span><span className="private-transport-price">{t("Request a quote", "Solicita presupuesto")}</span></div>
      <h5>{t("Your people. Your ride.", "Tu grupo. Tu traslado.")}</h5>
      <p>{t("A hotel pickup, a beach escape or a whole day together. Tell us where you’re going; we’ll reply personally with a transport quote for your group.", "Recogida en el hotel, una escapada a la playa o todo un día juntos. Cuéntanos adónde vas y te responderemos personalmente con un presupuesto para tu grupo.")}</p>
      <div className="private-transport-prompts"><span>{t("Your date", "Tu fecha")}</span><span>{t("Your group", "Tu grupo")}</span><span>{t("Your pickup", "Tu recogida")}</span></div>
      {href && <a className="button transport-whatsapp-cta" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${t("Get my private transport quote on WhatsApp", "Solicitar mi presupuesto de transporte por WhatsApp")} · ${title} · ${t("opens in a new tab", "abre en otra pestaña")}`}><WhatsAppIcon size={22}/><span>{t("Get my ride quote", "Pedir mi presupuesto")}</span><ArrowUpRight size={19} aria-hidden="true"/></a>}
      <p className="private-transport-reassurance">{t("Opens WhatsApp with this experience already in your message. Add your details and send when ready. No payment or booking at this step.", "Abre WhatsApp con esta experiencia en tu mensaje. Completa tus datos y envíalo cuando quieras. Sin pago ni reserva en este paso.")}</p>
      <p className="private-transport-terms">{t("Price depends on route, vehicle, travellers, luggage and waiting time. Availability, provider and full inclusions are confirmed before booking.", "El precio depende de ruta, vehículo, viajeros, equipaje y esperas. Confirmamos disponibilidad, proveedor y servicios antes de reservar.")}</p>
    </div>
    <p className="transport-reviewed">{t("Public fares checked", "Tarifas públicas revisadas")} <time dateTime={reviewedAt}>{reviewedDate}</time>{" · "}{t("EUR. Reference fares, not an all-inclusive trip total. Recheck current fares, tickets and service notices before travel.", "EUR. Tarifas orientativas, no un total del viaje. Comprueba precios, billetes y avisos de servicio antes de viajar.")}</p>
  </section>;
}
