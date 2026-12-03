import type { Locale } from "./site-config";

export type BarcelonaWeather = {
  temperatureC: number;
  condition: string;
  forecastAt: string;
  updatedAt: string;
  fetchedAt: string;
  stale: boolean;
};

export function parseWeather(value: unknown, now = Date.now()): BarcelonaWeather | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  if (typeof data.temperatureC !== "number" || !Number.isFinite(data.temperatureC) || data.temperatureC < -60 || data.temperatureC > 60
    || typeof data.condition !== "string" || !/^[a-z_]{1,60}$/.test(data.condition) || typeof data.stale !== "boolean") return null;
  for (const key of ["forecastAt", "updatedAt", "fetchedAt"] as const) {
    if (typeof data[key] !== "string" || !Number.isFinite(Date.parse(data[key]))) return null;
  }
  const forecastAge = now - Date.parse(data.forecastAt as string);
  const modelAge = now - Date.parse(data.updatedAt as string);
  if (forecastAge > 90 * 60_000 || forecastAge < -60 * 60_000 || modelAge > 24 * 3_600_000 || modelAge < -300_000) return null;
  return data as BarcelonaWeather;
}

export function weatherDescription(symbol: string, locale: Locale): string {
  const labels = symbol.includes("thunder") ? ["Thunderstorms", "Tormentas"]
    : symbol.includes("sleet") ? ["Sleet", "Aguanieve"]
    : symbol.includes("snow") ? ["Snow", "Nieve"]
    : symbol.includes("rain") ? ["Rain", "Lluvia"]
    : symbol.includes("fog") ? ["Fog", "Niebla"]
    : symbol.startsWith("clearsky") ? ["Clear skies", "Cielo despejado"]
    : symbol.startsWith("fair") ? ["Mostly clear", "Poco nuboso"]
    : symbol.startsWith("partlycloudy") ? ["Partly cloudy", "Parcialmente nuboso"]
    : symbol.startsWith("cloudy") ? ["Cloudy", "Nublado"]
    : ["Weather estimate", "Estimación del tiempo"];
  return labels[locale === "es" ? 1 : 0];
}
