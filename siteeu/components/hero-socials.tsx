"use client";

import { useId, useRef, useState } from "react";
import { Mail, X } from "lucide-react";
import { siteConfig, textFor, type Locale } from "@/lib/site-config";
import { EnquiryForm } from "./enquiry-form";

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.5a25 25 0 0 0-2.8-.2c-2.8 0-4.7 1.7-4.7 4.8v2.4H7V13h3.2v9H14Z"/></svg>;
}

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
}

function TikTokIcon() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M16.6 2c.4 2.4 1.7 3.9 4 4.1v3.3a8 8 0 0 1-4-1.2v7.1a6.7 6.7 0 1 1-5.8-6.6v3.4a3.3 3.3 0 1 0 2.4 3.2V2h3.4Z"/></svg>;
}

export function HeroSocials({ locale }: { locale: Locale }) {
  const t = (en: string, es: string) => textFor(locale, en, es);
  const dialog = useRef<HTMLDialogElement>(null);
  const [tikTokOpen, setTikTokOpen] = useState(false);
  const id = useId();
  return <>
    <aside className="hero-socials" aria-label={t("Connect with Ayubowan Barcelona", "Conecta con Ayubowan Barcelona")}>
      <span className="hero-socials-label">{t("A LITTLE CLOSER", "UN POCO MÁS CERCA")}</span>
      <div className="hero-social-buttons">
        <a className="hero-social-button" href={siteConfig.socialProfiles.facebook} target="_blank" rel="noopener noreferrer" aria-label={t("Ayubowan Barcelona on Facebook (opens in a new tab)", "Ayubowan Barcelona en Facebook (abre en otra pestaña)")}><FacebookIcon/><span className="hero-social-tooltip">Facebook</span></a>
        <a className="hero-social-button" href={siteConfig.socialProfiles.instagram} target="_blank" rel="noopener noreferrer" aria-label={t("Ayubowan Barcelona on Instagram (opens in a new tab)", "Ayubowan Barcelona en Instagram (abre en otra pestaña)")}><InstagramIcon/><span className="hero-social-tooltip">Instagram</span></a>
        <div className="hero-tiktok"><button type="button" className="hero-social-button" aria-label={t("TikTok · coming soon", "TikTok · próximamente")} aria-expanded={tikTokOpen} aria-controls={id + "-tiktok"} onClick={() => setTikTokOpen(!tikTokOpen)}><TikTokIcon/><span className="hero-social-tooltip">TikTok</span></button>{tikTokOpen && <p className="hero-tiktok-notice" id={id + "-tiktok"} role="status">{t("TikTok is coming soon. Follow our Barcelona moments on Instagram and Facebook for now.", "TikTok llegará pronto. Mientras tanto, síguenos en Instagram y Facebook para descubrir nuestros momentos en Barcelona.")}</p>}</div>
        <button type="button" className="hero-social-button" aria-label={t("Send Ayubowan Barcelona an enquiry", "Envía una consulta a Ayubowan Barcelona")} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Mail size={21} aria-hidden="true"/><span className="hero-social-tooltip">{t("Enquire", "Consulta")}</span></button>
      </div>
    </aside>
    <dialog className="hero-email-dialog" ref={dialog} aria-labelledby={id + "-email-title"} aria-describedby={id + "-email-description"}>
      <button className="hero-email-close" type="button" aria-label={t("Close enquiry panel", "Cerrar panel de consulta")} onClick={() => dialog.current?.close()}><X size={21}/></button>
      <span className="eyebrow">{t("LET’S MAKE A CONNECTION", "CONECTEMOS")}</span>
      <h2 id={id + "-email-title"}>{t("A hello starts here.", "Todo empieza con un hola.")}</h2>
      <p id={id + "-email-description"}>{t("Tell us about the Barcelona you’re dreaming of. A real person usually replies within 24 hours.", "Cuéntanos cómo es la Barcelona que sueñas descubrir. Una persona real suele responder en 24 horas.")}</p>
      <EnquiryForm locale={locale} source="hero_dialog" heading={false}/>
    </dialog>
  </>;
}
