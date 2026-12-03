"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { textFor, type Locale } from "@/lib/site-config";
import { parseWeather, weatherDescription, type BarcelonaWeather } from "@/lib/weather";

const refreshInterval = 15 * 60_000;
let recentWeather: { data: BarcelonaWeather; received: number } | null = null;

function WeatherCloud({ symbol, id }: { symbol?: string; id: string }) {
  const bright = /^(clearsky|fair|partlycloudy)/.test(symbol ?? "");
  const wet = /rain|sleet|snow|thunder/.test(symbol ?? "");
  return <svg className="weather-cloud" viewBox="0 0 64 52" aria-hidden="true" focusable="false">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#dcebf3"/></linearGradient></defs>
    {bright && <circle cx="43" cy="16" r="10" fill="#f7bc53"/>}
    <path d="M18 40a11 11 0 0 1-1-22 16 16 0 0 1 30-2 12 12 0 0 1 0 24H18Z" fill={`url(#${id})`} stroke="#91aebd" strokeWidth="1.4"/>
    <path d="M22 18a11 11 0 0 1 17-4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
    {wet && <g stroke="#6f9fba" strokeWidth="2" strokeLinecap="round"><path d="m24 45-2 4"/><path d="m34 45-2 4"/><path d="m44 45-2 4"/></g>}
  </svg>;
}

export function HeaderWeather({ locale }: { locale: Locale }) {
  const [weather, setWeather] = useState<BarcelonaWeather | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const t = (en: string, es: string) => textFor(locale, en, es);

  useEffect(() => {
    let disposed = false;
    let inFlight: AbortController | null = null;
    let attempted = 0;
    const refresh = async () => {
      if (document.hidden || inFlight) return;
      if (recentWeather && Date.now() - recentWeather.received < refreshInterval) {
        const cached = parseWeather(recentWeather.data);
        if (cached) { setWeather(cached); setState("ready"); return; }
      }
      if (Date.now() - attempted < refreshInterval) return;
      attempted = Date.now();
      const controller = new AbortController(); inFlight = controller;
      const timeout = window.setTimeout(() => controller.abort(), 12_000);
      try {
        const response = await fetch("/api/weather", { signal: controller.signal, credentials: "omit", headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("Weather unavailable");
        const data = parseWeather(await response.json());
        if (!data) throw new Error("Weather unavailable");
        if (!disposed) { recentWeather = { data, received: Date.now() }; setWeather(data); setState("ready"); }
      } catch {
        if (!disposed) {
          const cached = recentWeather && parseWeather(recentWeather.data);
          setWeather(cached ? { ...cached, stale: true } : null);
          setState(cached ? "ready" : "unavailable");
        }
      } finally { window.clearTimeout(timeout); inFlight = null; }
    };
    void refresh();
    const interval = window.setInterval(() => void refresh(), 60_000);
    const onVisibility = () => { if (!document.hidden) void refresh(); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => { disposed = true; inFlight?.abort(); window.clearInterval(interval); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener("pointerdown", onPointer); document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const condition = weather ? weatherDescription(weather.condition, locale) : t("Weather", "Tiempo");
  const temperature = weather ? `${Math.round(weather.temperatureC)}°` : "—°";
  const label = weather ? `Barcelona: ${Math.round(weather.temperatureC)}°C, ${condition}${weather.stale ? t(". Earlier update", ". Actualización anterior") : ""}` : t(state === "loading" ? "Loading Barcelona weather" : "Barcelona weather temporarily unavailable", state === "loading" ? "Cargando el tiempo de Barcelona" : "Tiempo de Barcelona no disponible temporalmente");
  const time = (date: string) => new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }).format(new Date(date));
  return <div className="header-weather" ref={root}>
    <button className="weather-trigger" ref={trigger} type="button" aria-expanded={open} aria-controls={`${id}-panel`} aria-label={`${label}. ${t("Weather details", "Detalles del tiempo")}`} title={`${label} · MET Norway`} onClick={() => setOpen(!open)}>
      <WeatherCloud symbol={weather?.condition} id={`${id}-cloud`}/>
      <span className="weather-reading"><span className="weather-city">Barcelona</span><span className="weather-temperature" aria-live="polite">{temperature}<span className="weather-unit">C</span></span></span>
      {weather?.stale && <span className="weather-stale" aria-hidden="true"/>}
    </button>
    {open && <div className="weather-panel" id={`${id}-panel`} role="region" aria-label={t("Barcelona weather details", "Detalles del tiempo de Barcelona")}>
      <button type="button" className="weather-close" aria-label={t("Close weather", "Cerrar el tiempo")} onClick={() => { setOpen(false); trigger.current?.focus(); }}><X size={16}/></button>
      <span className="eyebrow">BARCELONA</span><p className="weather-panel-temperature">{temperature}<span>C</span></p><strong>{weather ? condition : t(state === "loading" ? "Finding the latest weather…" : "Weather is taking a little break.", state === "loading" ? "Buscando el tiempo más reciente…" : "El tiempo no está disponible ahora.")}</strong>
      {weather ? <><p>{t("Current-hour forecast, refreshed automatically. Conditions can vary across the city.", "Previsión para la hora actual, actualizada automáticamente. El tiempo puede variar por la ciudad.")}</p><dl><div><dt>{t("Estimate for", "Previsión para")}</dt><dd>{time(weather.forecastAt)}</dd></div><div><dt>{t("Forecast updated", "Previsión actualizada")}</dt><dd>{time(weather.updatedAt)}</dd></div></dl>{weather.stale && <p className="weather-update-note">{t("Showing an earlier forecast while the latest update is unavailable.", "Mostramos una previsión anterior mientras no está disponible la actualización más reciente.")}</p>}</> : <p>{t("We’ll try again automatically. You can also check the local forecast below.", "Volveremos a intentarlo automáticamente. También puedes consultar la previsión local abajo.")}</p>}
      <a className="weather-forecast-link" href="https://www.yr.no/en/forecast/daily-table/2-3128760/Spain/Catalonia/Barcelona/Barcelona" target="_blank" rel="noopener noreferrer">{t("See Barcelona’s forecast", "Ver la previsión de Barcelona")}<ArrowUpRight size={15}/></a>
      <p className="weather-attribution">{t("Data:", "Datos:")} <a href="https://www.met.no/en" target="_blank" rel="noopener noreferrer">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. {t("Temperature rounded to °C. Times in Barcelona.", "Temperatura redondeada en °C. Hora de Barcelona.")}</p>
    </div>}
  </div>;
}
