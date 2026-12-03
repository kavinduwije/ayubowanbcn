#!/bin/sh
# Downloads the CC-licensed Wikimedia Commons photos used by the six multi-day itinerary packages.
# Run from the siteeu folder:   sh scripts/fetch-package-photos.sh
# Sources, authors and licences are listed in ASSETS.md and shown on each package page.
set -e
mkdir -p assets/source/packages
UA="AyubowanBarcelonaSite/1.0 (one-off image download)"
T="https://thumb.wikimedia.org/wikipedia/commons/thumb"
get() { echo "Downloading $1"; curl -fsSL -A "$UA" -o "assets/source/packages/pkg-$1.jpg" "$2"; sleep 1; }
get mnac "$T/5/51/%CE%95%CE%B8%CE%BD%CE%B9%CE%BA%CF%8C_%CE%9C%CE%BF%CF%85%CF%83%CE%B5%CE%AF%CE%BF_%CE%A4%CE%AD%CF%87%CE%BD%CE%B7%CF%82_%CF%84%CE%B7%CF%82_%CE%9A%CE%B1%CF%84%CE%B1%CE%BB%CE%BF%CE%BD%CE%AF%CE%B1%CF%82_3077.jpg/1920px-%CE%95%CE%B8%CE%BD%CE%B9%CE%BA%CF%8C_%CE%9C%CE%BF%CF%85%CF%83%CE%B5%CE%AF%CE%BF_%CE%A4%CE%AD%CF%87%CE%BD%CE%B7%CF%82_%CF%84%CE%B7%CF%82_%CE%9A%CE%B1%CF%84%CE%B1%CE%BB%CE%BF%CE%BD%CE%AF%CE%B1%CF%82_3077.jpg"
get boqueria "$T/e/ee/La_Boqueria%2C_Barcelona.jpg/1920px-La_Boqueria%2C_Barcelona.jpg"
get arc-de-triomf "$T/c/c7/Arc_de_Triomf%2C_Barcelona_2716.jpg/1920px-Arc_de_Triomf%2C_Barcelona_2716.jpg"
get montjuic-castle "$T/a/ae/Castell_Montjuic%2C_Barcelona_%28P1170651%29.jpg/1920px-Castell_Montjuic%2C_Barcelona_%28P1170651%29.jpg"
get bunkers-del-carmel "$T/3/3a/View_from_the_Bunkers_del_Carmel.jpg/1920px-View_from_the_Bunkers_del_Carmel.jpg"
get sant-pau "$T/2/24/Hospital_de_Sant_Pau_02.jpg/1920px-Hospital_de_Sant_Pau_02.jpg"
get montserrat-peaks "$T/a/a7/Montserrat_Mountain%2C_Spain_%2848035269512%29.jpg/1920px-Montserrat_Mountain%2C_Spain_%2848035269512%29.jpg"
get port-vell "$T/9/91/Boats_in_Port_Vell_in_Barcelona.jpg/1920px-Boats_in_Port_Vell_in_Barcelona.jpg"
get ciutadella-cascada "$T/e/e4/Ciutadella_Park_fountain.jpg/1920px-Ciutadella_Park_fountain.jpg"
get ciutadella-lake "$T/e/ef/2023-06-24_10-46-40_ILCE-7C_DSCHH8264_DxO_%2853118638440%29.jpg/1920px-2023-06-24_10-46-40_ILCE-7C_DSCHH8264_DxO_%2853118638440%29.jpg"
get cable-car "$T/e/e4/Telef%C3%A8ric_del_Port_-_Barcelona_PB080011_%2849503399486%29.jpg/1920px-Telef%C3%A8ric_del_Port_-_Barcelona_PB080011_%2849503399486%29.jpg"
get arc-de-triomf-palms "$T/6/60/Barcelona_arc_de_triomf.jpg/1920px-Barcelona_arc_de_triomf.jpg"
get sitges-church "$T/1/17/Sant_Bartomeu_i_Santa_Tecla_de_Sitges_02.jpg/1920px-Sant_Bartomeu_i_Santa_Tecla_de_Sitges_02.jpg"
get sitges-coast "$T/6/66/La_platja_Fonda_i_la_de_Sant_Sebasti%C3%A0_%28Sitges%29.jpg/1920px-La_platja_Fonda_i_la_de_Sant_Sebasti%C3%A0_%28Sitges%29.jpg"
get palau-musica "$T/4/4e/Palau_de_la_Musica_May_2026-4.jpg/1920px-Palau_de_la_Musica_May_2026-4.jpg"
get sitges-beach "$T/3/38/Sitges_in_summer_-_51602633539.jpg/1920px-Sitges_in_summer_-_51602633539.jpg"
get placa-espanya "$T/8/80/Blick_vom_Palau_Nacional_Barcelona_2013.jpg/1920px-Blick_vom_Palau_Nacional_Barcelona_2013.jpg"
get arenas-rooftop "$T/5/5e/Barcelona_-_Arenas_de_Barcelona_-_oben_004.jpg/1920px-Barcelona_-_Arenas_de_Barcelona_-_oben_004.jpg"
get ciutadella-cascada-palms "$T/7/7d/Barcelona_Parc_Ciutadella_cascada.jpg/1920px-Barcelona_Parc_Ciutadella_cascada.jpg"
get montserrat-overview "$T/3/37/Montserrat_Overview_%282025%29.jpg/1920px-Montserrat_Overview_%282025%29.jpg"
get montserrat-abbey "$T/6/6e/Montserrat_Abbey_%26_Basilica_%2839195275235%29.jpg/1920px-Montserrat_Abbey_%26_Basilica_%2839195275235%29.jpg"
get city-view-flowers "$T/0/0c/Barcelona%2C_View_from_Bunkers_del_Carmel.jpg/1920px-Barcelona%2C_View_from_Bunkers_del_Carmel.jpg"
echo "Done: 22 photos saved in assets/source/packages/"
