import { type Locale, textFor, whatsappUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "./whatsapp-icon";

export function FloatingWhatsApp({ locale }: { locale: Locale }) {
  const href = whatsappUrl(textFor(
    locale,
    "Ayubowan! I would love to plan a trip to Barcelona.",
    "¡Ayubowan! Me encantaría planear un viaje a Barcelona.",
  ));

  if (!href) return null;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={textFor(locale, "Chat on WhatsApp (opens in a new tab)", "Chatea por WhatsApp (se abre en una pestaña nueva)")}
      aria-describedby="whatsapp-tooltip"
    >
      <span className="whatsapp-tooltip" id="whatsapp-tooltip" role="tooltip" aria-label="WhatsApp">
        <span className="whatsapp-tooltip-dot" aria-hidden="true" />
        <span className="whatsapp-tooltip-copy">
          <strong>WhatsApp</strong>
          <span>{textFor(locale, "Let’s chat", "Hablemos")}</span>
        </span>
      </span>
      <span className="whatsapp-float-button">
        <WhatsAppIcon className="whatsapp-float-icon" size={30}/>
      </span>
    </a>
  );
}
