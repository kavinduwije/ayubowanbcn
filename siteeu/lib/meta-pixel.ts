import { siteConfig } from "./site-config.ts";
import { CONSENT_MAX_AGE, publicAnalyticsPath } from "./analytics.ts";
import { experiences } from "./experiences.ts";

export const MARKETING_CONSENT_KEY = "ayubowan.marketing-consent.v1";
const EVENTS_KEY = "ayubowan.meta-events.v1";
type Consent = { version: 1; marketing: boolean; updatedAt: number };
type Pixel = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue: unknown[][]; push?: Pixel; loaded: boolean; version: string };
type Purchase = { eventId: string; value: number; category: "experience" | "meal"; at: number; sent: boolean };
declare global { interface Window { fbq?: Pixel; _fbq?: Pixel } }
let temporaryConsent: Consent | null = null;
let storageBlocked = false;
let activeId = "";
let lastPage = "";
const sentEvents = new Set<string>();

export function validPixelId(value: string): boolean { return /^\d{10,20}$/.test(value); }
export function parseMarketingConsent(raw: string | null, now = Date.now()): Consent | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (value?.version === 1 && typeof value.marketing === "boolean" && typeof value.updatedAt === "number"
      && value.updatedAt <= now && now - value.updatedAt < CONSENT_MAX_AGE) return value;
  } catch { /* A fresh choice is required. */ }
  return null;
}
export function readMarketingConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  if (storageBlocked) return parseMarketingConsent(JSON.stringify(temporaryConsent));
  try { return parseMarketingConsent(window.localStorage.getItem(MARKETING_CONSENT_KEY)); }
  catch { return parseMarketingConsent(JSON.stringify(temporaryConsent)); }
}
export function saveMarketingConsent(marketing: boolean): void {
  temporaryConsent = { version: 1, marketing, updatedAt: Date.now() };
  try { window.localStorage.setItem(MARKETING_CONSENT_KEY, JSON.stringify(temporaryConsent)); storageBlocked = false; }
  catch { storageBlocked = true; }
}
export function refreshMarketingConsent(): void { temporaryConsent = null; storageBlocked = false; }
function mayTrack(): boolean {
  return typeof window !== "undefined" && Boolean(activeId) && readMarketingConsent()?.marketing === true
    && publicAnalyticsPath(window.location.pathname);
}

// Called after React effects have read planner defaults. Keep the ad click ID for
// attribution; remove dates, unknown query parameters and fragments before Meta
// can inspect the URL. No form, map, contact or private booking fields are sent.
export function prepareMetaPageUrl(): void {
  const url = new URL(window.location.href);
  const safe = new URLSearchParams();
  const click = url.searchParams.get("fbclid");
  if (click && /^[\w-]{10,500}$/.test(click)) safe.set("fbclid", click);
  if (/\/(?:es\/)?plan-your-trip\/?$/.test(url.pathname)) {
    const experience = url.searchParams.get("experience"), guests = url.searchParams.get("guests");
    if (experience && experiences.some(item => item.slug === experience)) safe.set("experience", experience);
    if (guests && /^(?:[1-9]|1\d|20)$/.test(guests)) safe.set("guests", guests);
  }
  const destination = url.pathname + (safe.size ? `?${safe}` : "");
  if (destination !== url.pathname + url.search + url.hash) window.history.replaceState(window.history.state, "", destination);
}

export function trackMetaEvent(name: "Contact" | "Lead" | "InitiateCheckout" | "ViewContent", details: {
  method?: "whatsapp" | "email" | "phone"; category?: "experience" | "meal"; quantity?: number; value?: number; eventId?: string;
} = {}): void {
  if (!mayTrack()) return;
  const { method, category, quantity, value, eventId } = details;
  if (eventId && sentEvents.has(eventId)) return;
  if (eventId) sentEvents.add(eventId);
  const params: Record<string, unknown> = {};
  if (method) params.contact_method = method;
  if (category) params.content_category = category;
  if (Number.isInteger(quantity) && quantity! > 0 && quantity! <= 20) params.num_items = quantity;
  if (typeof value === "number" && Number.isFinite(value) && value > 0) { params.value = value; params.currency = "EUR"; }
  window.fbq?.("trackSingle", activeId, name, params, ...(eventId ? [{ eventID: eventId }] : []));
}

export function trackMetaPageView(): void {
  if (!mayTrack() || lastPage === window.location.pathname) return;
  prepareMetaPageUrl();
  lastPage = window.location.pathname;
  window.fbq?.("trackSingle", activeId, "PageView");
  const match = lastPage.match(/^\/(?:es\/)?experiences\/([a-z-]+)\/?$/);
  if (match) window.fbq?.("trackSingle", activeId, "ViewContent", { content_ids: [match[1]], content_type: "product", content_category: "experience" });
  flushMetaPurchases();
}

export function enableMetaPixel(id = siteConfig.metaPixelId): void {
  if (!validPixelId(id) || typeof window === "undefined" || readMarketingConsent()?.marketing !== true
    || !publicAnalyticsPath(window.location.pathname)) return;
  if (activeId === id) { trackMetaPageView(); return; }
  prepareMetaPageUrl();
  if (!window.fbq) {
    const pixel: Pixel = Object.assign(function (...args: unknown[]) {
      if (pixel.callMethod) pixel.callMethod(...args); else pixel.queue.push(args);
    }, { queue: [] as unknown[][], loaded: true, version: "2.0" });
    pixel.push = pixel;
    window.fbq = pixel; window._fbq ??= pixel;
  }
  activeId = id;
  window.fbq("consent", "grant");
  window.fbq("set", "autoConfig", false, id);
  window.fbq("init", id);
  const script = document.createElement("script");
  script.id = "ayubowan-meta-pixel"; script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  script.referrerPolicy = "strict-origin";
  document.head.appendChild(script);
  trackMetaPageView();
}

function purchases(): Purchase[] {
  try {
    const rows: unknown = JSON.parse(window.sessionStorage.getItem(EVENTS_KEY) ?? "[]");
    if (!Array.isArray(rows)) return [];
    return rows.filter((p): p is Purchase => Boolean(p) && /^[a-f0-9]{32}$/.test(p.eventId) && Number.isFinite(p.value) && p.value > 0
      && ["experience", "meal"].includes(p.category) && typeof p.sent === "boolean" && typeof p.at === "number"
      && p.at <= Date.now() && Date.now() - p.at < 24 * 60 * 60 * 1000).slice(-20);
  } catch { return []; }
}

// Private payment/status pages never load Meta. Only a recent, server-verified
// LIVE receipt can queue a minimal conversion, sent on the next public page.
// Session storage holds a one-way event ID, amount/category and time, never a
// quote token/reference, address, guide name, itinerary or contact information.
export async function rememberMetaPurchase(receipt: {
  id: string; amountCents: number; paidAt: string | null; status: string; mode: string; category: "experience" | "meal"; held?: boolean;
}): Promise<void> {
  if (typeof window === "undefined" || readMarketingConsent()?.marketing !== true || receipt.mode !== "live" || !receipt.id) return;
  try {
    const hash = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(`ayubowan-meta:${receipt.category}:${receipt.id}`));
    if (readMarketingConsent()?.marketing !== true) return;
    const eventId = Array.from(new Uint8Array(hash)).slice(0,16).map(byte => byte.toString(16).padStart(2,"0")).join("");
    let rows = purchases();
    const at = Date.parse(receipt.paidAt ?? "");
    if (receipt.status !== "paid" || receipt.held || !Number.isInteger(receipt.amountCents) || receipt.amountCents <= 0
      || !Number.isFinite(at) || at > Date.now() || Date.now() - at >= 24 * 60 * 60 * 1000) {
      // A later private refresh can invalidate a conversion not yet sent.
      rows = rows.filter(p => p.eventId !== eventId || p.sent);
      if (window.sessionStorage.getItem(EVENTS_KEY) !== null) window.sessionStorage.setItem(EVENTS_KEY, JSON.stringify(rows));
      return;
    }
    if (rows.some(p => p.eventId === eventId)) return;
    rows.push({ eventId, value: receipt.amountCents / 100, category: receipt.category, at, sent: false });
    window.sessionStorage.setItem(EVENTS_KEY, JSON.stringify(rows.slice(-20)));
  } catch { /* Storage/tracking must never interrupt a payment. */ }
}
function flushMetaPurchases(): void {
  if (!mayTrack()) return;
  const rows = purchases();
  for (const purchase of rows) {
    if (purchase.sent || sentEvents.has(purchase.eventId)) continue;
    sentEvents.add(purchase.eventId);
    window.fbq?.("trackSingle", activeId, "Purchase", { value: purchase.value, currency: "EUR", content_category: purchase.category }, { eventID: purchase.eventId });
    purchase.sent = true;
  }
  try { window.sessionStorage.setItem(EVENTS_KEY, JSON.stringify(rows)); } catch { /* Optional storage. */ }
}

export function disableMetaPixel(): boolean {
  const wasActive = Boolean(activeId);
  if (typeof window === "undefined") return false;
  if (activeId) window.fbq?.("consent", "revoke");
  activeId = ""; lastPage = ""; sentEvents.clear();
  document.getElementById("ayubowan-meta-pixel")?.remove();
  try { window.sessionStorage.removeItem(EVENTS_KEY); } catch { /* Optional storage. */ }
  const parts = window.location.hostname.split(".");
  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0].trim();
    if (!["_fbp", "_fbc"].includes(name)) continue;
    for (const domain of ["", ...parts.map((_,i) => parts.slice(i).join("."))]) for (const prefix of domain ? ["", "."] : [""]) {
      document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${prefix}${domain};` : ""} SameSite=Lax`;
    }
  }
  return wasActive;
}
