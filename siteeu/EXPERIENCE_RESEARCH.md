# New Barcelona experiences

Research checked on 14 October 2026. Routes, durations and suggested start times are Ayubowan sample itineraries, not official attraction packages. Admission, opening times, host availability and the final itinerary must be reconfirmed for each requested date. The owner selected **Request a quote** for all three new experiences.

## Camp Nou, Barça Museum and store

- [FC Barcelona's current Tours & Museum page](https://www.fcbarcelona.com/en/tickets/camp-nou-experience) distinguishes the museum ticket with construction viewpoint from the Spotify Camp Nou Experience with a panoramic stadium visit. Avoid promising a stadium interior on a basic museum ticket or generic access to the pitch, tunnels or dressing rooms.
- [FC Barcelona's stadium-tour announcement](https://www.fcbarcelona.com/en/club/news/4440096/spotify-camp-nou-tours-are-back) describes the panoramic visit and stairs/accessibility differences. Ask about mobility before choosing a ticket.
- [The official store finder](https://store.fcbarcelona.com/pages/store-finder) lists the Camp Nou store on Carrer d'Arístides Maillol. Recheck its hours for each date. The ticket-budget guide below now adds dated official starting prices, separate from Ayubowan hosting.

The three-hour proposal combines a welcome, museum visit, ticket-dependent stadium view, and store browsing. Ayubowan is independent of FC Barcelona; attraction admissions are separate from private hosting. The labelled historical stadium image is described in `ASSETS.md`.

## Gothic Quarter

- [Barcelona Tourism's Gothic Quarter itinerary](https://bid.barcelonaturisme.com/wv3/en/page/1052/gothic-quarter.html) identifies the cathedral, Sant Felip Neri, El Call, Sant Jaume, Temple of Augustus and Plaça del Rei.
- [Barcelona Tourism's Plaça del Rei page](https://www.barcelonaturisme.com/wv3/en/page/553/placa-del-rei.html) describes the royal ensemble and Roman remains.
- [Barcelona Tourism's Sant Jaume page](https://www.barcelonaturisme.cat/wv3/es/page/1245/placa-sant-jaume.html) confirms the City Hall and Generalitat setting.

The three-hour walking proposal starts at Plaça Nova, explores the bridge and intimate squares, and finishes via Plaça del Pi and Plaça Reial. Interiors and museum visits are optional additions, not included admissions. Walking times include photo and café pauses.

## Barcelona nightlife

- [Barcelona Tourism's live-music overview](https://www.barcelonaturisme.com/wv3/en/page/4677/live-music.html) identifies Jamboree for jazz and Los Tarantos/City Hall for flamenco.
- [Jamboree's programme and address](https://jamboreejazz.com/en/) confirms live events at Plaça Reial. Do not promise a specific artist or reserve an unverified show.
- [Barcelona Tourism's Eixample nightlife page](https://www.barcelonaturisme.com/wv3/ca/page/660/eixample.html) describes the area's bars, restaurants and clubs as a possible alternative route.

The four-hour sample evening starts around 19:30, with an El Born walk, dinner, a booked music stop and an optional final bar/walk. Start times follow reservations. Alcohol is optional; age/ID/dress requirements and admission are checked with each venue. Meals, drinks, show tickets, transport and extra hosting hours are separate.

## Pricing and enquiry storage

`price: null` marks an experience that needs a personal quote. Selecting any such experience removes numeric totals and per-person estimates from the planner, including mixed priced/quote-only plans. The PHP backend stores `-1` as an internal quote-required marker in the existing `estimate_eur INTEGER NOT NULL` column; the studio displays **Request a quote**. This preserves the existing database schema and earlier enquiries. Visitors never submit a price. Both validators accept up to the current catalog length (13 distinct experiences).

## Official ticket budget guides — reviewed 15 October 2026

Local English/Spanish experience pages now show ticket cards under **Budget separately for**. Admission prices are reference information per person, separate from private hosting and the booking calculator. The cards link directly to the official sites, show a review date, and explain changing prices, age discounts, availability and any checkout fees. Do not turn attraction prices into Ayubowan payable quotes automatically. This change is prepared locally; it has not been deployed.

| Experience | Official ticket information checked | Source |
|---|---|---|
| Camp Nou / Barça | Museum from €28; Spotify Camp Nou Experience from €69, including museum admission. Match prices vary by fixture, seat and availability. | [Tours & Museum](https://www.fcbarcelona.com/en/tickets/camp-nou-experience), [official match tickets](https://www.fcbarcelona.com/en/tickets/football) |
| Barcelona / Gaudí | Sagrada Família standard admission €26, guided €30, tower €36; Casa Batlló General Visit from €29; La Pedrera Essential from €29. | [Sagrada Família individual tickets](https://sagradafamilia.org/en/tickets-individuals), [Casa Batlló](https://www.casabatllo.es/en/online-tickets/), [La Pedrera](https://www.lapedrera.com/en/tickets/) |
| Montserrat | Online: Basilica €9; Museum €11; Basilica + Museum €12; Visit Montserrat €20. The last package includes basilica, museum, open-air audio tour and audiovisual space. | [Official Montserrat ticket shop](https://tickets.montserratvisita.com/en) |

The Montserrat prices were also read from the rendered official English booking page because its initial HTML is a JavaScript shell. Tourist sanctuary admission applies to non-residents; other eligibility and discounted rates must be checked in the official booking flow. Combined packages overlap and should not be added together. Train, rack railway, cable car and funicular travel are separate from these attraction entries.

FC Barcelona's [Match Day Tour details](https://www.fcbarcelona.com/en/tickets/camp-nou-experience/4372933/match-day-tour-spotify-camp-nou) explicitly exclude a match ticket. Its tour-price listings differed between official pages during this review, so no Match Day Tour price is published here. The museum and stadium starting prices come from the owner's supplied Tours & Museum page. Do not present a tour price as a ticket to watch a match.

The Gaudí page explains that visiting all three interiors requires adapting the four-hour sample itinerary. Premium and tower tickets have different prices. Review official prices regularly and before confirming a traveller's itinerary; update `ticketGuide` in `lib/experiences.ts` and rebuild the public ZIP when prices change.

## Beach, island and vineyard experiences — reviewed 15 October 2026

Four additional experiences are prepared locally in English and Spanish, each with a licensed destination photograph, a sample route, relevant admission cards and **Request a quote** hosting. The owner confirmed that Mallorca and Ibiza start on the island; flights, ferries, accommodation and arrival transfers are separate. No guide identity, availability or qualification is implied by the sample itinerary.

| Experience | Route and separate admission budget | Official sources |
|---|---|---|
| Barcelona’s City Beaches · 4 hours | Barceloneta and an optional move towards Bogatell, with time for a beach pause and lunch. Public beach access is free. The optional Maritime Museum costs €10 general adult admission; Sunday after 15:00 is free. A museum visit replaces part of the beach route and adds travel time. The museum currently reports the schooner unavailable. | [City beach conditions and services](https://www.barcelona.cat/en/what-to-do-in-bcn/bathing-and-beaches), [Maritime Museum visit information](https://www.mmb.cat/en/visit/plan-your-visit/) |
| Mallorca, a little island magic · 8 hours | Meet in Palma, explore the old town and cathedral area, continue to Valldemossa and return to Palma. Cathedral and Sacred Art Museum: €11. The seasonal €25 terrace ticket includes both; these are alternative tickets, not cumulative charges. Steps and visitor restrictions apply to terraces. | [Cathedral visits](https://catedraldemallorca.org/en/visits/tours/), [TIB route 203](https://www.tib.org/en/linies-i-horaris/autobus/-/linia/203) |
| Ibiza, beyond the beat · 7 hours | Ibiza town, Dalt Vila, La Marina and a seasonal coastal pause around Figueretes. Dalt Vila streets are free. The optional Puig des Molins museum currently has free admission; check opening days and holiday closures. | [Ibiza tourism](https://ibiza.travel/en/), [Museum hours and admission](https://maef.eu/museo-puig-des-molins/horarios-y-tarifas/) |
| Vines, little villages & a little sparkle · 7 hours | Sant Sadurní d’Anoia with a separately reserved cellar visit and time for lunch. Codorníu Heritage: €25 adult / 75 minutes; Iconic: €30 adult / 105 minutes as an alternative. Optional Cava Centre: €6. The cellar’s own guided visit may be shared even when the Ayubowan host is private. | [Heritage visit](https://www.codorniu.com/en/visits/heritage-tour), [Iconic visit](https://www.codorniu.com/en/visits/iconic-tour), [Cava Centre](https://www.penedesturisme.cat/en/what-to-do/cava-centre) |

## Transport budgets on every experience — reviewed 15 October 2026

`lib/transport-guides.ts` holds public fare references by route. Every full experience page displays the relevant guide and a private transport quote card under **Budget separately for**. No external private transport seller is linked. The WhatsApp card opens the configured business number with the experience title and prompts for date/time, adults/children, pickup, route, return journey, luggage and child seats. It does not send a message, take payment or confirm a booking automatically. Private transport has no invented fixed fare; vehicle, provider, availability and full group price must be agreed before payment.

| Area | Public fare reference | Official source |
|---|---|---|
| Barcelona city experiences | Ordinary TMB single €2.90; one-zone T-casual €13 for 10 journeys by one traveller, support extra where applicable. These are alternatives. Single tickets do not give metro–bus transfers; airport metro stations are excluded from these tickets. | [TMB fares](https://www.tmb.cat/en/barcelona-fares-metro-bus) |
| Airport welcome | L9 Sud airport ticket €5.90 one way; ordinary city bus 46 €2.90 one way to Plaça Espanya, onward travel separate. | [TMB fares](https://www.tmb.cat/en/barcelona-fares-metro-bus) |
| Montserrat | FGC train plus rack railway, four-zone adult return reference €28.80. Rack railway alone €15 adult return; Sant Joan funicular €17.50 adult return separately. Do not add the combined journey and rack-only fares together. | [FGC / Turistren fares](https://turistren.cat/en/trains/montserrat-rack-railway-and-funiculars/) |
| Costa Brava | Barcelona–Palafrugell fare requires a selected service/date in the official booking search. Village connections and return travel need separate checking; no unverified amount is published. | [Moventis Palafrugell journeys](https://destinos.moventis.es/palafrugell/) |
| Mallorca | EMT Palma ordinary cash single €2; airport A1/A2 cash single €5. Bank-card pricing differs. TIB 203 Palma–Valldemossa fare depends on selected stops and payment method, so the official planner supplies the applicable amount. Resident free-travel schemes are not automatically visitor benefits. | [EMT fares](https://www.emtpalma.cat/en/fares), [TIB 203](https://www.tib.org/en/linies-i-horaris/autobus/-/linia/203), [TIB bank-card guidance](https://www.tib.org/en/bitllets-i-tarifes/targeta-bancaria) |
| Ibiza | Current ordinary 0–9 km single €1.70 by card/QR, €2.40 cash. Airport AERO 2/3 to Ibiza town €3.50 by card/QR, €4.90 cash. Longer, beach and night routes can have other fares. Use the new network introduced in April 2026. | [Alsa Ibiza fares](https://www.alsaibiza.es/tarifas) |
| Penedès | Published Rodalies adult single range €2.90–€8.25 depending on rail zones. Select actual origin and Sant Sadurní d’Anoia for the applicable fare; ATM zones differ. Station-to-cellar travel is additional. The range is not presented as a confirmed Barcelona–Sant Sadurní fare. | [Rodalies Barcelona fares](https://rodalies.gencat.cat/es/tarifes/servei_rodalia_barcelona/nomes_rodalies/index.html) |

All published prices are per-person reference information unless labelled otherwise. Check age categories, availability, seasonal services and final checkout prices before confirming an itinerary. Photographs and their source links are recorded in `ASSETS.md`.

## Gaudí T-usual option — reviewed 17 October 2026

The Gaudí experience has its own transport guide, retaining the single and T-casual alternatives and adding a highlighted T-usual card with the requested “Recommanded” chip. [TMB’s T-usual details](https://www.tmb.cat/en/barcelona-fares-metro-bus/t-usual) and [2026 fare table](https://www.tmb.cat/en/barcelona-fares-metro-bus/transport-ticket-fares) confirm €22.80 for one zone, unlimited journeys over 30 consecutive days from first validation, and inclusion of Aeroport T1/T2 metro stations. It is personal and non-transferable; matching ID is required. Support costs can be extra. The recommendation is qualified for frequent travel over the visitor’s stay; fewer journeys may suit the existing alternatives. This is a separate transport ticket, not an Ayubowan tour inclusion or combined package. Prepared locally for the owner’s manual deployment.

## Proposed guiding prices — local update, 17 October 2026

The owner requested replacing the seven quote-only experience labels with reasonable web-researched estimates. These are **Ayubowan proposed starting estimates per private group of 1–2 travellers for guiding**, not copied supplier offers or confirmed provider rates. Keep the existing written quote and confirmation flow; attraction tickets, food, drinks, public/private transport, island travel and accommodation remain separate. Existing six experience rates remain unchanged.

| Experience | Duration | Proposed group starting estimate |
|---|---:|---:|
| Camp Nou, Barça Museum & Store | 3 hours | €140 |
| Gothic Quarter | 3 hours | €120 |
| Barcelona nightlife | 4 hours | €160 |
| Barcelona’s City Beaches | 4 hours | €120 |
| Mallorca, a little island magic | 8 hours | €320 |
| Ibiza, beyond the beat | 7 hours | €320 |
| Vines, little villages & a little sparkle | 7 hours | €240 |

Research anchors checked on 17 October:

- [Barcelona Secrets: Gothic Quarter private walking tour](https://barcelona-secrets.com/barcelona-city-tours/barcelona-walking-tour/): €200 for a 3-hour private guide for 1–3 people, admission extra. [Barcelonina](https://www.barcelonina.com/en/book-your-tour/) lists a 3-hour private Gothic tour at €220 per group of 1–6. Ayubowan’s proposed €120 Gothic and €140 Barça rates are lower entry estimates, reflecting the owner’s existing €120 four-hour Gaudí price rather than a claim that an official museum guide is included.
- [Kayak Ibiza: historical walks](https://www.kayak-ibiza.com/historical-hikes): €300 for a 2.5-hour private group of 1–5. This is a qualified-guide product with a different scope, used as island pricing context only, not an Ayubowan provider agreement. The proposed €320 Ibiza day is guiding only and subject to the written quote.
- [sunbonoo: private Mallorca tour](https://www.sunbonoo.com/en/private-tour-mallorca-guide-8103): an eight-hour tour is listed at €890 for 3–7 with vehicle/guide scope. [Barcelona Experience: Penedès](https://barcelonaexperience.com/wine-country/) separately describes a private guide/vehicle day priced by group. These full-service products are not equivalent to Ayubowan’s guiding-only €320 Mallorca / €240 Penedès estimates.
- [Barcelona Pub Crawl by KING](https://www.barcelonapubcrawlbyking.com/) lists private party tours from €27.50/person with a minimum of 10. This does not apply to a private couple’s four-hour evening; Ayubowan’s €160 estimate is a duration-based proposal, excluding venue entries and drinks. City Beaches €120 follows the existing Gaudí four-hour guide rate; public beach entry remains free.

The seven new prices now feed cards, detail pages, the planner and the generated PHP catalog from the same source. Tests cover individual and mixed plans and larger group/transport adjustments. This update is local for manual deployment; no payment or booking is confirmed by a displayed estimate. Earlier quote-only notes above describe the previous release.

## Carousel, beaches and Girona update · 17 October 2026

- The existing Costa Brava experience remains at its indicative €220 private-group guiding rate, with Costa Brava now explicit in its English/Spanish titles and homepage discovery cards. [Official Palafrugell tourism](https://costabrava.org/en/where-to-go/counties/baix-emporda/palafrugell/) supports the coastal-village/walking route. Public village streets and beaches are shown as free; paid optional activities, meals and travel stay separate.
- New Girona outing: an indicative €220 guiding estimate per private group of 1–2, aligned with the existing full-day Costa Brava estimate. This is a proposed Ayubowan rate, not an official attraction price or verified supplier commitment. Up to eight hours including travel; meeting point, guide availability and final quote require confirmation. The [Girona City Council filming notice](https://www.girona.cat/turisme/eng/index_noticia.php?idReg=7481) and [official Ice and Fire itinerary](https://www.girona.cat/turisme/eng/cultura_app.php) support the connection to season six of the Game of Thrones TV series. Public exterior locations are distinct from optional cathedral interiors. [Cathedral tickets](https://catedraldegirona.cat/) and [Renfe travel](https://www.renfe.com/es/en) link to the official sources; variable prices are not invented. Private transport requests use the existing connected WhatsApp number.
- [Barcelona’s official beaches page](https://www.barcelona.cat/en/what-to-do-in-bcn/bathing-and-beaches) is the source of truth for current flags, conditions, webcams and services. Its `X-Frame-Options: SAMEORIGIN` response prevents embedding the live council page. The local design provides an expandable OpenStreetMap location view and a direct official-live-map link, rather than presenting copied conditions as current. Location markers are approximate. The production PHP policy permits only the required OpenStreetMap frame origin; privacy text describes the map connection in English and Spanish.
- See `ASSETS.md` for football/beach photo credits, reuse permissions and archive dates. Athlete photos illustrate Barça’s story; no player meeting, current lineup or club endorsement is promised.

## Casa Vicens addition · 17 October 2026

The Gaudí experience now includes a Casa Vicens / Gràcia itinerary stop in English and Spanish, linked to the user-supplied [official Casa Vicens website](https://casavicens.org/ca). The official site identifies it as Gaudí’s first house and publishes its address at Carrer de les Carolines, 20–26, Barcelona. The [official visit page](https://casavicens.org/ca/visita) links to current self-guided/guided booking options. Its dynamically loaded price table did not expose a reliable current amount in the retrieved page, so Casa Vicens is shown as variable admission with the official link, rather than an invented price. Existing three admission price records retain their earlier review date.

The four-hour sample route focuses on exteriors. Casa Vicens interior admission and Park Güell can be prioritised by swapping stops or quoting a longer day. No promise is made to visit all five attraction interiors in four hours. The five-photo carousel covers Sagrada Família in close-up, Casa Batlló, Casa Milà, Casa Vicens and Park Güell; source and licence records are in ASSETS.md.

## Gaudí six-stop itinerary revision · 18 October 2026

The owner’s requested order is now explicit in English and Spanish: warm welcome → Sagrada Família → Casa Milà (La Pedrera) → Casa Batlló → Park Güell → Casa Vicens. The former combined Passeig de Gràcia stop and flexible finishing stop are replaced with separate named attractions. The existing €120 / four-hour starting guiding option is retained; the budget note explains that interior visits or a longer Park Güell visit can require extra time and transport agreed in the quote. Park entry is separately ticketed and subject to availability. There is no promise of every interior within four hours.

The [official Park Güell planning page](https://parkguell.barcelona/en/planning-your-visit/prices-and-times) is linked from visit planning and Budget separately. Admission is variable with a direct official source rather than an unverified numeric price. A sixth carousel photograph adds the iconic mosaic dragon, retaining the existing pavilion view and all other Gaudí photographs. Source, licence, resizing and visible attribution are recorded in ASSETS.md.

## Barcelona City Tour · 19 October 2026

Added `/experiences/barcelona-city-tour/` and its Spanish version. [Official tickets](https://barcelona.city-tour.com/en/tickets) show adult online starting fares of €29.70/24h and €39.60/48h; [standard fares](https://barcelona.city-tour.com/en/rates) show €33/€44. These are per-person operator tickets, separate from the provisional €120/four-hour private guide estimate (the existing Gaudí estimate), with current conditions linked. No operator partnership/reseller arrangement is implied.

The [official map/timetable](https://barcelona.city-tour.com/en/map-schedule) describes two routes and approximately 2–2.5 hours per complete circuit, traffic-dependent. Its stop count and audio-language count differ between sections, so we avoid advertising a fixed number. [Green Route](https://barcelona.city-tour.com/en/routes/east-route-green) highlights the coast and Park Güell; [Orange Route](https://barcelona.city-tour.com/en/routes/orange-route) includes Gaudí/Montjuïc options. These are itinerary alternatives within four hours; admissions, bus tickets and any extra guiding are separate. Sinhala/Tamil are not listed as onboard audio languages. Historical bus imagery is explicitly labelled. Details and full sources: `META_ADS.md` and `ASSETS.md`.
