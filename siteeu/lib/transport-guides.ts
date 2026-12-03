import type { Locale } from "./site-config";

type Copy = Record<Locale, string>;
const copy = (en: string, es: string): Copy => ({ en, es });
export type TransportGuide = {
  reviewedAt?: string;
  note: Copy;
  options: { title: Copy; fare: Copy; unit: Copy; description: Copy; url: string; recommended?: boolean }[];
};
export const transportReviewedAt = "2026-10-15";

const cityOptions: TransportGuide["options"] = [
  {
    title: copy("Metro or city bus", "Metro o bus urbano"), fare: copy("€2.90", "2,90 €"),
    unit: copy("per person · single journey", "por persona · un trayecto"),
    description: copy("One ordinary TMB journey in Barcelona. A single ticket does not include a metro–bus transfer or the airport metro stations.", "Un viaje ordinario de TMB en Barcelona. El sencillo no incluye transbordo entre metro y bus ni las estaciones de metro del aeropuerto."),
    url: "https://www.tmb.cat/en/barcelona-fares-metro-bus",
  },
  {
    title: copy("T-casual · 1 zone", "T-casual · 1 zona"), fare: copy("€13", "13 €"),
    unit: copy("10 journeys · one traveller", "10 viajes · un viajero"),
    description: copy("An alternative for several city journeys, with permitted transfers. It cannot be shared on the same journey. Card/support costs may be extra; airport metro stations are excluded.", "Una alternativa para varios viajes urbanos, con transbordos permitidos. No se puede compartir en el mismo viaje. El soporte puede costar aparte; no incluye el metro del aeropuerto."),
    url: "https://www.tmb.cat/en/barcelona-fares-metro-bus",
  },
];

export const transportGuides = {
  cityTour: {
    reviewedAt: "2026-10-19",
    options: cityOptions,
    note: copy("Use ordinary public transport to reach your agreed meeting stop. TMB tickets do not cover Barcelona City Tour: buy its separate sightseeing ticket from the official operator using the ticket cards above. Hop-on hop-off bus travel is shared, even when your Ayubowan guide is private. If you want hotel pickup or a separate vehicle, ask us for a quote below.", "Usa el transporte público ordinario para llegar a la parada de encuentro. Los títulos de TMB no cubren Barcelona City Tour: compra su billete turístico aparte al operador oficial mediante las tarjetas anteriores. El bus turístico es compartido aunque tu guía de Ayubowan sea privado. Para recogida en el hotel o un vehículo aparte, pide presupuesto abajo."),
  },
  girona: {
    reviewedAt: "2026-10-17",
    options: [
      { title: copy("Barcelona → Girona · train", "Barcelona → Girona · tren"), fare: copy("Date-based fare", "Según fecha"), unit: copy("per person · book both directions", "por persona · reserva ida y vuelta"), description: copy("Compare the available regional and high-speed services in Renfe’s official journey search. Ticket type, date and train determine your fare. Local travel to Barcelona Sants and from Girona station is separate.", "Compara los servicios regionales y de alta velocidad en el buscador oficial de Renfe. La tarifa depende del billete, fecha y tren. Los desplazamientos a Barcelona Sants y desde la estación de Girona son aparte."), url: "https://www.renfe.com/es/en" },
    ],
    note: copy("Train tickets are not included. We plan your meeting point and time around your confirmed return service. Prefer a door-to-door day? Request a private transport quote below.", "Los billetes de tren no están incluidos. Acordamos el punto y la hora de encuentro según tu regreso confirmado. Si prefieres puerta a puerta, solicita transporte privado abajo."),
  },
  gaudi: {
    reviewedAt: "2026-10-17",
    options: [
      ...cityOptions,
      {
        title: copy("T-usual · 1 zone", "T-usual · 1 zona"), fare: copy("€22.80", "22,80 €"),
        unit: copy("unlimited journeys · 30 consecutive days · one traveller", "viajes ilimitados · 30 días consecutivos · un viajero"),
        description: copy("A flexible choice for frequent travel during your stay, starting from your first validation. Includes Aeroport T1/T2 metro stations. Personal and non-transferable: carry your matching ID. Card/support costs may be extra; compare with single tickets or T-casual for fewer journeys.", "Una opción flexible para desplazarte con frecuencia durante tu estancia, desde la primera validación. Incluye las estaciones de metro Aeroport T1/T2. Personal e intransferible: lleva el documento de identidad correspondiente. El soporte puede costar aparte; compara con el sencillo o la T-casual si harás pocos viajes."),
        url: "https://www.tmb.cat/en/barcelona-fares-metro-bus/t-usual",
        recommended: true,
      },
    ],
    note: copy("Walk between nearby sights or take public transport to suit your pace. These tickets are alternative choices, not a combined package or an included part of your tour. Choose the zones and ticket that match your whole stay; T-usual is recommended for frequent travel, rather than a few journeys on this route.", "Camina entre lugares cercanos o usa el transporte público a tu ritmo. Estos títulos son alternativas, no un paquete combinado ni una parte incluida en el tour. Elige las zonas y el título según toda tu estancia; recomendamos la T-usual para viajar con frecuencia, en lugar de unos pocos trayectos de esta ruta."),
  },
  city: {
    options: cityOptions,
    note: copy("Walking during your route has no transport fare. Choose the ticket that suits your own journeys; these options are alternatives, not a combined transport package. Night services and the last metro depend on the day.", "Caminar durante la ruta no tiene coste de transporte. Elige el título adecuado para tus desplazamientos; son alternativas, no un paquete combinado. Los servicios nocturnos y el último metro dependen del día."),
  },
  airport: {
    options: [
      { title: copy("Airport metro · L9 Sud", "Metro aeropuerto · L9 Sud"), fare: copy("€5.90", "5,90 €"), unit: copy("per person · one way", "por persona · solo ida"), description: copy("Airport metro ticket for Aeroport T1/T2. The ordinary single and T-casual do not cover these stations. Plan any onward journey for your accommodation.", "Billete de metro para Aeroport T1/T2. El sencillo ordinario y la T-casual no cubren estas estaciones. Planifica la conexión hasta tu alojamiento."), url: "https://www.tmb.cat/en/barcelona-fares-metro-bus" },
      { title: copy("City bus · route 46", "Bus urbano · línea 46"), fare: copy("€2.90", "2,90 €"), unit: copy("per person · one way", "por persona · solo ida"), description: copy("Ordinary TMB bus fare between the airport and Plaça Espanya. A further metro or bus trip needs a suitable additional ticket; this is not an express coach.", "Tarifa ordinaria de TMB entre el aeropuerto y Plaça Espanya. La continuación en metro o bus requiere otro billete adecuado; no es un autocar exprés."), url: "https://www.tmb.cat/en/barcelona-fares-metro-bus" },
    ],
    note: copy("Your host welcome and your journey are separate services unless your written quote combines them. Share terminal, landing time and luggage when asking about a private pickup.", "La bienvenida y el traslado son servicios separados salvo inclusión en el presupuesto escrito. Indica terminal, hora de llegada y equipaje al consultar una recogida privada."),
  },
  montserrat: {
    options: [
      { title: copy("FGC train + rack railway", "Tren FGC + cremallera"), fare: copy("€28.80", "28,80 €"), unit: copy("adult · return · 4-zone fare", "adulto · ida y vuelta · 4 zonas"), description: copy("Combined train and rack-railway reference for the journey from Barcelona Plaça Espanya via Monistrol de Montserrat. Confirm the correct origin and ticket before buying.", "Referencia combinada de tren y cremallera desde Barcelona Plaça Espanya, vía Monistrol de Montserrat. Confirma el origen y el billete antes de comprar."), url: "https://turistren.cat/en/trains/montserrat-rack-railway-and-funiculars/" },
      { title: copy("Rack railway only", "Solo cremallera"), fare: copy("€15", "15 €"), unit: copy("adult · return", "adulto · ida y vuelta"), description: copy("For travellers already at Monistrol. This does not include the train from Barcelona. Sant Joan funicular return is a separate €17.50 adult ticket.", "Para viajeros que ya estén en Monistrol. No incluye el tren desde Barcelona. El funicular de Sant Joan cuesta aparte 17,50 € por adulto, ida y vuelta."), url: "https://turistren.cat/en/trains/montserrat-rack-railway-and-funiculars/" },
    ],
    note: copy("Choose the full journey or rack railway alone; do not add both. Sanctuary admissions are separate. Services, eligibility and 2026 fares must be checked for your date.", "Elige el recorrido completo o solo la cremallera; no sumes ambos. Entradas al santuario aparte. Confirma servicios, condiciones y tarifas de 2026 para tu fecha."),
  },
  coast: {
    options: [
      { title: copy("Barcelona → Palafrugell coach", "Autocar Barcelona → Palafrugell"), fare: copy("Date-based fare", "Según fecha"), unit: copy("per person · select your journey", "por persona · elige tu trayecto"), description: copy("Check the official Moventis booking search for your outbound and return fare. Local connections to Calella de Palafrugell or Llafranc are additional; timetables can require a longer day.", "Consulta el precio de ida y vuelta en el buscador oficial de Moventis. Las conexiones a Calella de Palafrugell o Llafranc son adicionales; los horarios pueden exigir un día más largo."), url: "https://destinos.moventis.es/palafrugell/" },
    ],
    note: copy("Fares depend on your selected service and local connections. Check both directions before booking. We agree your exact village and return time when planning.", "El precio se obtiene eligiendo un servicio; consulta la tarifa actual del operador. Acordamos el pueblo, las conexiones y la hora de regreso al planificar."),
  },
  shopping: {
    options: cityOptions,
    note: copy("These fares cover the Barcelona city-shopping route. La Roca Village is outside this city journey: its coach or private transfer costs extra and is agreed for your chosen date.", "Estas tarifas corresponden a compras en Barcelona. La Roca Village queda fuera de este recorrido urbano: el autocar o traslado privado se paga aparte y se acuerda para la fecha elegida."),
  },
  mallorca: {
    options: [
      { title: copy("Palma city bus · EMT", "Bus urbano de Palma · EMT"), fare: copy("€2", "2 €"), unit: copy("per person · cash single", "por persona · sencillo en efectivo"), description: copy("Ordinary city fare, without a transfer. The A1/A2 airport cash fare is €5 one way. Bank-card pricing differs; check EMT before travelling.", "Tarifa urbana ordinaria, sin transbordo. En A1/A2 al aeropuerto, 5 € en efectivo por trayecto. El pago con tarjeta tiene otra tarifa; consulta EMT antes de viajar."), url: "https://www.emtpalma.cat/en/fares" },
      { title: copy("Palma → Valldemossa · TIB 203", "Palma → Valldemossa · TIB 203"), fare: copy("Route-based fare", "Según trayecto"), unit: copy("per person · payment method matters", "por persona · según forma de pago"), description: copy("Select your stops in the official TIB fare planner. Tap the same bank card in and out for the applicable fare; a cash ticket costs more. Check capacity and the last return.", "Selecciona las paradas en el planificador de TIB. Valida la misma tarjeta bancaria al subir y bajar; el efectivo cuesta más. Consulta plazas y último regreso."), url: "https://www.tib.org/en/linies-i-horaris/autobus/-/linia/203" },
    ],
    note: copy("This experience starts in Mallorca. Flights, ferries, accommodation and airport/port transfers are separate. Free resident travel schemes do not automatically apply to visitors.", "La experiencia empieza en Mallorca. Vuelos, ferris, alojamiento y traslados al aeropuerto o puerto aparte. La gratuidad para residentes no se aplica automáticamente a los visitantes."),
  },
  ibiza: {
    options: [
      { title: copy("Local bus · ordinary 0–9 km fare", "Bus local · tarifa ordinaria de 0–9 km"), fare: copy("€1.70", "1,70 €"), unit: copy("per person · card/QR single", "por persona · sencillo con tarjeta/QR"), description: copy("The equivalent cash single is €2.40. Longer journeys, designated beach routes and night buses have different fares; check your selected route.", "El sencillo equivalente en efectivo cuesta 2,40 €. Trayectos más largos, líneas de playa y buses nocturnos tienen otras tarifas; consulta tu ruta."), url: "https://www.alsaibiza.es/tarifas" },
      { title: copy("Airport → Ibiza town · AERO 2/3", "Aeropuerto → Eivissa · AERO 2/3"), fare: copy("€3.50", "3,50 €"), unit: copy("per person · card/QR · one way", "por persona · tarjeta/QR · solo ida"), description: copy("The published cash fare is €4.90. Choose the current airport route for CETIS or the port; route names and seasonal timetables changed in 2026.", "La tarifa publicada en efectivo es 4,90 €. Elige la línea actual hacia CETIS o el puerto; las líneas y horarios cambiaron en 2026."), url: "https://www.alsaibiza.es/tarifas" },
    ],
    note: copy("This experience starts in Ibiza. Flights, ferries, accommodation and your arrival transfer are separate. The final beach and return depend on seasonal services.", "La experiencia empieza en Ibiza. Vuelos, ferris, alojamiento y traslado de llegada aparte. La playa y el regreso dependen de los servicios de temporada."),
  },
  penedes: {
    options: [
      { title: copy("Rodalies R4 · Penedès rail journey", "Rodalies R4 · viaje al Penedès"), fare: copy("€2.90–€8.25", "2,90–8,25 €"), unit: copy("adult single · depends on rail zones", "sencillo adulto · según zonas ferroviarias"), description: copy("The published 2026 Rodalies single-fare range. Select your actual origin and Sant Sadurní d’Anoia for the applicable fare. The station-to-winery journey is additional; check R4 service changes.", "Rango publicado de sencillos de Rodalies en 2026. Selecciona tu origen y Sant Sadurní d’Anoia para obtener la tarifa. El trayecto de la estación a la bodega es aparte; consulta las alteraciones de R4."), url: "https://rodalies.gencat.cat/es/tarifes/servei_rodalia_barcelona/nomes_rodalies/index.html" },
    ],
    note: copy("Rail and integrated ATM zones differ. We confirm the journey to your chosen winery before booking; local connections and cellar tickets are separate. Prefer a door-to-door day? Ask for a private transport quote below.", "Las zonas ferroviarias y las integradas de ATM son diferentes. Confirmamos el viaje a tu bodega antes de reservar; conexiones locales y entradas aparte. ¿Prefieres puerta a puerta? Solicita transporte privado abajo."),
  },
} satisfies Record<string, TransportGuide>;
