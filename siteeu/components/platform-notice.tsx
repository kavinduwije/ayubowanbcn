import { ArrowUpRight, HeartHandshake } from "lucide-react";
import { localPath, textFor, type Locale } from "@/lib/site-config";

export function PlatformNotice({ locale }: { locale: Locale }) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  return <section className="container platform-notice" aria-label={t("How booking works", "Cómo funciona la reserva")}>
    <HeartHandshake size={27} aria-hidden="true"/>
    <div><h2>{t("Personalised tours. Dedicated guides.", "Visitas personalizadas. Guías dedicados a ti.")}</h2>
      <p>{t("Ayubowan Barcelona provides personalised tours with guides selected and arranged by our team. We coordinate your itinerary and guide, with personal support from your first enquiry through to your tour. Ayubowan Barcelona manages your booking and payment.", "Ayubowan Barcelona ofrece visitas personalizadas con guías seleccionados y asignados por nuestro equipo. Coordinamos tu itinerario y tu guía, con atención personal desde la primera consulta hasta la visita. Ayubowan Barcelona gestiona tu reserva y el pago.")}</p>
      <p>{t("Before you pay, we confirm your guide, itinerary, total price and payment and cancellation terms in writing. Sending an enquiry is free and does not confirm a booking.", "Antes de pagar, confirmamos por escrito tu guía, el itinerario, el precio total y las condiciones de pago y cancelación. Enviar una solicitud es gratuito y no confirma una reserva.")}</p>
    </div>
    <a className="text-link" href={localPath("/booking-terms", locale)}>{t("How booking works", "Cómo reservar")}<ArrowUpRight size={17}/></a>
  </section>;
}
