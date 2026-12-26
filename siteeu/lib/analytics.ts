import { siteConfig } from "./site-config.ts";

export const ANALYTICS_CONSENT_KEY = "ayubowan.analytics-consent.v1";
export const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
type Consent = { version: 1; analytics: boolean; updatedAt: number };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}
let memoryConsent: Consent | null = null;
let storageUnavailable = false;
let activeId = "";
let lastPage = "";

export function validMeasurementId(value: string): boolean {
  return /^G-[A-Z0-9]{6,20}$/.test(value);
}

export function parseAnalyticsConsent(raw: string | null, now = Date.now()): Consent | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (value?.version === 1 && typeof value.analytics === "boolean" &&
      typeof value.updatedAt === "number" && value.updatedAt <= now &&
      now - value.updatedAt < CONSENT_MAX_AGE) return value;
  } catch { /* Invalid preferences require a fresh choice. */ }
  return null;
}

export function readAnalyticsConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  const temporary = () => parseAnalyticsConsent(JSON.stringify(memoryConsent));
  if (storageUnavailable) return temporary();
  try {
    return parseAnalyticsConsent(window.localStorage.getItem(ANALYTICS_CONSENT_KEY));
  } catch { return temporary(); }
}

export function saveAnalyticsConsent(analytics: boolean): void {
  memoryConsent = { version: 1, analytics, updatedAt: Date.now() };
  try { window.localStorage.setItem(ANALYTICS_CONSENT_KEY, JSON.stringify(memoryConsent)); storageUnavailable = false; }
  catch { storageUnavailable = true; }
}

export function refreshAnalyticsConsent(): void { memoryConsent = null; storageUnavailable = false; }

export function publicAnalyticsPath(path: string): boolean {
  return !/^\/(?:es\/)?(?:studio|api|payment|meal-order)(?:\/|$)/.test(path);
}

export function analyticsPageUrl(href: string): string {
  try { const url = new URL(href); return `${url.origin}${url.pathname}`; }
  catch { return ""; }
}

function pageFields() {
  // Never send planner query strings, URL fragments, or external referrer paths.
  let referrer = "";
  try {
    const url = new URL(document.referrer);
    referrer = url.origin === window.location.origin ? analyticsPageUrl(url.href) : url.origin;
  } catch { /* Direct visit. */ }
  return { page_location: analyticsPageUrl(window.location.href), page_referrer: referrer, page_title: document.title };
}

function mayTrack(): boolean {
  return typeof window !== "undefined" && Boolean(activeId) &&
    readAnalyticsConsent()?.analytics === true && publicAnalyticsPath(window.location.pathname);
}

export function trackAnalyticsPageView(): void {
  if (!mayTrack() || lastPage === window.location.pathname) return;
  lastPage = window.location.pathname;
  const target = window;
  target.gtag?.("set", pageFields());
  target.gtag?.("event", "page_view", { ...pageFields(), send_to: activeId });
}

export function enableAnalytics(id = siteConfig.googleAnalyticsMeasurementId): void {
  if (!validMeasurementId(id) || typeof window === "undefined" ||
    readAnalyticsConsent()?.analytics !== true || !publicAnalyticsPath(window.location.pathname)) return;
  if (activeId === id) { trackAnalyticsPageView(); return; }
  const target = window;
  activeId = id;
  target[`ga-disable-${id}`] = false;
  target.dataLayer ??= [];
  target.gtag ??= function () { target.dataLayer!.push(arguments); };
  target.gtag("consent", "default", {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  target.gtag("consent", "update", { analytics_storage: "granted" });
  target.gtag("js", new Date());
  target.gtag("config", id, {
    ...pageFields(), send_page_view: false, allow_google_signals: false,
    allow_ad_personalization_signals: false, cookie_expires: CONSENT_MAX_AGE / 1000,
    debug_mode: ["localhost", "127.0.0.1"].includes(window.location.hostname),
  });
  const script = document.createElement("script");
  script.id = "ayubowan-google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
  trackAnalyticsPageView();
}

export type AnalyticsEventName =
  | "whatsapp_click" | "email_click" | "phone_click" | "generate_lead" | "form_start" | "form_error";
export type AnalyticsParams = Record<string, string | number | boolean | undefined | null>;

/** Strip anything that could carry personal data: emails, phone-like digit runs, URLs with queries. */
export function safeAnalyticsParams(params: AnalyticsParams): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(key) || value === undefined || value === null) continue;
    if (typeof value === "string") {
      const text = value.trim().slice(0, 100);
      if (!text || /@|\d[\d\s()+-]{6,}\d|[?#]/.test(text)) continue;
      clean[key] = text;
    } else if (typeof value === "number" ? Number.isFinite(value) : true) clean[key] = value;
  }
  return clean;
}

/**
 * The one shared GA4 event helper. Consent-gated, private-page-gated, never throws.
 * `beacon` keeps the hit alive when the click navigates (mailto:, same-tab links).
 */
export function trackEvent(name: AnalyticsEventName, params: AnalyticsParams = {}, options: { beacon?: boolean } = {}): void {
  try {
    if (!mayTrack()) return;
    window.gtag?.("event", name, {
      ...pageFields(), page_path: window.location.pathname, ...safeAnalyticsParams(params), send_to: activeId,
      ...(options.beacon ? { transport_type: "beacon" } : {}),
    });
  } catch { /* Measurement must never break the page. */ }
}

/** Backwards-compatible wrapper: language is the only dimension. */
export function trackAnalyticsEvent(name: "whatsapp_click" | "generate_lead", locale: "en" | "es"): void {
  trackEvent(name, { language: locale });
}

export type ContactMethod = "whatsapp" | "email" | "phone";
export function contactLinkMethod(href: string, base = "https://ayubowanbarcelona.es"): ContactMethod | null {
  try {
    const url = new URL(href, base);
    if (url.protocol === "mailto:") return "email";
    if (url.protocol === "tel:") return "phone";
    if (url.protocol === "whatsapp:" || /^(?:wa\.me|(?:api|web|chat)\.whatsapp\.com)$/.test(url.hostname)) return "whatsapp";
  } catch { /* Not a link we measure. */ }
  return null;
}
export const contactEventName: Record<ContactMethod, AnalyticsEventName> = {
  whatsapp: "whatsapp_click", email: "email_click", phone: "phone_click",
};

/** Where on the page a link sits: an explicit data-track-location wins, then the nearest landmark. */
export function linkLocation(link: Element): string {
  const tagged = link.closest("[data-track-location]")?.getAttribute("data-track-location");
  if (tagged) return tagged;
  if (link.closest(".whatsapp-float")) return "floating_button";
  if (link.closest("footer")) return "footer";
  if (link.closest("header")) return "header";
  if (link.closest("dialog")) return "dialog";
  const section = link.closest("section[id], section[class]");
  const label = section?.id || section?.classList?.[0];
  return label ? label.replace(/-/g, "_").slice(0, 40) : "page";
}

export function disableAnalytics(): boolean {
  const wasActive = Boolean(activeId);
  if (typeof window === "undefined") return false;
  if (activeId) window[`ga-disable-${activeId}`] = true;
  document.getElementById("ayubowan-google-analytics")?.remove();
  activeId = "";
  lastPage = "";
  const hostParts = window.location.hostname.split(".");
  const domains = ["", ...hostParts.map((_, i) => hostParts.slice(i).join("."))];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^_ga(?:_|$)/.test(name)) continue;
    for (const domain of domains) {
      for (const prefix of domain ? ["", "."] : [""]) {
        document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${prefix}${domain};` : ""} SameSite=Lax`;
      }
    }
  }
  return wasActive;
}
