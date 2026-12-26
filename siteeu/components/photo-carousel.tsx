"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Locale } from "@/lib/site-config";
import type { ExperiencePhoto } from "@/lib/experiences";
import { cardSizes, srcSet } from "@/lib/images";

export function PhotoCarousel({ photos, locale, label, className = "", children, href, priority = false, eagerFirst = false, sizes = cardSizes }: {
  photos: ExperiencePhoto[]; locale: Locale; label: string; className?: string;
  children?: ReactNode; href?: string; priority?: boolean; eagerFirst?: boolean; sizes?: string;
}) {
  const [viewport, api] = useEmblaCarousel({ loop: true });
  const root = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const [interaction, setInteraction] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduced, setReduced] = useState(true);
  const t = (en: string, es: string) => locale === "en" ? en : es;
  const select = useCallback(() => { if (api) setSelected(api.selectedScrollSnap()); }, [api]);

  useEffect(() => {
    if (!api) return;
    select(); api.on("select", select); api.on("reInit", select);
    return () => { api.off("select", select); api.off("reInit", select); };
  }, [api, select]);
  useEffect(() => {
    if (!api) return;
    const down = () => setDragging(true);
    const up = () => { setDragging(false); setInteraction(value => value + 1); };
    api.on("pointerDown", down); api.on("pointerUp", up);
    return () => { api.off("pointerDown", down); api.off("pointerUp", up); };
  }, [api]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    const visibility = () => setPageVisible(!document.hidden);
    update(); visibility(); media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 });
    if (root.current) observer.observe(root.current);
    return () => { observer.disconnect(); media.removeEventListener("change", update); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  useEffect(() => {
    if (!api || photos.length < 2 || keyboardFocused || dragging || !visible || !pageVisible || reduced) return;
    const timer = window.setTimeout(() => api.scrollNext(), 5000);
    return () => window.clearTimeout(timer);
  }, [api, selected, interaction, photos.length, keyboardFocused, dragging, visible, pageVisible, reduced]);

  const active = photos[selected];
  return <div ref={root} className={`photo-carousel ${className}`} role="region" aria-roledescription={t("carousel", "carrusel")} aria-label={label}
    onPointerDownCapture={() => setKeyboardFocused(false)}
    onFocusCapture={event => setKeyboardFocused(event.target.matches(":focus-visible"))}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocused(false); }}
    onKeyDown={event => { setKeyboardFocused(true); if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return; if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); event.key === "ArrowRight" ? api?.scrollNext() : api?.scrollPrev(); } }}>
    <div className="photo-carousel-viewport" ref={viewport}>
      <div className="photo-carousel-track">{photos.map((photo, i) => <div className="photo-carousel-slide" key={photo.src} role="group" aria-roledescription={t("slide", "diapositiva")} aria-label={`${i + 1} / ${photos.length}`} aria-hidden={i !== selected}>
        {href ? <a href={href} tabIndex={-1} aria-hidden="true"><img src={photo.src} srcSet={srcSet(photo.src)} sizes={sizes} alt={photo.alt[locale]} width="1600" height="1000" loading="lazy" draggable="false" style={{ objectFit: photo.contain ? "contain" : "cover", objectPosition: photo.position || "center" }}/></a> : <img src={photo.src} srcSet={srcSet(photo.src)} sizes={sizes} alt={photo.alt[locale]} width="1600" height="1000" loading={(priority || eagerFirst) && i === 0 ? "eager" : "lazy"} fetchPriority={priority && i === 0 ? "high" : "auto"} draggable="false" style={{ objectFit: photo.contain ? "contain" : "cover", objectPosition: photo.position || "center" }}/>}
      </div>)}</div>
      <div className="photo-carousel-controls" role="group" aria-label={t("Choose an image", "Elegir una imagen")}>
        <div className="photo-carousel-dots">{photos.map((photo, i) => <button key={photo.src} type="button" aria-label={`${t("Show image", "Mostrar imagen")} ${i + 1}`} aria-current={selected === i ? "true" : undefined} onClick={() => { api?.scrollTo(i); setInteraction(value => value + 1); }}><span/></button>)}</div>
      </div>
    </div>
    {children && <div className="photo-carousel-overlay">{children}</div>}
    <div className="photo-carousel-caption" aria-live={keyboardFocused ? "polite" : "off"}>
      <span>{active.caption[locale]}</span>
      {active.credit && <small><a href={active.credit.url} target="_blank" rel="noopener noreferrer">{active.credit.name}</a>{active.credit.license && <> · <a href={active.credit.licenseUrl} target="_blank" rel="noopener noreferrer">{active.credit.license}</a></>}{active.credit.note && <> · {active.credit.note[locale]}</>}</small>}
    </div>
  </div>;
}
