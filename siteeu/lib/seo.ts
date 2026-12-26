import { experienceDuration, experiences, type Experience } from "./experiences.ts";
import { faqs, travelNotes } from "./travel-notes.ts";
import { guidesReviewedAt, relatedGuideSlugs, travelGuides } from "./travel-guides.ts";
import { tipFaqs, tipSources, travelTipsImage, travelTipsPath, travelTipsPublishedAt, travelTipsReviewedAt } from "./travel-tips.ts";
import { localPath, siteConfig, textFor, type Locale } from "./site-config.ts";

export const publicPaths = ["/", "/experiences", "/plan-your-trip", "/travel-notes", "/spain-travel-tips", "/reviews", "/privacy", "/booking-terms", "/legal", ...experiences.map(x => `/experiences/${x.slug}`), ...travelNotes.map(x => `/travel-notes/${x.slug}`), ...travelGuides.map(x => `/${x.slug}`)];
export function canonicalUrl(path: string, locale: Locale = "en") {
  return `${siteConfig.url}${localPath(path.replace(/\/$/, "") || "/", locale).replace(/\/?$/, "/")}`;
}
export function languageAlternates(path: string) {
  return { en: canonicalUrl(path), es: canonicalUrl(path, "es"), "x-default": canonicalUrl(path) };
}

const sectionCopy: Record<string, { en: [string, string]; es: [string, string] }> = {
  "/": {
    en: ["Barcelona for Sri Lankans · Private Guides & Experiences", "Explore Barcelona with experienced tour guides and Sri Lankan hospitality. Request Sinhala or Tamil, plan family visits and find local food advice."],
    es: ["Esrilanqueses en Barcelona · Guías y experiencias", "Barcelona para esrilanqueses: guías turísticos experimentados, visitas familiares y recursos para estudiantes. Solicita cingalés o tamil, según disponibilidad."],
  },
  "/experiences": {
    en: ["Private Barcelona Tours, Day Trips & Itineraries", "Private Barcelona tours, day trips and 3- or 4-day itineraries: Gaudí, beaches, Barça, the old town, Montserrat, Girona, Mallorca and Ibiza. Request a quote."],
    es: ["Tours privados, excursiones e itinerarios en Barcelona", "Tours privados, excursiones e itinerarios de 3 o 4 días: Gaudí, playas, Barça, casco antiguo, Montserrat, Girona, Mallorca e Ibiza. Pide tu presupuesto."],
  },
  "/plan-your-trip": {
    en: ["Plan Your Personal Barcelona Trip", "Request a personal Barcelona itinerary. Share your dates, group, language and interests to find an experienced tour guide, with a written quote before payment."],
    es: ["Planea tu viaje personal a Barcelona", "Solicita una ruta personal por Barcelona. Indica fechas, grupo, idioma e intereses y recibe un presupuesto por escrito antes de pagar."],
  },
  "/travel-notes": {
    en: ["Barcelona Travel Guides & Local Notes", "Practical Barcelona guides for Sri Lankan travellers, familiar food, first days in the city and slower local discoveries from Ayubowan Barcelona."],
    es: ["Guías y consejos locales de Barcelona", "Guías de Barcelona para viajeros de Sri Lanka, sabores familiares, primeros días en la ciudad y descubrimientos tranquilos de Ayubowan Barcelona."],
  },
  "/spain-travel-tips": {
    en: ["Spain Travel Tips: Stay Safe and Avoid Pickpockets", "Is Spain safe? Practical travel tips for Barcelona and beyond: avoid pickpockets and tourist scams, read beach flags, and know what to do if you are robbed."],
    es: ["Consejos para viajar seguro por España y evitar robos", "¿Es seguro viajar a España? Consejos para Barcelona y todo el país: evita carteristas y estafas, entiende las banderas de playa y qué hacer si te roban."],
  },
  "/reviews": {
    en: ["Barcelona Tour Guide Reviews", "Read Ayubowan Barcelona reviews from travellers who explored the city with our private guides, or share your own experience of Barcelona and Catalonia."],
    es: ["Reseñas de guías en Barcelona", "Lee reseñas de Ayubowan Barcelona escritas por viajeros que descubrieron la ciudad con nuestros guías privados, o comparte tu propia experiencia."],
  },
  "/privacy": {
    en: ["Privacy Notice", "How Ayubowan Barcelona handles travel enquiries, personal data, optional Google Analytics and Meta advertising, cookie choices and your privacy requests."],
    es: ["Privacidad", "Cómo Ayubowan Barcelona trata solicitudes de viaje, datos personales, analítica y publicidad opcionales, preferencias de cookies y peticiones de privacidad."],
  },
  "/booking-terms": {
    en: ["Booking Terms", "Read how Ayubowan Barcelona enquiries, written quotes, confirmations, inclusions, payments and cancellation arrangements work before booking."],
    es: ["Condiciones de reserva", "Consulta cómo funcionan las solicitudes, presupuestos, confirmaciones, servicios, pagos y cancelaciones de Ayubowan Barcelona antes de reservar."],
  },
  "/legal": {
    en: ["Legal Notice", "Operator and contact information for Ayubowan Barcelona, an online booking and referral platform operated by TIPSTOTRIP TECHNOLOGIES S.L."],
    es: ["Aviso legal", "Información del operador y contacto de Ayubowan Barcelona, plataforma online de reservas y contactos de TIPSTOTRIP TECHNOLOGIES S.L."],
  },
};

/** Plain, search-friendly names for each experience. The poetic on-page H1 stays; titles, schema and AI summaries use these. */
export const experienceNames: Record<string, Record<Locale, string>> = {
  "barcelona-city-tour": { en: "Private Barcelona City Tour for Sri Lankan Travellers", es: "City tour privado por Barcelona para viajeros de Sri Lanka" },
  "barcelona-gaudi": { en: "Private Gaudí Tour in Barcelona", es: "Tour privado de Gaudí en Barcelona" },
  montserrat: { en: "Montserrat Day Trip from Barcelona", es: "Excursión a Montserrat desde Barcelona" },
  "costa-brava": { en: "Costa Brava Day Trip from Barcelona", es: "Excursión a la Costa Brava desde Barcelona" },
  "food-and-old-town": { en: "Barcelona Food & Old Town Walk", es: "Ruta gastronómica por el casco antiguo" },
  "airport-welcome": { en: "Barcelona Airport Welcome Service", es: "Bienvenida en el aeropuerto de Barcelona" },
  "shopping-and-concierge": { en: "Barcelona Shopping & Concierge Day", es: "Día de compras y concierge en Barcelona" },
  "camp-nou-barca": { en: "Camp Nou & Barça Museum Visit", es: "Visita al Camp Nou y Museo del Barça" },
  "gothic-quarter": { en: "Gothic Quarter Private Walking Tour", es: "Visita privada al Barrio Gótico" },
  "barcelona-nightlife": { en: "Barcelona Nightlife Tour with a Local Host", es: "Plan nocturno en Barcelona: planes de noche con anfitrión" },
  "barcelona-city-beaches": { en: "Barcelona City Beaches Guided Day", es: "Día guiado por las playas de Barcelona" },
  "mallorca-island-escape": { en: "Private Mallorca Day Tour", es: "Excursión privada por Mallorca" },
  "ibiza-old-town-and-coast": { en: "Ibiza Old Town & Coast Private Tour", es: "Tour privado por Dalt Vila y la costa de Ibiza" },
  "penedes-vineyards-and-cava": { en: "Penedès Wine & Cava Day Trip", es: "Excursión de vino y cava al Penedès" },
  "girona-old-town": { en: "Girona Day Trip from Barcelona", es: "Excursión a Girona desde Barcelona" },
  "barcelona-3-day-itinerary": { en: "Barcelona 3-Day Itinerary with a Guide", es: "Itinerario de 3 días en Barcelona con guía" },
  "barcelona-4-day-itinerary": { en: "Barcelona 4-Day Itinerary with a Guide", es: "Itinerario de 4 días en Barcelona con guía" },
  "barcelona-honeymoon-3-day": { en: "Barcelona Honeymoon: 3-Day Itinerary", es: "Luna de miel en Barcelona: 3 días" },
  "barcelona-honeymoon-4-day": { en: "Barcelona Honeymoon: 4-Day Itinerary", es: "Luna de miel en Barcelona: 4 días" },
  "barcelona-small-groups-3-day": { en: "Barcelona in 3 Days for Families & Friends", es: "Barcelona en 3 días para familias y amigos" },
  "barcelona-small-groups-4-day": { en: "Barcelona in 4 Days for Families & Friends", es: "Barcelona en 4 días para familias y amigos" },
  "barcelona-3-day-economy-dorm": { en: "Barcelona 3-Day Budget Package: Hostel Dorm Bed", es: "Barcelona en 3 días low cost: cama en hostel" },
  "barcelona-3-day-economy-private-room": { en: "Barcelona 3-Day Economy Package: Private Room", es: "Barcelona en 3 días económico: habitación privada" },
  "barcelona-3-day-smart-budget-hotel": { en: "Barcelona 3-Day Smart Budget Package: 2-Star Hotel", es: "Barcelona en 3 días: hotel de 2 estrellas y desayuno" },
};
/** Hand-written search snippets for pages with clear search demand (Search Console, Dec 2026). Keep under ~160 chars. */
export const experienceMetaDescriptions: Record<string, Record<Locale, string>> = {
  "barcelona-city-tour": {
    en: "Private Barcelona city tour for Sri Lankan travellers and families: bus views, Gaudí and the sea with your own guide. Sinhala or Tamil on request. From €120.",
    es: "City tour privado por Barcelona para viajeros de Sri Lanka: bus turístico, Gaudí y el mar con tu guía. Cingalés o tamil bajo petición. Desde 120 €.",
  },
  "barcelona-nightlife": {
    en: "Barcelona at night with a private host: tapas in El Born, live jazz or flamenco and a planned ride home. A relaxed 4-hour evening from €160 for two.",
    es: "Plan nocturno en Barcelona con anfitrión privado: tapas en El Born, jazz o flamenco y vuelta organizada. Planes de noche de 4 horas desde 160 € para dos.",
  },
};

for (const [slug, stay, price] of [["barcelona-3-day-economy-dorm", ["a hostel dorm bed", "cama en dormitorio de hostel"], 199], ["barcelona-3-day-economy-private-room", ["a private room", "habitación privada"], 299], ["barcelona-3-day-smart-budget-hotel", ["a 2-star hotel + breakfast", "hotel 2 estrellas + desayuno"], 349]] as const) {
  experienceMetaDescriptions[slug] = {
    en: `Budget Barcelona in 3 days: 3 nights in ${stay[0]}, T-casual card and a guided route via Gaudí, the old town, coast and Montjuïc. From €${price} pp.`,
    es: `Barcelona en 3 días low cost: 3 noches en ${stay[1]}, T-casual y ruta guiada por Gaudí, casco antiguo, costa y Montjuïc. Desde ${price} € p. p.`,
  };
}

/** A two-sentence direct answer shown under the H1 (answer-engine friendly). Must stay true to the page. */
export const experienceAnswers: Record<string, Record<Locale, string>> = {
  "barcelona-city-tour": {
    en: "This is a four-hour private Barcelona city tour built around the hop-on hop-off bus: an experienced guide helps you pick the stops, walks you to Gaudí landmarks or the seafront and explains the city as you go. Bus and attraction tickets are bought separately; guiding starts from €120 for 1–2 travellers.",
    es: "Es un city tour privado de cuatro horas por Barcelona en torno al bus turístico: un guía experimentado te ayuda a elegir paradas, te acompaña a obras de Gaudí o al mar y te cuenta la ciudad. Los billetes del bus y las entradas son aparte; el guía cuesta desde 120 € para 1–2 viajeros.",
  },
  "barcelona-nightlife": {
    en: "A private four-hour night out in Barcelona: tapas in El Born or the Gothic Quarter, live jazz, flamenco or a cocktail bar, and a planned journey home. Your host books around your taste; food, drinks and tickets are paid separately.",
    es: "Un plan nocturno privado de cuatro horas en Barcelona: tapas en El Born o el Gótico, jazz en directo, flamenco o un bar de cócteles, y la vuelta organizada. Tu anfitrión reserva según tus gustos; comida, bebidas y entradas se pagan aparte.",
  },
};

/** Extra page-specific questions, appended to the data-derived FAQ (and its FAQPage schema). */
const experienceExtraFaqs: Record<string, Record<Locale, [string, string][]>> = {
  "barcelona-city-tour": {
    en: [
      ["Is this a bus tour or a walking tour of Barcelona?", "Both. You ride the shared Barcelona City Tour hop-on hop-off bus between areas and walk with your private guide at the stops you choose, such as Sagrada Família, La Pedrera, Montjuïc or the seafront."],
      ["Is there a Barcelona city tour for Sri Lankan travellers?", "Yes. Ayubowan Barcelona is run with Sri Lankan hospitality in mind: you can request a Sinhala- or Tamil-speaking guide, mention food preferences, and plan a slower pace for family. Guide language is subject to availability and confirmed in your written quote."],
    ],
    es: [
      ["¿Es un tour en bus o a pie por Barcelona?", "Ambas cosas. Usas el bus turístico compartido de Barcelona City Tour para moverte entre zonas y caminas con tu guía privado en las paradas que elijas, como la Sagrada Família, La Pedrera, Montjuïc o el mar."],
      ["¿Hay un city tour por Barcelona para viajeros de Sri Lanka?", "Sí. Ayubowan Barcelona nace de la hospitalidad de Sri Lanka: puedes pedir un guía que hable cingalés o tamil, indicar tus preferencias de comida y planear un ritmo tranquilo para la familia. El idioma del guía depende de la disponibilidad y se confirma en el presupuesto por escrito."],
    ],
  },
  "barcelona-nightlife": {
    en: [
      ["What is a good night plan in Barcelona for first-timers?", "Start with tapas in El Born around 19:30–20:00, continue to live jazz or flamenco near Plaça Reial, then finish with a cocktail or a walk. Spaniards dine late, so clubs only get busy after midnight."],
      ["Is it alcohol-free friendly?", "Yes. Drinks are always optional and your host can choose places with good non-alcoholic options, tea or desserts."],
    ],
    es: [
      ["¿Qué plan nocturno en Barcelona recomiendas para una primera visita?", "Empieza con tapas en El Born hacia las 19:30–20:00, sigue con jazz o flamenco en directo cerca de Plaça Reial y termina con un cóctel o un paseo. Se cena tarde, así que las discotecas se animan después de medianoche."],
      ["¿Hay planes de noche sin alcohol?", "Sí. La bebida es siempre opcional y tu anfitrión puede elegir sitios con buenas opciones sin alcohol, té o postres."],
    ],
  },
};

export function experienceName(experience: Experience, locale: Locale) {
  return experienceNames[experience.slug]?.[locale] ?? experience[locale].title;
}

/** Visible, data-derived answers for each experience page (also published as FAQPage). */
export function experienceFaqs(experience: Experience, locale: Locale): [string, string][] {
  const copy = experience[locale];
  const name = experienceName(experience, locale);
  const t = (en: string, es: string) => textFor(locale, en, es);
  const duration = experienceDuration(experience, locale);
  const list = (items: string[]) => items.join("; ");
  const pace = copy.pace.replace(/\.$/, "");
  return [
    [t(`How long is the ${name}?`, `¿Cuánto dura «${name}»?`), t(`Plan for about ${duration}. ${pace}. Your final timings are agreed before booking.`, `${experience.days ? "Unos" : experience.hours === 1 ? "Aproximadamente" : "Unas"} ${duration}. ${pace}. El horario final se acuerda antes de reservar.`)],
    [t(`Who is the ${name} best for?`, `¿Para quién es ideal «${name}»?`), experience.economy ? t(`${copy.bestFor.replace(/\.$/, "")}. A local travel guide joins you on the three itinerary days, and the price covers your accommodation and T-casual card; solo travellers pay the same per-person price.`, `${copy.bestFor.replace(/\.$/, "")}. Un guía turístico local te acompaña en los tres días del itinerario, y el precio cubre el alojamiento y la tarjeta T-casual; los viajeros solos pagan el mismo precio por persona.`) : t(`${copy.bestFor.replace(/\.$/, "")}. It is a private experience for your group only, shaped around your interests and pace.`, `${copy.bestFor.replace(/\.$/, "")}. Es una experiencia privada solo para tu grupo, adaptada a tus intereses y ritmo.`)],
    [t("What is included, and what should I budget for separately?", "¿Qué incluye y qué debo presupuestar aparte?"), t(`Proposed inclusions: ${list(copy.included)}. Budget separately for: ${list(copy.excluded)}.`, `Servicios propuestos: ${list(copy.included)}. A presupuestar aparte: ${list(copy.excluded)}.`)],
    [t("How much does it cost?", "¿Cuánto cuesta?"), experience.packagePrice
      ? t(`From €${experience.packagePrice.from} ${experience.packagePrice.unit === "couple" ? "per couple" : "per person"}${experience.packagePrice.solo ? ` (solo traveller from €${experience.packagePrice.solo})` : ""}. ${experience.packagePrice.basis.en}.${experience.packagePrice.upgrade ? ` ${experience.packagePrice.upgrade.en}.` : ""} Dates, hotel availability and the final total are confirmed in writing before you pay.`, `Desde ${experience.packagePrice.from} € ${experience.packagePrice.unit === "couple" ? "por pareja" : "por persona"}${experience.packagePrice.solo ? ` (viajero solo desde ${experience.packagePrice.solo} €)` : ""}. ${experience.packagePrice.basis.es}.${experience.packagePrice.upgrade ? ` ${experience.packagePrice.upgrade.es}.` : ""} Fechas, disponibilidad del hotel y total final se confirman por escrito antes del pago.`)
      : experience.price === null
      ? t("The price is quoted personally for your dates, group size and chosen admissions. You receive a written quote and pay only after you accept it.", "El precio se calcula según tus fechas, el tamaño del grupo y las entradas elegidas. Recibes un presupuesto por escrito y solo pagas si lo aceptas.")
      : t(`Indicative hosting starts from €${experience.price} per private group of 1–2 travellers. Tickets, meals and transport are separate unless your written quote includes them, and the final price is confirmed before you pay.`, `La estimación del anfitrión empieza en ${experience.price} € por grupo privado de 1–2 viajeros. Entradas, comidas y transporte son aparte salvo que el presupuesto los incluya; el precio final se confirma antes de pagar.`)],
    [t("Can the guide speak Sinhala or Tamil?", "¿El guía puede hablar cingalés o tamil?"), t("You can request English, Spanish, Sinhala or Tamil when you enquire. Language and guide availability are confirmed in your written quote before booking.", "Puedes pedir inglés, español, cingalés o tamil en tu solicitud. El idioma y la disponibilidad del guía se confirman en el presupuesto antes de reservar.")],
    ...(experienceExtraFaqs[experience.slug]?.[locale] ?? []),
    [t("How do I book?", "¿Cómo se reserva?"), t("Send your dates, group and interests through the enquiry form on this page, Plan your trip or WhatsApp. Ayubowan Barcelona replies with a written quote; the booking is confirmed only after you accept the quote and pay.", "Envía tus fechas, grupo e intereses con el formulario de esta página, en Planea tu viaje o por WhatsApp. Ayubowan Barcelona responde con un presupuesto por escrito; la reserva se confirma solo cuando lo aceptas y pagas.")],
  ];
}

const brandSuffix = " | Ayubowan Barcelona";
export function pageDetails(path: string, locale: Locale) {
  const experience = experiences.find(x => path === `/experiences/${x.slug}`);
  const note = travelNotes.find(x => path === `/travel-notes/${x.slug}`);
  const guide = travelGuides.find(x => path === `/${x.slug}`);
  const [sectionTitle, sectionDescription] = sectionCopy[path]?.[locale] ?? sectionCopy["/"][locale];
  const title = experience?.[locale].title ?? note?.title[locale] ?? guide?.title[locale] ?? sectionTitle;
  const description = experience?.[locale].description ?? note?.description[locale] ?? guide?.description[locale] ?? sectionDescription;
  // Search titles: keyword-led names for experiences; drop the brand suffix when it would be truncated in results.
  const searchTitle = path === "/" ? textFor(locale, "Ayubowan Barcelona | Private Guides for Sri Lankan Travellers", "Ayubowan Barcelona | Guías privados para viajeros de Sri Lanka") : experience ? experienceName(experience, locale) : title;
  const metaTitle = path === "/" || searchTitle.length + brandSuffix.length > 65 ? { absolute: searchTitle } : searchTitle;
  let metaDescription = (experience && experienceMetaDescriptions[experience.slug]?.[locale]) || description;
  if (experience && !experienceMetaDescriptions[experience.slug] && description.length < 120) {
    const extra = experience.packagePrice ? textFor(locale, `${experienceDuration(experience, locale)} with 4-star hotel, breakfast and guide. From €${experience.packagePrice.from} ${experience.packagePrice.unit === "couple" ? "per couple" : "per person"}.`, `${experienceDuration(experience, locale)} con hotel de 4 estrellas, desayuno y guía. Desde ${experience.packagePrice.from} € ${experience.packagePrice.unit === "couple" ? "por pareja" : "por persona"}.`) : textFor(locale, `Private, ${experienceDuration(experience, locale)}, with an experienced tour guide. Request a quote.`, `Privada, ${experienceDuration(experience, locale)}, con guía turístico experimentado. Pide presupuesto.`);
    if (description.length + extra.length < 160) metaDescription = `${description} ${extra}`;
  }
  return {
    title, description, metaTitle, metaDescription,
    image: experience?.image ?? note?.image ?? guide?.image ?? (path === travelTipsPath ? travelTipsImage.src : "/images/barcelona.webp"),
    imageAlt: experience?.imageAlt ?? note?.alt ?? guide?.imageAlt[locale] ?? (path === travelTipsPath ? travelTipsImage.alt[locale] : undefined) ?? textFor(locale, "Barcelona and Sagrada Família", "Barcelona y la Sagrada Família"),
    experience, note, guide,
  };
}

export function structuredData(path: string, locale: Locale) {
  const { title, description, image, experience, note, guide } = pageDetails(path, locale);
  const url = canonicalUrl(path, locale);
  const organizationId = `${siteConfig.url}/#organization`;
  const websiteId = `${siteConfig.url}/#website`;
  const pageId = `${url}#webpage`;
  const graph: Record<string, unknown>[] = [
    { "@type": "Organization", "@id": organizationId, name: siteConfig.name, legalName: siteConfig.operatorName, logo: { "@type": "ImageObject", url: `${siteConfig.url}/brand/ayubowan-symbol.png`, width: 512, height: 512 }, url: `${siteConfig.url}/`, sameAs: Object.values(siteConfig.socialProfiles), email: siteConfig.contactEmail, description: "Online booking and referral platform connecting travellers with experienced tour guides in Barcelona and Catalonia. Ayubowan collects payment; experienced tour guides deliver the experiences.", telephone: `+${siteConfig.whatsappNumber}`, areaServed: [{ "@type": "City", name: "Barcelona" }, { "@type": "AdministrativeArea", name: "Catalonia" }], contactPoint: { "@type": "ContactPoint", contactType: "Travel enquiries", telephone: `+${siteConfig.whatsappNumber}`, email: siteConfig.contactEmail, url: canonicalUrl("/plan-your-trip"), availableLanguage: ["English", "Spanish", "Sinhala", "Tamil"] } },
    { "@type": "WebSite", "@id": websiteId, name: siteConfig.name, url: `${siteConfig.url}/`, inLanguage: ["en", "es"], publisher: { "@id": organizationId } },
    { "@type": "WebPage", "@id": pageId, url, name: title, description, inLanguage: locale, isPartOf: { "@id": websiteId }, about: { "@id": organizationId }, primaryImageOfPage: { "@type": "ImageObject", url: `${siteConfig.url}${image}` } },
  ];
  if (path !== "/") {
    const crumbs = [{ name: textFor(locale, "Home", "Inicio"), item: canonicalUrl("/", locale) }];
    if (experience) crumbs.push({ name: textFor(locale, "Experiences", "Experiencias"), item: canonicalUrl("/experiences", locale) });
    else if (guide || note) crumbs.push({ name: textFor(locale, "Travel notes", "Notas de viaje"), item: canonicalUrl("/travel-notes", locale) });
    crumbs.push({ name: title, item: url });
    graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })) });
    graph[2].breadcrumb = { "@id": `${url}#breadcrumbs` };
  }
  if (experience) {
    const copy = experience[locale];
    const images = [image, ...(experience.gallery ?? []).map(photo => photo.src)].filter((src, i, all) => all.indexOf(src) === i).map(src => `${siteConfig.url}${src}`);
    graph.push({ "@type": "TouristTrip", "@id": `${url}#experience`, name: experienceName(experience, locale), alternateName: title, description: copy.intro, image: images, url, inLanguage: locale, touristType: ["Private groups", copy.bestFor], itinerary: { "@type": "ItemList", numberOfItems: copy.stops.length, itemListElement: copy.stops.map((stop, i) => ({ "@type": "ListItem", position: i + 1, name: stop.title, description: stop.description })) }, mainEntityOfPage: { "@id": pageId } });
    graph[2].mainEntity = { "@id": `${url}#experience` };
  }
  if (guide || note) {
    graph.push({ "@type": "Article", "@id": `${url}#article`, headline: title, description, image: `${siteConfig.url}${image}`, url, inLanguage: locale, author: { "@id": organizationId }, publisher: { "@id": organizationId }, mainEntityOfPage: { "@id": pageId }, ...(guide ? { datePublished: guide.publishedAt ?? guidesReviewedAt, dateModified: guide.reviewedAt ?? guidesReviewedAt, citation: guide.sources.map(source => source.url) } : {}) });
    graph[2].mainEntity = { "@id": `${url}#article` };
  }
  if (guide) {
    graph[2].dateModified = guide.reviewedAt ?? guidesReviewedAt;
    graph[2].relatedLink = (relatedGuideSlugs[guide.slug] ?? []).map(slug => canonicalUrl(`/${slug}`, locale));
  }
  if (path === travelTipsPath) {
    graph.push({ "@type": "Article", "@id": `${url}#article`, headline: title, description, image: `${siteConfig.url}${image}`, url, inLanguage: locale, author: { "@id": organizationId }, publisher: { "@id": organizationId }, mainEntityOfPage: { "@id": pageId }, datePublished: travelTipsPublishedAt, dateModified: travelTipsReviewedAt, citation: tipSources.map(source => source.url) });
    graph[2].mainEntity = { "@id": `${url}#article` };
    graph[2].dateModified = travelTipsReviewedAt;
  }
  const listed = path === "/experiences" ? experiences : path === "/" ? experiences.filter(item => item.category === "multi-day") : [];
  if (listed.length) {
    graph.push({ "@type": "ItemList", "@id": `${url}#experiences`, name: path === "/" ? textFor(locale, "Multi-day Barcelona itineraries", "Itinerarios de varios días en Barcelona") : textFor(locale, "Private Barcelona experiences", "Experiencias privadas en Barcelona"), numberOfItems: listed.length, itemListElement: listed.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: experienceName(item, locale), url: canonicalUrl(`/experiences/${item.slug}`, locale) })) });
  }
  const questions = guide?.faqs.map(faq => [faq.question[locale], faq.answer[locale]]) ?? (experience ? experienceFaqs(experience, locale) : path === travelTipsPath ? tipFaqs[locale] : ["/", "/experiences"].includes(path) ? faqs.map(faq => faq[locale]) : []);
  if (questions.length) {
    graph.push({ "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: locale, isPartOf: { "@id": pageId }, mainEntity: questions.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
    graph[2].hasPart = { "@id": `${url}#faq` };
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
