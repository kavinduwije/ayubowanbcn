"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Expand, X } from "lucide-react";
import type { Locale } from "@/lib/site-config";

const beaches = [
  { name: "Sant Sebastià", lat: 41.3685, lon: 2.1902 },
  { name: "Sant Miquel", lat: 41.3750, lon: 2.1902 },
  { name: "Barceloneta", lat: 41.3785, lon: 2.1923 },
  { name: "Somorrostro", lat: 41.3820, lon: 2.1969 },
  { name: "Nova Icària", lat: 41.3891, lon: 2.2032 },
  { name: "Bogatell", lat: 41.3935, lon: 2.2069 },
  { name: "Mar Bella", lat: 41.3974, lon: 2.2113 },
  { name: "Nova Mar Bella", lat: 41.4010, lon: 2.2160 },
  { name: "Llevant", lat: 41.4035, lon: 2.2197 },
  { name: "Fòrum", lat: 41.4118, lon: 2.2262 },
];
const official = "https://www.barcelona.cat/en/what-to-do-in-bcn/bathing-and-beaches";

export function BeachMap({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = (en: string, es: string) => locale === "en" ? en : es;
  const beach = selected === null ? null : beaches[selected];
  const bbox = beach ? `${beach.lon-.009},${beach.lat-.005},${beach.lon+.009},${beach.lat+.005}` : "2.177,41.360,2.244,41.421";
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${beach ? `&marker=${beach.lat},${beach.lon}` : ""}`;
  const map = (full: boolean) => <div className={`beach-map-body${full ? " beach-map-full" : ""}`}>
    <iframe src={src} title={t("Barcelona beach location map", "Mapa de ubicación de las playas de Barcelona")} loading="lazy" referrerPolicy="no-referrer"/>
    <div className="beach-map-picker" aria-label={t("Choose a beach", "Elige una playa")}>
      <button type="button" aria-pressed={selected === null} onClick={() => setSelected(null)}>{t("Whole coastline", "Toda la costa")}</button>
      {beaches.map((item, i) => <button type="button" key={item.name} aria-pressed={selected === i} onClick={() => setSelected(i)}>{item.name}</button>)}
    </div>
  </div>;
  return <section className="beach-map-section" aria-labelledby="beach-map-heading">
    <div className="beach-map-heading"><div><span className="eyebrow">{t("FIND YOUR STRETCH OF SEA", "ENCUENTRA TU RINCÓN JUNTO AL MAR")}</span><h3 id="beach-map-heading">{t("One coastline. Your kind of beach.", "Una costa. Tu playa ideal.")}</h3></div><button type="button" className="text-link" onClick={() => dialog.current?.showModal()}><Expand size={16}/>{t("Full map view", "Ver mapa completo")}</button></div>
    {map(false)}
    <div className="beach-map-source"><strong>{t("Source of truth · Barcelona City Council", "Fuente de referencia · Ayuntamiento de Barcelona")}</strong><p>{t("This location map helps you explore the coast. For current beach flags, water conditions, accessibility, webcams and seasonal services, check the council’s official live map before you go. Fòrum is a sandless bathing area.", "Este mapa de ubicación te ayuda a explorar la costa. Consulta el mapa oficial del Ayuntamiento antes de ir para ver banderas, estado del agua, accesibilidad, cámaras y servicios de temporada. El Fòrum es una zona de baño sin arena.")}</p><a className="text-link" href={`${official}#platges_mapa`} target="_blank" rel="noopener noreferrer">{t("Open the official live beach map", "Abrir el mapa oficial de playas")}<ArrowUpRight size={16}/></a><small>{t("Location map: © OpenStreetMap contributors. Live beach information: Barcelona City Council.", "Mapa de ubicación: © colaboradores de OpenStreetMap. Información actual de playas: Ayuntamiento de Barcelona.")}</small></div>
    <dialog className="beach-map-dialog" ref={dialog} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}><header><h3>{t("Barcelona’s beaches", "Las playas de Barcelona")}</h3><button type="button" onClick={() => dialog.current?.close()} aria-label={t("Close map", "Cerrar mapa")}><X size={23}/></button></header>{map(true)}<a href={`${official}#platges_mapa`} target="_blank" rel="noopener noreferrer">{t("Official live map & conditions · Barcelona City Council", "Mapa oficial y estado actual · Ayuntamiento de Barcelona")}<ArrowUpRight size={16}/></a></dialog>
  </section>;
}
