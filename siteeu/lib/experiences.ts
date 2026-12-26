import type { Locale } from "./site-config";
import type { transportGuides } from "./transport-guides";
import { economyPackages, multiDayItineraries } from "./multi-day-itineraries.ts";

export type Category = "city" | "day-trip" | "concierge" | "multi-day";
type LocalisedCopy = Record<Locale, string>;
export type ExperiencePhoto = {
  src: string; alt: LocalisedCopy; caption: LocalisedCopy; contain?: boolean; position?: string;
  credit?: { name: string; url: string; license?: string; licenseUrl?: string; note?: LocalisedCopy };
};
export type ExperienceTicketGuide = {
  reviewedAt: string;
  note?: LocalisedCopy;
  options: {
    title: LocalisedCopy;
    price: number | null;
    priceType: "from" | "online" | "variable" | "free" | "standard";
    description: LocalisedCopy;
    url: string;
  }[];
};
export type PackagePrice = {
  from: number;
  unit: "person" | "couple";
  solo?: number;
  basis: LocalisedCopy;
  upgrade?: LocalisedCopy;
};
export type Experience = {
  slug: string;
  category: Category;
  price: number | null;
  hours: number;
  /** Set for multi-day itineraries; shown instead of hours. */
  days?: number;
  /** Fixed package price (hotel, breakfast, transport and guide); shown instead of a quote. */
  packagePrice?: PackagePrice;
  /** Economy 3-day packages: the stay shown on tiles, plus the flyer tips. Listed in their own home section. */
  economy?: { stay: LocalisedCopy; tips: LocalisedCopy[] };
  transport: keyof typeof transportGuides;
  image: string;
  imageAlt: string;
  gallery?: ExperiencePhoto[];
  imageCredit?: { name: string; url: string };
  planningLinks?: { url: string; en: string; es: string }[];
  ticketGuide?: ExperienceTicketGuide;
  en: ExperienceCopy;
  es: ExperienceCopy;
};
type ExperienceCopy = {
  title: string; eyebrow: string; description: string; intro: string;
  stops: { title: string; description: string }[];
  included: string[]; excluded: string[]; pace: string; bestFor: string;
  imageNote?: string;
};

export const experiences: Experience[] = [
  {
    slug: "barcelona-city-tour", transport: "cityTour", category: "city", price: 120, hours: 4,
    image: "/images/barcelona-city-tour.webp", imageAlt: "A red Barcelona City Tour open-top sightseeing bus on a Barcelona street",
    gallery: [
      { src: "/images/barcelona-city-tour.webp", alt: { en: "A red Barcelona City Tour double-decker sightseeing bus in Barcelona", es: "Un autobús turístico rojo de dos pisos de Barcelona City Tour en Barcelona" }, caption: { en: "Barcelona City Tour · A different view of the city", es: "Barcelona City Tour · Otra mirada a la ciudad" }, credit: { name: "Henry Burrows / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_City_Tour_(48688406542).jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", note: { en: "Photographed 2019; resized to WebP; display crop. Illustrative fleet image.", es: "Fotografía de 2019; adaptada a WebP; recorte de visualización. Imagen ilustrativa de la flota." } }, position: "center" },
      { src: "/images/gaudi-sagrada.webp", alt: { en: "Sagrada Família’s sculptural Passion façade", es: "La fachada escultórica de la Pasión de la Sagrada Família" }, caption: { en: "Hop off · Discover Gaudí at street level", es: "Baja del bus · Descubre a Gaudí a pie de calle" }, credit: { name: "Julian Tong / Unsplash", url: "https://unsplash.com/photos/D5NnisAKb4k" } },
      { src: "/images/barcelona-beaches.webp", alt: { en: "Barcelona’s Mediterranean waterfront and city beaches", es: "El litoral mediterráneo y las playas urbanas de Barcelona" }, caption: { en: "The coast · A little Mediterranean pause", es: "La costa · Una pausa mediterránea" }, credit: { name: "Corey Buckley / Unsplash", url: "https://unsplash.com/photos/a-beach-with-a-lot-of-people-on-it-awRMzLuVN8A" } },
    ],
    planningLinks: [
      { url: "https://barcelona.city-tour.com/", en: "Barcelona City Tour · official website & tickets", es: "Barcelona City Tour · web oficial y billetes" },
      { url: "https://barcelona.city-tour.com/en/map-schedule", en: "Official route map, stops & current timetable", es: "Mapa oficial, paradas y horarios actuales" },
      { url: "https://barcelona.city-tour.com/en/routes", en: "Compare the Green & Orange routes", es: "Compara las rutas Verde y Naranja" },
    ],
    ticketGuide: {
      reviewedAt: "2026-10-19",
      note: { en: "Adult online starting fares checked on the operator’s website. The standard adult fares are €33 for 24 hours and €44 for 48 hours; online discounts can change. Child and reduced fares have separate eligibility rules. Tickets are per traveller, paid separately to Barcelona City Tour, and do not include attraction admission. Ayubowan’s €120 estimate is for four hours of private guiding for 1–2 travellers, not the bus ticket. The sightseeing bus is shared with other passengers; Ayubowan is not the bus operator.", es: "Precios online iniciales para adultos revisados en la web del operador. Las tarifas estándar para adultos son 33 € por 24 horas y 44 € por 48 horas; los descuentos online pueden cambiar. Las tarifas infantiles y reducidas tienen requisitos propios. Los billetes son por viajero, se pagan aparte a Barcelona City Tour y no incluyen entradas a monumentos. La estimación de 120 € de Ayubowan corresponde a cuatro horas de guía privado para 1–2 viajeros, no al billete del bus. El autobús se comparte con otros pasajeros; Ayubowan no es el operador del bus." },
      options: [
        { title: { en: "Barcelona City Tour · 24 hours", es: "Barcelona City Tour · 24 horas" }, price: 29.70, priceType: "from", description: { en: "Online adult ticket per person, with hop-on hop-off travel on the two daytime routes during its validity. Standard adult fare €33. Confirm the current offer, date and conditions directly.", es: "Billete online para adulto por persona, con subidas y bajadas en las dos rutas diurnas durante su validez. Tarifa estándar 33 €. Confirma la oferta, fecha y condiciones directamente." }, url: "https://barcelona.city-tour.com/en/tickets" },
        { title: { en: "Barcelona City Tour · 48 hours", es: "Barcelona City Tour · 48 horas" }, price: 39.60, priceType: "from", description: { en: "Online adult ticket per person for a slower two-day visit. Standard adult fare €44. This extends the operator’s bus ticket, not your four-hour Ayubowan guide booking.", es: "Billete online para adulto por persona para una visita más tranquila de dos días. Tarifa estándar 44 €. Amplía la validez del billete del operador, no la reserva de cuatro horas del guía de Ayubowan." }, url: "https://barcelona.city-tour.com/en/tickets" },
        { title: { en: "Optional landmark visits", es: "Visitas opcionales a monumentos" }, price: null, priceType: "variable", description: { en: "Sagrada Família, Park Güell, museums, rooftops and any optional cruise require their own tickets or a suitable operator combination. Check timed admission before choosing a stop.", es: "Sagrada Família, Park Güell, museos, azoteas y cruceros opcionales requieren sus propias entradas o una combinación adecuada del operador. Comprueba los horarios de acceso antes de elegir una parada." }, url: "https://barcelona.city-tour.com/en/rates" },
      ],
    },
    en: {
      title: "Barcelona City Tour · Hop on, discover more", eyebrow: "THE CITY, FROM A NEW PERSPECTIVE",
      description: "Open-top views, Gaudí landmarks and a pause by the sea. Plan a personal day around Barcelona City Tour’s hop-on hop-off bus, with an experienced Ayubowan tour guide.",
      intro: "Get your bearings from the top deck, then step into the Barcelona that interests you. We sketch a four-hour outing around selected stops on Barcelona City Tour’s shared sightseeing buses, with a private experienced tour guide subject to confirmation. Choose one route or a few favourite stops; completing both routes and every interior visit in four hours is not realistic. The operator’s multilingual audio guide is separate from your Ayubowan guide; Sinhala and Tamil are not listed among its onboard audio languages.",
      stops: [
        { title: "A warm welcome & a route that fits", description: "Meet your guide at an agreed central stop, such as Plaça Catalunya. Check your separately purchased 24- or 48-hour ticket, current service notices and the stops that best match your pace." },
        { title: "Find your Barcelona from the top deck", description: "Join the shared open-top bus for a panoramic introduction. A complete route takes roughly 2–2.5 hours without sightseeing breaks; choose your stops together rather than rushing to see everything." },
        { title: "Orange Route · Gaudí or Montjuïc", description: "Pick a section of the Orange Route for La Pedrera, Sagrada Família or Montjuïc’s cultural sights. Hop off for an exterior walk and stories; any interior visit needs separate admission and enough time." },
        { title: "Green Route · the coast or Park Güell", description: "As an alternative, follow the Green Route towards the seafront or Park Güell. Reaching attractions from a bus stop can involve walking and hills. We agree the route and any timed park admission before the day." },
        { title: "A little pause & your next chapter", description: "Make time for a drink or a waterfront stroll, paid separately where needed. Finish at an agreed stop; your guide’s booked time ends there, while you can continue using your own bus ticket until it expires." },
      ],
      included: ["Four-hour private guiding plan for 1–2 travellers, subject to confirmation", "Personal route planning around selected bus stops", "Exterior sightseeing walks and local context", "Meeting-point and onward-journey advice"],
      excluded: ["Barcelona City Tour tickets for each traveller and any required guide ticket", "Attraction, museum, rooftop and cruise tickets", "Meals, drinks, shopping and hotel transfers", "Guiding beyond the agreed four hours"],
      pace: "Four-hour guide option; shared bus rides with optional walks and boarding queues", bestFor: "First-time visitors, families and travellers who enjoy panoramic city views",
    },
    es: {
      title: "Barcelona City Tour · Sube y descubre más", eyebrow: "LA CIUDAD DESDE OTRA PERSPECTIVA",
      description: "Vistas desde el bus, monumentos de Gaudí y una pausa junto al mar. Planea un día personal con el bus turístico de Barcelona City Tour y un guía experimentado de Ayubowan.",
      intro: "Oriéntate desde el piso superior y baja a descubrir la Barcelona que más te interesa. Diseñamos una salida de cuatro horas por paradas elegidas de los autobuses compartidos de Barcelona City Tour, con un guía privado experimentado bajo confirmación. Elige una ruta o unas pocas paradas: no es realista completar ambas rutas y todas las visitas interiores en cuatro horas. La audioguía multilingüe del operador es distinta del guía de Ayubowan; el cingalés y el tamil no figuran entre los idiomas del audio a bordo.",
      stops: [
        { title: "Una cálida bienvenida y una ruta a tu medida", description: "Encuentra al guía en una parada céntrica acordada, como Plaça Catalunya. Revisad tu billete de 24 o 48 horas comprado aparte, los avisos del servicio y las paradas adecuadas para tu ritmo." },
        { title: "Descubre Barcelona desde el piso superior", description: "Sube al bus compartido para una primera mirada panorámica. Una ruta completa dura unas 2–2,5 horas sin visitas; elegid las paradas sin intentar verlo todo con prisas." },
        { title: "Ruta Naranja · Gaudí o Montjuïc", description: "Escoge un tramo de la Ruta Naranja para La Pedrera, Sagrada Família o los espacios culturales de Montjuïc. Baja para pasear y conocer su historia; los interiores requieren entrada aparte y tiempo suficiente." },
        { title: "Ruta Verde · la costa o Park Güell", description: "Como alternativa, sigue la Ruta Verde hacia el litoral o el Park Güell. Desde algunas paradas hay caminatas y pendientes. Acordamos la ruta y las entradas horarias antes de la visita." },
        { title: "Una pausa y tu siguiente descubrimiento", description: "Reserva un momento para tomar algo o pasear junto al mar, con consumiciones aparte. Termina en una parada acordada: allí finaliza el tiempo del guía, pero puedes seguir usando tu billete del bus hasta su vencimiento." },
      ],
      included: ["Plan de guía privado de cuatro horas para 1–2 viajeros, bajo confirmación", "Ruta personal por paradas seleccionadas", "Paseos exteriores y contexto local", "Consejos sobre encuentro y continuación del viaje"],
      excluded: ["Billetes de Barcelona City Tour para cada viajero y el guía si lo necesita", "Entradas a monumentos, museos, azoteas y cruceros", "Comidas, bebidas, compras y traslados del hotel", "Guía fuera de las cuatro horas acordadas"],
      pace: "Opción de guía de cuatro horas; bus compartido, paseos opcionales y colas de acceso", bestFor: "Primeras visitas, familias y amantes de las vistas panorámicas",
    },
  },
  {
    slug: "barcelona-gaudi", transport: "gaudi", category: "city", price: 120, hours: 4,
    image: "/images/gaudi-sagrada.webp", imageAlt: "A close-up of Sagrada Família’s Passion façade and its sculptural stonework",
    gallery: [
      {"src": "/images/gaudi-sagrada.webp", "alt": {"en": "Sagrada Família’s Passion façade sculptures and angular stonework in close-up", "es": "Esculturas y formas angulares de la fachada de la Pasión de la Sagrada Família, en primer plano"}, "caption": {"en": "Sagrada Família · Stories carved in stone", "es": "Sagrada Família · Historias esculpidas en piedra"}, "credit": {"name": "Julian Tong / Unsplash", "url": "https://unsplash.com/photos/D5NnisAKb4k"}, "position": "center"},
      {"src": "/images/gaudi-mila.webp", "alt": {"en": "Sculptural chimneys and terraces on the rooftop of Casa Milà, La Pedrera", "es": "Chimeneas escultóricas y terrazas en la azotea de Casa Milà, La Pedrera"}, "caption": {"en": "Casa Milà · Rooftops with imagination", "es": "Casa Milà · Azoteas con imaginación"}, "credit": {"name": "Sung Shin / Unsplash", "url": "https://unsplash.com/photos/LTCLy5ZFGrY"}, "position": "center"},
      {"src": "/images/gaudi-batllo.webp", "alt": {"en": "Casa Batlló’s illuminated façade and sculptural balconies on Passeig de Gràcia", "es": "La fachada iluminada y los balcones escultóricos de Casa Batlló en Passeig de Gràcia"}, "caption": {"en": "Casa Batlló · A little evening magic", "es": "Casa Batlló · Un poco de magia al anochecer"}, "credit": {"name": "Theodor Vasile / Unsplash", "url": "https://unsplash.com/photos/LSscVPEyQpI"}, "position": "center 60%"},
      {"src": "/images/gaudi-guell-dragon.webp", "alt": {"en": "Park Güell’s iconic El Drac salamander covered in colourful ceramic mosaics", "es": "El famoso dragón del Park Güell, una salamandra cubierta de mosaicos de cerámica de colores"}, "caption": {"en": "Park Güell · Meet the mosaic dragon", "es": "Park Güell · El dragón de mosaico"}, "credit": {"name": "William Avery / Wikimedia Commons", "url": "https://commons.wikimedia.org/wiki/File:Parc_G%C3%BCell_Dragon_Restored.jpg", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "note": {"en": "Resized to WebP; display crop", "es": "Adaptada a WebP; recorte de visualización"}}, "position": "center"},
      {"src": "/images/gaudi-guell.webp", "alt": {"en": "Park Güell’s mosaic-topped entrance pavilion with Barcelona beyond", "es": "Pabellón de entrada del Park Güell coronado de mosaicos, con Barcelona al fondo"}, "caption": {"en": "Park Güell · Colour above the city", "es": "Park Güell · Color sobre la ciudad"}, "credit": {"name": "Eduard Pretsi / Unsplash", "url": "https://unsplash.com/photos/7fGywDC1wcM"}, "position": "center 43%"},
      {"src": "/images/gaudi-vicens.webp", "alt": {"en": "Casa Vicens’s red brickwork, colourful ceramic tiles and patterned turret", "es": "Ladrillo rojo, azulejos de colores y torre decorada de Casa Vicens"}, "caption": {"en": "Casa Vicens · Where Gaudí’s story begins", "es": "Casa Vicens · Donde comienza la historia de Gaudí"}, "credit": {"name": "Kristijan Arsov / Unsplash", "url": "https://unsplash.com/photos/PjA3S5X3FAg"}, "position": "center"},
    ],
    planningLinks: [{ url: "https://casavicens.org/ca", en: "Casa Vicens · official visits & tickets", es: "Casa Vicens · visitas y entradas oficiales" }, { url: "https://parkguell.barcelona/en/planning-your-visit/prices-and-times", en: "Park Güell · official visit planning", es: "Park Güell · planificación oficial de la visita" }],
    ticketGuide: {
      reviewedAt: "2026-10-15",
      note: { en: "Four hours is the starting guiding option for this six-stop itinerary. Interior visits or a longer Park Güell visit may require extra time and transport, agreed in your quote. All admission tickets are separate, including Park Güell, rooftops, towers and premium visits; confirm timed-entry availability before booking.", es: "Cuatro horas es la opción inicial de guía para este itinerario de seis paradas. Las visitas interiores o una visita más larga al Park Güell pueden necesitar tiempo y transporte adicionales, acordados en el presupuesto. Todas las entradas se pagan aparte, incluidos el Park Güell, las azoteas, las torres y las visitas prémium; confirma la disponibilidad horaria antes de reservar." },
      options: [
        { title: { en: "Sagrada Família", es: "Sagrada Família" }, price: 26, priceType: "from", description: { en: "Standard basilica admission. Tower access from €36; the basilica’s guided visit from €30.", es: "Entrada general a la basílica. Con torre desde 36 €; visita guiada de la basílica desde 30 €." }, url: "https://sagradafamilia.org/en/tickets" },
        { title: { en: "Casa Batlló", es: "Casa Batlló" }, price: 29, priceType: "from", description: { en: "General Visit with an audio guide. Your date, time and ticket tier determine the final price.", es: "Visita general con audioguía. El precio final depende de la fecha, la hora y la categoría de entrada." }, url: "https://www.casabatllo.es/en/online-tickets/" },
        { title: { en: "Casa Milà · La Pedrera", es: "Casa Milà · La Pedrera" }, price: 29, priceType: "from", description: { en: "La Pedrera Essential, including the rooftop and video guide. Night visits are a separate ticket.", es: "La Pedrera Essential, con azotea y videoguía. La visita nocturna tiene una entrada diferente." }, url: "https://www.lapedrera.com/en/tickets/" },
        { title: { en: "Casa Vicens", es: "Casa Vicens" }, price: null, priceType: "variable", description: { en: "Gaudí’s first house in Barcelona. Admission is separate; choose your visit type and date on the official website to check the current price.", es: "La primera casa de Gaudí en Barcelona. La entrada se paga aparte; elige el tipo de visita y la fecha en la web oficial para consultar el precio actual." }, url: "https://casavicens.org/ca" },
        { title: { en: "Park Güell", es: "Park Güell" }, price: null, priceType: "variable", description: { en: "Park admission is separate. Check the official website for current tickets, entry times and availability for your date.", es: "La entrada al parque se paga aparte. Consulta en la web oficial las entradas, horarios y disponibilidad para tu fecha." }, url: "https://parkguell.barcelona/en/planning-your-visit/prices-and-times" },
      ],
    },
    en: {
      title: "Barcelona & the world of Gaudí", eyebrow: "THE CITY ESSENTIALS",
      description: "Extraordinary architecture, little local discoveries, and Barcelona at your own pace.",
      intro: "Get to know the Barcelona you’ve dreamed of, with a host who makes it feel familiar. From the extraordinary Sagrada Família to the elegant streets of Eixample, we shape the day around your curiosity, energy, and interests.",
      stops: [
        { title: "A warm welcome", description: "Meet your host at an agreed central location or arrange hotel pickup in your quote. Talk through the day over a relaxed introduction." },
        { title: "Sagrada Família", description: "Discover the stories behind Gaudí’s basilica from the outside. An interior visit can be arranged with separately purchased timed-entry tickets." },
        { title: "Casa Milà (La Pedrera)", description: "Discover the flowing stone façade and sculptural balconies of La Pedrera on Passeig de Gràcia. Stop for photographs; rooftop and interior access require a separate ticket and time agreed in advance." },
        { title: "Casa Batlló", description: "Continue along Passeig de Gràcia to Casa Batlló’s colourful façade, imaginative balconies and dragon-like roof. Enjoy the exterior details, or arrange a separately ticketed interior visit when confirming your day." },
        { title: "Park Güell", description: "Head uphill to Gaudí’s playful park, with its colourful mosaics, famous dragon and views across Barcelona. Park entry depends on separately booked timed tickets; we confirm the travel arrangements, access needs and time for this stop before you book." },
        { title: "Casa Vicens", description: "Finish in Gràcia at Gaudí’s first house in Barcelona, with bold ceramic tiles, red brickwork and a striking patterned façade. Pause for exterior photographs, or add an interior visit with a separate ticket and agreed extra time." },
      ],
      included: ["Private host for your group", "An itinerary adapted to your pace", "Preferred-language request", "Help planning attraction reservations"],
      excluded: ["Attraction admission tickets", "Meals and personal purchases", "Transport unless included in your written quote"],
      pace: "Flexible walking; rest stops welcome", bestFor: "First visits, families & architecture lovers",
    },
    es: {
      title: "Barcelona y el mundo de Gaudí", eyebrow: "LOS IMPRESCINDIBLES",
      description: "Arquitectura extraordinaria, descubrimientos locales y Barcelona a tu ritmo.",
      intro: "Descubre la Barcelona que imaginas con un anfitrión que te hará sentir en casa. Desde la Sagrada Família hasta las calles del Eixample, adaptamos el día a tus intereses y a tu ritmo.",
      stops: [
        { title: "Una cálida bienvenida", description: "Encuentra a tu anfitrión en un punto céntrico acordado o solicita recogida en el hotel en tu presupuesto." },
        { title: "Sagrada Família", description: "Descubre la historia de la basílica desde el exterior. La visita interior se puede organizar con entradas con horario, adquiridas por separado." },
        { title: "Casa Milà (La Pedrera)", description: "Descubre la fachada ondulada de piedra y los balcones escultóricos de La Pedrera en Passeig de Gràcia. Haz una parada para fotos; la azotea y el interior requieren entrada aparte y tiempo acordado con antelación." },
        { title: "Casa Batlló", description: "Continúa por Passeig de Gràcia hasta la colorida fachada, los balcones imaginativos y el tejado con forma de dragón de Casa Batlló. Disfruta de los detalles exteriores o acuerda una visita interior con entrada aparte al confirmar el día." },
        { title: "Park Güell", description: "Sube al parque de Gaudí para descubrir sus mosaicos, el famoso dragón y las vistas de Barcelona. El acceso depende de entradas con horario adquiridas por separado; confirmamos el desplazamiento, las necesidades de acceso y el tiempo de esta parada antes de reservar." },
        { title: "Casa Vicens", description: "Termina en Gràcia ante la primera casa de Gaudí en Barcelona, con sus azulejos de colores, ladrillo rojo y fachada geométrica. Haz fotos desde el exterior o añade una visita interior con entrada aparte y tiempo adicional acordado." },
      ],
      included: ["Anfitrión privado para tu grupo", "Ruta adaptada a tu ritmo", "Solicitud de idioma preferido", "Ayuda con las reservas de atracciones"],
      excluded: ["Entradas a las atracciones", "Comidas y compras personales", "Transporte salvo que figure en el presupuesto"],
      pace: "Paseo flexible con descansos", bestFor: "Primeras visitas, familias y amantes de la arquitectura",
    },
  },
  {
    slug: "montserrat", transport: "montserrat", category: "day-trip", price: 180, hours: 8,
    image: "/images/montserrat.webp", imageAlt: "Montserrat monastery beneath its distinctive rocky mountain peaks",
    ticketGuide: {
      reviewedAt: "2026-10-15",
      note: { en: "These are online tourist admission prices for non-residents. Choose one suitable option; combined tickets overlap. Train, rack railway, cable car and funicular fares are separate. Choir and Throne visits require the appropriate reservation.", es: "Son precios turísticos online para no residentes. Elige la opción adecuada; las entradas combinadas se solapan. Tren, cremallera, aéreo y funiculares se pagan aparte. Las visitas al Cambril y a la Escolanía requieren la reserva correspondiente." },
      options: [
        { title: { en: "Basilica", es: "Basílica" }, price: 9, priceType: "online", description: { en: "Basilica access with a downloadable audio guide.", es: "Acceso a la basílica con audioguía descargable." }, url: "https://tickets.montserratvisita.com/en" },
        { title: { en: "Museum of Montserrat", es: "Museo de Montserrat" }, price: 11, priceType: "online", description: { en: "Museum admission and the immersive space in the 14th-century Hall of Walls.", es: "Entrada al museo y al espacio inmersivo de la Sala de los Muros del siglo XIV." }, url: "https://tickets.montserratvisita.com/en" },
        { title: { en: "Basilica + Museum", es: "Basílica + Museo" }, price: 12, priceType: "online", description: { en: "A combined ticket for the basilica and museum, with a downloadable audio guide.", es: "Entrada combinada a la basílica y al museo, con audioguía descargable." }, url: "https://tickets.montserratvisita.com/en" },
        { title: { en: "Visit Montserrat", es: "Visita Montserrat" }, price: 20, priceType: "online", description: { en: "Basilica, museum, open-air audio tour and the Montserrat Portes Endins audiovisual space.", es: "Basílica, museo, recorrido al aire libre con audioguía y espacio audiovisual Montserrat Portes Endins." }, url: "https://tickets.montserratvisita.com/en" },
      ],
    },
    en: {
      title: "A little closer to the clouds", eyebrow: "MONTSERRAT ESCAPE",
      description: "Mountain air, a remarkable monastery, and a slower kind of day beyond the city.",
      intro: "Trade the city’s bustle for the extraordinary silhouettes of Montserrat. This private day is about mountain views, the monastery setting, and unhurried time together. Your route and transport are agreed before you travel.",
      stops: [
        { title: "Leave the city behind", description: "Meet at the agreed departure point. Choose private transport in your quote or ask us to plan a rail-based journey." },
        { title: "The mountain & monastery", description: "Explore the monastery surroundings and viewpoints. Basilica access, special visits, and performance tickets are subject to availability and charged separately." },
        { title: "Lunch, your way", description: "Allow time for a local lunch or a packed meal. Share dietary preferences ahead of time so we can plan suitable options." },
        { title: "One more view", description: "Enjoy an optional gentle walk or additional viewpoint, adapted to your group’s mobility and the weather, before returning to Barcelona." },
      ],
      included: ["Private host for the day", "A personalised mountain itinerary", "Help coordinating travel and reservations", "Rest stops planned around your group"],
      excluded: ["Transport unless quoted", "Funicular and attraction tickets", "Lunch and other refreshments"],
      pace: "A full day; walking adapted to your group", bestFor: "Nature lovers, couples & multigenerational families",
    },
    es: {
      title: "Un poco más cerca de las nubes", eyebrow: "ESCAPADA A MONTSERRAT",
      description: "Aire de montaña, un monasterio único y un día tranquilo lejos de la ciudad.",
      intro: "Cambia el ritmo de la ciudad por las siluetas de Montserrat. Un día privado de vistas, cultura y tiempo juntos. Acordamos la ruta y el transporte antes del viaje.",
      stops: [
        { title: "Deja atrás la ciudad", description: "Encuentro en el punto acordado. Elige transporte privado en el presupuesto o pide una propuesta en tren." },
        { title: "Montaña y monasterio", description: "Explora los alrededores y los miradores. El acceso a la basílica, las visitas especiales y las actuaciones dependen de la disponibilidad y se pagan aparte." },
        { title: "Almuerzo a tu gusto", description: "Tiempo para comer en la zona o disfrutar de un pícnic. Comparte tus preferencias alimentarias para planificar opciones adecuadas." },
        { title: "Una vista más", description: "Un paseo suave o un mirador adicional, adaptado a la movilidad de tu grupo y al tiempo, antes de regresar a Barcelona." },
      ],
      included: ["Anfitrión privado durante el día", "Itinerario de montaña personalizado", "Ayuda con transporte y reservas", "Descansos adaptados al grupo"],
      excluded: ["Transporte salvo presupuesto", "Funicular y entradas", "Almuerzo y bebidas"],
      pace: "Día completo; paseo adaptado al grupo", bestFor: "Naturaleza, parejas y familias de varias generaciones",
    },
  },
  {
    slug: "costa-brava", transport: "coast", category: "day-trip", price: 220, hours: 8,
    image: "/images/coast.webp", imageAlt: "Whitewashed waterfront houses and boats in Calella de Palafrugell, Costa Brava",
    gallery: [
      {"src": "/images/coast.webp", "alt": {"en": "Calella de Palafrugell’s whitewashed waterfront at dusk", "es": "El paseo marítimo de casas blancas de Calella de Palafrugell al atardecer"}, "caption": {"en": "Calella de Palafrugell · The coast at dusk", "es": "Calella de Palafrugell · La costa al atardecer"}, "credit": {"name": "Geoff Harrison / Unsplash", "url": "https://unsplash.com/photos/vG_QiXCx_4Y"}},
      {"src": "/images/costa-brava-coves.webp", "alt": {"en": "Rocky coves and seafront houses in Calella de Palafrugell", "es": "Calas rocosas y casas junto al mar en Calella de Palafrugell"}, "caption": {"en": "Little coves, Mediterranean blues", "es": "Pequeñas calas, azules mediterráneos"}, "credit": {"name": "Manuel Torres Garcia / Unsplash", "url": "https://unsplash.com/photos/Zn2009zqp8Q"}},
      {"src": "/images/costa-brava-fishing-boats.webp", "alt": {"en": "Traditional fishing boats on the beach in Calella de Palafrugell", "es": "Barcas de pesca tradicionales en la playa de Calella de Palafrugell"}, "caption": {"en": "Fishing boats & a slower rhythm", "es": "Barcas de pesca y un ritmo más tranquilo"}, "credit": {"name": "Ferran Buireu / Unsplash", "url": "https://unsplash.com/photos/3s1gwMPLKSQ"}},
      {"src": "/images/costa-brava-harbour.webp", "alt": {"en": "Boats anchored in a bay beside Calella de Palafrugell’s waterfront", "es": "Barcas fondeadas en una bahía junto al paseo marítimo de Calella de Palafrugell"}, "caption": {"en": "A village made for wandering", "es": "Un pueblo para pasear sin prisas"}, "credit": {"name": "Max van den Oetelaar / Unsplash", "url": "https://unsplash.com/photos/_DKEo5WKi1E"}, "position": "center 52%"},
    ],
    planningLinks: [{ url: "https://costabrava.org/en/", en: "Costa Brava · official destination guide", es: "Costa Brava · guía oficial del destino" }],
    ticketGuide: {
      reviewedAt: "2026-10-17",
      options: [
        { title: { en: "Village waterfronts & beach time", es: "Paseos marítimos y playas" }, price: 0, priceType: "free", description: { en: "Public village streets and beaches have no general admission. Optional boat trips, gardens, rentals and meals are extra; choose them before we confirm the route.", es: "Las calles y playas públicas no tienen entrada general. Barcos, jardines, alquileres y comidas son extras opcionales; elígelos antes de confirmar la ruta." }, url: "https://costabrava.org/en/" },
      ],
    },
    en: {
      title: "Costa Brava · The Mediterranean, unhurried", eyebrow: "COSTA BRAVA DAY OUT",
      description: "Seaside villages, salt in the air, and those blue-water moments you came for.",
      intro: "Whitewashed villages, fishing boats, and a long lunch by the water. Discover a quieter side of Catalonia on a day shaped around you. Coastal walks, swimming stops, and accessible viewpoints are planned according to the season and your preferences.",
      stops: [
        { title: "A scenic start", description: "Depart Barcelona using your agreed transport arrangement, with a comfortable pace and time for a break." },
        { title: "A village by the sea", description: "Explore Calella de Palafrugell or another agreed coastal village. Wander the waterfront and take in the Mediterranean views." },
        { title: "A leisurely lunch", description: "Choose a seaside restaurant or a simpler picnic stop. We help plan around dietary needs; meals are paid separately." },
        { title: "Your afternoon", description: "Opt for a gentle coastal walk, a beach break, or another village before the journey back. Swimming is weather-dependent and at your own discretion." },
      ],
      included: ["A private full-day host", "A route tailored to the season", "Village and dining recommendations", "Planning for your preferred pace"],
      excluded: ["Transport unless quoted", "Meals and drinks", "Optional activities or admissions"],
      pace: "Relaxed, with optional coastal walking", bestFor: "Couples, beach lovers & slow travelers",
    },
    es: {
      title: "Costa Brava · El Mediterráneo, sin prisas", eyebrow: "UN DÍA EN LA COSTA BRAVA",
      description: "Pueblos junto al mar, brisa salada y esos momentos de agua azul que buscabas.",
      intro: "Pueblos blancos, barcos de pesca y un almuerzo frente al mar. Descubre una Cataluña más tranquila con un día diseñado para ti. Los paseos, las paradas en la playa y los miradores se adaptan a la temporada y a tus preferencias.",
      stops: [
        { title: "Un comienzo panorámico", description: "Sal de Barcelona con el transporte acordado, a un ritmo cómodo y con tiempo para descansar." },
        { title: "Un pueblo frente al mar", description: "Explora Calella de Palafrugell u otro pueblo costero acordado. Pasea por el paseo marítimo y disfruta de las vistas." },
        { title: "Un almuerzo tranquilo", description: "Elige un restaurante junto al mar o un pícnic. Te ayudamos con tus necesidades alimentarias; la comida se paga aparte." },
        { title: "Tu tarde", description: "Elige un paseo costero suave, una pausa en la playa u otro pueblo antes del regreso. El baño depende del tiempo y queda a tu criterio." },
      ],
      included: ["Anfitrión privado durante todo el día", "Ruta adaptada a la temporada", "Recomendaciones de pueblos y restaurantes", "Planificación a tu ritmo"],
      excluded: ["Transporte salvo presupuesto", "Comidas y bebidas", "Actividades y entradas opcionales"],
      pace: "Relajado, con paseos opcionales", bestFor: "Parejas, amantes del mar y viajes tranquilos",
    },
  },
  {
    slug: "food-and-old-town", transport: "city", category: "city", price: 40, hours: 2,
    image: "/images/food.webp", imageAlt: "A traditional Spanish seafood paella served with fresh lemon",
    en: {
      title: "Good food. Better company.", eyebrow: "FOOD & OLD TOWN",
      description: "Old-town wandering and help finding food that feels right for you.",
      intro: "Discover the small pleasures of Barcelona: a narrow street, a lively square, and a table worth sitting at. Your host helps you navigate menus, explain dietary needs, and find a comfortable way to enjoy local food.",
      stops: [
        { title: "Meet in the old town", description: "Start at an agreed central meeting point and share what you’d like to taste or avoid." },
        { title: "Streets with a story", description: "Wander the Gothic Quarter at an easy pace, with time to enjoy its squares and atmosphere." },
        { title: "Find your table", description: "Explore suitable dining choices and get help discussing ingredients with restaurant staff. Food and drinks are paid directly to the restaurant." },
      ],
      included: ["Private host for two hours", "Old-town orientation", "Menu and ordering assistance", "Dietary-preference planning"],
      excluded: ["Food and drinks", "Restaurant bookings with fees", "Transport"],
      pace: "Easy city walking", bestFor: "Food-curious travelers & first evenings",
    },
    es: {
      title: "Buena comida. Mejor compañía.", eyebrow: "SABORES Y CASCO ANTIGUO",
      description: "Paseos por el casco antiguo y ayuda para encontrar comida a tu gusto.",
      intro: "Disfruta de los pequeños placeres de Barcelona: callejuelas, plazas y una mesa acogedora. Tu anfitrión te ayuda con las cartas y tus preferencias alimentarias.",
      stops: [
        { title: "Encuentro en el centro", description: "Comienza en un punto acordado y comparte lo que te gustaría probar o evitar." },
        { title: "Calles con historia", description: "Pasea por el Barrio Gótico a un ritmo tranquilo y disfruta de sus plazas." },
        { title: "Encuentra tu mesa", description: "Descubre opciones para comer y recibe ayuda al preguntar por los ingredientes. La comida se paga directamente al restaurante." },
      ],
      included: ["Anfitrión privado durante dos horas", "Orientación por el casco antiguo", "Ayuda con cartas y pedidos", "Planificación alimentaria"],
      excluded: ["Comidas y bebidas", "Reservas con cargo", "Transporte"],
      pace: "Paseo urbano suave", bestFor: "Amantes de la comida y primeras noches",
    },
  },
  {
    slug: "airport-welcome", transport: "airport", category: "concierge", price: 60, hours: 1,
    image: "/images/airport-arrival.webp", imageAlt: "Travellers walking with suitcases through Barcelona–El Prat Airport",
    imageCredit: { name: "Iván Sanchez Jimenez / Unsplash", url: "https://unsplash.com/photos/a-couple-of-people-that-are-walking-with-luggage-ieYFuzxuvXU" },
    en: {
      title: "A familiar face on arrival", eyebrow: "AIRPORT WELCOME",
      description: "Start your Barcelona visit with a personal welcome and a coordinated onward journey.",
      intro: "Arriving somewhere new is easier when someone is expecting you. Share your flight, luggage, and accommodation details, and we’ll plan a personal welcome at Barcelona–El Prat Airport and the next step of your journey.",
      stops: [
        { title: "Plan before you land", description: "Share your flight number, arrival terminal, group size, luggage, and any child-seat or accessibility needs." },
        { title: "Your airport welcome", description: "Meet your host at a clearly agreed meeting point. We confirm flight monitoring and waiting arrangements in your quote." },
        { title: "On to your accommodation", description: "Travel using the transport confirmed in your booking. Private vehicle costs and any waiting fees are itemised beforehand." },
      ],
      included: ["Personal arrival coordination", "Agreed airport meeting point", "Help communicating with transport providers"],
      excluded: ["Vehicle fare unless explicitly quoted", "Extra waiting beyond agreed terms", "Additional stops or luggage charges"],
      pace: "Arrival assistance; duration depends on traffic", bestFor: "Families, first visits & late arrivals by arrangement",
    },
    es: {
      title: "Una cara familiar al llegar", eyebrow: "BIENVENIDA EN EL AEROPUERTO",
      description: "Comienza tu visita con una bienvenida personal y el siguiente trayecto coordinado.",
      intro: "Llegar a un destino nuevo es más fácil cuando alguien te espera. Comparte los datos del vuelo, el equipaje y el alojamiento para organizar la bienvenida en Barcelona–El Prat.",
      stops: [
        { title: "Antes de aterrizar", description: "Comparte el vuelo, la terminal, el grupo, el equipaje y las necesidades de sillas infantiles o accesibilidad." },
        { title: "Tu bienvenida", description: "Encuentra a tu anfitrión en el punto acordado. Confirmamos el seguimiento del vuelo y los tiempos de espera en el presupuesto." },
        { title: "Hacia tu alojamiento", description: "Viaja con el transporte confirmado. Los costes del vehículo y la espera se detallan antes de reservar." },
      ],
      included: ["Coordinación personal de llegada", "Punto de encuentro acordado", "Ayuda con los proveedores de transporte"],
      excluded: ["Vehículo salvo presupuesto", "Espera adicional", "Paradas o equipaje adicionales"],
      pace: "Asistencia a la llegada; depende del tráfico", bestFor: "Familias, primeras visitas y llegadas tardías acordadas",
    },
  },
  {
    slug: "shopping-and-concierge", transport: "shopping", category: "concierge", price: 160, hours: 5,
    image: "/images/gothic.webp", imageAlt: "Historic architecture in the heart of Barcelona",
    en: {
      title: "A day made around you", eyebrow: "SHOPPING & CONCIERGE",
      description: "From shopping stops to special plans, let us take care of the little details.",
      intro: "A shopping day, a family celebration, or a little help connecting the pieces of your stay. Share what you have in mind and we’ll create a practical plan, with clear arrangements and a host on hand.",
      stops: [
        { title: "Tell us your wish list", description: "Choose city shopping, a La Roca Village visit, or a custom mix. We agree travel time and transport costs before booking." },
        { title: "Explore at your pace", description: "Make room for browsing, café breaks, and the stores you actually want to visit." },
        { title: "Help with the details", description: "Get practical help with directions and communications. Tax-free eligibility and refunds are determined by retailers and the relevant authorities." },
      ],
      included: ["Private host and planning", "A personalised shopping route", "Practical language assistance"],
      excluded: ["Purchases and meals", "Transport unless quoted", "Any third-party booking fees"],
      pace: "Flexible shopping and café stops", bestFor: "Shopping days, celebrations & custom plans",
    },
    es: {
      title: "Un día diseñado para ti", eyebrow: "COMPRAS Y CONCIERGE",
      description: "Desde compras hasta planes especiales, cuidamos los pequeños detalles.",
      intro: "Un día de compras, una celebración o ayuda para organizar tu estancia. Cuéntanos tu idea y prepararemos un plan práctico y claro con un anfitrión a tu lado.",
      stops: [
        { title: "Comparte tus ideas", description: "Elige compras en la ciudad, La Roca Village o un plan combinado. Acordamos el transporte antes de reservar." },
        { title: "Explora a tu ritmo", description: "Tiempo para las tiendas que te interesan y descansos para tomar un café." },
        { title: "Ayuda con los detalles", description: "Asistencia con direcciones e idioma. Las condiciones de devolución de impuestos las determinan los comercios y las autoridades." },
      ],
      included: ["Anfitrión privado y planificación", "Ruta de compras personalizada", "Asistencia práctica de idioma"],
      excluded: ["Compras y comidas", "Transporte salvo presupuesto", "Cargos de terceros"],
      pace: "Compras y descansos flexibles", bestFor: "Compras, celebraciones y planes personalizados",
    },
  },
  {
    slug: "camp-nou-barca", transport: "city", category: "city", price: 140, hours: 3,
    image: "/images/camp-nou.webp", imageAlt: "The pitch and blue-and-maroon stands at Camp Nou before redevelopment",
    gallery: [
      {"src": "/images/camp-nou.webp", "alt": {"en": "Camp Nou before redevelopment", "es": "Camp Nou antes de las obras"}, "caption": {"en": "Camp Nou · Archive view before redevelopment", "es": "Camp Nou · Imagen de archivo anterior a las obras"}, "credit": {"name": "Dmitry Tomashek / Unsplash", "url": "https://unsplash.com/photos/pH7_hVJ65ss"}},
      {"src": "/images/barca-team-kyiv-2021.webp", "alt": {"en": "FC Barcelona team lining up in official Champions League match kits in Kyiv, November 2021", "es": "El equipo del FC Barcelona con la equipación oficial de Champions en Kyiv, noviembre de 2021"}, "caption": {"en": "One team, Barça colours · Kyiv, 2021", "es": "Un equipo, colores del Barça · Kyiv, 2021"}, "credit": {"name": "ТОВ «Динамоманія» / Olga Shcherbytska", "url": "https://commons.wikimedia.org/wiki/File:Матч_«Динамо»_-_«Барселона»_0-1._2_листопада_2021_року_—_1289287.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "note": {"en": "Resized to WebP; no endorsement implied", "es": "Redimensionada a WebP; no implica respaldo"}}, "contain": true},
      {"src": "/images/barca-team-supercup-2015.webp", "alt": {"en": "FC Barcelona team posing in official home jerseys before the 2015 UEFA Super Cup", "es": "El equipo del FC Barcelona con la camiseta oficial local antes de la Supercopa de Europa de 2015"}, "caption": {"en": "Blaugrana together · UEFA Super Cup, 2015", "es": "Blaugranas juntos · Supercopa de Europa, 2015"}, "credit": {"name": "Football.ua / Oleg Dubina", "url": "https://commons.wikimedia.org/wiki/File:2015_UEFA_Super_Cup_67.jpg", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "note": {"en": "Resized to WebP; no endorsement implied", "es": "Redimensionada a WebP; no implica respaldo"}}, "contain": true},
      {"src": "/images/barca-museum-trophies.webp", "alt": {"en": "Trophies from FC Barcelona’s professional sections displayed in the museum in 2013", "es": "Trofeos de las secciones profesionales del FC Barcelona expuestos en el museo en 2013"}, "caption": {"en": "Stories in silver · Museum archive, 2013", "es": "Historias en plata · Archivo del museo, 2013"}, "credit": {"name": "Yair Haklai", "url": "https://commons.wikimedia.org/wiki/File:Collections_of_the_Museum_of_FC_Barcelona.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "note": {"en": "Resized to WebP; no endorsement implied", "es": "Redimensionada a WebP; no implica respaldo"}}},
      {"src": "/images/barca-team-supercup-2011.webp", "alt": {"en": "FC Barcelona team in official home match kits before the 2011 Spanish Super Cup", "es": "El equipo del FC Barcelona con la equipación oficial local antes de la Supercopa de España de 2011"}, "caption": {"en": "A legendary line-up · Spanish Super Cup, 2011", "es": "Una alineación legendaria · Supercopa de España, 2011"}, "credit": {"name": "Xavier Rondón Medina", "url": "https://commons.wikimedia.org/wiki/File:Final_SuperCopa_ESP_2011_(6056306070).jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "note": {"en": "Resized to WebP; no endorsement implied", "es": "Redimensionada a WebP; no implica respaldo"}}, "contain": true},
    ],
    imageCredit: { name: "Dmitry Tomashek / Unsplash", url: "https://unsplash.com/photos/people-watching-football-game-during-daytime-pH7_hVJ65ss" },
    planningLinks: [
      { url: "https://www.fcbarcelona.com/en/tickets/camp-nou-experience", en: "Official museum & stadium ticket options", es: "Entradas oficiales de museo y estadio" },
      { url: "https://store.fcbarcelona.com/pages/store-finder", en: "Official Barça Store locations", es: "Tiendas oficiales del Barça" },
    ],
    ticketGuide: {
      reviewedAt: "2026-10-15",
      note: { en: "The stadium experience already includes museum admission, so choose your package before buying separate tickets. Watching a match requires its own ticket; a stadium or Match Day Tour does not include match admission. Store purchases are extra.", es: "La experiencia del estadio ya incluye el museo: elige tu opción antes de comprar entradas por separado. Para ver un partido necesitas su propia entrada; la visita al estadio y el Match Day Tour no incluyen el partido. Las compras en la tienda son aparte." },
      options: [
        { title: { en: "Barça Museum", es: "Museo del Barça" }, price: 28, priceType: "from", description: { en: "Museum, digital audio guide and construction viewpoint. This is not a stadium interior tour.", es: "Museo, audioguía digital y mirador de las obras. No es una visita al interior del estadio." }, url: "https://www.fcbarcelona.com/en/tickets/camp-nou-experience" },
        { title: { en: "Spotify Camp Nou Experience", es: "Spotify Camp Nou Experience" }, price: 69, priceType: "from", description: { en: "Panoramic stadium visit plus flexible museum admission and an audio guide. Check access for your date.", es: "Visita panorámica al estadio, entrada flexible al museo y audioguía. Comprueba el acceso para tu fecha." }, url: "https://www.fcbarcelona.com/en/tickets/camp-nou-experience" },
        { title: { en: "FC Barcelona match tickets", es: "Entradas para partidos del Barça" }, price: null, priceType: "variable", description: { en: "Prices vary by fixture, seat and availability. Select your match on FC Barcelona’s official ticket page for the current price.", es: "El precio depende del partido, el asiento y la disponibilidad. Selecciona el partido en la web oficial del FC Barcelona para consultar el importe actual." }, url: "https://www.fcbarcelona.com/en/tickets/football" },
      ],
    },
    en: {
      title: "Camp Nou, Barça Museum & Store", eyebrow: "A LITTLE BLAUGRANA MAGIC",
      description: "Club legends, stadium views and a keepsake in Barça colours. A private outing for your football people.",
      intro: "Make room for the part of Barcelona that lives and breathes football. Spend around three hours discovering Barça’s story, choosing the right stadium visit and browsing the official store, with your host helping the day run smoothly. We arrange your route around the tickets available for your date; this is guiding by experienced tour guides, not an official FC Barcelona tour.",
      imageNote: "Camp Nou before redevelopment; today’s stadium appearance and access may differ.",
      stops: [
        { title: "Meet your host · 15 minutes", description: "Start at an agreed meeting point near the Camp Nou visitor facilities in Les Corts. Check your timed tickets, talk through your favourite players and settle into the visit." },
        { title: "Barça Museum · 60–75 minutes", description: "Explore club history, trophies and immersive displays at your own pace. Museum admission and any audio guide are provided through your separately purchased official ticket." },
        { title: "Your Camp Nou moment · 30–45 minutes", description: "Choose the panoramic stadium visit if you hold a Spotify Camp Nou Experience ticket. The basic museum ticket offers a construction viewpoint instead. We confirm access for your date; pitch, tunnel and dressing-room visits are not promised." },
        { title: "Barça Store & a relaxed finish · 30–45 minutes", description: "Allow time for the official Camp Nou store, shirts and souvenirs, then a refreshment break nearby if you wish. Purchases and refreshments are separate; the final order follows your ticket times." },
      ],
      included: ["Private host and visit planning", "Help choosing official ticket options", "Time for photos and store browsing", "Preferred-language request"],
      excluded: ["Museum, stadium and match tickets", "Merchandise, food and drinks", "Transport unless quoted", "Special-access or match-day upgrades"],
      pace: "Around three hours; ask about stairs and accessible access before choosing tickets", bestFor: "Barça fans, football-loving families & first stadium visits",
    },
    es: {
      title: "Camp Nou, Museo del Barça y tienda", eyebrow: "UN POCO DE MAGIA BLAUGRANA",
      description: "Leyendas del club, vistas del estadio y un recuerdo blaugrana. Una salida privada para quienes viven el fútbol.",
      intro: "Descubre la Barcelona que vive el fútbol. Dedica unas tres horas a la historia del Barça, a elegir la visita adecuada al estadio y a la tienda oficial, con un anfitrión que facilita el plan. Adaptamos la ruta a las entradas disponibles para tu fecha. Es un servicio de guía turístico experimentado, no una visita oficial del FC Barcelona.",
      imageNote: "Camp Nou antes de la remodelación; el aspecto y los accesos actuales pueden variar.",
      stops: [
        { title: "Encuentro con tu anfitrión · 15 minutos", description: "Empezamos en un punto acordado cerca de las instalaciones para visitantes del Camp Nou, en Les Corts. Revisamos tus entradas con horario y hablamos de tus jugadores favoritos." },
        { title: "Museo del Barça · 60–75 minutos", description: "Recorre la historia del club, los trofeos y las exposiciones inmersivas a tu ritmo. El acceso al museo y la audioguía dependen de la entrada oficial que se adquiere por separado." },
        { title: "Tu momento Camp Nou · 30–45 minutos", description: "Elige la visita panorámica al estadio con la entrada Spotify Camp Nou Experience. La entrada básica del museo ofrece un mirador de las obras. Confirmamos el acceso para tu fecha; no prometemos visitas al césped, al túnel ni a los vestuarios." },
        { title: "Tienda del Barça y un final tranquilo · 30–45 minutos", description: "Tiempo para la tienda oficial del Camp Nou, camisetas y recuerdos, y una pausa para tomar algo si te apetece. Compras y consumiciones aparte. El orden final se adapta a los horarios de tus entradas." },
      ],
      included: ["Anfitrión privado y planificación", "Ayuda para elegir entradas oficiales", "Tiempo para fotos y compras", "Solicitud de idioma preferido"],
      excluded: ["Entradas de museo, estadio y partidos", "Compras, comidas y bebidas", "Transporte salvo presupuesto", "Accesos especiales y opciones de día de partido"],
      pace: "Unas tres horas; consulta escaleras y accesibilidad antes de elegir entradas", bestFor: "Aficionados del Barça, familias futboleras y primeras visitas al estadio",
    },
  },
  {
    slug: "gothic-quarter", transport: "city", category: "city", price: 120, hours: 3,
    image: "/images/gothic-quarter.webp", imageAlt: "Barcelona Cathedral overlooking the square in the Gothic Quarter",
    imageCredit: { name: "Walter Martin / Unsplash", url: "https://unsplash.com/photos/gothic-barcelona-cathedral-towering-over-a-bustling-city-square-B55Mvns1xjs" },
    planningLinks: [{ url: "https://bid.barcelonaturisme.com/wv3/en/page/1052/gothic-quarter.html", en: "Explore the Gothic Quarter", es: "Descubre el Barrio Gótico" }],
    en: {
      title: "Gothic Quarter, one little street at a time", eyebrow: "THE OLD CITY, SLOWLY",
      description: "Roman traces, quiet squares and the little lanes that make Barcelona feel timeless.",
      intro: "Take an unhurried three-hour walk through Barcelona’s old heart. We connect the cathedral surroundings, intimate squares and layers of Roman and medieval history into a route with time to look up, ask questions and pause for a café. Start in the morning or late afternoon, according to the season and your group’s pace.",
      stops: [
        { title: "Plaça Nova & the cathedral · 35 minutes", description: "Meet by the cathedral square and begin with the old city’s Roman gateway and cathedral exterior. An interior visit is an optional, separately ticketed addition that changes the route." },
        { title: "Pont del Bisbe & Sant Felip Neri · 35 minutes", description: "Follow Carrer del Bisbe for the much-photographed bridge, then slow down in the small square of Sant Felip Neri. Leave time for the details and stories tucked between the landmarks." },
        { title: "El Call & Plaça Sant Jaume · 35 minutes", description: "Walk the lanes of the historic Jewish quarter and emerge into Sant Jaume, home to the City Hall and the Palau de la Generalitat. These are exterior stops rather than reserved building visits." },
        { title: "Roman traces & Plaça del Rei · 35 minutes", description: "Look for the Temple of Augustus columns when the site is open, then continue to the medieval royal square. A longer archaeology or museum visit can be arranged separately." },
        { title: "Plaça del Pi, a café & Plaça Reial · 40 minutes", description: "Finish through the streets around Santa Maria del Pi with a café pause, then reach palm-lined Plaça Reial. Your host can help choose somewhere for lunch or the next chapter of your day." },
      ],
      included: ["Private host for an old-town walk", "A route adapted to your interests", "Photo and café pauses", "Preferred-language request"],
      excluded: ["Cathedral and museum tickets", "Food, drinks and purchases", "Hotel transfers unless quoted"],
      pace: "About three hours on foot; uneven paving and rest stops", bestFor: "History lovers, photographers & curious first-time visitors",
    },
    es: {
      title: "Barrio Gótico, calle a calle", eyebrow: "EL CASCO ANTIGUO, SIN PRISAS",
      description: "Huellas romanas, plazas tranquilas y callejuelas que parecen detener el tiempo.",
      intro: "Disfruta de un paseo de unas tres horas por el corazón antiguo de Barcelona. Unimos el entorno de la catedral, pequeñas plazas e historia romana y medieval con tiempo para mirar, preguntar y tomar un café. El inicio puede ser por la mañana o a última hora de la tarde, según la temporada y tu ritmo.",
      stops: [
        { title: "Plaça Nova y la catedral · 35 minutos", description: "Encuentro junto a la plaza de la catedral para conocer el acceso romano y el exterior del templo. La visita interior es opcional, con entrada aparte, y requiere ajustar la ruta." },
        { title: "Pont del Bisbe y Sant Felip Neri · 35 minutos", description: "Seguimos por Carrer del Bisbe para contemplar su famoso puente y entrar en la pequeña plaza de Sant Felip Neri. Tiempo para fotos y detalles entre los grandes lugares." },
        { title: "El Call y Plaça Sant Jaume · 35 minutos", description: "Recorremos el antiguo barrio judío hasta Sant Jaume, donde se encuentran el Ayuntamiento y el Palau de la Generalitat. Las paradas son exteriores, sin acceso reservado a los edificios." },
        { title: "Huellas romanas y Plaça del Rei · 35 minutos", description: "Buscamos las columnas del Templo de Augusto si el recinto está abierto y continuamos hacia la plaza del antiguo conjunto real. Las visitas arqueológicas o de museo más largas se organizan aparte." },
        { title: "Plaça del Pi, café y Plaça Reial · 40 minutos", description: "Terminamos por las calles de Santa Maria del Pi, con una pausa para un café, hasta Plaça Reial y sus palmeras. Tu anfitrión puede ayudarte a elegir dónde comer o cómo continuar el día." },
      ],
      included: ["Anfitrión privado para el paseo", "Ruta adaptada a tus intereses", "Pausas para fotos y café", "Solicitud de idioma preferido"],
      excluded: ["Entradas de catedral y museos", "Comidas, bebidas y compras", "Traslados salvo presupuesto"],
      pace: "Unas tres horas a pie; pavimento irregular y descansos", bestFor: "Historia, fotografía y primeras visitas con curiosidad",
    },
  },
  {
    slug: "barcelona-nightlife", transport: "city", category: "city", price: 160, hours: 4,
    image: "/images/barcelona-nightlife.webp", imageAlt: "Barcelona’s illuminated skyline after dark",
    imageCredit: { name: "Alp Ancel / Unsplash", url: "https://unsplash.com/photos/a-city-at-night-s1E8gYn8guw" },
    planningLinks: [
      { url: "https://www.barcelonaturisme.com/wv3/en/page/4677/live-music.html", en: "Barcelona’s live-music ideas", es: "Ideas de música en directo en Barcelona" },
      { url: "https://jamboreejazz.com/en/", en: "Check the Jamboree programme", es: "Consulta la programación del Jamboree" },
    ],
    en: {
      title: "Barcelona nightlife, your kind of evening", eyebrow: "WHEN THE CITY LIGHTS UP",
      description: "A little tapas, a favourite soundtrack and Barcelona after dark. Set the mood; we shape the night.",
      intro: "An evening for your people, whether that means a table of tapas, live jazz, cocktails or a little dancing. This sample four-hour route stays around El Born and the Gothic Quarter, with an Eixample alternative agreed in advance. We choose venues for your taste and date, keep alcohol optional and agree the finish and journey home before you head out.",
      stops: [
        { title: "Set the mood in El Born · 30 minutes", description: "Meet your host around 19:30 for a gentle evening stroll and a conversation about the music, atmosphere and food you enjoy. The exact start follows your restaurant and show reservations." },
        { title: "Tapas, your way · 75 minutes", description: "Settle into a pre-agreed restaurant in El Born or the Gothic Quarter. Share dietary preferences ahead of time; your host helps with menus and the pace of the evening. Food and drinks are paid separately." },
        { title: "A little live music · 75 minutes", description: "Continue towards Plaça Reial for a booked jazz or other live set at Jamboree when the programme suits you. A flamenco performance or a relaxed cocktail bar can replace it. Tickets and reservations are subject to availability." },
        { title: "One more stop, or a gentle finish · 60 minutes", description: "Choose a final bar, an after-dark walk or a return towards your accommodation. A later club visit or an Eixample route can be planned instead. We confirm age limits, ID requirements, dress codes and transport; entry is always the venue’s decision." },
      ],
      included: ["Private evening host and planning", "Help selecting restaurants and music", "A route shaped around your comfort", "Return-journey planning"],
      excluded: ["Meals, drinks and cover charges", "Show and club admission tickets", "Taxis or private transfers", "Hosting beyond the agreed four hours"],
      pace: "A relaxed four-hour evening; timing follows reservations", bestFor: "Couples, friends & adults looking for a personal night out",
    },
    es: {
      title: "Vida nocturna en Barcelona, a tu manera", eyebrow: "CUANDO LA CIUDAD SE ILUMINA",
      description: "Unas tapas, tu música favorita y Barcelona de noche. Tú eliges el ambiente; nosotros cuidamos el plan.",
      intro: "Una noche para tu grupo: tapas, jazz en directo, cócteles o un poco de baile. Esta propuesta de cuatro horas se centra en El Born y el Barrio Gótico; se puede acordar una alternativa por el Eixample. Elegimos locales para tus gustos y tu fecha, con opciones sin alcohol, y concretamos el final y la vuelta antes de salir.",
      stops: [
        { title: "Empezamos por El Born · 30 minutos", description: "Encuentro con tu anfitrión hacia las 19:30 para un paseo tranquilo y hablar de música, ambiente y comida. El inicio exacto depende de las reservas de cena y espectáculo." },
        { title: "Tapas a tu gusto · 75 minutos", description: "Cena en un restaurante acordado del Born o del Gótico. Comparte antes tus preferencias alimentarias; tu anfitrión ayuda con el menú y el ritmo de la noche. Comida y bebidas aparte." },
        { title: "Un poco de música en directo · 75 minutos", description: "Continuamos hacia Plaça Reial para una actuación reservada de jazz u otra música en Jamboree, si encaja con tus gustos. Se puede sustituir por flamenco o un bar tranquilo. Entradas y reservas sujetas a disponibilidad." },
        { title: "Una última parada, o un final tranquilo · 60 minutos", description: "Elige otro bar, un paseo nocturno o volver hacia tu alojamiento. Podemos acordar una discoteca más tarde o una ruta por el Eixample. Confirmamos edades, documentación, vestimenta y transporte; la admisión depende del local." },
      ],
      included: ["Anfitrión privado y planificación nocturna", "Ayuda para elegir restaurantes y música", "Ruta adaptada a tu comodidad", "Planificación de la vuelta"],
      excluded: ["Comidas, bebidas y consumiciones mínimas", "Entradas de conciertos y discotecas", "Taxis y traslados privados", "Tiempo adicional fuera de las cuatro horas acordadas"],
      pace: "Una noche tranquila de cuatro horas; horarios según reservas", bestFor: "Parejas, amigos y adultos que buscan una noche personal",
    },
  },
  {
    slug: "barcelona-city-beaches", category: "city", transport: "city", price: 120, hours: 4,
    image: "/images/barcelona-beaches.webp", imageAlt: "Barceloneta beach and its promenade beside Barcelona’s Mediterranean coastline",
    gallery: [
      { src: "/images/barcelona-beaches.webp", alt: { en: "Barceloneta beach and its promenade", es: "La playa de la Barceloneta y su paseo marítimo" }, caption: { en: "Barceloneta · Where the city meets the sea", es: "Barceloneta · Donde la ciudad se encuentra con el mar" }, credit: { name: "Corey Buckley / Unsplash", url: "https://unsplash.com/photos/awRMzLuVN8A" } },
      { src: "/images/beach-bogatell.webp", alt: { en: "An aerial view of Bogatell pier and the Mediterranean", es: "Vista aérea del espigón del Bogatell y el Mediterráneo" }, caption: { en: "Bogatell · A different perspective", es: "Bogatell · Otra perspectiva" }, credit: { name: "Linus Ekenstam / Unsplash", url: "https://unsplash.com/photos/I1IrsPHEUpc" } },
      { src: "/images/beach-bogatell-aerial.webp", alt: { en: "Bogatell beach and the shoreline from above", es: "La playa del Bogatell y la orilla desde el aire" }, caption: { en: "A little sand. A little space to slow down.", es: "Un poco de arena. Un momento para bajar el ritmo." }, credit: { name: "Linus Ekenstam / Unsplash", url: "https://unsplash.com/photos/SgScvD6r6to" } },
    ],
    imageCredit: { name: "Corey Buckley / Unsplash", url: "https://unsplash.com/photos/a-beach-with-a-lot-of-people-on-it-awRMzLuVN8A" },
    planningLinks: [{ url: "https://www.barcelona.cat/en/what-to-do-in-bcn/bathing-and-beaches", en: "Official beach conditions & services", es: "Estado y servicios oficiales de las playas" }],
    ticketGuide: {
      reviewedAt: "2026-10-15",
      note: { en: "Beach access is free; your private host is quoted separately. Sunbeds, umbrellas, water activities and refreshments are optional extras. The museum option replaces part of the beach route and needs extra travel time; the schooner is currently unavailable according to the museum.", es: "El acceso a las playas es gratuito; el anfitrión privado se presupuesta aparte. Tumbonas, sombrillas, actividades acuáticas y consumiciones son extras opcionales. El museo sustituye parte de la ruta y requiere tiempo de traslado; según el museo, la goleta no está disponible actualmente." },
      options: [
        { title: { en: "City beaches & promenade", es: "Playas urbanas y paseo marítimo" }, price: 0, priceType: "free", description: { en: "No general beach admission for Barceloneta or Bogatell. Check the city’s beach status and seasonal services before swimming.", es: "Sin entrada general para Barceloneta o Bogatell. Consulta el estado de las playas y los servicios de temporada antes del baño." }, url: "https://www.barcelona.cat/en/what-to-do-in-bcn/bathing-and-beaches" },
        { title: { en: "Optional · Maritime Museum", es: "Opcional · Museu Marítim" }, price: 10, priceType: "standard", description: { en: "General adult museum ticket for a cultural alternative. Museum access is free on Sundays after 15:00; check current conditions and exhibitions.", es: "Entrada general de adulto para una alternativa cultural. Acceso gratuito al museo los domingos después de las 15:00; consulta condiciones y exposiciones." }, url: "https://www.mmb.cat/en/visit/plan-your-visit/" },
      ],
    },
    en: {
      title: "Barcelona’s City Beaches", eyebrow: "A LITTLE SEA, A LITTLE CITY",
      description: "Barefoot moments, a sea-breeze stroll and a Barcelona day with room to slow down.",
      intro: "Give the city a softer rhythm. This four-hour outing links Barceloneta’s seaside character with a promenade walk and a beach pause chosen for your group. We can use a short city-bus or metro journey to reach Bogatell, or stay around Barceloneta for less walking. Your host, route and availability are confirmed personally; swimming is optional and follows the beach flags and conditions.",
      stops: [
        { title: "Meet by the sea · 30 minutes", description: "Start at an agreed meeting point near Barceloneta. Talk through shade, walking distances, children’s needs and the kind of beach day you enjoy." },
        { title: "Barceloneta, beyond the postcard · 60 minutes", description: "Wander the waterfront and neighbourhood streets, with time for photographs and a drink paid separately. Keep the route easy, with pauses whenever you like." },
        { title: "Choose your stretch of sand · 90 minutes", description: "Stay nearby or use separately paid public or private transport towards Bogatell. Enjoy a beach break, a promenade seat or optional swimming when conditions allow. This is hosting, not a supervised water activity." },
        { title: "A table, a view, a gentle finish · 60 minutes", description: "Leave time for a seaside lunch or café, paid separately, and agree your onward journey. Prefer a cultural afternoon? Replace part of the beach time with a separately ticketed Maritime Museum visit." },
      ],
      included: ["Private host, subject to confirmation", "A beach route shaped around your group", "Photo, shade and café pauses", "Help planning the journey back"],
      excluded: ["Meals, drinks and beach rentals", "Optional museum or water-activity tickets", "Public transport and private transfers", "Swim supervision or equipment"],
      pace: "Four relaxed hours; sand and promenade walking are optional", bestFor: "Families, sea lovers & a slower city day",
    },
    es: {
      title: "Las playas de Barcelona", eyebrow: "UN POCO DE MAR, UN POCO DE CIUDAD",
      description: "Brisa marina, paseos junto al agua y un día en Barcelona con tiempo para bajar el ritmo.",
      intro: "Descubre una Barcelona más tranquila. Esta salida de cuatro horas une Barceloneta, el paseo marítimo y una pausa en la playa elegida para tu grupo. Podemos tomar metro o bus hacia Bogatell, o quedarnos cerca de Barceloneta para caminar menos. Confirmamos personalmente anfitrión, ruta y disponibilidad; el baño es opcional y depende de las banderas y del estado del mar.",
      stops: [
        { title: "Encuentro junto al mar · 30 minutos", description: "Comenzamos en un punto acordado cerca de Barceloneta. Hablamos de sombra, distancias, necesidades de los niños y tu día de playa ideal." },
        { title: "Barceloneta, más allá de la postal · 60 minutos", description: "Paseamos por el litoral y las calles del barrio, con fotos y una bebida pagada aparte. Un recorrido tranquilo con los descansos que quieras." },
        { title: "Tu rincón de arena · 90 minutos", description: "Nos quedamos cerca o vamos hacia Bogatell en transporte público o privado, pagado aparte. Elige playa, un banco del paseo o baño opcional si las condiciones lo permiten. Es acompañamiento, no una actividad acuática supervisada." },
        { title: "Una mesa, una vista y un final tranquilo · 60 minutos", description: "Tiempo para comer o tomar un café junto al mar, pagado aparte, y organizar el regreso. Si prefieres cultura, sustituimos parte de la playa por el Museu Marítim con entrada aparte." },
      ],
      included: ["Anfitrión privado, bajo confirmación", "Ruta de playas adaptada al grupo", "Pausas para fotos, sombra y café", "Ayuda para planificar el regreso"],
      excluded: ["Comidas, bebidas y alquileres de playa", "Museo y actividades acuáticas opcionales", "Transporte público y traslados privados", "Supervisión del baño y equipamiento"],
      pace: "Cuatro horas tranquilas; arena y paseos opcionales", bestFor: "Familias, amantes del mar y días urbanos tranquilos",
    },
  },
  {
    slug: "mallorca-island-escape", category: "day-trip", transport: "mallorca", price: 320, hours: 8,
    image: "/images/mallorca.webp", imageAlt: "Honey-coloured stone houses and green shutters on a quiet street in Valldemossa, Mallorca",
    imageCredit: { name: "Raymond Petrik / Unsplash", url: "https://unsplash.com/photos/a-narrow-cobblestone-street-in-an-old-town-p_j5aOGpWLU" },
    planningLinks: [
      { url: "https://visitpalma.com/en/", en: "Official Palma destination guide", es: "Guía oficial del destino Palma" },
      { url: "https://www.visitvalldemossa.es/en/", en: "Official Valldemossa destination guide", es: "Guía oficial del destino Valldemossa" },
    ],
    ticketGuide: {
      reviewedAt: "2026-10-15",
      note: { en: "Choose the standard cathedral ticket or the terrace ticket, which already includes cathedral and museum access. Terrace visits are seasonal and have age, stair and mobility restrictions; check the official conditions. Flights, ferries and accommodation are not part of this island day.", es: "Elige la entrada normal o la de terrazas, que ya incluye catedral y museo. Las terrazas son de temporada y tienen restricciones de edad, escaleras y movilidad; consulta las condiciones oficiales. Vuelos, ferris y alojamiento no forman parte de este día en la isla." },
      options: [
        { title: { en: "Palma Cathedral + Sacred Art Museum", es: "Catedral de Palma + Museo de Arte Sacro" }, price: 11, priceType: "standard", description: { en: "General adult admission to La Seu and the Museum of Sacred Art. Audio guides and specialist visits cost extra.", es: "Entrada general de adulto a La Seu y al Museo de Arte Sacro. Audioguías y visitas especiales aparte." }, url: "https://catedraldemallorca.org/en/visits/tours/" },
        { title: { en: "Optional upgrade · Cathedral terraces", es: "Alternativa · terrazas de la Catedral" }, price: 25, priceType: "standard", description: { en: "Adult terrace ticket including the cathedral and museum. An alternative to the €11 ticket, not an additional €25 supplement.", es: "Entrada de adulto a las terrazas con catedral y museo. Alternativa al billete de 11 €, no un suplemento adicional de 25 €." }, url: "https://catedraldemallorca.org/en/visits/tours/" },
      ],
    },
    en: {
      title: "Mallorca, a little island magic", eyebrow: "PALMA & VALLDEMOSSA",
      description: "A cathedral by the sea, honey-stone lanes and a little Tramuntana calm.",
      intro: "Already staying in Mallorca? Make a day of Palma’s old town and Valldemossa’s mountain-village charm. This proposed eight-hour outing starts and finishes on the island; flights or ferries from Barcelona are booked separately. We confirm a suitable experienced tour guide, transport and availability before you book. Choose a private ride for more flexibility, or a bus-based route with fewer stops.",
      stops: [
        { title: "Palma & La Seu · 2 hours", description: "Meet in central Palma and walk around Parc de la Mar and the old town. Add a timed cathedral visit with your separately purchased ticket, or enjoy the exterior and a café stop." },
        { title: "Towards the Tramuntana · 1 hour", description: "Travel to Valldemossa using the agreed private transport or TIB bus arrangement. Transfers, waiting time and a break are built into the final schedule." },
        { title: "Valldemossa, slowly · 3 hours", description: "Explore stone lanes, small squares and village views, with time for lunch or a local pastry paid separately. A charterhouse visit is an optional extra, subject to opening times and its own ticket." },
        { title: "One more view & back to Palma · 2 hours", description: "Allow for photographs and an unhurried return. A viewpoint stop may fit a private route; a bus-based day follows the available service. Finish in Palma, not at a guaranteed flight or ferry connection." },
      ],
      included: ["Personal island itinerary planning", "Private host/provider, subject to confirmation", "Help coordinating attraction reservations", "An agreed meeting point and return plan"],
      excluded: ["Flights, ferries and accommodation", "Cathedral, charterhouse and other admissions", "Meals and personal purchases", "Island buses and private transfers"],
      pace: "An eight-hour island day; village slopes and cobbled lanes", bestFor: "Couples, culture lovers & travellers already in Mallorca",
    },
    es: {
      title: "Mallorca, un poco de magia isleña", eyebrow: "PALMA Y VALLDEMOSSA",
      description: "Una catedral frente al mar, calles de piedra y la calma de la Tramuntana.",
      intro: "¿Ya estás en Mallorca? Dedica un día al casco antiguo de Palma y al encanto de Valldemossa. Esta propuesta de ocho horas empieza y termina en la isla; vuelos y ferris desde Barcelona se reservan aparte. Confirmamos guía turístico experimentado, transporte y disponibilidad antes de reservar. Elige traslado privado para mayor flexibilidad o una ruta en bus con menos paradas.",
      stops: [
        { title: "Palma y La Seu · 2 horas", description: "Encuentro en el centro de Palma y paseo por el Parc de la Mar y el casco antiguo. Añade la catedral con entrada con horario pagada aparte o disfruta del exterior y una pausa para café." },
        { title: "Hacia la Tramuntana · 1 hora", description: "Vamos a Valldemossa con el transporte privado o el bus TIB acordado. Incluimos traslados, esperas y una pausa en el horario final." },
        { title: "Valldemossa, sin prisas · 3 horas", description: "Calles de piedra, plazas y vistas del pueblo, con tiempo para comer o probar repostería local, pagado aparte. La Cartuja es una visita opcional con entrada propia y según horarios." },
        { title: "Una vista más y vuelta a Palma · 2 horas", description: "Tiempo para fotos y regreso tranquilo. Un mirador puede encajar con transporte privado; el bus sigue su horario. Terminamos en Palma, sin garantizar conexiones con vuelos o ferris." },
      ],
      included: ["Planificación personalizada en la isla", "Anfitrión o proveedor privado, bajo confirmación", "Ayuda con reservas de atracciones", "Punto de encuentro y regreso acordados"],
      excluded: ["Vuelos, ferris y alojamiento", "Catedral, Cartuja y otras entradas", "Comidas y compras personales", "Buses y traslados privados en la isla"],
      pace: "Ocho horas en la isla; cuestas y calles empedradas", bestFor: "Parejas, cultura y viajeros que ya estén en Mallorca",
    },
  },
  {
    slug: "ibiza-old-town-and-coast", category: "day-trip", transport: "ibiza", price: 320, hours: 7,
    image: "/images/ibiza.webp", imageAlt: "Whitewashed rooftops of Sa Penya and the harbour seen from Ibiza’s old town",
    imageCredit: { name: "Mihai Dragomirescu / Unsplash", url: "https://unsplash.com/photos/a-view-of-a-city-with-a-body-of-water-in-the-background-5tq-orrVVuI" },
    planningLinks: [{ url: "https://ibiza.travel/en/", en: "Official Ibiza destination guide", es: "Guía oficial del destino Ibiza" }],
    ticketGuide: {
      reviewedAt: "2026-10-15",
      note: { en: "The old-town street walk has no general admission. Puig des Molins currently publishes free entry; check opening times and current admission before visiting. Beach rentals, boats, clubs and performances are optional and priced separately for your date.", es: "El paseo por las calles del casco antiguo no tiene entrada general. Puig des Molins publica actualmente acceso gratuito; consulta horarios y condiciones antes de ir. Alquileres de playa, barcos, discotecas y espectáculos son opcionales y se pagan aparte según la fecha." },
      options: [
        { title: { en: "Dalt Vila · streets & viewpoints", es: "Dalt Vila · calles y miradores" }, price: 0, priceType: "free", description: { en: "Explore the public lanes and rampart viewpoints. Individual museums, events and building interiors may have their own admission.", es: "Recorre calles públicas y miradores de las murallas. Museos, eventos e interiores pueden tener entradas propias." }, url: "https://ibiza.travel/en/" },
        { title: { en: "Optional · Puig des Molins Museum", es: "Opcional · Museo Puig des Molins" }, price: 0, priceType: "free", description: { en: "The official museum currently lists free admission to its necropolis and museum. Usually closed Mondays and public holidays; confirm your visit date.", es: "El museo oficial publica actualmente entrada gratuita a la necrópolis y al museo. Habitualmente cierra lunes y festivos; confirma tu fecha." }, url: "https://maef.eu/museo-puig-des-molins/horarios-y-tarifas/" },
      ],
    },
    en: {
      title: "Ibiza, beyond the beat", eyebrow: "WHITE LANES & BLUE HORIZONS",
      description: "Old-town stories, a long island lunch and sea views at your own rhythm.",
      intro: "There is another side to Ibiza: bright lanes, harbour light and time beside the water. This seven-hour sample day starts on the island and pairs Dalt Vila with a relaxed coastal afternoon. We confirm your experienced tour guide and final route before booking. Flights, ferries and accommodation are separate; this is an island outing, not a same-day return from Barcelona.",
      stops: [
        { title: "A harbour hello · 45 minutes", description: "Meet near Ibiza town’s port or at another agreed location. Start with La Marina, a coffee if you like, and a conversation about your walking pace and afternoon plans." },
        { title: "Dalt Vila & its views · 2 hours", description: "Wind through the old town towards the ramparts and cathedral surroundings, allowing for steep cobbles, steps and photo stops. Building interiors require their own opening hours and admission." },
        { title: "Lunch, with an island rhythm · 90 minutes", description: "Choose a relaxed table in town, paid separately. If you prefer archaeology, replace some walking time with Puig des Molins when open; we adapt the schedule rather than rush both." },
        { title: "An easy coastal afternoon · 2 hours", description: "Continue towards Figueretes for a promenade walk or optional beach pause. A more distant cove needs agreed transport and revised timing. Swimming follows weather, flags and your own judgement." },
        { title: "A gentle finish · 45 minutes", description: "Return to the agreed town meeting point or arrange a private transfer in advance. An evening meal, sunset excursion or club night can be quoted separately; no club entry or particular sunset is included." },
      ],
      included: ["Personal island-day planning", "Private host/provider, subject to confirmation", "A route adapted to walking comfort", "Help planning the return journey"],
      excluded: ["Flights, ferries and accommodation", "Meals, drinks and beach rentals", "Buses and private transfers", "Boat trips, club and event admissions"],
      pace: "Seven hours with breaks; Dalt Vila has steep streets and steps", bestFor: "Curious couples, friends & travellers already in Ibiza",
    },
    es: {
      title: "Ibiza, más allá del ritmo", eyebrow: "CALLES BLANCAS Y HORIZONTES AZULES",
      description: "Historia entre murallas, un almuerzo isleño y vistas al mar a tu propio ritmo.",
      intro: "Hay otra Ibiza: calles luminosas, luz de puerto y tiempo junto al agua. Esta propuesta de siete horas empieza en la isla y combina Dalt Vila con una tarde costera tranquila. Confirmamos guía turístico experimentado y ruta antes de reservar. Vuelos, ferris y alojamiento aparte; es una salida en la isla, no una ida y vuelta en el día desde Barcelona.",
      stops: [
        { title: "Un saludo en el puerto · 45 minutos", description: "Encuentro junto al puerto de Eivissa u otro punto acordado. Empezamos por La Marina, con un café opcional, y hablamos del ritmo y del plan de la tarde." },
        { title: "Dalt Vila y sus vistas · 2 horas", description: "Subimos por el casco antiguo hacia murallas y el entorno de la catedral, con tiempo para empedrados, escalones y fotos. Los interiores tienen horarios y entradas propios." },
        { title: "Almuerzo a ritmo isleño · 90 minutos", description: "Una mesa tranquila en la ciudad, pagada aparte. Si prefieres arqueología, sustituimos parte del paseo por Puig des Molins cuando esté abierto; adaptamos el horario para disfrutar sin prisas." },
        { title: "Una tarde junto al mar · 2 horas", description: "Continuamos hacia Figueretes para pasear o hacer una pausa de playa. Una cala más lejana necesita transporte acordado y otros tiempos. El baño depende del tiempo, las banderas y tu criterio." },
        { title: "Un final tranquilo · 45 minutos", description: "Regreso al punto acordado o traslado privado reservado antes. Cena, excursión al atardecer o discoteca se pueden presupuestar aparte; no se incluye entrada a clubes ni un atardecer concreto." },
      ],
      included: ["Planificación personalizada del día", "Anfitrión o proveedor privado, bajo confirmación", "Ruta adaptada a tu comodidad al caminar", "Ayuda con el regreso"],
      excluded: ["Vuelos, ferris y alojamiento", "Comidas, bebidas y alquileres de playa", "Buses y traslados privados", "Barcos, discotecas y eventos"],
      pace: "Siete horas con descansos; Dalt Vila tiene cuestas y escalones", bestFor: "Parejas curiosas, amigos y viajeros que ya estén en Ibiza",
    },
  },
  {
    slug: "penedes-vineyards-and-cava", category: "day-trip", transport: "penedes", price: 240, hours: 7,
    image: "/images/penedes-vineyards.webp", imageAlt: "Green vineyard rows curving through the countryside near Vilafranca del Penedès",
    imageCredit: { name: "Aleix Ventayol / Unsplash", url: "https://unsplash.com/photos/aerial-view-of-green-grass-field-during-daytime-BNd-aD8HjXU" },
    planningLinks: [{ url: "https://www.penedesturisme.cat/en/penedes-wine-route", en: "Explore the official Penedès Wine Route", es: "Descubre la Ruta del Vino del Penedès" }],
    ticketGuide: {
      reviewedAt: "2026-10-15",
      note: { en: "Choose one cellar visit; the Codorníu options overlap. The cellar’s own guided visit is separate from Ayubowan hosting and may be shared with other visitors. Tastings are for adults of legal drinking age; ask about non-alcoholic and family options. Vineyard access is only where permitted.", es: "Elige una visita de bodega; las opciones de Codorníu se solapan. La visita guiada de la bodega es aparte del anfitrión de Ayubowan y puede compartirse con otros visitantes. Catas solo para adultos con edad legal; consulta opciones sin alcohol y familiares. Acceso a viñedos solo donde esté permitido." },
      options: [
        { title: { en: "Codorníu · Heritage Tour", es: "Codorníu · Heritage Tour" }, price: 25, priceType: "standard", description: { en: "Adult cellar visit of around 75 minutes with two premium cavas. Select the date, language and current inclusions on the official site.", es: "Visita de adulto de unos 75 minutos con dos cavas prémium. Elige fecha, idioma y servicios actuales en la web oficial." }, url: "https://www.codorniu.com/en/visits/heritage-tour" },
        { title: { en: "Codorníu · The Iconic Tour", es: "Codorníu · The Iconic Tour" }, price: 30, priceType: "standard", description: { en: "Adult visit of around 105 minutes with three cavas and chocolate pairings. An alternative to the Heritage Tour, subject to availability.", es: "Visita de adulto de unos 105 minutos con tres cavas y chocolates. Alternativa al Heritage Tour, según disponibilidad." }, url: "https://www.codorniu.com/en/visits/iconic-tour" },
        { title: { en: "Optional · Cava Centre", es: "Opcional · Cava Centre" }, price: 6, priceType: "standard", description: { en: "General admission to Sant Sadurní’s audiovisual cava experience. Check opening times and whether it fits your chosen cellar slot.", es: "Entrada general a la experiencia audiovisual del cava en Sant Sadurní. Consulta horarios y compatibilidad con la visita a la bodega." }, url: "https://www.penedesturisme.cat/en/what-to-do/cava-centre" },
      ],
    },
    en: {
      title: "Vines, little villages & a little sparkle", eyebrow: "A PENEDÈS WINE & CAVA ESCAPE",
      description: "Vineyard views, a cellar’s story and the pleasure of a slower day in cava country.",
      intro: "Trade the city for the vine-covered landscapes around Sant Sadurní d’Anoia. This seven-hour proposal combines one reserved cellar visit with village time, a relaxed lunch and a permitted vineyard viewpoint. Codorníu is a suggested option, not a guaranteed partner or included admission. We confirm your experienced tour guide, chosen cellar and transport before booking; non-drinkers are welcome to request a culture-led version.",
      stops: [
        { title: "From Barcelona to cava country · 90 minutes", description: "Leave from the agreed meeting point with a private transport quote or a planned R4 journey and local connection. Your final timing follows current rail services and the cellar reservation." },
        { title: "A cellar, a story, a tasting · 2 hours", description: "Join your separately booked winery visit, allowing time to arrive and explore. Choose the visit language and tasting option in advance; the winery’s guide leads its own cellar tour." },
        { title: "Lunch & Sant Sadurní · 90 minutes", description: "Make time for a village walk and lunch paid separately. An optional Cava Centre visit can replace part of this stop when its schedule fits." },
        { title: "Vineyard views & a thoughtful return · 2 hours", description: "Pause at an agreed public or winery-approved viewpoint, without entering private vines. Return to Barcelona with time for connections; a second winery requires a revised itinerary and quote." },
      ],
      included: ["Private host and day planning, subject to confirmation", "Help choosing a cellar and visit language", "Village and viewpoint planning", "A return plan adapted to your transport"],
      excluded: ["Winery admission and tasting tickets", "Meals and wine purchases", "Train fares and local connections", "Private transport unless quoted"],
      pace: "Seven hours including travel; one cellar and time to linger", bestFor: "Couples, food lovers & a countryside day with friends",
    },
    es: {
      title: "Viñas, pequeños pueblos y un poco de chispa", eyebrow: "ESCAPADA AL VINO Y CAVA DEL PENEDÈS",
      description: "Paisajes de viñedos, historias de bodega y el placer de un día tranquilo en tierra de cava.",
      intro: "Cambia la ciudad por las viñas de Sant Sadurní d’Anoia. Esta propuesta de siete horas combina una bodega reservada, tiempo en el pueblo, almuerzo y un mirador permitido entre viñedos. Codorníu es una opción sugerida, sin colaboración ni entrada garantizadas. Confirmamos guía turístico experimentado, bodega y transporte antes de reservar; puedes pedir una versión cultural sin alcohol.",
      stops: [
        { title: "De Barcelona a la tierra del cava · 90 minutos", description: "Salida desde el punto acordado con transporte privado presupuestado o una ruta en R4 y conexión local. El horario final depende del tren y de la reserva de la bodega." },
        { title: "Una bodega, una historia, una cata · 2 horas", description: "Participa en la visita de bodega reservada aparte, con margen para llegar. Elige antes idioma y cata; el guía de la bodega dirige su propio recorrido." },
        { title: "Almuerzo y Sant Sadurní · 90 minutos", description: "Tiempo para pasear por el pueblo y comer, pagado aparte. El Cava Centre puede sustituir parte de esta parada si encaja el horario." },
        { title: "Vistas de viñedos y regreso tranquilo · 2 horas", description: "Pausa en un mirador público o autorizado por la bodega, sin entrar en viñas privadas. Regreso a Barcelona con margen para conexiones; otra bodega exige adaptar ruta y presupuesto." },
      ],
      included: ["Anfitrión privado y planificación, bajo confirmación", "Ayuda para elegir bodega e idioma", "Planificación de pueblo y miradores", "Regreso adaptado al transporte"],
      excluded: ["Entradas y catas de bodega", "Comidas y compras de vino", "Trenes y conexiones locales", "Transporte privado salvo presupuesto"],
      pace: "Siete horas con desplazamientos; una bodega y tiempo para disfrutar", bestFor: "Parejas, gastronomía y días de campo con amigos",
    },
  },

  {
    slug: "girona-old-town", transport: "girona", category: "day-trip", price: 220, hours: 8,
    image: "/images/girona.webp", imageAlt: "A panorama of Girona’s historic skyline and surrounding hills",
    imageCredit: { name: "David Vives / Unsplash", url: "https://unsplash.com/photos/JqtYT9pmTeU" },
    planningLinks: [
      { url: "https://www.girona.cat/turisme/eng/cultura_app.php", en: "Girona tourism · official Ice and Fire itinerary", es: "Turismo de Girona · itinerario oficial de Hielo y Fuego" },
      { url: "https://www.girona.cat/turisme/eng/index_noticia.php?idReg=7481", en: "City Council · Game of Thrones filming in Girona", es: "Ayuntamiento · rodaje de Juego de Tronos en Girona" },
    ],
    ticketGuide: {
      reviewedAt: "2026-10-17",
      note: { en: "We explore public filming locations on foot. Interior visits replace part of the walk and require separate tickets. This is a city experience, with no affiliation to HBO or Game of Thrones.", es: "Exploramos a pie localizaciones públicas del rodaje. Las visitas interiores sustituyen parte del paseo y requieren entradas aparte. Esta experiencia no está afiliada a HBO ni a Juego de Tronos." },
      options: [
        { title: { en: "Old-town streets & river bridges", es: "Calles del casco antiguo y puentes" }, price: 0, priceType: "free", description: { en: "No general admission for public streets, bridges or exterior viewpoints. Temporary closures and events may change access.", es: "Sin entrada general a calles, puentes y miradores exteriores públicos. Los cierres temporales y eventos pueden alterar el acceso." }, url: "https://www.girona.cat/turisme/eng/" },
        { title: { en: "Optional · Girona Cathedral", es: "Opcional · Catedral de Girona" }, price: null, priceType: "variable", description: { en: "An interior visit needs its own ticket. Check the cathedral’s official booking options for your date, concessions and opening hours before purchasing.", es: "La visita interior necesita entrada propia. Consulta las opciones oficiales, descuentos y horarios para tu fecha antes de comprar." }, url: "https://catedraldegirona.cat/" },
      ],
    },
    en: {
      title: "Girona · Medieval streets & screen legends", eyebrow: "A DAY IN GIRONA",
      description: "Colourful riverside houses, medieval lanes and real Game of Thrones filming locations.",
      intro: "Step into Girona’s old town with an experienced tour guide and discover a city that feels cinematic long before you recognise a scene. Parts of season six of the Game of Thrones TV series were filmed here. This sample day combines the Onyar riverfront, the Jewish Quarter and exterior filming locations, with time for lunch and a comfortable return to Barcelona. Transport and admissions are separate.",
      stops: [
        { title: "Barcelona to Girona · a comfortable start", description: "Take your separately booked train or request a private transfer. We agree whether your guide meets you in Barcelona or Girona and plan the route around your return journey." },
        { title: "Bridges & the houses of the Onyar", description: "Begin with the river views and colourful houses around the Pont de les Peixateries Velles. Ease into the city with photographs and an introduction to its history." },
        { title: "The Jewish Quarter & medieval lanes", description: "Walk through El Call and the lanes around Carrer de la Força. Uneven paving and steps are part of the old town; tell us about mobility needs so we can adapt the route." },
        { title: "A city you may recognise", description: "Explore the cathedral steps and, where accessible, Sant Martí Sacosta and the lanes associated with Game of Thrones filming. Your guide connects the real city with its screen stories; cathedral interiors are optional and separately ticketed." },
        { title: "Lunch, a final view & the journey back", description: "Pause for a meal paid separately. Choose an easy riverside finish or a short wall walk when access, weather and your mobility allow, before your confirmed return service." },
      ],
      included: ["Experienced tour guide, subject to confirmation", "A personalised old-town route", "Exterior filming-location stops", "Meeting-point and return planning"],
      excluded: ["Train tickets or private transfers", "Cathedral and museum admissions", "Meals, drinks and purchases"],
      pace: "Up to eight hours including travel; cobbles and optional stairs", bestFor: "History lovers, couples, photographers & Game of Thrones fans",
    },
    es: {
      title: "Girona · Calles medievales y leyendas de la pantalla", eyebrow: "UN DÍA EN GIRONA",
      description: "Casas de colores, calles medievales y localizaciones reales de Juego de Tronos.",
      intro: "Descubre el casco antiguo de Girona con un guía turístico experimentado. Aquí se rodaron escenas de la sexta temporada de la serie de televisión Juego de Tronos. Combinamos el río Onyar, el barrio judío y exteriores del rodaje, con tiempo para comer y regresar cómodamente a Barcelona. Transporte y entradas aparte.",
      stops: [
        { title: "De Barcelona a Girona", description: "Viaja en tren con billete aparte o solicita un traslado privado. Acordamos si tu guía te recibe en Barcelona o en Girona y adaptamos la ruta al regreso." },
        { title: "Puentes y casas del Onyar", description: "Comienza junto al Pont de les Peixateries Velles, con vistas al río, fotografías y una introducción a la historia de la ciudad." },
        { title: "El barrio judío y las calles medievales", description: "Recorre El Call y el entorno de Carrer de la Força. Hay adoquines y escalones; comparte tus necesidades de movilidad para adaptar el paseo." },
        { title: "Una ciudad que quizá reconozcas", description: "Descubre la escalinata de la catedral y, cuando sean accesibles, Sant Martí Sacosta y calles vinculadas al rodaje de Juego de Tronos. La visita interior de la catedral es opcional y con entrada aparte." },
        { title: "Comida, una última vista y regreso", description: "Tiempo para comer, con pago aparte. Termina junto al río o con un breve paseo por la muralla si el acceso, el tiempo y tu movilidad lo permiten, antes del regreso confirmado." },
      ],
      included: ["Guía turístico experimentado, bajo confirmación", "Ruta personalizada por el casco antiguo", "Paradas exteriores del rodaje", "Planificación de encuentro y regreso"],
      excluded: ["Trenes y traslados privados", "Entradas de catedral y museos", "Comidas, bebidas y compras"],
      pace: "Hasta ocho horas con viaje; adoquines y escaleras opcionales", bestFor: "Historia, parejas, fotografía y fans de Juego de Tronos",
    },
  },

  ...multiDayItineraries,
  ...economyPackages,
];

export function experienceDuration(experience: Experience, locale: Locale, short = false) {
  if (experience.days) return short ? `${experience.days}d` : `${experience.days} ${locale === "es" ? (experience.days === 1 ? "día" : "días") : (experience.days === 1 ? "day" : "days")}`;
  if (short) return `${experience.hours}h`;
  return `${experience.hours} ${locale === "es" ? (experience.hours === 1 ? "hora" : "horas") : (experience.hours === 1 ? "hour" : "hours")}`;
}

export function packagePriceUnit(pkg: PackagePrice, locale: Locale) {
  return pkg.unit === "couple" ? (locale === "es" ? "por pareja" : "per couple") : (locale === "es" ? "por persona" : "per person");
}

export function experienceCopy(experience: Experience, locale: Locale) {
  return experience[locale];
}
export function findExperience(slug: string) {
  return experiences.find((experience) => experience.slug === slug);
}
