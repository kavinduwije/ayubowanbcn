import type { Locale } from "./site-config.ts";

// Spain Travel Tips (/spain-travel-tips): one day in Spain, from landing to getting home.
// Safety facts were checked against the sources listed at the end of this file.
type Copy = Record<Locale, string>;
const copy = (en: string, es: string): Copy => ({ en, es });

export const travelTipsPath = "/spain-travel-tips";
export const travelTipsPublishedAt = "2026-12-27";
export const travelTipsReviewedAt = "2026-12-27";

export type TipHour = {
  time: string; place: Copy; link?: { path: string; label: Copy }; title: Copy; story: Copy; tips: Copy[];
  image?: { src: string; alt: Copy; credit: { name: string; url: string } };
};
export const tipHours: TipHour[] = [
  {
    time: "09:00", place: copy("At the airport", "En el aeropuerto"),
    link: { path: "/experiences/airport-welcome/", label: copy("Be met at Barcelona airport", "Que te reciban en el aeropuerto de Barcelona") },
    title: copy("Land slowly.", "Aterriza con calma."),
    story: copy("You are tired, excited and holding everything you own. Give yourself five quiet minutes before you walk out.", "Llegas con cansancio, ilusión y todo tu equipaje encima. Date cinco minutos de calma antes de salir."),
    tips: [
      copy("Keep one hand on your luggage while you collect bags, hire a car or check a map. Teams of thieves watch for that moment.", "Mantén una mano en el equipaje al recoger maletas, alquilar un coche o mirar el mapa. Es el momento que esperan los ladrones que actúan en grupo."),
      copy("Take a taxi from the official rank, not from someone who approaches you inside the terminal.", "Toma el taxi en la parada oficial, no con alguien que te aborde dentro de la terminal."),
      copy("Save your accommodation as a pin on your phone’s map, so home is always one tap away.", "Guarda tu alojamiento en el mapa del móvil para tener siempre a mano el camino de vuelta."),
    ],
    image: { src: "/images/airport-arrival.webp", alt: copy("Travellers walking with suitcases at Barcelona–El Prat airport", "Viajeros con maletas en el aeropuerto de Barcelona–El Prat"), credit: { name: "Iván Sanchez Jimenez / Unsplash", url: "https://unsplash.com/photos/a-couple-of-people-that-are-walking-with-luggage-ieYFuzxuvXU" } },
  },
  {
    time: "11:00", place: copy("On the metro", "En el metro"),
    title: copy("Wear your bag like a local.", "Lleva el bolso como en casa."),
    story: copy("Zipped, in front of you, with a hand resting on top. It is the most useful habit you can bring to a busy city.", "Cerrado, por delante y con una mano encima. Es la costumbre más útil en una ciudad con mucha gente."),
    tips: [
      copy("Step away from the doors with your phone. A quick grab just before they close is a classic.", "Aléjate de las puertas con el móvil. El tirón justo antes de que se cierren es un clásico."),
      copy("Carry only the cash you need today. Split your cards, so one stays at your accommodation.", "Lleva solo el efectivo del día. Reparte las tarjetas y deja una en el alojamiento."),
      copy("Empty your back pockets before the escalator, not after it.", "Vacía los bolsillos traseros antes de la escalera mecánica, no después."),
    ],
  },
  {
    time: "14:00", place: copy("Under the midday sun", "Bajo el sol del mediodía"),
    title: copy("Do as Spain does. Slow down.", "Haz como aquí: baja el ritmo."),
    story: copy("Long lunches exist for a reason. In summer, let the hottest hours be for shade, a museum or a table indoors.", "Las comidas largas tienen su razón. En verano, deja las horas de más calor para la sombra, un museo o una mesa a cubierto."),
    tips: [
      copy("Carry water, wear a hat and move your big walk to the morning or evening, especially with children or grandparents.", "Lleva agua y gorra, y deja la caminata larga para la mañana o la tarde, sobre todo con niños o mayores."),
      copy("Look for the green cross: that is a pharmacy, and the pharmacist can help with small problems.", "Busca la cruz verde: es una farmacia, y te ayudarán con problemas leves."),
      copy("Keep medicines in their original boxes, with your prescription.", "Guarda los medicamentos en su caja original, con la receta."),
    ],
  },
  {
    time: "17:00", place: copy("At the beach", "En la playa"),
    link: { path: "/experiences/barcelona-city-beaches/", label: copy("Barcelona’s beaches with a guide", "Las playas de Barcelona con guía") },
    title: copy("Read the flag before the water.", "Mira la bandera antes que el agua."),
    story: copy("The Mediterranean looks gentle, and on some days it is not. The flag by the lifeguard tower tells you which day it is.", "El Mediterráneo parece tranquilo, y algunos días no lo es. La bandera junto al socorrista te dice qué día es hoy."),
    tips: [
      copy("Swim one at a time while someone stays with the bags. A towel does not hide a phone.", "Bañaos por turnos y que alguien se quede con las bolsas. Una toalla no esconde un móvil."),
      copy("Stay within arm’s reach of small children, even when a lifeguard is on duty.", "Ten a los niños pequeños al alcance del brazo, aunque haya socorrista."),
      copy("Put your clothes back on before you leave the sand. Swimwear in the street can bring a fine in some towns.", "Vístete antes de salir de la arena. Ir en bañador por la calle puede suponer una multa en algunos municipios."),
    ],
    image: { src: "/images/barcelona-beaches.webp", alt: copy("People on Barceloneta beach beside the promenade", "Gente en la playa de la Barceloneta junto al paseo"), credit: { name: "Corey Buckley / Unsplash", url: "https://unsplash.com/photos/a-beach-with-a-lot-of-people-on-it-awRMzLuVN8A" } },
  },
  {
    time: "21:00", place: copy("Dinner on a terrace", "Cena en una terraza"),
    title: copy("Dinner is late. Your phone is not a guest.", "Se cena tarde. El móvil no se sienta a la mesa."),
    story: copy("Order something you cannot pronounce and enjoy the noise. Just keep the valuables off the table.", "Pide algo que no sepas pronunciar y disfruta del ambiente. Eso sí, deja las cosas de valor fuera de la mesa."),
    tips: [
      copy("Loop your bag strap around your leg or keep it on your lap, never on the back of the chair.", "Pasa la correa del bolso por la pierna o tenlo en el regazo, nunca en el respaldo."),
      copy("Tell the waiter about allergies before you order, and show it written in Spanish if you can.", "Avisa de las alergias antes de pedir y, si puedes, llévalas por escrito."),
      copy("Finish your drink at the bar. Drinking in the street is not allowed in some areas and can be fined on the spot.", "Termina la bebida en el bar. En algunas zonas está prohibido beber en la calle y pueden multarte en el momento."),
    ],
  },
  {
    time: "00:30", place: copy("The way home", "De vuelta a casa"),
    link: { path: "/experiences/barcelona-nightlife/", label: copy("A Barcelona night with a host", "Una noche en Barcelona con anfitrión") },
    title: copy("Leave together.", "Volved juntos."),
    story: copy("Spanish nights are long and lovely. Decide how you are getting home before the evening begins.", "Las noches aquí son largas y bonitas. Decide cómo vas a volver antes de que empiecen."),
    tips: [
      copy("Buy your own drinks, keep them in sight and stay with your group.", "Compra tus propias bebidas, no las pierdas de vista y quédate con tu grupo."),
      copy("Choose lit, busy streets over the shortcut, or take a licensed taxi to the door.", "Elige calles iluminadas y con gente antes que el atajo, o toma un taxi con licencia hasta la puerta."),
      copy("Lock doors and windows when you sleep, and take care on balconies.", "Cierra puertas y ventanas al dormir y ten cuidado en los balcones."),
    ],
    image: { src: "/images/barcelona-nightlife.webp", alt: copy("Barcelona’s lights at night", "Las luces de Barcelona de noche"), credit: { name: "Alp Ancel / Unsplash", url: "https://unsplash.com/photos/a-city-at-night-s1E8gYn8guw" } },
  },
];

/** Used for search previews and social sharing. */
export const travelTipsImage = tipHours[3].image!;

export const tipTricks: { name: Copy; scene: Copy; move: Copy }[] = [
  { name: copy("The helpful stranger", "El desconocido amable"), scene: copy("“You have something on your jacket.” While one person cleans the stain, another empties your pocket.", "«Tienes una mancha en la chaqueta». Mientras uno la limpia, otro te vacía el bolsillo."), move: copy("Say “No, gracias”, hold your bag and keep walking. Clean it later.", "Di «No, gracias», sujeta el bolso y sigue andando. Ya lo limpiarás.") },
  { name: copy("The dropped coins", "Las monedas en el suelo"), scene: copy("Someone drops something at your feet on the escalator or metro. You stop to help, and the crowd closes in.", "A alguien se le cae algo a tus pies en la escalera o el metro. Te paras a ayudar y el grupo se cierra."), move: copy("Hand on your bag first, kindness second.", "Primero la mano en el bolso, después la amabilidad.") },
  { name: copy("The wallet inspector", "El falso policía"), scene: copy("A “plain-clothes officer” asks to check your wallet.", "Un «agente de paisano» quiere revisar tu cartera."), move: copy("Real officers may ask for your ID, and they carry their own. They do not ask for your wallet. If in doubt, call 112.", "Un agente real puede pedirte la documentación y lleva la suya. No te pide la cartera. Si dudas, llama al 112.") },
  { name: copy("The roadside favour", "El favor en carretera"), scene: copy("Another driver signals that something is wrong with your hire car.", "Otro conductor te hace señas de que tu coche de alquiler tiene un problema."), move: copy("Do not stop on the roadside. Drive to a lit, busy place such as a service station, and lock the car when you get out.", "No pares en el arcén. Sigue hasta un lugar iluminado y con gente, como una gasolinera, y cierra el coche al bajar.") },
];

export const beachFlags: { tone: "green" | "yellow" | "red"; name: Copy; meaning: Copy }[] = [
  { tone: "green", name: copy("Green", "Verde"), meaning: copy("Swimming is fine. Keep watching the children.", "Se puede nadar. Sigue vigilando a los niños.") },
  { tone: "yellow", name: copy("Yellow", "Amarilla"), meaning: copy("Take care. Stay shallow and close to the lifeguard.", "Precaución. Quédate donde hagas pie y cerca del socorrista.") },
  { tone: "red", name: copy("Red", "Roja"), meaning: copy("No swimming, even if others are in the water.", "Prohibido bañarse, aunque haya gente en el agua.") },
];

export const tipPhrases: Record<Locale, { intro: string; items: { say: string; sound?: string; means: string }[] }> = {
  en: { intro: "Six short phrases in Spanish. Say them slowly and people will help.", items: [
    { say: "¡Ayuda!", sound: "ah-YOO-dah", means: "Help!" },
    { say: "Llame al 112, por favor", sound: "YAH-meh al OO-noh OO-noh dohs", means: "Call 112, please" },
    { say: "Me han robado", sound: "meh ahn roh-BAH-doh", means: "I have been robbed" },
    { say: "Necesito un médico", sound: "neh-theh-SEE-toh oon MEH-dee-koh", means: "I need a doctor" },
    { say: "Soy alérgico a… / alérgica a…", sound: "soy ah-LEHR-hee-koh / -kah ah", means: "I am allergic to… (man / woman)" },
    { say: "¿Dónde está la comisaría?", sound: "DOHN-deh es-TAH lah koh-mee-sah-REE-ah", means: "Where is the police station?" },
  ] },
  es: { intro: "Si visitas Barcelona, también oirás catalán. Seis frases que conviene reconocer.", items: [
    { say: "Ajuda!", means: "¡Ayuda!" },
    { say: "Truqui al 112, si us plau", means: "Llame al 112, por favor" },
    { say: "M’han robat", means: "Me han robado" },
    { say: "Necessito un metge", means: "Necesito un médico" },
    { say: "Soc al·lèrgic a… / al·lèrgica a…", means: "Soy alérgico a… / alérgica a…" },
    { say: "On és la comissaria?", means: "¿Dónde está la comisaría?" },
  ] },
};

export const tipChecklist: Copy[] = [
  copy("A photo of my passport and visa is saved away from the originals", "Tengo una foto del pasaporte y el visado guardada aparte"),
  copy("I am carrying photo ID, because the police can ask for it", "Llevo un documento con foto, porque la policía puede pedirlo"),
  copy("112 and my insurer’s number are in my phone", "Tengo el 112 y el teléfono del seguro en el móvil"),
  copy("One bank card is staying at the accommodation", "Una tarjeta se queda en el alojamiento"),
  copy("My phone is charged and someone knows today’s plan", "El móvil está cargado y alguien conoce el plan de hoy"),
  copy("Water, sun cream and any medicine I need are packed", "Llevo agua, protector solar y mis medicamentos"),
];

export const tipRecovery: { title: Copy; text: Copy; link?: { path: string; label: Copy } }[] = [
  { title: copy("Get safe, then call", "Ponte a salvo y llama"), text: copy("Move to a shop, hotel or station. If anyone is hurt or in danger, call 112.", "Entra en una tienda, un hotel o una estación. Si hay heridos o peligro, llama al 112.") },
  { title: copy("Lock it all", "Bloquéalo todo"), text: copy("Block your cards, then lock your phone from another device and ask your operator to block the SIM.", "Bloquea las tarjetas, bloquea el móvil desde otro dispositivo y pide a tu operador que anule la SIM.") },
  { title: copy("Report it", "Denúncialo"), text: copy("Ask for a “denuncia” (police report) at a police station: Mossos d’Esquadra in Catalonia, Policía Nacional or Guardia Civil in most of Spain. Keep the copy for your insurer. Some cities have a tourist police office, called SATE, that helps in other languages.", "Presenta una denuncia en comisaría: Mossos d’Esquadra en Cataluña, Policía Nacional o Guardia Civil en la mayor parte de España. Guarda la copia para el seguro. Algunas ciudades tienen una oficina SATE que atiende a turistas en otros idiomas.") },
  { title: copy("Replace your passport", "Recupera tu pasaporte"), text: copy("A police report does not replace a passport. Contact your embassy before you travel on.", "La denuncia no sustituye al pasaporte. Contacta con tu embajada antes de seguir viaje."), link: { path: "/sri-lankan-embassy-spain/", label: copy("Consular help for Sri Lankans", "Ayuda consular para esrilanqueses") } },
];

export const tipFaqs: Record<Locale, [string, string][]> = {
  en: [
    ["Is Spain safe for tourists?", "Yes. Spain’s official tourism site describes it as one of the safest countries in the world. The most common problem for visitors is petty theft in crowded places, so look after your bag and phone."],
    ["Is Barcelona safe for tourists?", "Yes. The city council describes Barcelona as a friendly and safe city with a relatively low crime rate compared to other big cities. Pickpocketing is the main thing to watch for."],
    ["Where are pickpockets most common in Barcelona?", "In crowded places popular with visitors, such as metro stations and around monuments. Keep your bag closed and in front of you, and keep your phone away from metro doors."],
    ["What should I do if I am robbed in Spain?", "Get to a safe place and call 112 if anyone is hurt or in danger. Then block your cards and phone, and make a police report, called a denuncia. Your travel insurer may ask for a copy."],
    ["What is the emergency number in Spain?", "Call 112 for police, ambulance or fire. It is free, works across Spain and offers telephone interpreting in several languages."],
    ["Do I need to carry my passport in Spain?", "You must show photo ID if a police officer asks for it. Keep a separate copy of your passport’s photo page in case the original is lost."],
    ["What is the AlertCops app?", "AlertCops is a free app from Spain’s Ministry of the Interior. You can chat with the police, with translation into more than 100 languages, and share your location with people you trust."],
  ],
  es: [
    ["¿Es España un país seguro para turistas?", "Sí. La web oficial de turismo de España lo describe como uno de los países más seguros del mundo. El problema más habitual son los hurtos en lugares concurridos, así que vigila el bolso y el móvil."],
    ["¿Es Barcelona segura para turistas?", "Sí. El Ayuntamiento la describe como una ciudad acogedora y segura, con un índice de delincuencia relativamente bajo frente a otras grandes ciudades. Los carteristas son la principal preocupación."],
    ["¿Dónde hay más carteristas en Barcelona?", "En lugares concurridos y turísticos, como las estaciones de metro y los alrededores de los monumentos. Lleva el bolso cerrado y por delante, y aleja el móvil de las puertas del metro."],
    ["¿Qué hago si me roban en España?", "Ponte a salvo y llama al 112 si hay heridos o peligro. Después bloquea las tarjetas y el móvil y presenta una denuncia. Tu seguro de viaje puede pedirte una copia."],
    ["¿Cuál es el número de emergencias en España?", "Llama al 112 para policía, ambulancia o bomberos. Es gratuito, funciona en toda España y ofrece interpretación telefónica en varios idiomas."],
    ["¿Tengo que llevar el pasaporte encima?", "Debes mostrar un documento con foto si un agente te lo pide. Guarda aparte una copia de la página de datos por si pierdes el original."],
    ["¿Qué es la aplicación AlertCops?", "AlertCops es una aplicación gratuita del Ministerio del Interior. Permite chatear con la policía, con traducción a más de 100 idiomas, y compartir tu ubicación con personas de confianza."],
  ],
};

export const tipSources = [
  { name: "Spain.info · Safety", url: "https://www.spain.info/en/travel-tips/safety/" },
  { name: "Ministerio del Interior · AlertCops", url: "https://alertcops.ses.mir.es/publico/alertcops/en/sobre-alertcops.html" },
  { name: "Ajuntament de Barcelona · Safety", url: "https://www.barcelona.cat/internationalwelcome/en/need/essentials/safety" },
  { name: "Guardia Civil · Foreign Tourist Assistance Service (SATE)", url: "https://web.guardiacivil.es/en/colaboracion/planturismoseguro/ServicioAtencionTuristaExtranjero/" },
  { name: "GOV.UK · Spain safety and security", url: "https://www.gov.uk/foreign-travel-advice/spain/safety-and-security" },
  { name: "GOV.UK · Getting help in Spain", url: "https://www.gov.uk/foreign-travel-advice/spain/getting-help" },
];
