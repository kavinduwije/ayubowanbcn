import { ArrowUpRight } from "lucide-react";
import { travelGuides } from "@/lib/travel-guides";
import { localPath, textFor, type Locale } from "@/lib/site-config";
import { cardSizes, srcSet } from "@/lib/images";

export function GuideCards({ locale }: { locale: Locale }) {
  return <section className="container section guide-discovery" aria-labelledby="guide-discovery-title">
    <div className="section-heading"><div><span className="eyebrow">{textFor(locale, "A LITTLE CLOSER TO HOME", "UN POCO MÁS CERCA DE CASA")}</span><h2 id="guide-discovery-title">{textFor(locale, "Sri Lankans in Barcelona.", "Esrilanqueses en Barcelona.")} <em>{textFor(locale, "A familiar welcome.", "Una bienvenida familiar.")}</em></h2></div><p className="heading-side">{textFor(locale, "Start with food, experienced tour guides or practical local information. Useful guides for visitors, students and families making Barcelona feel familiar.", "Empieza por la comida, los guías turísticos experimentados o la información local. Guías útiles para visitantes, estudiantes y familias que descubren Barcelona.")}</p></div>
    <div className="guide-card-grid">{travelGuides.filter(guide => guide.category !== "community").map(guide => <article className="guide-card" key={guide.slug}>
      <img src={guide.image} srcSet={srcSet(guide.image)} sizes={cardSizes} alt={guide.imageAlt[locale]} width="700" height="500" loading="lazy"/>
      <div><span className="eyebrow">{textFor(locale, "THE LOCAL GUIDE", "LA GUÍA LOCAL")}</span><h3><a href={localPath(`/${guide.slug}/`, locale)}>{guide.title[locale]}</a></h3><p>{guide.description[locale]}</p><a className="text-link" href={localPath(`/${guide.slug}/`, locale)}>{textFor(locale, "Read the guide", "Leer la guía")}<ArrowUpRight size={17}/></a></div>
    </article>)}</div>
    <div className="community-discovery"><div><span className="eyebrow">{textFor(locale, "LIFE BEYOND THE ITINERARY", "MÁS ALLÁ DEL ITINERARIO")}</span><h3>{textFor(locale, "Useful connections. Official starting points.", "Conexiones útiles. Fuentes oficiales.")}</h3><p>{textFor(locale, "Guides for Sri Lankans in Spain and students in Barcelona, plus official consular, study and employment resources.", "Guías para esrilanqueses en España y estudiantes de Sri Lanka en Barcelona, con recursos oficiales sobre ayuda consular, estudios y empleo.")}</p></div><div className="community-guide-grid">{travelGuides.filter(guide => guide.category === "community").map((guide, index) => <a className="community-guide-link" key={guide.slug} href={localPath(`/${guide.slug}/`, locale)}><span className="community-guide-number">0{index + 1}</span><strong>{guide.navLabel[locale]}</strong><ArrowUpRight size={20}/></a>)}</div></div>
  </section>;
}
