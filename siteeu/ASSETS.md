# Destination photography

The website serves local, optimised WebP files. Photographs illustrate destinations, not Ayubowan staff, customers or guaranteed admission. The experience images listed below use the [Unsplash License](https://unsplash.com/license), which permits commercial website use.

| Public asset | Photographer and source | Treatment |
| --- | --- | --- |
| `images/camp-nou.webp` | [Dmitry Tomashek on Unsplash](https://unsplash.com/photos/people-watching-football-game-during-daytime-pH7_hVJ65ss) | Centre crop of a photograph published in 2020, converted to WebP. The experience page explicitly identifies it as Camp Nou before redevelopment. |
| `images/gothic-quarter.webp` | [Walter Martin on Unsplash](https://unsplash.com/photos/gothic-barcelona-cathedral-towering-over-a-bustling-city-square-B55Mvns1xjs) | Barcelona Cathedral, resized and converted to WebP. |
| `images/barcelona-nightlife.webp` | [Alp Ancel on Unsplash](https://unsplash.com/photos/a-city-at-night-s1E8gYn8guw) | Barcelona skyline at night, resized and converted to WebP. It does not represent a particular venue or promise a viewpoint visit. |
| `images/airport-arrival.webp` | [Iván Sanchez Jimenez on Unsplash](https://unsplash.com/photos/a-couple-of-people-that-are-walking-with-luggage-ieYFuzxuvXU) | Travellers with suitcases at Barcelona–El Prat, cropped around the travellers and luggage, resized and converted to WebP. Replaces the shared Gothic Quarter photograph for Airport Welcome. |
| `images/sri-lankan-food.webp` | [Zoshua Colah on Unsplash](https://unsplash.com/photos/a-plate-of-rice-and-various-south-asian-dishes-_WQ1qARALg4) | Sri Lankan rice and curry photographed in Mirissa, Sri Lanka. Resized/cropped to 1400×900 WebP. The food guide credits the photographer and clearly labels this as a cuisine illustration, not a photograph of either listed Barcelona restaurant. |
| `images/barcelona-beaches.webp` | [Corey Buckley on Unsplash](https://unsplash.com/photos/a-beach-with-a-lot-of-people-on-it-awRMzLuVN8A) | Barceloneta beach and promenade, cropped to 1400×900 WebP. Illustrates the destination; beach conditions and services vary. |
| `images/mallorca.webp` | [Raymond Petrik on Unsplash](https://unsplash.com/photos/a-narrow-cobblestone-street-in-an-old-town-p_j5aOGpWLU) | A street in Valldemossa, Mallorca, cropped to 1400×900 WebP. |
| `images/ibiza.webp` | [Mihai Dragomirescu on Unsplash](https://unsplash.com/photos/a-view-of-a-city-with-a-body-of-water-in-the-background-5tq-orrVVuI) | Sa Penya and the waterfront in Ibiza town, cropped to 1400×900 WebP. |
| `images/penedes-vineyards.webp` | [Aleix Ventayol on Unsplash](https://unsplash.com/photos/aerial-view-of-green-grass-field-during-daytime-BNd-aD8HjXU) | Vineyards near Vilafranca del Penedès, cropped to 1400×900 WebP. A regional illustration, not a photograph of the proposed Codorníu visit. |

Source downloads and unused image candidates are retained in `assets/source/`, outside the public release. Photographer credit links appear on the new experience pages. The older Barcelona, Montserrat, Costa Brava, Gothic Quarter and paella photographs are documented in [the original asset record](../website/ASSETS.md).

## Sinhala wordmark

The visible wordmark is `ආyubowan.`. Its outlined Sinhala initial is derived from the locally stored, SIL Open Font License [Abhaya Libre](https://github.com/google/fonts/tree/main/ofl/abhayalibre) U+0D86 glyph. A custom tapered, returning descender gives it a calligraphic finish while preserving the letter’s bowls and vowel form. The English lettering uses outlined Instrument Serif Italic with fixed spacing and alignment. Both fonts’ licenses remain in `public/fonts/`.

The shared inline SVG uses `currentColor`, fixed proportions and an accessible “Ayubowan Barcelona” label, keeping the lettering consistent without waiting for a font download. Header, footer and payment/studio branding use the same artwork. A standalone SVG is available at `public/brand/ayubowan-wordmark.svg`. The source outlines in `lib/brand-artwork.ts` and the SVG can be regenerated with `scripts/generate-brand-wordmark.py` using the design-only Python packages `fonttools` and `brotli`; these are not website build dependencies.

The yellow greeting card has been removed from Our Story in both languages. The header wordmark and business name remain unchanged.

## Search icons · 17 October 2026

`public/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png` and `public/brand/ayubowan-symbol.png` are raster exports of the existing first-party `public/favicon.svg` sun mark. Reproduce with `node scripts/generate-favicons.mjs`; no external brand artwork was introduced. New community guides reuse the existing Barcelona skyline photo with a caption that identifies it as a city image rather than an official office.


## Homepage imagery refresh · 17 October 2026

- `images/tibidabo-story.webp` (2000×987) and `images/tibidabo-story-960.webp` (960×474): [Boris YUE, Tibidabo Ferris wheel above Barcelona](https://unsplash.com/photos/u1USVjZrPdY), published 30 June 2019, used under the [Unsplash License](https://unsplash.com/license). Source `assets/source/tibidabo-boris-yue.jpg`. Cropped 450 pixels of sky from the 2600×1733 download, resized and converted to WebP. Visible credit links to the original. This is destination photography, not a photograph of Ayubowan staff or guests.
- `images/barcelona-2026-illustration.webp` (1535×1025) and `images/barcelona-2026-illustration-960.webp` (960×641): **AI-assisted architectural illustration**, made with the built-in imagegen editing tool from the original licensed Barcelona aerial. Retains the city composition while illustrating the central tower and cross completed in 2026. It is not a current documentary photograph or a surveyed architectural rendering. The homepage visibly labels it “Architectural illustration · 2026 skyline” and its alt text also identifies it as an illustration. The original photographs remain available for other pages. Master output `assets/source/sagrada-aerial-2026-illustration.png`; exact final prompt in `assets/source/sagrada-aerial-2026-prompt.txt`.
- The [Sagrada Família construction update](https://blog.sagradafamilia.org/en/phases-construction-jesus-tower/) confirms the central tower reached 172.5 metres on 20 February 2026. This does not mean the entire basilica is complete. No promise of a fully completed basilica is published.
- Research-only downloads remain outside the public release: the Athithan Vignakaran city image was published in June 2026 but still depicts an older tower state, so it is not used; the Manuel Torres Garcia close-up of Tibidabo was passed over for the wider Boris YUE panorama. The Rémih April 2026 reference photograph is retained only in `assets/source/sagrada-tower-april-2026-remih.jpg`, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [original](https://commons.wikimedia.org/wiki/File:Sagrada_Fam%C3%ADlia_construction_april_2026_01.jpg); it was not an image input to the generated illustration and is not shipped publicly.


## Experience and story carousels · 17 October 2026

All carousel photographs are served locally as WebP. Existing destination photographs keep their original source records above. Carousels advance every five seconds while visible, allow swipe/drag, keyboard arrows and direct dot selection, and pause during keyboard navigation, dragging or a hidden tab. Reduced-motion preferences disable automatic playback. Only image-selection dots are shown, centred at the bottom of the image; arrow and playback buttons are removed. Our Story uses fixed text with the banner’s lettering outline and text shadows; no colour wash is applied over the photographs.

- `images/barca-team-kyiv-2021.webp`: [FC Barcelona line-up in Kyiv, 2 November 2021](https://commons.wikimedia.org/wiki/File:Матч_«Динамо»_-_«Барселона»_0-1._2_листопада_2021_року_—_1289287.jpg), ТОВ «Динамоманія» / Olga Shcherbytska, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The group wears the official Champions League match kit. Source watermark is preserved; resized to WebP without cropping.
- `images/barca-team-supercup-2015.webp`: [FC Barcelona team at the UEFA Super Cup, 11 August 2015](https://commons.wikimedia.org/wiki/File:2015_UEFA_Super_Cup_67.jpg), Football.ua / Oleg Dubina, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Official home jerseys; original 900×560 image converted to WebP without upscaling or cropping.
- `images/barca-team-supercup-2011.webp`: [FC Barcelona line-up before the Spanish Super Cup, 17 August 2011](https://commons.wikimedia.org/wiki/File:Final_SuperCopa_ESP_2011_(6056306070).jpg), Xavier Rondón Medina, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Official home jerseys; resized to WebP without cropping.
- `images/barca-museum-trophies.webp`: [FC Barcelona museum trophies, 28 March 2013](https://commons.wikimedia.org/wiki/File:Collections_of_the_Museum_of_FC_Barcelona.jpg), Yair Haklai, CC BY-SA 4.0. Resized to WebP. The caption identifies this as museum archive photography.
- These four Commons derivatives retain their respective share-alike licences. Attribution, licence link and modification notice are shown with the active slide. Team photographs are dated archive images, not a claim about the current squad, endorsement or a player appearance.
- Individual Yamal/Raphinha photographs and the yellow-kit team training photograph have been removed from the public assets and both galleries. Their earlier research originals remain outside the release in `assets/source/`.
- `images/costa-brava-coves.webp`: [Manuel Torres Garcia, Calella de Palafrugell](https://unsplash.com/photos/Zn2009zqp8Q), [Unsplash License](https://unsplash.com/license). Resized to WebP.
- `images/costa-brava-fishing-boats.webp`: [Ferran Buireu, Calella fishing boats](https://unsplash.com/photos/3s1gwMPLKSQ), Unsplash License. Resized to WebP.
- `images/costa-brava-harbour.webp`: [Max van den Oetelaar, Calella waterfront and boats](https://unsplash.com/photos/_DKEo5WKi1E), Unsplash License. Resized to WebP; display crop centred on the village and water.
- Costa Brava’s existing `images/coast.webp` photograph is [Geoff Harrison, Calella at dusk](https://unsplash.com/photos/vG_QiXCx_4Y), Unsplash License. It remains the first slide, with its source now visible in the detail gallery.
- `images/beach-bogatell.webp`: [Linus Ekenstam, Bogatell pier](https://unsplash.com/photos/I1IrsPHEUpc), published 2 July 2018, [Unsplash License](https://unsplash.com/license). Resized to WebP.
- `images/beach-bogatell-aerial.webp`: [Linus Ekenstam, Bogatell shoreline](https://unsplash.com/photos/SgScvD6r6to), published 2 July 2018, Unsplash License. Resized to WebP.
- `images/girona.webp`: [David Vives, Girona panorama](https://unsplash.com/photos/JqtYT9pmTeU), published 25 January 2022, Unsplash License. Resized to WebP. Research-only Maria Lupan riverfront photograph remains in `assets/source/` and is not shipped.
- Football gallery: five slides (Camp Nou archive view, team line-ups from 2021, 2015 and 2011 in official match kits, and museum trophies). Costa Brava gallery: four Calella de Palafrugell scenes (dusk waterfront, rocky coves, fishing boats and the bay). Beach gallery: three slides (Barceloneta, Bogatell pier, Bogatell shoreline). The homepage/listing cards use the same galleries; full photo credits are displayed in the detailed experience view.
- Our Story rotates Tibidabo, Barceloneta, Montserrat and the Gothic Quarter with a credit for each active image. The yellow greeting card remains removed.

The [Barcelona City Council beach page](https://www.barcelona.cat/en/what-to-do-in-bcn/bathing-and-beaches) is linked as the source of truth for live beach information. Its HTTP response sets `X-Frame-Options: SAMEORIGIN`, so the council page is not embedded or proxied. The site offers an expandable OpenStreetMap location map with selectable beach locations and a direct link to the official live map. No static beach flags or conditions are presented as current. Map positions are approximate orientation points, not official boundaries or access entrances. Girona’s Game of Thrones TV-series connection is supported by the [city’s tourism service](https://www.girona.cat/turisme/eng/index_noticia.php?idReg=7481).

## Gaudí experience carousel · 17 October 2026

Five locally hosted, optimised WebP photographs now illustrate the Gaudí experience on cards and the full detail page. All use the [Unsplash License](https://unsplash.com/license), with photographer/source links in the active slide caption. Originals are retained as `assets/source/gaudi-*.jpg`. Images illustrate the architecture; interior, rooftop and park admissions remain separate and subject to the agreed itinerary.

| Public asset | Photographer and source | Subject and treatment |
| --- | --- | --- |
| `images/gaudi-sagrada.webp` | [Julian Tong](https://unsplash.com/photos/D5NnisAKb4k) | Close-up of Sagrada Família’s Passion façade stonework, photographed January 2026 according to the source caption. Resized to WebP. |
| `images/gaudi-batllo.webp` | [Theodor Vasile](https://unsplash.com/photos/LSscVPEyQpI) | Casa Batlló façade at dusk. Resized to WebP; display crop focuses on the façade. |
| `images/gaudi-mila.webp` | [Sung Shin](https://unsplash.com/photos/LTCLy5ZFGrY) | Sculptural rooftop chimneys at Casa Milà / La Pedrera. Resized to WebP. |
| `images/gaudi-vicens.webp` | [Kristijan Arsov](https://unsplash.com/photos/PjA3S5X3FAg) | Casa Vicens tiles, brickwork and turret. Resized to WebP. |
| `images/gaudi-guell.webp` | [Eduard Pretsi](https://unsplash.com/photos/7fGywDC1wcM) | Park Güell entrance pavilion and Barcelona beyond. Resized to WebP; display crop centres the pavilion. |

The gallery uses five-second autoplay, swipe/drag, keyboard navigation and reduced-motion behaviour, with only bottom-centred image-selection dots. Playback pauses during keyboard navigation, dragging or a hidden tab. Hovering or clicking a dot does not leave playback paused; manual selection and swiping restart the five-second timer. The general Barcelona aerial remains available for other pages.

## Park Güell iconic image addition · 18 October 2026

The Gaudí gallery now has six photographs, ordered as Sagrada Família, Casa Milà, Casa Batlló, Park Güell’s mosaic dragon, the existing Park Güell pavilion view, and Casa Vicens.

| Local file | Photographer / source | Licence and processing |
| --- | --- | --- |
| `images/gaudi-guell-dragon.webp` | [William Avery · Parc Güell Dragon Restored](https://commons.wikimedia.org/wiki/File:Parc_G%C3%BCell_Dragon_Restored.jpg), photographed 21 March 2007 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Original kept at `assets/source/gaudi-guell-dragon-william-avery.jpg`. Resized to 1600px wide and converted to WebP; responsive display may crop. The processed photograph is distributed under the same licence. Photographer, source, licence and modification note appear in the active detail-gallery caption in both languages. |

## Barcelona City Tour · 19 October 2026

`public/images/barcelona-city-tour.webp` uses [Henry Burrows's Barcelona City Tour photograph](https://commons.wikimedia.org/wiki/File:Barcelona_City_Tour_(48688406542).jpg), photographed 28 May 2019, under [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Original: `assets/source/barcelona-city-tour-henry-burrows.jpg`. Resized to 1600px and converted to WebP; display cropping may apply. The processed image remains under CC BY-SA 2.0. Source, author, licence, modifications and historical/illustrative fleet note appear in the active full-gallery caption. Existing licensed Sagrada Família and Barcelona beach photographs supply the other two slides; their credits remain visible. No affiliation with the bus operator is claimed.


## Multi-day itinerary packages · 3 December 2026

The six multi-day packages (`lib/multi-day-itineraries.ts`) use their own Wikimedia Commons photographs, downloaded with `sh scripts/fetch-package-photos.sh` into `assets/source/packages/` and converted to 1600×1000 WebP. Each photo is credited with author, licence and a modification note in its package carousel.

| Public asset | Subject | Author and source | Licence |
| --- | --- | --- | --- |
| `images/pkg-mnac.webp.webp` | The Palau Nacional, home of MNAC, above its terraced gardens on Montjuïc | [C messier / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%CE%95%CE%B8%CE%BD%CE%B9%CE%BA%CF%8C_%CE%9C%CE%BF%CF%85%CF%83%CE%B5%CE%AF%CE%BF_%CE%A4%CE%AD%CF%87%CE%BD%CE%B7%CF%82_%CF%84%CE%B7%CF%82_%CE%9A%CE%B1%CF%84%CE%B1%CE%BB%CE%BF%CE%BD%CE%AF%CE%B1%CF%82_3077.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `images/pkg-boqueria.webp.webp` | A colourful sweet stall inside La Boqueria Market | [Bernard Gagnon / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:La_Boqueria,_Barcelona.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/pkg-arc-de-triomf.webp.webp` | Barcelona’s red-brick Arc de Triomf and its palm-lined promenade | [C messier / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arc_de_Triomf,_Barcelona_2716.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `images/pkg-montjuic-castle.webp.webp` | A historic cannon on the Montjuïc Castle terrace, looking out to sea | [Matti Blume / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Castell_Montjuic,_Barcelona_(P1170651).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `images/pkg-bunkers-del-carmel.webp.webp` | Visitors watching the sunset over Barcelona from the Bunkers del Carmel | [Thingstodoinbarcelona / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:View_from_the_Bunkers_del_Carmel.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `images/pkg-sant-pau.webp.webp` | Tiled domes and towers of the modernist Hospital de Sant Pau | [Bernard Gagnon / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hospital_de_Sant_Pau_02.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/pkg-montserrat-peaks.webp.webp` | The jagged rock peaks of Montserrat mountain | [Mike McBey / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Montserrat_Mountain,_Spain_(48035269512).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `images/pkg-port-vell.webp.webp` | Sailing boats moored in Barcelona’s Port Vell marina | [Bjørn Erik Pedersen / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Boats_in_Port_Vell_in_Barcelona.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `images/pkg-ciutadella-cascada.webp.webp` | The golden Cascada Monumental fountain in Parc de la Ciutadella | [Bernard Gagnon / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ciutadella_Park_fountain.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/pkg-ciutadella-lake.webp.webp` | The Cascada pond and gardens in Parc de la Ciutadella | [Miguel Discart / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2023-06-24_10-46-40_ILCE-7C_DSCHH8264_DxO_(53118638440).jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `images/pkg-cable-car.webp.webp` | A cable car tower above Barcelona’s harbour | [Teresa Grau Ros / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Telef%C3%A8ric_del_Port_-_Barcelona_PB080011_(49503399486).jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `images/pkg-arc-de-triomf-palms.webp.webp` | Arc de Triomf framed by palm trees on a sunny day | [Isiwal / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barcelona_arc_de_triomf.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/pkg-sitges-church.webp.webp` | Sitges’s seafront church of Sant Bartomeu i Santa Tecla | [Kent Wang / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sant_Bartomeu_i_Santa_Tecla_de_Sitges_02.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `images/pkg-sitges-coast.webp.webp` | Rocky coast and whitewashed houses at Sant Sebastià beach, Sitges | [Enfo / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:La_platja_Fonda_i_la_de_Sant_Sebasti%C3%A0_(Sitges).jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/pkg-palau-musica.webp.webp` | The stained-glass skylight of the Palau de la Música Catalana | [Alvesgaspar / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Palau_de_la_Musica_May_2026-4.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `images/pkg-sitges-beach.webp.webp` | Summer on the beach in Sitges, with the old town behind | [Mike McBey / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sitges_in_summer_-_51602633539.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `images/pkg-placa-espanya.webp.webp` | View from the MNAC terrace over Plaça d’Espanya and Barcelona | [Felix König / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blick_vom_Palau_Nacional_Barcelona_2013.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `images/pkg-arenas-rooftop.webp.webp` | Barcelona rooftops seen from the Arenas de Barcelona terrace | [Mummelgrummel / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barcelona_-_Arenas_de_Barcelona_-_oben_004.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/pkg-ciutadella-cascada-palms.webp.webp` | Families relaxing by the Cascada fountain in Parc de la Ciutadella | [Isiwal / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barcelona_Parc_Ciutadella_cascada.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/pkg-montserrat-overview.webp.webp` | Montserrat monastery set among the mountain’s rock formations | [Imaginepascal / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Montserrat_Overview_(2025).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `images/pkg-montserrat-abbey.webp.webp` | Montserrat Abbey and Basilica beneath the cliffs | [Mike McBey / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Montserrat_Abbey_%26_Basilica_(39195275235).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `images/pkg-city-view-flowers.webp.webp` | Barcelona stretching to the sea, seen from the Bunkers del Carmel | [Alexey Komarov / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barcelona,_View_from_Bunkers_del_Carmel.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
