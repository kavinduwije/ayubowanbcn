import type { Experience, ExperiencePhoto } from "./experiences";

// Multi-day Barcelona itineraries curated by Ayubowan Barcelona.
// Photos: Wikimedia Commons, CC-licensed; sources and licences listed in ASSETS.md. Fetch with scripts/fetch-package-photos.sh.
const resized = { en: "Resized and cropped to WebP", es: "Adaptada y recortada a WebP" };
const photo = {
  mnac: { src: "/images/pkg-mnac.webp", alt: { en: "The Palau Nacional, home of MNAC, above its terraced gardens on Montjuïc", es: "El Palau Nacional, sede del MNAC, sobre sus jardines en terrazas de Montjuïc" }, caption: { en: "MNAC · Art and views on Montjuïc", es: "MNAC · Arte y vistas en Montjuïc" }, credit: { name: "C messier / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:%CE%95%CE%B8%CE%BD%CE%B9%CE%BA%CF%8C_%CE%9C%CE%BF%CF%85%CF%83%CE%B5%CE%AF%CE%BF_%CE%A4%CE%AD%CF%87%CE%BD%CE%B7%CF%82_%CF%84%CE%B7%CF%82_%CE%9A%CE%B1%CF%84%CE%B1%CE%BB%CE%BF%CE%BD%CE%AF%CE%B1%CF%82_3077.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  boqueria: { src: "/images/pkg-boqueria.webp", alt: { en: "A colourful sweet stall inside La Boqueria Market", es: "Un colorido puesto de dulces en el Mercado de La Boqueria" }, caption: { en: "La Boqueria · Lunch off La Rambla", es: "La Boqueria · Almuerzo junto a La Rambla" }, credit: { name: "Bernard Gagnon / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:La_Boqueria,_Barcelona.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  arcDeTriomf: { src: "/images/pkg-arc-de-triomf.webp", alt: { en: "Barcelona’s red-brick Arc de Triomf and its palm-lined promenade", es: "El Arc de Triomf de ladrillo rojo y su paseo con palmeras" }, caption: { en: "Arc de Triomf · On the way to Ciutadella", es: "Arc de Triomf · De camino a la Ciutadella" }, credit: { name: "C messier / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Arc_de_Triomf,_Barcelona_2716.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  montjuicCastle: { src: "/images/pkg-montjuic-castle.webp", alt: { en: "A historic cannon on the Montjuïc Castle terrace, looking out to sea", es: "Un cañón histórico en la terraza del Castillo de Montjuïc, frente al mar" }, caption: { en: "Montjuïc Castle · History on the hilltop", es: "Castillo de Montjuïc · Historia en la cima" }, credit: { name: "Matti Blume / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Castell_Montjuic,_Barcelona_(P1170651).jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  bunkersDelCarmel: { src: "/images/pkg-bunkers-del-carmel.webp", alt: { en: "Visitors watching the sunset over Barcelona from the Bunkers del Carmel", es: "Visitantes contemplando el atardecer sobre Barcelona desde los Búnkers del Carmel" }, caption: { en: "Bunkers del Carmel · Sunset over the city", es: "Búnkers del Carmel · Atardecer sobre la ciudad" }, credit: { name: "Thingstodoinbarcelona / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:View_from_the_Bunkers_del_Carmel.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  santPau: { src: "/images/pkg-sant-pau.webp", alt: { en: "Tiled domes and towers of the modernist Hospital de Sant Pau", es: "Cúpulas de cerámica y torres del modernista Hospital de Sant Pau" }, caption: { en: "Sant Pau · A modernist gem", es: "Sant Pau · Una joya modernista" }, credit: { name: "Bernard Gagnon / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Hospital_de_Sant_Pau_02.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  montserratPeaks: { src: "/images/pkg-montserrat-peaks.webp", alt: { en: "The jagged rock peaks of Montserrat mountain", es: "Las cimas rocosas de la montaña de Montserrat" }, caption: { en: "Option B · Montserrat’s mountain peaks", es: "Opción B · Las cimas de Montserrat" }, credit: { name: "Mike McBey / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Montserrat_Mountain,_Spain_(48035269512).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  portVell: { src: "/images/pkg-port-vell.webp", alt: { en: "Sailing boats moored in Barcelona’s Port Vell marina", es: "Veleros amarrados en el puerto deportivo de Port Vell" }, caption: { en: "Port Vell · Mediterranean evenings", es: "Port Vell · Tardes mediterráneas" }, credit: { name: "Bjørn Erik Pedersen / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Boats_in_Port_Vell_in_Barcelona.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  ciutadellaCascada: { src: "/images/pkg-ciutadella-cascada.webp", alt: { en: "The golden Cascada Monumental fountain in Parc de la Ciutadella", es: "La dorada Cascada Monumental del Parc de la Ciutadella" }, caption: { en: "Parc de la Ciutadella · The Cascada Monumental", es: "Parc de la Ciutadella · La Cascada Monumental" }, credit: { name: "Bernard Gagnon / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Ciutadella_Park_fountain.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  ciutadellaLake: { src: "/images/pkg-ciutadella-lake.webp", alt: { en: "The Cascada pond and gardens in Parc de la Ciutadella", es: "El estanque y los jardines de la Cascada en el Parc de la Ciutadella" }, caption: { en: "Ciutadella · Gardens, water and a rowboat ride", es: "Ciutadella · Jardines, agua y un paseo en barca" }, credit: { name: "Miguel Discart / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:2023-06-24_10-46-40_ILCE-7C_DSCHH8264_DxO_(53118638440).jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", note: resized } },
  cableCar: { src: "/images/pkg-cable-car.webp", alt: { en: "A cable car tower above Barcelona’s harbour", es: "Una torre del teleférico sobre el puerto de Barcelona" }, caption: { en: "Up to Montjuïc · Views over the harbour", es: "Subida a Montjuïc · Vistas al puerto" }, credit: { name: "Teresa Grau Ros / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Telef%C3%A8ric_del_Port_-_Barcelona_PB080011_(49503399486).jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", note: resized } },
  arcDeTriomfPalms: { src: "/images/pkg-arc-de-triomf-palms.webp", alt: { en: "Arc de Triomf framed by palm trees on a sunny day", es: "El Arc de Triomf entre palmeras en un día soleado" }, caption: { en: "Arc de Triomf · A sunny stroll for two", es: "Arc de Triomf · Un paseo soleado para dos" }, credit: { name: "Isiwal / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_arc_de_triomf.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  sitgesChurch: { src: "/images/pkg-sitges-church.webp", alt: { en: "Sitges’s seafront church of Sant Bartomeu i Santa Tecla", es: "La iglesia de Sant Bartomeu i Santa Tecla junto al mar en Sitges" }, caption: { en: "Sitges · A seaside town for two", es: "Sitges · Un pueblo junto al mar para dos" }, credit: { name: "Kent Wang / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Sant_Bartomeu_i_Santa_Tecla_de_Sitges_02.jpg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", note: resized } },
  sitgesCoast: { src: "/images/pkg-sitges-coast.webp", alt: { en: "Rocky coast and whitewashed houses at Sant Sebastià beach, Sitges", es: "Costa rocosa y casas blancas junto a la playa de Sant Sebastià, Sitges" }, caption: { en: "Sitges · Whitewashed lanes and quiet coves", es: "Sitges · Calles blancas y calas tranquilas" }, credit: { name: "Enfo / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:La_platja_Fonda_i_la_de_Sant_Sebasti%C3%A0_(Sitges).jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  palauMusica: { src: "/images/pkg-palau-musica.webp", alt: { en: "The stained-glass skylight of the Palau de la Música Catalana", es: "La claraboya de vidrio del Palau de la Música Catalana" }, caption: { en: "Option B · Palau de la Música Catalana", es: "Opción B · Palau de la Música Catalana" }, credit: { name: "Alvesgaspar / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Palau_de_la_Musica_May_2026-4.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  sitgesBeach: { src: "/images/pkg-sitges-beach.webp", alt: { en: "Summer on the beach in Sitges, with the old town behind", es: "Verano en la playa de Sitges, con el casco antiguo detrás" }, caption: { en: "Sitges · Beach time and a seafront lunch", es: "Sitges · Playa y almuerzo frente al mar" }, credit: { name: "Mike McBey / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Sitges_in_summer_-_51602633539.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  placaEspanya: { src: "/images/pkg-placa-espanya.webp", alt: { en: "View from the MNAC terrace over Plaça d’Espanya and Barcelona", es: "Vista desde la terraza del MNAC sobre la Plaça d’Espanya y Barcelona" }, caption: { en: "MNAC terrace · Panoramic views for the whole group", es: "Terraza del MNAC · Vistas para todo el grupo" }, credit: { name: "Felix König / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Blick_vom_Palau_Nacional_Barcelona_2013.jpg", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", note: resized } },
  arenasRooftop: { src: "/images/pkg-arenas-rooftop.webp", alt: { en: "Barcelona rooftops seen from the Arenas de Barcelona terrace", es: "Azoteas de Barcelona vistas desde la terraza de Arenas de Barcelona" }, caption: { en: "Arenas de Barcelona · 360° rooftop views", es: "Arenas de Barcelona · Vistas de 360° desde la azotea" }, credit: { name: "Mummelgrummel / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_-_Arenas_de_Barcelona_-_oben_004.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  ciutadellaCascadaPalms: { src: "/images/pkg-ciutadella-cascada-palms.webp", alt: { en: "Families relaxing by the Cascada fountain in Parc de la Ciutadella", es: "Familias junto a la fuente de la Cascada del Parc de la Ciutadella" }, caption: { en: "Parc de la Ciutadella · Easy walks for all ages", es: "Parc de la Ciutadella · Paseos fáciles para todas las edades" }, credit: { name: "Isiwal / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_Parc_Ciutadella_cascada.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  montserratOverview: { src: "/images/pkg-montserrat-overview.webp", alt: { en: "Montserrat monastery set among the mountain’s rock formations", es: "El monasterio de Montserrat entre las formaciones rocosas de la montaña" }, caption: { en: "Montserrat · A half-day mountain excursion", es: "Montserrat · Excursión de medio día a la montaña" }, credit: { name: "Imaginepascal / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Montserrat_Overview_(2025).jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  montserratAbbey: { src: "/images/pkg-montserrat-abbey.webp", alt: { en: "Montserrat Abbey and Basilica beneath the cliffs", es: "La abadía y la basílica de Montserrat bajo los acantilados" }, caption: { en: "Montserrat Basilica · Mountain monastery", es: "Basílica de Montserrat · Monasterio de montaña" }, credit: { name: "Mike McBey / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Montserrat_Abbey_%26_Basilica_(39195275235).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  cityViewFlowers: { src: "/images/pkg-city-view-flowers.webp", alt: { en: "Barcelona stretching to the sea, seen from the Bunkers del Carmel", es: "Barcelona hasta el mar, vista desde los Búnkers del Carmel" }, caption: { en: "Back in Barcelona · Free time in the city", es: "De vuelta en Barcelona · Tiempo libre en la ciudad" }, credit: { name: "Alexey Komarov / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona,_View_from_Bunkers_del_Carmel.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
} satisfies Record<string, ExperiencePhoto>;

const day = (morning: string, afternoon: string, evening: string, es = false) =>
  es ? `Mañana: ${morning}\nTarde: ${afternoon}\nNoche: ${evening}` : `Morning: ${morning}\nAfternoon: ${afternoon}\nEvening: ${evening}`;

// Shared day plans --------------------------------------------------------
const soloDays = {
  en: [
    { title: "Day 1 · Old Town & Gaudí Icons", description: day("Visit Sagrada Família (early 9:00 AM timed entry) and walk down Passeig de Gràcia past Casa Milà (La Pedrera) and Casa Batlló.", "Explore Plaça de Catalunya, stroll down La Rambla, and enjoy lunch at La Boqueria Market.", "Walk through the Gothic Quarter (Barri Gòtic), see Barcelona Cathedral and Pont del Bisbe, and enjoy tapas in El Born.") },
    { title: "Day 2 · Panoramic Views & Coastline", description: day("Visit Park Güell (morning timed entry) and stroll through the charming squares of the Gràcia neighbourhood.", "Visit Arc de Triomf and relax in Parc de la Ciutadella.", "Walk along Barceloneta Beach and enjoy a Mediterranean sunset at Port Vell.") },
    { title: "Day 3 · Montjuïc & Local Culture", description: day("Take the funicular/cable car up Montjuïc Hill and visit Montjuïc Castle.", "Explore MNAC (National Art Museum of Catalonia) and Plaça d’Espanya.", "Enjoy a local pintxos dinner along Carrer de Blai in Poble-sec.") },
  ],
  es: [
    { title: "Día 1 · Casco antiguo e iconos de Gaudí", description: day("Visita la Sagrada Família (entrada temprana a las 9:00) y baja por Passeig de Gràcia ante Casa Milà (La Pedrera) y Casa Batlló.", "Descubre la Plaça de Catalunya, pasea por La Rambla y almuerza en el Mercado de La Boqueria.", "Recorre el Barrio Gótico (Barri Gòtic), con la Catedral de Barcelona y el Pont del Bisbe, y disfruta de unas tapas en El Born.", true) },
    { title: "Día 2 · Vistas panorámicas y litoral", description: day("Visita el Park Güell (entrada con horario por la mañana) y pasea por las encantadoras plazas del barrio de Gràcia.", "Visita el Arc de Triomf y relájate en el Parc de la Ciutadella.", "Camina por la playa de la Barceloneta y disfruta de una puesta de sol mediterránea en Port Vell.", true) },
    { title: "Día 3 · Montjuïc y cultura local", description: day("Sube a la montaña de Montjuïc en funicular o teleférico y visita el Castillo de Montjuïc.", "Explora el MNAC (Museu Nacional d’Art de Catalunya) y la Plaça d’Espanya.", "Cena de pintxos en la calle Blai, en el Poble-sec.", true) },
  ],
};
const honeymoonDays = {
  en: [
    { title: "Day 1 · Modernist Romance", description: day("Unhurried breakfast in Eixample followed by a timed visit to Casa Batlló.", "Stroll hand-in-hand along Passeig de Gràcia and visit Sagrada Família in the afternoon, when sunlight fills the stained-glass windows.", "Sunset rooftop drinks in Eixample and a romantic candlelit Catalan dinner.") },
    { title: "Day 2 · Fairytale Parks & Old-World Charm", description: day("Visit Park Güell (Monumental Zone & panoramic terrace overlooking the city).", "Relax at Parc de la Ciutadella (rowboat ride on the lake & Cascada Monumental) and visit Arc de Triomf.", "Romantic evening walk through El Born and the Gothic Quarter (Pont del Bisbe & Barcelona Cathedral).") },
    { title: "Day 3 · Sea Breeze & Sunset", description: day("Relaxed waterfront walk along Port Vell and the Barceloneta promenade.", "Ride the Montjuïc Cable Car (Telefèric) up to Montjuïc Castle and stroll through Jardins de Miramar.", "Sunset drinks overlooking the harbour, followed by a seaside seafood or paella dinner.") },
  ],
  es: [
    { title: "Día 1 · Romance modernista", description: day("Desayuno sin prisas en el Eixample y visita con horario a Casa Batlló.", "Paseo de la mano por Passeig de Gràcia y visita a la Sagrada Família por la tarde, cuando la luz llena las vidrieras.", "Copa al atardecer en una azotea del Eixample y cena catalana romántica a la luz de las velas.", true) },
    { title: "Día 2 · Parques de cuento y encanto antiguo", description: day("Visita el Park Güell (Zona Monumental y terraza panorámica sobre la ciudad).", "Relájate en el Parc de la Ciutadella (paseo en barca por el lago y Cascada Monumental) y visita el Arc de Triomf.", "Paseo romántico al anochecer por El Born y el Barrio Gótico (Pont del Bisbe y Catedral de Barcelona).", true) },
    { title: "Día 3 · Brisa marina y puesta de sol", description: day("Paseo tranquilo por Port Vell y el paseo marítimo de la Barceloneta.", "Sube en el Teleférico de Montjuïc hasta el Castillo de Montjuïc y pasea por los Jardines de Miramar.", "Copa al atardecer con vistas al puerto y cena de marisco o paella junto al mar.", true) },
  ],
};
const groupDays = {
  en: [
    { title: "Day 1 · City Icons & Gaudí", description: day("Group timed-entry visit to Sagrada Família.", "Guided walk and exterior photo stops along Passeig de Gràcia (Casa Milà & Casa Batlló), followed by a group lunch.", "Explore Plaça de Catalunya, La Rambla and the Gothic Quarter highlights.") },
    { title: "Day 2 · Panoramic Barcelona", description: day("Pre-booked group visit to Park Güell.", "Visit Arc de Triomf and Parc de la Ciutadella (easy, flat walking routes suitable for all ages).", "Waterfront stroll at Port Vell and a group seafood or paella dinner near Barceloneta.") },
    { title: "Day 3 · Montjuïc & Waterfront Views", description: day("Visit Montjuïc Hill, with an Olympic Ring photo stop and panoramic terrace views at MNAC.", "Explore Plaça d’Espanya and enjoy 360° city views from the rooftop of Arenas de Barcelona.", "Farewell group tapas dinner in El Born or Eixample.") },
  ],
  es: [
    { title: "Día 1 · Iconos de la ciudad y Gaudí", description: day("Visita en grupo a la Sagrada Família con entrada con horario.", "Paseo guiado con paradas para fotos exteriores en Passeig de Gràcia (Casa Milà y Casa Batlló) y almuerzo en grupo.", "Descubre la Plaça de Catalunya, La Rambla y lo mejor del Barrio Gótico.", true) },
    { title: "Día 2 · Barcelona panorámica", description: day("Visita en grupo al Park Güell, reservada con antelación.", "Visita el Arc de Triomf y el Parc de la Ciutadella (rutas llanas y cómodas para todas las edades).", "Paseo por Port Vell y cena de marisco o paella en grupo cerca de la Barceloneta.", true) },
    { title: "Día 3 · Montjuïc y vistas al mar", description: day("Visita la montaña de Montjuïc, con parada para fotos en el Anillo Olímpico y vistas desde la terraza del MNAC.", "Descubre la Plaça d’Espanya y disfruta de vistas de 360° desde la azotea de Arenas de Barcelona.", "Cena de despedida de tapas en grupo en El Born o el Eixample.", true) },
  ],
};

// Economy 3-day packages (from the "Barcelona in 3 days · Economy package · Choose your stay" flyers) ----
const eco = {
  dormBunks: { src: "/images/eco-dorm-bunks.webp", alt: { en: "Bunk beds with bright bedding in a hostel dorm room", es: "Literas con ropa de cama de colores en un dormitorio de hostel" }, caption: { en: "Your stay · Hostel dorm bed (illustrative)", es: "Tu alojamiento · Cama en dormitorio (foto ilustrativa)" }, credit: { name: "Barnacles Budget Accommodation from Ireland / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Qsh_dorm_bunk_beds_(10943035686).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  sagradaFacade: { src: "/images/eco-sagrada-facade.webp", alt: { en: "Sagrada Família’s spires above Carrer de Provença", es: "Las torres de la Sagrada Família sobre el carrer de Provença" }, caption: { en: "Day 1 · Sagrada Família at 9 AM", es: "Día 1 · Sagrada Família a las 9:00" }, credit: { name: "Enric / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:119_Bas%C3%ADlica_de_la_Sagrada_Fam%C3%ADlia_(Barcelona),_fa%C3%A7ana_del_c._Proven%C3%A7a.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  ramblaEstudis: { src: "/images/eco-rambla-estudis.webp", alt: { en: "Plane trees and strolling crowds on La Rambla", es: "Plátanos y paseantes en La Rambla" }, caption: { en: "Day 1 · La Rambla", es: "Día 1 · La Rambla" }, credit: { name: "Txllxt TxllxT / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_-_Rambla_dels_Estudis_-_View_NNW.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  boqueriaStalls: { src: "/images/eco-boqueria-stalls.webp", alt: { en: "Fruit and deli stalls inside La Boqueria market", es: "Puestos de fruta y charcutería en el mercado de La Boqueria" }, caption: { en: "Day 1 · La Boqueria market", es: "Día 1 · Mercado de La Boqueria" }, credit: { name: "Matti Blume / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Boqueria,_Barcelona_(P1170752).jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  barcelonetaSunset: { src: "/images/eco-barceloneta-sunset.webp", alt: { en: "Barceloneta beach at dusk, with the L’Estel Ferit sculpture", es: "La playa de la Barceloneta al anochecer, con la escultura L’Estel Ferit" }, caption: { en: "Day 2 · Barceloneta at sunset", es: "Día 2 · Barceloneta al atardecer" }, credit: { name: "subherwal from London, United Kingdom / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Sunset_at_L%27Estel_Ferit,_Barceloneta_(10380980254).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  carrerBlai: { src: "/images/eco-carrer-blai.webp", alt: { en: "Terraces on Carrer de Blai in Poble-sec", es: "Terrazas en el carrer de Blai, Poble-sec" }, caption: { en: "Day 3 · Pintxos on Carrer de Blai", es: "Día 3 · Pintxos en el carrer de Blai" }, credit: { name: "Xavier Badia Castellà / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Blai_43.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  privateRoom: { src: "/images/eco-private-room.webp", alt: { en: "A simple, bright private room with two beds pushed together", es: "Una habitación privada sencilla y luminosa con dos camas juntas" }, caption: { en: "Your stay · Private room (illustrative)", es: "Tu alojamiento · Habitación privada (foto ilustrativa)" }, credit: { name: "Shixart1985 / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Modern_double_bed_in_a_decorated_hotel_room.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  batlloRoof: { src: "/images/eco-casa-batllo-roof.webp", alt: { en: "Casa Batlló’s dragon-scale roof on Passeig de Gràcia", es: "El tejado de escamas de dragón de la Casa Batlló en el Passeig de Gràcia" }, caption: { en: "Day 1 · Casa Batlló", es: "Día 1 · Casa Batlló" }, credit: { name: "Bernard Gagnon / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Casa_Batll%C3%B3_01.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  pontDelBisbe: { src: "/images/eco-pont-del-bisbe.webp", alt: { en: "The neo-Gothic Pont del Bisbe over Carrer del Bisbe", es: "El puente neogótico del Pont del Bisbe sobre el carrer del Bisbe" }, caption: { en: "Day 1 · Gothic Quarter & Pont del Bisbe", es: "Día 1 · Barrio Gótico y Pont del Bisbe" }, credit: { name: "trolvag / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:PONT_del_CARRER_del_BISBE_-_panoramio.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  guellBench: { src: "/images/eco-park-guell-bench.webp", alt: { en: "Park Güell’s mosaic bench and the city below", es: "El banco de mosaico del Park Güell y la ciudad a sus pies" }, caption: { en: "Day 2 · Park Güell, Gràcia", es: "Día 2 · Park Güell, Gràcia" }, credit: { name: "Jorge Franganillo / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Park_G%C3%BCell_-_50030738571.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  montjuicWalls: { src: "/images/eco-montjuic-castle-walls.webp", alt: { en: "Montjuïc Castle’s walls and moat garden", es: "Las murallas y el jardín del foso del Castillo de Montjuïc" }, caption: { en: "Day 3 · Montjuïc Castle", es: "Día 3 · Castillo de Montjuïc" }, credit: { name: "C messier / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:%CE%9A%CE%AC%CF%83%CF%84%CF%81%CE%BF_%CE%9C%CE%BF%CE%BD%CE%B6%CE%BF%CF%85%CE%AF%CE%BA_3231_-_3233.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  hotelRoom: { src: "/images/eco-hotel-room.webp", alt: { en: "A tidy hotel room with a double bed and bedside lamps", es: "Una habitación de hotel con cama doble y lámparas de noche" }, caption: { en: "Your stay · 2-star hotel room (illustrative)", es: "Tu alojamiento · Habitación de hotel de 2 estrellas (foto ilustrativa)" }, credit: { name: "Kurt Kaiser / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Bed_in_hotel_room_2.jpg", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", note: resized } },
  hotelBreakfast: { src: "/images/eco-hotel-breakfast.webp", alt: { en: "A hotel breakfast of croissants and coffee", es: "Un desayuno de hotel con cruasanes y café" }, caption: { en: "Breakfast included (illustrative)", es: "Desayuno incluido (foto ilustrativa)" }, credit: { name: "Brigitte & Heinz / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:168_Petit-d%C3%A9jeuner_%C3%A0_l%27H%C3%B4tel_Lomipeau_(36686208780).jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", note: resized } },
  milaCorner: { src: "/images/eco-casa-mila-corner.webp", alt: { en: "Casa Milà’s rippling stone façade on Passeig de Gràcia", es: "La ondulante fachada de piedra de la Casa Milà en el Passeig de Gràcia" }, caption: { en: "Day 1 · Casa Milà", es: "Día 1 · Casa Milà" }, credit: { name: "Yair Haklai / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Antoni_Gaud%C3%AD-Casa_Mil%C3%A0-Barcelona.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
  bornSquare: { src: "/images/eco-el-born-square.webp", alt: { en: "Café terraces on a square in El Born", es: "Terrazas en una plaza de El Born" }, caption: { en: "Day 1 · Tapas in El Born", es: "Día 1 · Tapas en El Born" }, credit: { name: "Jorge Franganillo / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_El_Born_(50262879947).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", note: resized } },
  arcAvenue: { src: "/images/eco-arc-de-triomf-avenue.webp", alt: { en: "The Arc de Triomf at the end of its palm-lined promenade", es: "El Arc de Triomf al final de su paseo de palmeras" }, caption: { en: "Day 2 · Arc de Triomf & Ciutadella", es: "Día 2 · Arc de Triomf y Ciutadella" }, credit: { name: "Daniel Kraft / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_Arc_de_Triomf.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", note: resized } },
  portVellMarina: { src: "/images/eco-port-vell-marina.webp", alt: { en: "Yachts in the Port Vell marina below Montjuïc", es: "Yates en la marina de Port Vell bajo Montjuïc" }, caption: { en: "Day 2 · Port Vell promenade", es: "Día 2 · Paseo de Port Vell" }, credit: { name: "Ad Meskens / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Barcelona_Port_Vell_2017_01.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", note: resized } },
} satisfies Record<string, ExperiencePhoto>;
const economyDays = {
  en: [
    { title: "Day 1 · Old Town & Gaudí Icons", description: day("Sagrada Família at 9 AM, then Passeig de Gràcia for Casa Milà and Casa Batlló.", "Plaça de Catalunya, La Rambla and La Boqueria market, then the Gothic Quarter: the Cathedral and Pont del Bisbe.", "Tapas in El Born.") },
    { title: "Day 2 · Panoramic Views & Coastline", description: day("Park Güell in Gràcia.", "Arc de Triomf and Parc de la Ciutadella.", "Sunset on Barceloneta Beach, then the Port Vell waterfront promenade.") },
    { title: "Day 3 · Montjuïc & Local Culture", description: day("Up Montjuïc Hill to Montjuïc Castle.", "Panoramic views over the port and the city from the castle and the hill.", "Pintxos dinner on Carrer de Blai, Poble-sec.") },
  ],
  es: [
    { title: "Día 1 · Casco antiguo e iconos de Gaudí", description: day("Sagrada Família a las 9:00 y después Passeig de Gràcia, con la Casa Milà y la Casa Batlló.", "Plaça de Catalunya, La Rambla y el mercado de La Boqueria; después el Barrio Gótico: la catedral y el Pont del Bisbe.", "Tapas en El Born.", true) },
    { title: "Día 2 · Vistas panorámicas y litoral", description: day("Park Güell, en Gràcia.", "Arc de Triomf y Parc de la Ciutadella.", "Puesta de sol en la playa de la Barceloneta y paseo marítimo de Port Vell.", true) },
    { title: "Día 3 · Montjuïc y cultura local", description: day("Subida a la montaña de Montjuïc y al Castillo de Montjuïc.", "Vistas panorámicas del puerto y la ciudad desde el castillo y la montaña.", "Cena de pintxos en el Carrer de Blai, Poble-sec.", true) },
  ],
};
export const economyTips = [
  { en: "Book early for December", es: "Reserva con antelación para diciembre" },
  { en: "Pack comfortable walking shoes", es: "Lleva calzado cómodo para caminar" },
  { en: "T-casual covers Zone 1 metro, bus and tram journeys", es: "La T-casual cubre los trayectos de metro, bus y tranvía en la zona 1" },
  { en: "Solo & FIT traveller friendly", es: "Ideal para viajeros solos e independientes (FIT)" },
  { en: "Budget backpacker safe", es: "Seguro para mochileros con presupuesto ajustado" },
];
const economyExcluded = {
  en: ["Attraction tickets (Sagrada Família, Casa Milà, Casa Batlló, Park Güell, Montjuïc Castle and others)", "Meals and drinks, including the tapas and pintxos evenings", "Flights and airport transfers", "Personal purchases"],
  es: ["Entradas a los monumentos (Sagrada Família, Casa Milà, Casa Batlló, Park Güell, Castillo de Montjuïc y otros)", "Comidas y bebidas, incluidas las noches de tapas y pintxos", "Vuelos y traslados al aeropuerto", "Compras personales"],
};
const economyCopy = (tier: { en: string; es: string }, stay: { en: string; es: string }, nights: { en: string; es: string }, lead: { en: string; es: string }, bestFor: { en: string; es: string }) => ({
  en: {
    title: `Barcelona in 3 days · ${tier.en}`, eyebrow: `ECONOMY PACKAGE · ${tier.en.toUpperCase()}`,
    description: `${lead.en} A guided three-day route through Gaudí icons, the old town, Park Güell, the coast and Montjuïc. T-casual card included.`,
    intro: `Barcelona in 3 days, economy style: ${stay.en.toLowerCase()} for three nights, a T-casual travel card for Zone 1 public transport and a local travel guide on the itinerary days, following the same three-day route through Gaudí’s icons, the Gothic Quarter, Park Güell, Barceloneta and Montjuïc. Attraction tickets are not included, so you choose which ones to book. Solo travellers pay the same per-person price. We confirm your dates, accommodation, guide and final total in writing before you pay.`,
    stops: economyDays.en,
    included: [nights.en, "T-casual travel card for Zone 1 public transport", "Local travel guide on the three itinerary days", "The three-day route above, with timings planned around your dates", "Based on 2 sharing; solo travellers pay the same per-person price"],
    excluded: economyExcluded.en,
    pace: "Three full days on foot and public transport", bestFor: bestFor.en,
  },
  es: {
    title: `Barcelona en 3 días · ${tier.es}`, eyebrow: `PAQUETE ECONÓMICO · ${tier.es.toUpperCase()}`,
    description: `${lead.es} Una ruta guiada de tres días por los iconos de Gaudí, el casco antiguo, el Park Güell, la costa y Montjuïc. Tarjeta T-casual incluida.`,
    intro: `Barcelona en 3 días en versión económica: ${stay.es.toLowerCase()} durante tres noches, una tarjeta T-casual para el transporte público de la zona 1 y un guía turístico local en los días del itinerario, con la misma ruta de tres días por los iconos de Gaudí, el Barrio Gótico, el Park Güell, la Barceloneta y Montjuïc. Las entradas no están incluidas, así que eliges cuáles reservar. Los viajeros solos pagan el mismo precio por persona. Confirmamos fechas, alojamiento, guía y total final por escrito antes del pago.`,
    stops: economyDays.es,
    included: [nights.es, "Tarjeta T-casual para el transporte público de la zona 1", "Guía turístico local en los tres días del itinerario", "La ruta de tres días, con horarios adaptados a tus fechas", "Precio basado en 2 personas; los viajeros solos pagan el mismo precio por persona"],
    excluded: economyExcluded.es,
    pace: "Tres días completos a pie y en transporte público", bestFor: bestFor.es,
  },
});
const economyBasis = (stay: { en: string; es: string }) => ({
  en: `Based on 2 sharing (solo travellers pay the same) · ${stay.en} · T-casual travel card included · local travel guide included · attraction tickets not included`,
  es: `Basado en 2 personas (viajeros solos, mismo precio) · ${stay.es} · tarjeta T-casual incluida · guía turístico local incluido · entradas no incluidas`,
});
const economyStays = {
  dorm: { en: "Hostel dorm bed", es: "Cama en dormitorio de hostel" },
  room: { en: "Hostel private room or guesthouse", es: "Habitación privada en hostel o pensión" },
  hotel: { en: "2-star hotel + breakfast", es: "Hotel de 2 estrellas + desayuno" },
};
/** Sorted low to high, as on the flyers. */
export const economyPackages: Experience[] = [
  {
    slug: "barcelona-3-day-economy-dorm", category: "multi-day", transport: "city", price: null, hours: 24, days: 3,
    packagePrice: { from: 199, unit: "person", basis: economyBasis({ en: "3 nights in a hostel dorm bed", es: "3 noches en cama de dormitorio" }) },
    economy: { stay: economyStays.dorm, tips: economyTips },
    image: eco.dormBunks.src, imageAlt: eco.dormBunks.alt.en,
    gallery: [eco.dormBunks, eco.sagradaFacade, eco.ramblaEstudis, eco.boqueriaStalls, eco.barcelonetaSunset, eco.carrerBlai],
    ...economyCopy({ en: "Super Economy", es: "Súper económico" }, economyStays.dorm, { en: "3 nights in a hostel dorm bed", es: "3 noches en cama de dormitorio de hostel" }, { en: "Tier 1, our lowest price: a hostel dorm bed.", es: "Nivel 1, nuestro precio más bajo: cama en dormitorio de hostel." }, { en: "Solo travellers, FIT travellers & budget backpackers", es: "Viajeros solos, viajeros independientes (FIT) y mochileros" }),
  },
  {
    slug: "barcelona-3-day-economy-private-room", category: "multi-day", transport: "city", price: null, hours: 24, days: 3,
    packagePrice: { from: 299, unit: "person", basis: economyBasis({ en: "3 nights in a private room", es: "3 noches en habitación privada" }) },
    economy: { stay: economyStays.room, tips: economyTips },
    image: eco.privateRoom.src, imageAlt: eco.privateRoom.alt.en,
    gallery: [eco.privateRoom, eco.batlloRoof, eco.pontDelBisbe, eco.guellBench, eco.montjuicWalls],
    ...economyCopy({ en: "Economy", es: "Económico" }, economyStays.room, { en: "3 nights in a private room (hostel or guesthouse)", es: "3 noches en habitación privada (hostel o pensión)" }, { en: "Tier 2: your own private room in a hostel or guesthouse.", es: "Nivel 2: habitación privada en un hostel o una pensión." }, { en: "Couples & friends on a budget who want their own room", es: "Parejas y amigos con presupuesto ajustado que quieren habitación propia" }),
  },
  {
    slug: "barcelona-3-day-smart-budget-hotel", category: "multi-day", transport: "city", price: null, hours: 24, days: 3,
    packagePrice: { from: 349, unit: "person", basis: economyBasis({ en: "3 nights in a 2-star hotel with breakfast", es: "3 noches en hotel de 2 estrellas con desayuno" }) },
    economy: { stay: economyStays.hotel, tips: economyTips },
    image: eco.hotelRoom.src, imageAlt: eco.hotelRoom.alt.en,
    gallery: [eco.hotelRoom, eco.hotelBreakfast, eco.milaCorner, eco.bornSquare, eco.arcAvenue, eco.portVellMarina],
    ...economyCopy({ en: "Smart Budget", es: "Presupuesto inteligente" }, economyStays.hotel, { en: "3 nights in a 2-star hotel with breakfast", es: "3 noches en hotel de 2 estrellas con desayuno" }, { en: "Tier 3: a 2-star hotel with breakfast each morning.", es: "Nivel 3: hotel de 2 estrellas con desayuno cada mañana." }, { en: "Travellers who want a hotel and breakfast at a budget price", es: "Viajeros que quieren hotel y desayuno a un precio ajustado" }),
  },
];

export const multiDayItineraries: Experience[] = [
  {
    slug: "barcelona-3-day-itinerary", category: "multi-day", transport: "city", price: null, hours: 24, days: 3,
    packagePrice: { from: 499, unit: "person", solo: 649, basis: { en: "Based on 2 sharing · 4-star hotel + breakfast · public transport included · travel guide free · entrance tickets not included", es: "Basado en 2 personas en habitación compartida · hotel de 4 estrellas + desayuno · transporte público incluido · guía turístico gratuito · entradas no incluidas" } },
    image: photo.mnac.src, imageAlt: photo.mnac.alt.en,
    gallery: [photo.mnac, photo.boqueria, photo.arcDeTriomf, photo.montjuicCastle],
    en: {
      title: "Barcelona in 3 days · Solo & group travellers", eyebrow: "3-DAY ITINERARY · INDIVIDUAL TRAVELLERS",
      description: "Gaudí icons, the Gothic Quarter, Park Güell, the coast and Montjuïc: a well-paced first three days in Barcelona, alone or with friends.",
      intro: "Curated by Ayubowan Barcelona for individual travellers, whether you explore solo or as a small group. Three days cover the city’s essentials: Gaudí’s masterpieces, the old town, Park Güell, the Mediterranean waterfront and Montjuïc, with local food along the way. We confirm your experienced tour guide, timed tickets and daily pace before you travel.",
      stops: soloDays.en,
      included: ["4-star hotel with breakfast, based on 2 sharing", "Public transport in Barcelona", "Experienced travel guide, free of charge", "A three-day itinerary planned around your dates, subject to confirmation"],
      excluded: ["Entrance tickets to attractions and museums", "Lunches, dinners and drinks", "Flights and airport transfers", "Personal purchases"],
      pace: "Three full days on foot and public transport, with breaks", bestFor: "Solo travellers, friends & first visits to Barcelona",
    },
    es: {
      title: "Barcelona en 3 días · Viajeros individuales y grupos", eyebrow: "ITINERARIO DE 3 DÍAS · VIAJEROS INDIVIDUALES",
      description: "Iconos de Gaudí, el Barrio Gótico, el Park Güell, la costa y Montjuïc: tres primeros días en Barcelona bien equilibrados, solo o con amigos.",
      intro: "Diseñado por Ayubowan Barcelona para viajeros individuales, tanto si viajas solo como en un pequeño grupo. En tres días descubres lo esencial: las obras maestras de Gaudí, el casco antiguo, el Park Güell, el litoral mediterráneo y Montjuïc, con buena gastronomía local. Confirmamos tu guía turístico experimentado, las entradas con horario y el ritmo de cada día antes del viaje.",
      stops: soloDays.es,
      included: ["Hotel de 4 estrellas con desayuno, en habitación compartida por 2", "Transporte público en Barcelona", "Guía turístico experimentado, sin coste", "Itinerario de tres días adaptado a tus fechas, bajo confirmación"],
      excluded: ["Entradas a monumentos y museos", "Comidas, cenas y bebidas", "Vuelos y traslados al aeropuerto", "Compras personales"],
      pace: "Tres días completos a pie y en transporte público, con descansos", bestFor: "Viajeros solos, amigos y primeras visitas a Barcelona",
    },
  },
  {
    slug: "barcelona-4-day-itinerary", category: "multi-day", transport: "city", price: null, hours: 32, days: 4,
    packagePrice: { from: 629, unit: "person", solo: 829, basis: { en: "Based on 2 sharing · 4-star hotel + breakfast · public transport included · travel guide free · entrance tickets not included", es: "Basado en 2 personas en habitación compartida · hotel de 4 estrellas + desayuno · transporte público incluido · guía turístico gratuito · entradas no incluidas" } },
    image: photo.bunkersDelCarmel.src, imageAlt: photo.bunkersDelCarmel.alt.en,
    gallery: [photo.bunkersDelCarmel, photo.santPau, photo.montserratPeaks, photo.portVell],
    en: {
      title: "Barcelona in 4 days · Solo & group travellers", eyebrow: "4-DAY ITINERARY · INDIVIDUAL TRAVELLERS",
      description: "Everything in our three-day plan, plus a fourth day of local gems and sunset from Bunkers del Carmel, or a half-day escape to Montserrat.",
      intro: "Curated by Ayubowan Barcelona for individual travellers, solo or in a small group. The first three days cover Gaudí, the old town, Park Güell, the coast and Montjuïc. On day four, choose a city deep dive through modernist and market favourites, or take the train to Montserrat’s mountain monastery. We confirm your experienced tour guide, tickets and daily pace before you travel.",
      stops: [...soloDays.en, { title: "Day 4 · Local Gems or Mountain Day Trip", description: "Option A (City Deep Dive): Visit Hospital de Sant Pau, Palau Güell and Mercat de Sant Antoni, followed by sunset views from Bunkers del Carmel.\nOption B (Half-Day Escape): Take the train from Plaça d’Espanya to Montserrat (mountain monastery & scenic viewpoints), returning to Barcelona in the late afternoon." }],
      included: ["4-star hotel with breakfast, based on 2 sharing", "Public transport in Barcelona", "Experienced travel guide, free of charge", "A four-day itinerary planned around your dates, subject to confirmation"],
      excluded: ["Entrance tickets to attractions and museums", "Montserrat train, rack railway or cable car unless confirmed in your booking", "Lunches, dinners and drinks", "Flights and airport transfers"],
      pace: "Four full days on foot and public transport, with breaks", bestFor: "Solo travellers, friends & travellers with a little more time",
    },
    es: {
      title: "Barcelona en 4 días · Viajeros individuales y grupos", eyebrow: "ITINERARIO DE 4 DÍAS · VIAJEROS INDIVIDUALES",
      description: "Todo nuestro plan de tres días y un cuarto día de rincones locales y atardecer en los Búnkers del Carmel, o una escapada de medio día a Montserrat.",
      intro: "Diseñado por Ayubowan Barcelona para viajeros individuales, solos o en un pequeño grupo. Los tres primeros días recorren Gaudí, el casco antiguo, el Park Güell, la costa y Montjuïc. El cuarto día eliges: profundizar en la ciudad entre joyas modernistas y mercados, o tomar el tren hasta el monasterio de Montserrat. Confirmamos tu guía turístico experimentado, las entradas y el ritmo de cada día antes del viaje.",
      stops: [...soloDays.es, { title: "Día 4 · Rincones locales o excursión a la montaña", description: "Opción A (la ciudad a fondo): Visita el Hospital de Sant Pau, el Palau Güell y el Mercat de Sant Antoni, y termina con la puesta de sol desde los Búnkers del Carmel.\nOpción B (escapada de medio día): Toma el tren desde la Plaça d’Espanya hasta Montserrat (monasterio de montaña y miradores) y regresa a Barcelona a última hora de la tarde." }],
      included: ["Hotel de 4 estrellas con desayuno, en habitación compartida por 2", "Transporte público en Barcelona", "Guía turístico experimentado, sin coste", "Itinerario de cuatro días adaptado a tus fechas, bajo confirmación"],
      excluded: ["Entradas a monumentos y museos", "Tren, cremallera o aéreo a Montserrat salvo confirmación en tu reserva", "Comidas, cenas y bebidas", "Vuelos y traslados al aeropuerto"],
      pace: "Cuatro días completos a pie y en transporte público, con descansos", bestFor: "Viajeros solos, amigos y quienes tienen un poco más de tiempo",
    },
  },
  {
    slug: "barcelona-honeymoon-3-day", category: "multi-day", transport: "city", price: null, hours: 24, days: 3,
    packagePrice: { from: 1099, unit: "couple", basis: { en: "3 nights · 4-star hotel + breakfast · public transport + travel guide included · entrance ticket fees not included", es: "3 noches · hotel de 4 estrellas + desayuno · transporte público + guía turístico incluidos · entradas no incluidas" }, upgrade: { en: "Honeymoon upgrade: rose petals + cava + late checkout on request", es: "Mejora luna de miel: pétalos de rosa + cava + salida tardía bajo petición" } },
    image: photo.ciutadellaCascada.src, imageAlt: photo.ciutadellaCascada.alt.en,
    gallery: [photo.ciutadellaCascada, photo.ciutadellaLake, photo.cableCar, photo.arcDeTriomfPalms],
    en: {
      title: "Barcelona in 3 days · Honeymoon", eyebrow: "3-DAY ITINERARY · HONEYMOON COUPLES",
      description: "Modernist romance, fairytale parks, candlelit dinners and Mediterranean sunsets: three unhurried days in Barcelona for two.",
      intro: "Curated by Ayubowan Barcelona for honeymooners and couples celebrating something special. Expect late breakfasts, Gaudí in the softest light, a rowboat on the Ciutadella lake, evening walks through the old town and sunset over the harbour. We confirm your experienced tour guide, timed tickets and restaurant ideas before you travel, and leave plenty of time for just the two of you.",
      stops: honeymoonDays.en,
      included: ["3 nights in a 4-star hotel with breakfast", "Public transport in Barcelona", "Experienced travel guide", "Honeymoon upgrade on request: rose petals, cava and late checkout"],
      excluded: ["Entrance ticket fees", "Montjuïc Cable Car and rowboat hire", "Lunches, dinners and drinks", "Flights and airport transfers"],
      pace: "Relaxed days with late starts and evenings to yourselves", bestFor: "Honeymooners, anniversaries & couples",
    },
    es: {
      title: "Barcelona en 3 días · Luna de miel", eyebrow: "ITINERARIO DE 3 DÍAS · LUNA DE MIEL",
      description: "Romance modernista, parques de cuento, cenas a la luz de las velas y atardeceres mediterráneos: tres días sin prisas en Barcelona para dos.",
      intro: "Diseñado por Ayubowan Barcelona para lunas de miel y parejas que celebran algo especial. Desayunos tranquilos, Gaudí con la luz más bonita, un paseo en barca por el lago de la Ciutadella, paseos nocturnos por el casco antiguo y el atardecer sobre el puerto. Confirmamos tu guía turístico experimentado, las entradas con horario y las ideas de restaurantes antes del viaje, con mucho tiempo solo para vosotros.",
      stops: honeymoonDays.es,
      included: ["3 noches en hotel de 4 estrellas con desayuno", "Transporte público en Barcelona", "Guía turístico experimentado", "Mejora luna de miel bajo petición: pétalos de rosa, cava y salida tardía"],
      excluded: ["Entradas a monumentos", "Teleférico de Montjuïc y alquiler de barcas", "Comidas, cenas y bebidas", "Vuelos y traslados al aeropuerto"],
      pace: "Días tranquilos, sin madrugones y con las noches para vosotros", bestFor: "Lunas de miel, aniversarios y parejas",
    },
  },
  {
    slug: "barcelona-honeymoon-4-day", category: "multi-day", transport: "city", price: null, hours: 32, days: 4,
    packagePrice: { from: 1399, unit: "couple", basis: { en: "4 nights · 4-star hotel + breakfast · public transport included · free travel guide · entrance ticket fees not included", es: "4 noches · hotel de 4 estrellas + desayuno · transporte público incluido · guía turístico gratuito · entradas no incluidas" }, upgrade: { en: "Honeymoon upgrade: rose petals + cava + late checkout on request", es: "Mejora luna de miel: pétalos de rosa + cava + salida tardía bajo petición" } },
    image: photo.sitgesChurch.src, imageAlt: photo.sitgesChurch.alt.en,
    gallery: [photo.sitgesChurch, photo.sitgesCoast, photo.palauMusica, photo.sitgesBeach],
    en: {
      title: "Barcelona in 4 days · Honeymoon", eyebrow: "4-DAY ITINERARY · HONEYMOON COUPLES",
      description: "Our three romantic days in Barcelona, plus a fourth day by the sea in Sitges or a little indulgence: music, a couples’ spa and a sunset sail.",
      intro: "Curated by Ayubowan Barcelona for honeymooners and couples. The first three days bring modernist romance, fairytale parks and Mediterranean sunsets. On day four, take the coastal train to Sitges for whitewashed lanes and a seafront lunch, or stay in the city for a modernist palace, a couples’ thermal bath and a sunset sail from Port Olímpic. We confirm every booking idea and your experienced tour guide before you travel.",
      stops: [...honeymoonDays.en, { title: "Day 4 · Coastal Escape or Barcelona Indulgence", description: "Option A (Seaside Town): Take the 35-minute coastal train to Sitges to explore whitewashed old-town streets and quiet beaches, and enjoy a seafront lunch.\nOption B (Barcelona Indulgence): Morning visit to Palau de la Música Catalana or Palau Güell, an afternoon couples’ spa or thermal bath experience in El Born, and a sunset sail from Port Olímpic." }],
      included: ["4 nights in a 4-star hotel with breakfast", "Public transport in Barcelona", "Free travel guide", "Honeymoon upgrade on request: rose petals, cava and late checkout"],
      excluded: ["Entrance ticket fees", "Sitges train, spa, thermal bath and sailing bookings", "Lunches, dinners and drinks", "Flights and airport transfers"],
      pace: "Relaxed days with late starts and evenings to yourselves", bestFor: "Honeymooners, anniversaries & couples with a little more time",
    },
    es: {
      title: "Barcelona en 4 días · Luna de miel", eyebrow: "ITINERARIO DE 4 DÍAS · LUNA DE MIEL",
      description: "Nuestros tres días románticos en Barcelona y un cuarto día junto al mar en Sitges o de pequeños caprichos: música, spa en pareja y un paseo en velero al atardecer.",
      intro: "Diseñado por Ayubowan Barcelona para lunas de miel y parejas. Los tres primeros días traen romance modernista, parques de cuento y atardeceres mediterráneos. El cuarto día, toma el tren de la costa hasta Sitges para pasear por sus calles blancas y comer frente al mar, o quédate en la ciudad para un palacio modernista, un baño termal en pareja y un paseo en velero al atardecer desde el Port Olímpic. Confirmamos cada reserva y tu guía turístico experimentado antes del viaje.",
      stops: [...honeymoonDays.es, { title: "Día 4 · Escapada a la costa o caprichos en Barcelona", description: "Opción A (pueblo junto al mar): Toma el tren de la costa (35 minutos) hasta Sitges para recorrer sus calles blancas y playas tranquilas, y disfruta de un almuerzo frente al mar.\nOpción B (caprichos en Barcelona): Visita matinal al Palau de la Música Catalana o al Palau Güell, spa o baño termal en pareja por la tarde en El Born y paseo en velero al atardecer desde el Port Olímpic." }],
      included: ["4 noches en hotel de 4 estrellas con desayuno", "Transporte público en Barcelona", "Guía turístico gratuito", "Mejora luna de miel bajo petición: pétalos de rosa, cava y salida tardía"],
      excluded: ["Entradas a monumentos", "Tren a Sitges, spa, baño termal y velero", "Comidas, cenas y bebidas", "Vuelos y traslados al aeropuerto"],
      pace: "Días tranquilos, sin madrugones y con las noches para vosotros", bestFor: "Lunas de miel, aniversarios y parejas con un poco más de tiempo",
    },
  },
  {
    slug: "barcelona-small-groups-3-day", category: "multi-day", transport: "city", price: null, hours: 24, days: 3,
    packagePrice: { from: 499, unit: "person", basis: { en: "Based on a group of 4 · 3 nights · 4-star hotel + breakfast · public transport included · free travel guide · entrance tickets not included", es: "Basado en un grupo de 4 · 3 noches · hotel de 4 estrellas + desayuno · transporte público incluido · guía turístico gratuito · entradas no incluidas" } },
    image: photo.placaEspanya.src, imageAlt: photo.placaEspanya.alt.en,
    gallery: [photo.placaEspanya, photo.arenasRooftop, photo.ciutadellaCascadaPalms],
    en: {
      title: "Barcelona in 3 days · Families & friends", eyebrow: "3-DAY ITINERARY · SMALL GROUPS",
      description: "Group timed entries, easy walking routes, paella by the sea and 360° views from Arenas de Barcelona: three days that work for every age.",
      intro: "Curated by Ayubowan Barcelona for families and friends travelling together. We keep your group together with pre-booked timed visits, flat and comfortable routes where possible, and shared meals at the end of each day. We confirm your experienced tour guide, group tickets, dietary needs and daily pace before you travel.",
      stops: groupDays.en,
      included: ["3 nights in a 4-star hotel with breakfast, based on a group of 4", "Public transport in Barcelona", "Free travel guide for your group", "Group meal suggestions, including dietary needs"],
      excluded: ["Entrance tickets for each traveller", "Lunches, dinners and drinks", "Flights and airport transfers", "Personal purchases"],
      pace: "Easy, mostly flat routes; rest stops for all ages", bestFor: "Families, multigenerational groups & friends",
    },
    es: {
      title: "Barcelona en 3 días · Familias y amigos", eyebrow: "ITINERARIO DE 3 DÍAS · GRUPOS PEQUEÑOS",
      description: "Entradas con horario para grupos, rutas cómodas, paella junto al mar y vistas de 360° desde Arenas de Barcelona: tres días para todas las edades.",
      intro: "Diseñado por Ayubowan Barcelona para familias y amigos que viajan juntos. Mantenemos al grupo unido con visitas con horario reservadas, rutas llanas y cómodas siempre que sea posible y comidas compartidas al final de cada día. Confirmamos tu guía turístico experimentado, las entradas de grupo, las necesidades alimentarias y el ritmo de cada día antes del viaje.",
      stops: groupDays.es,
      included: ["3 noches en hotel de 4 estrellas con desayuno, para un grupo de 4", "Transporte público en Barcelona", "Guía turístico gratuito para el grupo", "Recomendaciones de comidas en grupo, con necesidades alimentarias"],
      excluded: ["Entradas para cada viajero", "Comidas, cenas y bebidas", "Vuelos y traslados al aeropuerto", "Compras personales"],
      pace: "Rutas cómodas y casi llanas; descansos para todas las edades", bestFor: "Familias, grupos de varias generaciones y amigos",
    },
  },
  {
    slug: "barcelona-small-groups-4-day", category: "multi-day", transport: "montserrat", price: null, hours: 32, days: 4,
    packagePrice: { from: 579, unit: "person", basis: { en: "Based on a group of 4 · 3 nights · 4-star hotel + breakfast · public transport included · free travel guide · entrance ticket fees not included", es: "Basado en un grupo de 4 · 3 noches · hotel de 4 estrellas + desayuno · transporte público incluido · guía turístico gratuito · entradas no incluidas" } },
    image: photo.montserratOverview.src, imageAlt: photo.montserratOverview.alt.en,
    gallery: [photo.montserratOverview, photo.montserratAbbey, photo.cityViewFlowers],
    en: {
      title: "Barcelona in 4 days · Families & friends", eyebrow: "4-DAY ITINERARY · SMALL GROUPS",
      description: "Our three group days in Barcelona, plus a half-day excursion to Montserrat and free time for shopping or the FC Barcelona Museum.",
      intro: "Curated by Ayubowan Barcelona for families and friends travelling together. The first three days cover Gaudí, Park Güell, the waterfront and Montjuïc at a pace that suits every age. On day four, head to Montserrat’s mountain basilica, viewpoints and local farmers’ market by private transfer or train, then return for shopping or an optional FC Barcelona Museum visit. We confirm your experienced tour guide, transport and group tickets before you travel.",
      stops: [...groupDays.en, { title: "Day 4 · Mountain Excursion & Shopping", description: "Morning: Half-day excursion to Montserrat (private transfer or train) to see the mountain basilica, scenic viewpoints and the local farmers’ market.\nAfternoon: Return to Barcelona for free time and shopping around Passeig de Gràcia and Portal de l’Àngel, or an optional visit to the FC Barcelona Museum." }],
      included: ["3 nights in a 4-star hotel with breakfast, based on a group of 4", "Public transport in Barcelona", "Free travel guide for your group", "Group meal suggestions, including dietary needs"],
      excluded: ["Entrance ticket fees, including the FC Barcelona Museum", "Montserrat private transfer or train unless confirmed in your booking", "Lunches, dinners, drinks and shopping", "Flights and airport transfers"],
      pace: "Easy, mostly flat city routes plus a half day in the mountains", bestFor: "Families, multigenerational groups & friends with a little more time",
    },
    es: {
      title: "Barcelona en 4 días · Familias y amigos", eyebrow: "ITINERARIO DE 4 DÍAS · GRUPOS PEQUEÑOS",
      description: "Nuestros tres días en grupo por Barcelona, más una excursión de medio día a Montserrat y tiempo libre para compras o el Museo del FC Barcelona.",
      intro: "Diseñado por Ayubowan Barcelona para familias y amigos que viajan juntos. Los tres primeros días recorren Gaudí, el Park Güell, el litoral y Montjuïc a un ritmo adecuado para todas las edades. El cuarto día, sube a la basílica de Montserrat, sus miradores y el mercado local de productores en traslado privado o en tren, y regresa para ir de compras o visitar el Museo del FC Barcelona. Confirmamos tu guía turístico experimentado, el transporte y las entradas de grupo antes del viaje.",
      stops: [...groupDays.es, { title: "Día 4 · Excursión a la montaña y compras", description: "Mañana: Excursión de medio día a Montserrat (traslado privado o tren) para ver la basílica, los miradores y el mercado local de productores.\nTarde: Regreso a Barcelona con tiempo libre para compras en Passeig de Gràcia y Portal de l’Àngel, o visita opcional al Museo del FC Barcelona." }],
      included: ["3 noches en hotel de 4 estrellas con desayuno, para un grupo de 4", "Transporte público en Barcelona", "Guía turístico gratuito para el grupo", "Recomendaciones de comidas en grupo, con necesidades alimentarias"],
      excluded: ["Entradas, incluido el Museo del FC Barcelona", "Traslado privado o tren a Montserrat salvo confirmación en tu reserva", "Comidas, cenas, bebidas y compras", "Vuelos y traslados al aeropuerto"],
      pace: "Rutas urbanas cómodas y casi llanas, más medio día en la montaña", bestFor: "Familias, grupos de varias generaciones y amigos con un poco más de tiempo",
    },
  },
];
