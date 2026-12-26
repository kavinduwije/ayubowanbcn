"use client";
import { useEffect } from "react";

/**
 * Site-wide motion layer.
 *
 * Tags content blocks with `data-reveal` and fades/slides them in as they
 * scroll into view. Everything is opt-in on the client: without JavaScript,
 * or with `prefers-reduced-motion: reduce`, content renders exactly as before.
 * Elements already on screen at load are left alone so nothing flickers.
 */
const REVEAL_SELECTORS = [
  "main section:not(.hero) .section-heading",
  "main section:not(.hero) .eyebrow",
  ".page-intro > *",
  ".experience-intro > *",
  ".story-copy > *",
  ".beyond-feature",
  ".steps > *",
  ".faq-intro",
  ".contact-intro",
  ".contact-section > .enquiry-form",
  ".faq-list details",
  ".experience-card",
  ".note-card",
  ".guide-card",
  ".community-guide-link",
  ".detail-layout > *",
  ".itinerary > *",
  ".inclusions > *",
  ".pricing-footnote",
  ".platform-notice",
  ".welcome-strip > *",
  ".quick-planner",
  ".beach-map-section",
  ".ticket-guide",
  ".transport-guide",
  ".article-body > section",
  ".article-cta",
  ".footer-invite > *",
  ".footer-main > *",
].join(",");

/** Elements whose children get a staggered delay. */
const STAGGER_PARENTS = [".experience-grid", ".notes-grid", ".steps", ".guide-card-grid", ".faq-list", ".footer-main", ".welcome-strip", ".inclusions", ".itinerary"];

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.setAttribute("data-reveal", "in");
        observer.unobserve(el);
        // Drop the stagger delay once revealed so hover effects respond instantly.
        window.setTimeout(() => el.style.removeProperty("--reveal-delay"), 1400);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    const scan = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS).forEach((el) => {
        // Skip tagged elements, the hero (it has its own entrance) and anything inside an already-animated block.
        const state = el.getAttribute("data-reveal");
        if (state === "in") return;
        // Tagged on an earlier pass (e.g. React re-running effects in dev): watch it again.
        if (state === "") { observer.observe(el); return; }
        if (el.closest(".hero") || el.parentElement?.closest("[data-reveal]")) return;
        const parent = el.parentElement;
        if (parent && STAGGER_PARENTS.some((s) => parent.matches(s))) {
          const index = Array.prototype.indexOf.call(parent.children, el) % 6;
          el.style.setProperty("--reveal-delay", `${index * 80}ms`);
        }
        // Already visible: keep it shown, no flash.
        if (el.getBoundingClientRect().top < vh * 0.92) { el.setAttribute("data-reveal", "in"); el.style.removeProperty("--reveal-delay"); return; }
        el.setAttribute("data-reveal", "");
        observer.observe(el);
      });
    };

    root.classList.add("motion-ready");
    scan();

    // Re-scan when client components swap content (filters, carousels, forms).
    let queued = 0;
    const mutations = new MutationObserver(() => {
      if (queued) return;
      queued = window.requestAnimationFrame(() => { queued = 0; scan(); });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    // Subtle pointer parallax on the hero artwork (desktop pointers only).
    const hero = document.querySelector<HTMLElement>(".hero");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (!hero || frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        hero.style.setProperty("--hero-shift-x", `${(x * -14).toFixed(2)}px`);
        hero.style.setProperty("--hero-shift-y", `${(y * -10).toFixed(2)}px`);
      });
    };
    const onLeave = () => { hero?.style.setProperty("--hero-shift-x", "0px"); hero?.style.setProperty("--hero-shift-y", "0px"); };
    if (hero && finePointer) { hero.addEventListener("pointermove", onMove); hero.addEventListener("pointerleave", onLeave); }

    // If the visitor turns on reduced motion mid-visit, show everything.
    const onReduce = () => { if (reduce.matches) { document.querySelectorAll("[data-reveal='']").forEach((el) => el.setAttribute("data-reveal", "in")); root.classList.remove("motion-ready"); } };
    reduce.addEventListener("change", onReduce);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      reduce.removeEventListener("change", onReduce);
      if (hero) { hero.removeEventListener("pointermove", onMove); hero.removeEventListener("pointerleave", onLeave); }
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(queued);
    };
  }, []);
  return null;
}
