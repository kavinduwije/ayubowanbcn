import type { Locale } from "./site-config";

export const mealUnitCents = 1500;
export const mealMeats = [
  { id: "black-pork", en: "Black pork curry", es: "Curry negro de cerdo" },
  { id: "beef", en: "Beef curry", es: "Curry de ternera" },
  { id: "chicken", en: "Chicken curry", es: "Curry de pollo" },
] as const;
export const mealSambols = [
  { id: "coconut", en: "Coconut sambol", es: "Sambol de coco" },
  { id: "kal-mallum", en: "Kal mallum", es: "Kal mallum" },
] as const;
export type MealLine = { meat: typeof mealMeats[number]["id"]; sambol: typeof mealSambols[number]["id"]; quantity: number };
export type MealConfig = {
  unitCents: number; deliveryCents: number; ready: boolean; open: boolean; nextOpen: string; paymentCutoff: string;
  maxMeals: number; allergens: Record<Locale, string>; terms: Record<Locale,string>; menuVersion: string;
  mode: "live" | "test"; mapAvailable: boolean;
};
export type MealOrder = {
  id: string; items: MealLine[]; quantity: number; amount_cents: number; delivery_cents: number;
  address: string; address_extra: string; town: string; postcode: string; latitude: number | null; longitude: number | null;
  status: string; payment_status: string; checkout_expires: number; created_at: string; paid_at: string | null;
  delivery_due: string | null; refunded_cents: number; refund_pending_cents: number; refund_problem: number;
  needs_attention: number; terms: string; allergens: string;
};
export const mealStatusLabels: Record<string, Record<Locale,string>> = {
  awaiting_payment: { en: "Awaiting payment", es: "Pendiente de pago" },
  paid: { en: "Payment confirmed", es: "Pago confirmado" },
  preparing: { en: "In the kitchen", es: "En preparación" },
  out_for_delivery: { en: "On its way", es: "En reparto" },
  delivered: { en: "Delivered", es: "Entregado" },
  expired: { en: "Checkout expired", es: "Pago caducado" },
  cancelled: { en: "Cancelled", es: "Cancelado" },
};
export function mealMoney(cents: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(cents / 100);
}
export function mealCount(items: MealLine[]): number { return items.reduce((sum,item) => sum + item.quantity, 0); }
export function validDeliveryPoint(latitude: unknown, longitude: unknown): boolean {
  return typeof latitude === "number" && Number.isFinite(latitude) && latitude >= 40.8 && latitude <= 42.5
    && typeof longitude === "number" && Number.isFinite(longitude) && longitude >= 1 && longitude <= 3;
}
