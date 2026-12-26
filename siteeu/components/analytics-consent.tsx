"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { localPath, type Locale, siteConfig, textFor } from "@/lib/site-config";
import {
  ANALYTICS_CONSENT_KEY, disableAnalytics, enableAnalytics, readAnalyticsConsent,
  refreshAnalyticsConsent, saveAnalyticsConsent, validMeasurementId,
  contactEventName, contactLinkMethod, linkLocation, trackEvent,
} from "@/lib/analytics";
import {
  MARKETING_CONSENT_KEY, disableMetaPixel, enableMetaPixel, readMarketingConsent,
  refreshMarketingConsent, saveMarketingConsent, trackMetaEvent, validPixelId,
} from "@/lib/meta-pixel";

export function AnalyticsConsent({ locale }: { locale: Locale }) {
  const analyticsConfigured = validMeasurementId(siteConfig.googleAnalyticsMeasurementId);
  const marketingConfigured = validPixelId(siteConfig.metaPixelId);
  const configured = analyticsConfigured || marketingConfigured;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [hasChoice, setHasChoice] = useState(false);
  const t = (en: string, es: string) => textFor(locale, en, es);

  useEffect(() => {
    if (!configured) return;
    const saved = readAnalyticsConsent(), ads = readMarketingConsent();
    setAnalytics(saved?.analytics ?? false); setMarketing(ads?.marketing ?? false);
    setHasChoice(Boolean(saved || ads));
    setOpen((analyticsConfigured && saved === null) || (marketingConfigured && ads === null));
    if (saved?.analytics) enableAnalytics(); else disableAnalytics();
    // Let planner effects consume their URL defaults before Meta sanitises it.
    const timer = window.setTimeout(() => { if (ads?.marketing) enableMetaPixel(); else disableMetaPixel(); }, 0);
    return () => window.clearTimeout(timer);
  }, [configured, analyticsConfigured, marketingConfigured, pathname]);

  useEffect(() => {
    if (!configured) return;
    const clicks = (event: MouseEvent) => {
      try {
        const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
        if (!link) return;
        const method = contactLinkMethod(link.getAttribute("href") ?? "", window.location.href);
        if (!method) return;
        // One delegated listener catches every current and future WhatsApp/email/phone link.
        // Beacon transport lets the hit survive mailto:/tel: hand-offs and same-tab navigation.
        trackEvent(contactEventName[method], { link_location: linkLocation(link), language: locale, contact_method: method }, { beacon: true });
        trackMetaEvent("Contact", { method });
      } catch { /* Never block the click. */ }
    };
    const changed = (event: StorageEvent) => {
      if (![ANALYTICS_CONSENT_KEY, MARKETING_CONSENT_KEY, null].includes(event.key)) return;
      refreshAnalyticsConsent(); refreshMarketingConsent();
      const saved = readAnalyticsConsent(), ads = readMarketingConsent();
      setAnalytics(saved?.analytics ?? false); setMarketing(ads?.marketing ?? false);
      setHasChoice(Boolean(saved || ads));
      setOpen((analyticsConfigured && saved === null) || (marketingConfigured && ads === null));
      const unloadGoogle = !saved?.analytics && disableAnalytics();
      const unloadMeta = !ads?.marketing && disableMetaPixel();
      if (unloadGoogle || unloadMeta) { window.location.reload(); return; }
      if (saved?.analytics) enableAnalytics();
      if (ads?.marketing) enableMetaPixel();
    };
    document.addEventListener("click", clicks); window.addEventListener("storage", changed);
    return () => { document.removeEventListener("click", clicks); window.removeEventListener("storage", changed); };
  }, [configured, analyticsConfigured, marketingConfigured, locale]);

  function choose(allowAnalytics: boolean, allowMarketing: boolean) {
    saveAnalyticsConsent(allowAnalytics); saveMarketingConsent(allowMarketing);
    setAnalytics(allowAnalytics); setMarketing(allowMarketing); setHasChoice(true); setOpen(false);
    const unloadGoogle = !allowAnalytics && disableAnalytics();
    const unloadMeta = !allowMarketing && disableMetaPixel();
    if (unloadGoogle || unloadMeta) { window.location.reload(); return; }
    if (allowAnalytics) enableAnalytics();
    if (allowMarketing) enableMetaPixel();
  }

  if (!configured) return null;
  return <>
    <button type="button" className="cookie-settings-button" aria-expanded={open} aria-controls="analytics-consent" onClick={() => setOpen(!open)}>
      {t("Cookie settings", "Ajustes de cookies")}
    </button>
    {open && <section id="analytics-consent" className="cookie-consent" aria-labelledby="analytics-consent-title" role="region">
      <span className="eyebrow">{t("A LITTLE CHOICE, ALWAYS YOURS", "UNA ELECCIÓN SIEMPRE TUYA")}</span>
      <h2 id="analytics-consent-title">{t("Your privacy. Your choice.", "Tu privacidad. Tu elección.")}</h2>
      <p>{t("Choose optional cookies for Google Analytics and Meta advertising. Accept allows both; Reject declines both. You can also save your own choices below. Every website feature works without them.", "Elige las cookies opcionales de Google Analytics y publicidad de Meta. Aceptar permite ambas; Rechazar rechaza ambas. También puedes guardar tus propias preferencias. Todas las funciones funcionan sin ellas.")}</p>
      <div className="cookie-preferences">
        {analyticsConfigured && <label><input type="checkbox" checked={analytics} onChange={event => setAnalytics(event.target.checked)}/><span><strong>Google Analytics</strong><small>{t("Understand visits and improve the website.", "Conocer las visitas y mejorar la web.")}</small></span></label>}
        {marketingConfigured && <label><input type="checkbox" checked={marketing} onChange={event => setMarketing(event.target.checked)}/><span><strong>{t("Meta advertising", "Publicidad de Meta")}</strong><small>{t("Measure Facebook/Instagram ads and build advertising audiences.", "Medir anuncios de Facebook/Instagram y crear públicos publicitarios.")}</small></span></label>}
      </div>
      <a className="cookie-privacy-link" href={localPath("/privacy", locale)}>{t("Read our privacy notice", "Lee nuestra política de privacidad")}</a>
      {hasChoice && <p className="cookie-choice-status">{t("You can change your choices here anytime. Withdrawing an active tag reloads this page; finish any unsent form first.", "Puedes cambiar tus preferencias aquí cuando quieras. Retirar una etiqueta activa recarga la página; termina antes cualquier formulario sin enviar.")}</p>}
      <div className="cookie-consent-actions">
        <button type="button" onClick={() => choose(false, false)}>{t("Reject", "Rechazar")}</button>
        <button type="button" onClick={() => choose(true, true)}>{t("Accept", "Aceptar")}</button>
      </div>
      <button type="button" className="cookie-save-choices" onClick={() => choose(analytics, marketing)}>{t("Save my choices", "Guardar mis preferencias")}</button>
    </section>}
  </>;
}
