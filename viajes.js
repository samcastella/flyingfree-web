// FlyingFree · Viajes preparados: rutas de varias ciudades que calculamos al momento (vuelos, también los internos, y luego hoteles)
(function () {
const I = window.FFI18N || { lang: "es", loc: "es-ES" };
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = {
"Viajes preparados": ["Ready-made trips", "Voyages prêts", "Fertige Reisen", "Viagens preparadas"],
"Elige una ruta y cuánto quieres que dure. Calculamos al momento las fechas más baratas, los vuelos (también los internos) y luego eliges los hoteles en cada ciudad.": ["Pick a route and how long you want it to last. We work out the cheapest dates and flights (internal ones too) on the spot, and then you choose hotels in each city.", "Choisissez un itinéraire et sa durée. Nous calculons sur le moment les dates et les vols les moins chers (vols intérieurs compris), puis vous choisissez les hôtels dans chaque ville.", "Wähle eine Route und wie lange sie dauern soll. Wir berechnen sofort die günstigsten Daten und Flüge (auch Inlandsflüge), danach wählst du die Hotels in jeder Stadt.", "Escolha uma rota e quanto tempo quer que dure. Calculamos na hora as datas e os voos mais baratos (também os internos) e depois escolhe os hotéis em cada cidade."],
"Mejor época": ["Best time", "Meilleure période", "Beste Reisezeit", "Melhor época"],
"Personalizar y calcular": ["Customise and calculate", "Personnaliser et calculer", "Anpassen und berechnen", "Personalizar e calcular"],
"Salgo desde": ["Departing from", "Départ de", "Abflug ab", "Parto de"],
"¿Cuándo?": ["When?", "Quand ?", "Wann?", "Quando?"],
"Elige uno o dos meses": ["Choose one or two months", "Choisissez un ou deux mois", "Wähle einen oder zwei Monate", "Escolha um ou dois meses"],
"¿Cuánto quieres que dure?": ["How long?", "Quelle durée ?", "Wie lange?", "Quanto tempo?"],
"{a}–{b} noches": ["{a}–{b} nights", "{a}–{b} nuits", "{a}–{b} Nächte", "{a}–{b} noites"],
"Noches en cada ciudad": ["Nights in each city", "Nuits dans chaque ville", "Nächte pro Stadt", "Noites em cada cidade"],
"Un margen de noches en cada ciudad: así probamos más combinaciones de fechas y encontramos vuelos más baratos. El viaje entero siempre dura lo que has elegido.": ["A range of nights in each city: that way we try more date combinations and find cheaper flights. The whole trip always lasts what you chose.", "Une fourchette de nuits par ville : nous testons ainsi plus de combinaisons de dates et trouvons des vols moins chers. Le voyage dure toujours ce que vous avez choisi.", "Eine Spanne an Nächten pro Stadt: So testen wir mehr Datumskombinationen und finden günstigere Flüge. Die ganze Reise dauert immer so lange wie gewählt.", "Uma margem de noites em cada cidade: assim testamos mais combinações de datas e encontramos voos mais baratos. A viagem inteira dura sempre o que escolheu."],
"de {a} a {b} noches": ["{a} to {b} nights", "de {a} à {b} nuits", "{a} bis {b} Nächte", "de {a} a {b} noites"],
"mínimo": ["min", "min", "min", "mín"],
"máximo": ["max", "max", "max", "máx"],
"Viaje de {a}–{b} noches · cada ciudad dentro de su margen": ["{a}–{b}-night trip · each city within its range", "Voyage de {a}–{b} nuits · chaque ville dans sa fourchette", "{a}–{b} Nächte · jede Stadt in ihrer Spanne", "Viagem de {a}–{b} noites · cada cidade dentro da sua margem"],
"Con estos márgenes no sale un viaje de {a}–{b} noches: sube o baja alguna ciudad.": ["These ranges can’t add up to a {a}–{b}-night trip: raise or lower a city.", "Ces fourchettes ne donnent pas un voyage de {a}–{b} nuits : modifiez une ville.", "Mit diesen Spannen ergibt sich keine Reise von {a}–{b} Nächten: ändere eine Stadt.", "Com estas margens não dá uma viagem de {a}–{b} noites: suba ou baixe alguma cidade."],
"{n} noches": ["{n} nights", "{n} nuits", "{n} Nächte", "{n} noites"],
"1 noche": ["1 night", "1 nuit", "1 Nacht", "1 noite"],
"hasta {n}": ["up to {n}", "jusqu’à {n}", "bis {n}", "até {n}"],
"Total: {a}–{b} noches": ["Total: {a}–{b} nights", "Total : {a}–{b} nuits", "Gesamt: {a}–{b} Nächte", "Total: {a}–{b} noites"],
"Viajeros": ["Travellers", "Voyageurs", "Reisende", "Viajantes"],
"Adultos": ["Adults", "Adultes", "Erwachsene", "Adultos"],
"Niños (2–11)": ["Children (2–11)", "Enfants (2–11)", "Kinder (2–11)", "Crianças (2–11)"],
"Hoteles": ["Hotels", "Hôtels", "Hotels", "Hotéis"],
"Cualquiera": ["Any", "Peu importe", "Egal", "Qualquer"],
"{n}★ o más": ["{n}★ or more", "{n}★ ou plus", "{n}★ oder mehr", "{n}★ ou mais"],
"5★": ["5★", "5★", "5★", "5★"],
"CALCULAR MI VIAJE →": ["CALCULATE MY TRIP →", "CALCULER MON VOYAGE →", "MEINE REISE BERECHNEN →", "CALCULAR A MINHA VIAGEM →"],
"Elige al menos un mes.": ["Choose at least one month.", "Choisissez au moins un mois.", "Wähle mindestens einen Monat.", "Escolha pelo menos um mês."],
"¿De qué ciudad quito la noche?": ["Which city should lose a night?", "À quelle ville retirer une nuit ?", "Welcher Stadt nehme ich die Nacht weg?", "De que cidade tiro a noite?"],
"¿A qué ciudad le doy la noche?": ["Which city gets the night?", "À quelle ville donner la nuit ?", "Welche Stadt bekommt die Nacht?", "A que cidade dou a noite?"],
"Ninguna: alargar el viaje": ["None: make the trip longer", "Aucune : allonger le voyage", "Keine: Reise verlängern", "Nenhuma: alongar a viagem"],
"Ninguna: acortar el viaje": ["None: make the trip shorter", "Aucune : raccourcir le voyage", "Keine: Reise verkürzen", "Nenhuma: encurtar a viagem"],
"Cancelar": ["Cancel", "Annuler", "Abbrechen", "Cancelar"],
"Así de fácil": ["It’s that easy", "C’est aussi simple", "So einfach geht’s", "É assim tão fácil"],
"Eliges la ruta": ["Choose the route", "Choisissez l’itinéraire", "Route wählen", "Escolhe a rota"],
"Un viaje preparado, los meses en que puedes ir y cuántas noches quieres.": ["A ready-made trip, the months you can travel and how many nights you want.", "Un voyage prêt, les mois où vous pouvez partir et le nombre de nuits souhaité.", "Eine fertige Reise, die Monate, in denen du kannst, und wie viele Nächte du willst.", "Uma viagem preparada, os meses em que pode ir e quantas noites quer."],
"Calculamos el viaje": ["We work out the trip", "Nous calculons le voyage", "Wir berechnen die Reise", "Calculamos a viagem"],
"Añades los hoteles": ["Add the hotels", "Ajoutez les hôtels", "Hotels hinzufügen", "Junta os hotéis"],
"Eliges hotel en cada ciudad con el vuelo ya sumado y ves el total del viaje.": ["Pick a hotel in each city with the flight already added and see the trip total.", "Choisissez un hôtel dans chaque ville, vol déjà inclus, et voyez le total du voyage.", "Wähle in jeder Stadt ein Hotel, der Flug ist schon dabei, und sieh die Gesamtsumme.", "Escolhe hotel em cada cidade com o voo já somado e vê o total da viagem."],
"Probamos todas las fechas y el orden de las ciudades, con los vuelos internos incluidos.": ["We try every date and city order, internal flights included.", "Nous testons toutes les dates et l’ordre des villes, vols intérieurs compris.", "Wir testen alle Daten und Reihenfolgen, inklusive Inlandsflügen.", "Testamos todas as datas e a ordem das cidades, com os voos internos incluídos."],
"Cómo funciona": ["How it works", "Comment ça marche", "So funktioniert’s", "Como funciona"],
"1. Eliges ruta, meses y duración.": ["1. Choose route, months and length.", "1. Choisissez itinéraire, mois et durée.", "1. Route, Monate und Dauer wählen.", "1. Escolhe rota, meses e duração."],
"2. Probamos todas las fechas y el orden de las ciudades, con los vuelos internos incluidos.": ["2. We try every date and city order, internal flights included.", "2. Nous testons toutes les dates et l’ordre des villes, vols intérieurs compris.", "2. Wir testen alle Daten und Reihenfolgen, inklusive Inlandsflügen.", "2. Testamos todas as datas e a ordem das cidades, com os voos internos incluídos."],
"3. Eliges los hoteles de cada ciudad con el vuelo ya sumado y te damos el total del viaje.": ["3. Pick hotels in each city with the flight already added and get the trip total.", "3. Choisissez les hôtels avec le vol déjà ajouté et obtenez le total du voyage.", "3. Wähle Hotels in jeder Stadt, der Flug ist schon dabei, und sieh die Gesamtsumme.", "3. Escolhe os hotéis de cada cidade com o voo já somado e damos-lhe o total da viagem."],
"Más info": ["More info", "Plus d’infos", "Mehr Infos", "Mais informações"],
"En qué consiste": ["What it’s about", "En quoi ça consiste", "Worum es geht", "Em que consiste"],
"Qué verás": ["What you’ll see", "Ce que vous verrez", "Was du siehst", "O que vai ver"],
"Qué te proponemos": ["What we suggest", "Ce que nous proposons", "Was wir vorschlagen", "O que propomos"],
"Noches recomendadas": ["Recommended nights", "Nuits recommandées", "Empfohlene Nächte", "Noites recomendadas"],
"Consejos para buscar": ["Search tips", "Conseils pour chercher", "Tipps für die Suche", "Dicas para pesquisar"],
"Ciudades": ["Cities", "Villes", "Städte", "Cidades"],
"Duración": ["Length", "Durée", "Dauer", "Duração"],
"Todos los viajes": ["All trips", "Tous les voyages", "Alle Reisen", "Todas as viagens"],
"Ciudad o aeropuerto": ["City or airport", "Ville ou aéroport", "Stadt oder Flughafen", "Cidade ou aeroporto"],
"No encontramos esa ciudad. Prueba con el código del aeropuerto (p. ej. LIS).": ["We can’t find that city. Try the airport code (e.g. LIS).", "Ville introuvable. Essayez le code de l’aéroport (p. ex. LIS).", "Stadt nicht gefunden. Versuch es mit dem Flughafencode (z. B. LIS).", "Não encontramos essa cidade. Experimente o código do aeroporto (p. ex. LIS)."],
"Este viaje no existe.": ["This trip doesn’t exist.", "Ce voyage n’existe pas.", "Diese Reise gibt es nicht.", "Esta viagem não existe."],
"Cuenta {n} búsquedas por mes: solo las ciudades a las que llegas en avión. Las que se enlazan en barco, tren o bus no cuentan.": ["Counts as {n} searches per month: only the cities you fly into. Those reached by boat, train or bus don't count.", "Compte pour {n} recherches par mois : seulement les villes où vous arrivez en avion. Celles reliées en bateau, train ou bus ne comptent pas.", "Zählt als {n} Suchen pro Monat: nur die Städte, in die du fliegst. Per Boot, Zug oder Bus erreichte zählen nicht.", "Conta como {n} pesquisas por mês: só as cidades a que chega de avião. As ligadas de barco, comboio ou autocarro não contam."],
"Cuenta {n} búsquedas por mes: una por cada ciudad a la que llegas en avión.": ["Counts as {n} searches per month: one for each city you fly into.", "Compte pour {n} recherches par mois : une par ville où vous arrivez en avion.", "Zählt als {n} Suchen pro Monat: eine für jede Stadt, in die du fliegst.", "Conta como {n} pesquisas por mês: uma por cada cidade a que chega de avião."],
};
const col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const costTxt = (r) => { const n = Math.max(2, r.cities.filter((ci) => !ci.nf && !ci.via).length), skip = r.cities.some((ci) => ci.nf || ci.via); return T(skip ? "Cuenta {n} búsquedas por mes: solo las ciudades a las que llegas en avión. Las que se enlazan en barco, tren o bus no cuentan." : "Cuenta {n} búsquedas por mes: una por cada ciudad a la que llegas en avión.", { n }); };
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");

// Rutas. code: el de la ciudad en el buscador de vuelos; lo–hi: noches propuestas (para la duración «def»).
// via: cómo se llega desde la ciudad anterior de su bloque («barco», «tren»): esos tramos no se buscan en avión.
// nf: sin aeropuerto (solo se llega por tierra o mar). El orden del viaje lo decide el buscador (el más barato).
const IMG = (f) => `https://egeltlddxzzoldhhckho.supabase.co/storage/v1/object/public/web/viajes/${f}.jpg`;
const ROUTES = [
  { id: "tailandia", img: IMG("tailandia"),
    title: ["Tailandia: templos, norte y playas", "Thailand: temples, the north and beaches", "Thaïlande : temples, nord et plages", "Thailand: Tempel, Norden und Strände", "Tailândia: templos, norte e praias"],
    desc: ["Bangkok, Chiang Mai entre montañas y el mar de Andamán: Phuket, Phi Phi y Krabi enlazados en barco.", "Bangkok, Chiang Mai in the mountains and the Andaman Sea: Phuket, Phi Phi and Krabi linked by boat.", "Bangkok, Chiang Mai dans les montagnes et la mer d’Andaman : Phuket, Phi Phi et Krabi reliés en bateau.", "Bangkok, Chiang Mai in den Bergen und die Andamanensee: Phuket, Phi Phi und Krabi per Boot verbunden.", "Banguecoque, Chiang Mai entre montanhas e o mar de Andamão: Phuket, Phi Phi e Krabi ligados de barco."],
    best: ["noviembre a abril", "November to April", "novembre à avril", "November bis April", "novembro a abril"],
    cities: [{ n: "Bangkok", code: "BKK", lo: 3, hi: 4 }, { n: "Chiang Mai", code: "CNX", lo: 3, hi: 4 }, { n: "Phuket", code: "HKT", lo: 2, hi: 3 }, { n: "Phi Phi", code: "PHIPHI", lo: 1, hi: 2, via: "barco", nf: true }, { n: "Krabi", code: "KBV", lo: 2, hi: 3, via: "barco" }],
    durations: [[10, 12], [12, 15], [15, 18]], def: 1 },
  { id: "srilanka", img: IMG("srilanka"),
    title: ["Sri Lanka y Maldivas", "Sri Lanka and the Maldives", "Sri Lanka et Maldives", "Sri Lanka und Malediven", "Sri Lanka e Maldivas"],
    desc: ["Sigiriya, Dambulla, Kandy, las plantaciones de té y Galle, y final de playa en Maldivas.", "Sigiriya, Dambulla, Kandy, the tea country and Galle, ending on a Maldives beach.", "Sigiriya, Dambulla, Kandy, les plantations de thé et Galle, puis plage aux Maldives.", "Sigiriya, Dambulla, Kandy, Teeplantagen und Galle, danach Strand auf den Malediven.", "Sigiriya, Dambulla, Kandy, plantações de chá e Galle, e final de praia nas Maldivas."],
    best: ["diciembre a abril", "December to April", "décembre à avril", "Dezember bis April", "dezembro a abril"],
    cities: [{ n: "Sri Lanka (circuito)", code: "CMB", lo: 7, hi: 8 }, { n: "Maldivas", code: "MLE", lo: 3, hi: 5 }],
    durations: [[9, 11], [10, 13], [13, 15]], def: 1 },
  { id: "japon", img: IMG("japon"),
    title: ["Japón clásico", "Classic Japan", "Japon classique", "Klassisches Japan", "Japão clássico"],
    desc: ["Tokio y Kioto-Osaka unidos en tren bala, con Hakone, Nara e Hiroshima en el día.", "Tokyo and Kyoto-Osaka linked by bullet train, with Hakone, Nara and Hiroshima as day trips.", "Tokyo et Kyoto-Osaka reliés en shinkansen, avec Hakone, Nara et Hiroshima à la journée.", "Tokio und Kyoto-Osaka per Shinkansen, mit Tagesausflügen nach Hakone, Nara und Hiroshima.", "Tóquio e Quioto-Osaca ligados de comboio-bala, com Hakone, Nara e Hiroxima de visita."],
    best: ["marzo a mayo y octubre a noviembre", "March to May and October to November", "mars à mai et octobre à novembre", "März bis Mai und Oktober bis November", "março a maio e outubro a novembro"],
    cities: [{ n: "Tokio", code: "HND", lo: 5, hi: 6 }, { n: "Kioto-Osaka", code: "KIX", lo: 6, hi: 7, via: "tren" }],
    durations: [[9, 11], [12, 14], [15, 17]], def: 1 },
  { id: "vietnam", img: IMG("vietnam"),
    title: ["Vietnam de norte a sur", "Vietnam from north to south", "Le Vietnam du nord au sud", "Vietnam von Nord nach Süd", "Vietname de norte a sul"],
    desc: ["Hanói con la bahía de Halong y Ninh Binh, Hoi An y Hue desde Da Nang, y Saigón con el delta del Mekong.", "Hanoi with Ha Long Bay and Ninh Binh, Hoi An and Hue from Da Nang, and Saigon with the Mekong Delta.", "Hanoï avec la baie d’Halong et Ninh Binh, Hoi An et Hué depuis Da Nang, et Saïgon avec le delta du Mékong.", "Hanoi mit Halong-Bucht und Ninh Binh, Hoi An und Hue ab Da Nang, Saigon mit dem Mekong-Delta.", "Hanói com a baía de Halong e Ninh Binh, Hoi An e Hué a partir de Da Nang, e Saigão com o delta do Mekong."],
    best: ["febrero a abril", "February to April", "février à avril", "Februar bis April", "fevereiro a abril"],
    cities: [{ n: "Hanói", code: "HAN", lo: 4, hi: 5 }, { n: "Hoi An (Da Nang)", code: "DAD", lo: 3, hi: 5 }, { n: "Ho Chi Minh", code: "SGN", lo: 3, hi: 4 }],
    durations: [[10, 12], [12, 14], [15, 17]], def: 1 },
  { id: "indonesia", img: IMG("indonesia"),
    title: ["Indonesia: Java, Bali y Gili", "Indonesia: Java, Bali and the Gilis", "Indonésie : Java, Bali et Gili", "Indonesien: Java, Bali und Gili", "Indonésia: Java, Bali e Gili"],
    desc: ["Los templos de Borobudur y Prambanan, Ubud y Nusa Penida, y playa en Lombok y las islas Gili.", "Borobudur and Prambanan temples, Ubud and Nusa Penida, and beach time in Lombok and the Gili Islands.", "Les temples de Borobudur et Prambanan, Ubud et Nusa Penida, puis plage à Lombok et aux îles Gili.", "Die Tempel Borobudur und Prambanan, Ubud und Nusa Penida, dann Strand auf Lombok und den Gili-Inseln.", "Os templos de Borobudur e Prambanan, Ubud e Nusa Penida, e praia em Lombok e nas ilhas Gili."],
    best: ["abril a octubre", "April to October", "avril à octobre", "April bis Oktober", "abril a outubro"],
    cities: [{ n: "Yogyakarta", code: "YIA", lo: 2, hi: 3 }, { n: "Bali", code: "DPS", lo: 6, hi: 8 }, { n: "Lombok y Gili", code: "LOP", lo: 3, hi: 4, via: "barco" }],
    durations: [[10, 12], [12, 15], [15, 18]], def: 1 },
  { id: "bali", img: IMG("indonesia"),
    title: ["Bali y Gili", "Bali and the Gilis", "Bali et les îles Gili", "Bali und die Gili-Inseln", "Bali e Gili"],
    desc: ["Arrozales y templos en Ubud, playa en el sur de Bali y las islas Gili y Lombok en barco.", "Rice terraces and temples in Ubud, beaches in southern Bali, and the Gili Islands and Lombok by boat.", "Rizières et temples à Ubud, plages du sud de Bali, puis les îles Gili et Lombok en bateau.", "Reisterrassen und Tempel in Ubud, Strände im Süden Balis und die Gili-Inseln und Lombok per Boot.", "Arrozais e templos em Ubud, praia no sul de Bali e as ilhas Gili e Lombok de barco."],
    best: ["abril a octubre", "April to October", "avril à octobre", "April bis Oktober", "abril a outubro"],
    cities: [{ n: "Bali", code: "DPS", lo: 5, hi: 7 }, { n: "Lombok y Gili", code: "LOP", lo: 3, hi: 4, via: "barco" }],
    durations: [[8, 10], [10, 12], [12, 14]], def: 1 },
  { id: "china", img: IMG("china"),
    title: ["China: Pekín, Xi’an, Guilin y Shanghái", "China: Beijing, Xi’an, Guilin and Shanghai", "Chine : Pékin, Xi’an, Guilin et Shanghai", "China: Peking, Xi’an, Guilin und Shanghai", "China: Pequim, Xi’an, Guilin e Xangai"],
    desc: ["La Gran Muralla y la Ciudad Prohibida, los guerreros de terracota de Xi’an (en tren bala desde Pekín), los paisajes de río y montañas de Yangshuo y el skyline de Shanghái.", "The Great Wall and the Forbidden City, Xi’an’s Terracotta Army (by bullet train from Beijing), the river and karst scenery of Yangshuo and Shanghai’s skyline.", "La Grande Muraille et la Cité interdite, l’armée de terre cuite de Xi’an (en train à grande vitesse depuis Pékin), les paysages de rivière et de pitons de Yangshuo et la skyline de Shanghai.", "Die Große Mauer und die Verbotene Stadt, die Terrakotta-Armee in Xi’an (mit dem Schnellzug ab Peking), die Fluss- und Karstlandschaft von Yangshuo und die Skyline von Shanghai.", "A Grande Muralha e a Cidade Proibida, os guerreiros de terracota de Xi’an (de comboio de alta velocidade a partir de Pequim), as paisagens de rio e montanhas de Yangshuo e o skyline de Xangai."],
    best: ["abril-mayo y septiembre-octubre", "April–May and September–October", "avril-mai et septembre-octobre", "April–Mai und September–Oktober", "abril-maio e setembro-outubro"],
    cities: [{ n: "Pekín", code: "PEK", lo: 4, hi: 5 }, { n: "Xi’an", code: "XIY", lo: 2, hi: 3, via: "tren" }, { n: "Guilin y Yangshuo", code: "KWL", lo: 2, hi: 3 }, { n: "Shanghái", code: "PVG", lo: 3, hi: 4 }],
    durations: [[10, 12], [12, 15], [15, 18]], def: 1 },
  { id: "kenia", img: IMG("kenia"),
    title: ["Kenia y Zanzíbar", "Kenya and Zanzibar", "Kenya et Zanzibar", "Kenia und Sansibar", "Quénia e Zanzibar"],
    desc: ["Safari en Masái Mara y el lago Nakuru desde Nairobi, y playa en Zanzíbar.", "Safari in the Maasai Mara and Lake Nakuru from Nairobi, then beach time in Zanzibar.", "Safari au Masai Mara et au lac Nakuru depuis Nairobi, puis plage à Zanzibar.", "Safari in der Masai Mara und am Nakurusee ab Nairobi, danach Strand auf Sansibar.", "Safari no Masai Mara e no lago Nakuru a partir de Nairobi, e praia em Zanzibar."],
    best: ["julio a octubre y enero a febrero", "July to October and January to February", "juillet à octobre et janvier à février", "Juli bis Oktober und Januar bis Februar", "julho a outubro e janeiro a fevereiro"],
    cities: [{ n: "Nairobi (safari)", code: "NBO", lo: 4, hi: 5 }, { n: "Zanzíbar", code: "ZNZ", lo: 4, hi: 6 }],
    durations: [[7, 9], [9, 11], [12, 14]], def: 1 },
  { id: "oeste", img: IMG("oeste"),
    title: ["Costa Oeste de EE. UU.", "US West Coast", "Côte Ouest des États-Unis", "US-Westküste", "Costa Oeste dos EUA"],
    desc: ["Los Ángeles, Las Vegas con el Gran Cañón y San Francisco con Yosemite.", "Los Angeles, Las Vegas with the Grand Canyon and San Francisco with Yosemite.", "Los Angeles, Las Vegas avec le Grand Canyon et San Francisco avec Yosemite.", "Los Angeles, Las Vegas mit dem Grand Canyon und San Francisco mit Yosemite.", "Los Angeles, Las Vegas com o Grand Canyon e São Francisco com Yosemite."],
    best: ["abril a junio y septiembre a octubre", "April to June and September to October", "avril à juin et septembre à octobre", "April bis Juni und September bis Oktober", "abril a junho e setembro a outubro"],
    cities: [{ n: "Los Ángeles", code: "LAX", lo: 3, hi: 4 }, { n: "Las Vegas", code: "LAS", lo: 3, hi: 4 }, { n: "San Francisco", code: "SFO", lo: 3, hi: 4 }],
    durations: [[8, 10], [10, 13], [13, 15]], def: 1 },
  { id: "costaacosta", img: IMG("costaacosta"),
    title: ["EE. UU. de costa a costa", "The USA coast to coast", "Les États-Unis d’une côte à l’autre", "USA von Küste zu Küste", "EUA de costa a costa"],
    desc: ["Nueva York, Las Vegas, Los Ángeles y San Francisco: lo más visto de los dos lados en un solo viaje.", "New York, Las Vegas, Los Angeles and San Francisco: the highlights of both coasts in one trip.", "New York, Las Vegas, Los Angeles et San Francisco : le meilleur des deux côtes en un voyage.", "New York, Las Vegas, Los Angeles und San Francisco: das Beste beider Küsten in einer Reise.", "Nova Iorque, Las Vegas, Los Angeles e São Francisco: o melhor das duas costas numa só viagem."],
    best: ["abril a junio y septiembre a octubre", "April to June and September to October", "avril à juin et septembre à octobre", "April bis Juni und September bis Oktober", "abril a junho e setembro a outubro"],
    cities: [{ n: "Nueva York", code: "NYC", lo: 4, hi: 5 }, { n: "Las Vegas", code: "LAS", lo: 2, hi: 3 }, { n: "Los Ángeles", code: "LAX", lo: 3, hi: 4 }, { n: "San Francisco", code: "SFO", lo: 2, hi: 3 }],
    durations: [[10, 12], [12, 15], [15, 18]], def: 1 },
  { id: "mexico", img: IMG("mexico"),
    title: ["México: capital y Caribe", "Mexico: the capital and the Caribbean", "Mexique : la capitale et les Caraïbes", "Mexiko: Hauptstadt und Karibik", "México: capital e Caraíbas"],
    desc: ["Ciudad de México con Teotihuacán, y la Riviera Maya con Tulum y Chichén Itzá.", "Mexico City with Teotihuacan, then the Riviera Maya with Tulum and Chichén Itzá.", "Mexico avec Teotihuacan, puis la Riviera Maya avec Tulum et Chichén Itzá.", "Mexiko-Stadt mit Teotihuacán, dann die Riviera Maya mit Tulum und Chichén Itzá.", "Cidade do México com Teotihuacan, e a Riviera Maya com Tulum e Chichén Itzá."],
    best: ["diciembre a abril", "December to April", "décembre à avril", "Dezember bis April", "dezembro a abril"],
    cities: [{ n: "Ciudad de México", code: "MEX", lo: 4, hi: 5 }, { n: "Cancún y Riviera Maya", code: "CUN", lo: 6, hi: 8 }],
    durations: [[8, 10], [10, 13], [13, 15]], def: 1 },
  { id: "peru", img: IMG("peru"),
    title: ["Perú: Lima, Cusco y Titicaca", "Peru: Lima, Cusco and Titicaca", "Pérou : Lima, Cusco et Titicaca", "Peru: Lima, Cusco und Titicaca", "Peru: Lima, Cusco e Titicaca"],
    desc: ["La cocina de Lima, el Valle Sagrado y Machu Picchu desde Cusco, y el lago Titicaca desde Puno (Cusco–Puno en tren o bus).", "Lima’s food, the Sacred Valley and Machu Picchu from Cusco, and Lake Titicaca from Puno (Cusco–Puno by train or bus).", "La cuisine de Lima, la Vallée sacrée et le Machu Picchu depuis Cusco, et le lac Titicaca depuis Puno (Cusco–Puno en train ou bus).", "Limas Küche, das Heilige Tal und Machu Picchu ab Cusco, und der Titicacasee ab Puno (Cusco–Puno mit Zug oder Bus).", "A cozinha de Lima, o Vale Sagrado e Machu Picchu a partir de Cusco, e o lago Titicaca a partir de Puno (Cusco–Puno de comboio ou autocarro)."],
    best: ["mayo a septiembre", "May to September", "mai à septembre", "Mai bis September", "maio a setembro"],
    cities: [{ n: "Lima", code: "LIM", lo: 2, hi: 3 }, { n: "Cusco", code: "CUZ", lo: 5, hi: 6 }, { n: "Puno (Titicaca)", code: "JUL", lo: 2, hi: 3, via: "tren o bus" }],
    durations: [[8, 10], [10, 12], [13, 15]], def: 1 },
];
let ORIGINS = [["MAD", "Madrid"], ["BCN", "Barcelona"], ["VLC", "Valencia"], ["AGP", "Málaga"], ["SVQ", "Sevilla"], ["BIO", "Bilbao"], ["PMI", "Palma"], ["ALC", "Alicante"]];
const tx = (a) => a[col + 1] ?? a[0];
const MONTHS_FMT = new Intl.DateTimeFormat(I.loc || "es-ES", { month: "short", year: "2-digit" });

/** Noches de cada ciudad como un margen (p. ej. 3–5): así el buscador puede mover las fechas para encontrar vuelos más baratos.
 *  Para otra duración se escalan los márgenes propuestos. El viaje entero sigue dentro de la duración elegida. */
function split(r, min, max) {
  const [m0, M0] = r.durations[r.def];
  return r.cities.map((c) => {
    const lo = Math.max(1, Math.round(c.lo * min / m0)), hi = Math.max(lo + 1, Math.round(c.hi * max / M0));
    return { lo, hi };
  });
}
const sumLo = (n) => n.reduce((a, x) => a + x.lo, 0), sumHi = (n) => n.reduce((a, x) => a + x.hi, 0);

// ---------- Página ----------
const css = document.createElement("style");
css.textContent = `.rgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:18px}
.route{background:#fff;border-radius:26px;overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line)}
.route .rh{position:relative;aspect-ratio:16/9;background:#E6E1FF;display:flex;flex-direction:column;justify-content:flex-end;padding:18px 20px;color:#fff;overflow:hidden}
.route .rh img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.route .rh::after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,rgb(11 20 64 / .78))}
.route .rh h3{position:relative;z-index:1;font-size:22px;color:#fff;text-shadow:0 2px 12px rgb(0 0 0 / .35)}
.route .chips small{color:var(--muted);font-weight:600}
.vd .vimg{display:block;width:calc(100% + 44px);margin:-22px -22px 0;aspect-ratio:16/7;object-fit:cover}
.route .rb{padding:18px 22px 22px;display:flex;flex-direction:column;gap:12px;flex:1}
.route .chips{display:flex;flex-wrap:wrap;gap:6px}.route .chips span{font-size:13px;font-weight:700;padding:5px 11px;border-radius:999px;background:#F1EFFF}
.route .cta{margin-top:auto;justify-content:center}
#vDlg{border:0;padding:0;border-radius:28px;width:min(720px,96vw);max-height:94vh;max-height:92dvh;background:#fff;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}#vDlg::backdrop{background:rgb(11 20 64 / .5)}
.vd{padding:22px 22px calc(36px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:18px}
@media(max-width:640px){#vDlg{width:100%;max-width:100%;height:100vh;height:100dvh;max-height:100vh;max-height:100dvh;margin:0;border-radius:0}#vDlg .vd{padding:18px 18px calc(64px + env(safe-area-inset-bottom))}#vDlg .vd .vimg{width:calc(100% + 36px);margin:-18px -18px 0}}
.vd h2{font-size:26px}.vd h4{margin:0 0 8px;font-size:15px;color:var(--muted)}
.opts{display:flex;flex-wrap:wrap;gap:8px}.opts button{border:1.5px solid var(--line);background:#fff;border-radius:999px;padding:10px 16px;font-weight:700;min-height:44px}
.opts button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
.opts select{border:1.5px solid var(--line);border-radius:999px;padding:10px 14px;font-weight:700;background:#fff;min-height:44px}
.nrow{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:#F8F7FF}
.nrow{flex-wrap:wrap}.nrow b{flex:1 1 140px;font-size:17px}.nrow small{color:var(--muted);font-weight:600;font-size:13px}
.step{display:flex;align-items:center;gap:8px}.step button{width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line);background:#fff;font-size:20px;font-weight:700}
.step output{min-width:28px;text-align:center;font-weight:800;font-size:18px}
.ask{padding:14px;border-radius:18px;background:#FFF7ED;border:1px solid #f6d9b8;display:flex;flex-direction:column;gap:10px}
.howh{display:flex;flex-direction:column;gap:8px;margin-bottom:20px}.howh .kick{font-size:15px;font-weight:700;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;align-self:flex-start}.howh h2{font-size:clamp(28px,4vw,38px)}
.how{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;counter-reset:hw}
.hw{position:relative;background:#fff;border-radius:26px;padding:26px 24px 28px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--line);overflow:hidden}
.hw::before{content:"";position:absolute;inset:0 0 auto;height:5px;background:var(--grad)}
.hw .hn{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}
.hw .hn span{display:grid;place-items:center;width:46px;height:46px;border-radius:15px;background:var(--grad);color:#fff;font-weight:800;font-size:20px;box-shadow:0 8px 20px rgb(212 91 240 / .25)}
.hw .hn svg{width:40px;height:40px;padding:9px;border-radius:13px;background:#F1EFFF;box-sizing:border-box}
.hw h3{font-size:21px}.hw p{margin:0;color:var(--muted);font-size:15.5px;line-height:1.55}
.oq-l{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:40;background:#fff;border-radius:18px;box-shadow:0 18px 50px rgb(59 45 143 / .18);padding:6px;display:flex;flex-direction:column;max-height:300px;overflow:auto}
.oq-l[hidden]{display:none}.oq-l button{border:0;background:transparent;text-align:left;padding:10px 14px;border-radius:12px;display:flex;justify-content:space-between;gap:12px;font-size:15px;color:#0B1440;cursor:pointer}.oq-l button:hover{background:#F1EFFF}.oq-l small{color:var(--muted)}
.vback{display:inline-block;margin-bottom:18px;text-decoration:none;font-weight:700;color:var(--ink)}
.vhero{position:relative;border-radius:30px;overflow:hidden;aspect-ratio:21/8;min-height:260px;display:flex;align-items:flex-end;color:#fff}
.vhero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.vhero::after{content:"";position:absolute;inset:30% 0 0;background:linear-gradient(transparent,rgb(11 20 64 / .8))}
.vhero>div{position:relative;z-index:1;padding:28px 32px;max-width:760px}.vhero h1{color:#fff;font-size:clamp(30px,4.5vw,48px);margin:0 0 8px}.vhero p{margin:0;font-size:17px;line-height:1.55}
.vfacts{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0 8px}.vfacts span{background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 16px;display:flex;flex-direction:column;gap:2px;font-size:15px}.vfacts b{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.vcols{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:28px;margin-top:22px;align-items:start}
@media(max-width:900px){.vcols{grid-template-columns:1fr}}
.vmain section{background:#fff;border:1px solid var(--line);border-radius:26px;padding:24px 26px;margin-bottom:18px}.vmain h2,.vside h2{font-size:22px;margin:0 0 10px}.vmain p{margin:0;line-height:1.65;font-size:16px}
.vsee{padding:12px 0;border-top:1px solid var(--line)}.vsee:first-of-type{border-top:0;padding-top:0}.vsee h3{font-size:17px;margin:0 0 4px}
.vtips{margin:0;padding-left:20px;display:grid;gap:8px;line-height:1.55}
.vside{position:sticky;top:20px;background:#fff;border:1px solid var(--line);border-radius:26px;padding:24px;display:flex;flex-direction:column;gap:10px}
.vside .nrow{display:flex;justify-content:space-between;gap:10px;align-items:center}.vside .nrow b{font-size:16px;flex:1}.vside .nrow span{white-space:nowrap;font-weight:700;font-size:14px}`;
document.head.appendChild(css);
// Textos de la página
if (col >= 0) { const w = document.createTreeWalker($("#vPage"), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.nodeValue.trim(); if (L[t]) n.nodeValue = n.nodeValue.replace(t, T(t)); } }
const VIA = { barco: ["en barco", "by boat", "en bateau", "per Boot", "de barco"], tren: ["en tren", "by train", "en train", "per Zug", "de comboio"], "tren o bus": ["en tren o bus", "by train or bus", "en train ou bus", "per Zug oder Bus", "de comboio ou autocarro"] };
const cityTag = (c) => `${esc(c.n)}${c.via ? ` <small>· ${esc(tx(VIA[c.via]))}</small>` : ""}`;
if ($("#routes")) $("#routes").innerHTML = ROUTES.map((r) => `<article class="route"><div class="rh"><img src="${r.img}" alt="" loading="lazy"><h3>${esc(tx(r.title))}</h3></div>
<div class="rb"><div class="chips">${r.cities.map((c) => `<span>${cityTag(c)}</span>`).join("")}</div><p class="muted" style="margin:0">${esc(tx(r.desc))}</p>
<span style="font-size:14px"><b>${esc(T("Mejor época"))}:</b> ${esc(tx(r.best))}</span>
<a class="cta" href="viaje.html?r=${r.id}" style="text-decoration:none">${esc(T("Más info"))} →</a></div></article>`).join("");

// ---------- «Salgo desde»: cualquier ciudad o aeropuerto (todos los que tienen vuelos regulares) ----------
const norm = (x) => String(x || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
let APT = null;
const DEMOV = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
let remQ = "", remT = 0;
function loadAirports(cb) {
  if (!DEMOV) {
    // Web publicada: ciudades con aeropuerto desde el servidor
    const inp = document.getElementById("vOrig"), q = (inp?.value || "").trim();
    if (q.length < 2 || q === remQ) return cb();
    clearTimeout(remT);
    remT = setTimeout(async () => {
      remQ = q;
      try {
        const r = await fetch("https://egeltlddxzzoldhhckho.supabase.co/functions/v1/activities", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "airports", q, lang: I.lang }) });
        APT = ((await r.json()).airports || []).map((a) => ({ code: a.code, city: a.name, country: a.parent || "", all: true }));
      } catch { APT = []; }
      cb();
    }, 250);
    return;
  }
  if (APT) return cb();
  if (window.FF_AIRPORTS && window.FF_AIRPORTS.length >= 2) {
    let dn = null; try { dn = new Intl.DisplayNames([I.lang], { type: "region" }); } catch {}
    APT = window.FF_AIRPORTS.join("\n").split("\n").map((l) => { const [code, city, cc] = l.split("|"); let country = cc; try { country = dn?.of(cc) || cc; } catch {} return { code, city, country }; });
    return cb();
  }
  (loadAirports.q = loadAirports.q || []).push(cb);
  if (loadAirports.busy) return; loadAirports.busy = true;
  let left = 2;
  for (const f of ["airports-1.js", "airports-2.js"]) { const x = document.createElement("script"); x.src = f; x.onload = () => { if (--left === 0) { loadAirports.busy = false; const q = loadAirports.q; loadAirports.q = []; loadAirports(() => q.forEach((f) => f())); } }; document.head.appendChild(x); }
}
const originLabel = (c) => { const o = ORIGINS.find(([k]) => k === c.origin); return o ? `${o[1]} (${c.origin})` : `${c.originName || c.origin} (${c.origin})`; };
function originBox(inp, c) {
  const list = inp.nextElementSibling;
  let items = [];
  const pick = (it) => { c.origin = it.code; c.originName = it.name; inp.value = `${it.name} (${it.code})`; list.hidden = true; try { localStorage.setItem("ff.tripOrigin", JSON.stringify({ code: it.code, name: it.name })); } catch {} };
  const paint = () => {
    const q = norm(inp.value.trim()); if (q.length < 2) { list.hidden = true; return; }
    const own = ORIGINS.filter(([k, n]) => norm(n).includes(q) || k.toLowerCase() === q).map(([code, name]) => ({ code, name, sub: code }));
    const seen = new Set(own.map((x) => x.code));
    const more = (APT || []).filter((a) => !seen.has(a.code) && (a.all || norm(a.city).startsWith(q) || a.code.toLowerCase() === q || (q.length > 3 && norm(a.city).includes(q)))).slice(0, 8).map((a) => ({ code: a.code, name: a.city, sub: `${a.code} · ${a.country}` }));
    items = [...own, ...more].slice(0, 8);
    list.innerHTML = items.length ? items.map((it, i) => `<button type="button" data-i="${i}"><b>${esc(it.name)}</b><small>${esc(it.sub)}</small></button>`).join("") : `<p style="margin:8px 12px;color:var(--muted);font-size:14px">${esc(T("No encontramos esa ciudad. Prueba con el código del aeropuerto (p. ej. LIS)."))}</p>`;
    list.hidden = false;
  };
  inp.addEventListener("focus", () => { inp.select(); loadAirports(() => {}); });
  inp.addEventListener("input", () => { paint(); loadAirports(paint); });
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (items[0]) pick(items[0]); } else if (e.key === "Escape") list.hidden = true; });
  inp.addEventListener("blur", () => setTimeout(() => { list.hidden = true; inp.value = originLabel(c); }, 150));
  list.addEventListener("mousedown", (e) => { e.preventDefault(); const b = e.target.closest("button"); if (b) pick(items[+b.dataset.i]); });
}

// ---------- Página «Más info» (viaje.html?r=…) ----------
function info() {
  const box = $("#vInfo"); if (!box) return;
  const id = new URLSearchParams(location.search).get("r"), r = ROUTES.find((x) => x.id === id);
  if (!r) { box.innerHTML = `<p>${esc(T("Este viaje no existe."))} <a href="viajes.html">${esc(T("Todos los viajes"))}</a></p>`; return; }
  const all = window.FF_TRIP_INFO || {}, d = all[id]?.[I.lang === "es" ? "es" : "en"] || all[id]?.es || {};
  document.title = `${tx(r.title)} · FlyingFree`;
  const [mn, mx] = r.durations[r.def];
  box.innerHTML = `<a href="viajes.html" class="vback">← ${esc(T("Todos los viajes"))}</a>
<div class="vhero"><img src="${r.img}" alt=""><div><h1>${esc(tx(r.title))}</h1><p>${esc(tx(r.desc))}</p></div></div>
<div class="vfacts"><span><b>${esc(T("Mejor época"))}</b>${esc(tx(r.best))}</span><span><b>${esc(T("Duración"))}</b>${esc(T("{a}–{b} noches", { a: mn, b: mx }))}</span><span><b>${esc(T("Ciudades"))}</b>${r.cities.map((c) => esc(c.n)).join(" · ")}</span></div>
<div class="vcols"><div class="vmain">
${d.intro ? `<section><h2>${esc(T("En qué consiste"))}</h2><p>${esc(d.intro)}</p></section>` : ""}
${d.see ? `<section><h2>${esc(T("Qué verás"))}</h2>${d.see.map(([h, t]) => `<div class="vsee"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("")}</section>` : ""}
${d.plan ? `<section><h2>${esc(T("Qué te proponemos"))}</h2><p>${esc(d.plan)}</p></section>` : ""}
${d.tips ? `<section><h2>${esc(T("Consejos para buscar"))}</h2><ul class="vtips">${d.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>` : ""}
</div><aside class="vside"><h2>${esc(T("Noches recomendadas"))}</h2>
${r.cities.map((c) => `<div class="nrow"><b>${cityTag(c)}</b><span>${esc(T("de {a} a {b} noches", { a: c.lo, b: c.hi }))}</span></div>`).join("")}
<p class="muted" style="font-size:14px;margin:4px 0 0">${esc(T("Un margen de noches en cada ciudad: así probamos más combinaciones de fechas y encontramos vuelos más baratos. El viaje entero siempre dura lo que has elegido."))}</p>
<button type="button" class="cta" id="vCalc" style="justify-content:center;min-height:56px;font-size:17px">${esc(T("Personalizar y calcular"))} →</button>
<span class="muted" style="font-size:13px;text-align:center">${esc(costTxt(r))}</span></aside></div>`;
  $("#vCalc").onclick = () => open(r);
}

info();
let cur = null;
function open(r) {
  const last = (() => { try { return JSON.parse(localStorage.getItem("ff.lastForm") || "null"); } catch { return null; } })();
  const [mn, mx] = r.durations[r.def];
  let saved = null; try { saved = JSON.parse(localStorage.getItem("ff.tripOrigin") || "null"); } catch {}
  cur = { r, dur: r.def, min: mn, max: mx, nights: split(r, mn, mx), months: new Set(), origin: saved?.code || (ORIGINS.some(([c]) => c === last?.origin) ? last.origin : "MAD"), originName: saved?.name || "", adults: 2, children: 0, stars: "", msg: "" };
  let dlg = $("#vDlg");
  if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "vDlg"; document.body.appendChild(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); dlg.addEventListener("close", () => { document.documentElement.style.overflow = ""; }); }
  draw(); dlg.showModal(); dlg.scrollTop = 0; document.documentElement.style.overflow = "hidden";
}
function next12() { const d = new Date(), out = []; for (let k = 1; k <= 12; k++) { const x = new Date(d.getFullYear(), d.getMonth() + k, 1); out.push([`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}`, MONTHS_FMT.format(x)]); } return out; }
function draw() {
  const c = cur, r = c.r, dlg = $("#vDlg");
  const fits = sumLo(c.nights) <= c.max && sumHi(c.nights) >= c.min;
  const keep = dlg.scrollTop; // al repintar, el diálogo se queda donde estaba (no salta arriba)
  dlg.innerHTML = `<div class="vd">
<img class="vimg" src="${r.img}" alt="">
<div style="display:flex;align-items:flex-start;gap:12px"><div style="flex:1"><h2>${esc(tx(r.title))}</h2><span class="muted" style="font-size:14px">${esc(T("Mejor época"))}: ${esc(tx(r.best))}</span></div>
<button type="button" class="x" id="vX" aria-label="Cerrar" style="width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:22px">×</button></div>
<div><h4>${esc(T("Salgo desde"))}</h4><div class="oq" style="position:relative;max-width:420px"><input id="vOrig" type="search" autocomplete="off" placeholder="${esc(T("Ciudad o aeropuerto"))}" value="${esc(originLabel(c))}" style="width:100%;border:1.5px solid var(--line);border-radius:999px;padding:12px 18px;font:inherit;font-weight:700;min-height:48px;box-sizing:border-box"><div class="oq-l" hidden></div></div></div>
<div><h4>${esc(T("¿Cuándo?"))} <span style="font-weight:600">· ${esc(T("Elige uno o dos meses"))}</span></h4><div class="opts">${next12().map(([k, l]) => `<button type="button" data-m="${k}" aria-pressed="${c.months.has(k)}">${esc(l)}</button>`).join("")}</div></div>
<div><h4>${esc(T("¿Cuánto quieres que dure?"))}</h4><div class="opts">${r.durations.map(([a, b], i) => `<button type="button" data-d="${i}" aria-pressed="${i === c.dur}">${esc(T("{a}–{b} noches", { a, b }))}</button>`).join("")}</div></div>
<div><h4>${esc(T("Noches en cada ciudad"))}</h4><p class="muted" style="margin:0 0 10px;font-size:14px">${esc(T("Un margen de noches en cada ciudad: así probamos más combinaciones de fechas y encontramos vuelos más baratos. El viaje entero siempre dura lo que has elegido."))}</p>
<div style="display:flex;flex-direction:column;gap:8px">${r.cities.map((ci, i) => { const n = c.nights[i]; return `<div class="nrow"><b>${cityTag(ci)}<br><small>${esc(T("de {a} a {b} noches", { a: n.lo, b: n.hi }))}</small></b>
<div class="step"><small>${esc(T("mínimo"))}</small><button type="button" data-n="${i},lo,-1" aria-label="−" ${n.lo <= 1 ? "disabled" : ""}>−</button><output>${n.lo}</output><button type="button" data-n="${i},lo,1" aria-label="+" ${n.lo >= n.hi ? "disabled" : ""}>+</button></div>
<div class="step"><small>${esc(T("máximo"))}</small><button type="button" data-n="${i},hi,-1" aria-label="−" ${n.hi <= n.lo ? "disabled" : ""}>−</button><output>${n.hi}</output><button type="button" data-n="${i},hi,1" aria-label="+" ${n.hi >= 14 ? "disabled" : ""}>+</button></div></div>`; }).join("")}</div>
<p style="margin:10px 0 0;font-weight:700${fits ? "" : ";color:#b42318"}">${esc(fits ? T("Viaje de {a}–{b} noches · cada ciudad dentro de su margen", { a: c.min, b: c.max }) : T("Con estos márgenes no sale un viaje de {a}–{b} noches: sube o baja alguna ciudad.", { a: c.min, b: c.max }))}</p></div>
<div style="display:flex;flex-wrap:wrap;gap:18px"><div><h4>${esc(T("Viajeros"))}</h4><div class="opts"><label class="step">${esc(T("Adultos"))} <select id="vAd">${[1, 2, 3, 4, 5, 6].map((n) => `<option ${n === c.adults ? "selected" : ""}>${n}</option>`).join("")}</select></label><label class="step">${esc(T("Niños (2–11)"))} <select id="vCh">${[0, 1, 2, 3, 4].map((n) => `<option ${n === c.children ? "selected" : ""}>${n}</option>`).join("")}</select></label></div></div>
<div><h4>${esc(T("Hoteles"))}</h4><div class="opts"><select id="vSt"><option value="">${esc(T("Cualquiera"))}</option><option value="3" ${c.stars === "3" ? "selected" : ""}>${esc(T("{n}★ o más", { n: 3 }))}</option><option value="4" ${c.stars === "4" ? "selected" : ""}>${esc(T("{n}★ o más", { n: 4 }))}</option><option value="5" ${c.stars === "5" ? "selected" : ""}>5★</option></select></div></div></div>
${c.msg ? `<p class="vmsg" style="margin:0;color:#b42318;font-weight:600">${esc(c.msg)}</p>` : ""}
<button type="button" class="cta" id="vGo" style="justify-content:center;min-height:56px;font-size:17px">${esc(T("CALCULAR MI VIAJE →"))}</button>
<span class="muted" style="font-size:13px;text-align:center">${esc(costTxt(r))}</span></div>`;
  dlg.scrollTop = keep;
  if (c.msg) dlg.querySelector(".vmsg")?.scrollIntoView({ block: "center" });
  dlg.querySelector("#vX").onclick = () => dlg.close();
  originBox(dlg.querySelector("#vOrig"), c);
  dlg.querySelector("#vAd").onchange = (e) => { c.adults = +e.target.value; };
  dlg.querySelector("#vCh").onchange = (e) => { c.children = +e.target.value; };
  dlg.querySelector("#vSt").onchange = (e) => { c.stars = e.target.value; };
  dlg.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => { const k = b.dataset.m; if (c.months.has(k)) c.months.delete(k); else { if (c.months.size >= 2) c.months.delete([...c.months][0]); c.months.add(k); } c.msg = ""; draw(); });
  dlg.querySelectorAll("[data-d]").forEach((b) => b.onclick = () => { c.dur = +b.dataset.d; [c.min, c.max] = r.durations[c.dur]; c.nights = split(r, c.min, c.max); draw(); });
  dlg.querySelectorAll("[data-n]").forEach((b) => b.onclick = () => { const [i, k, d] = b.dataset.n.split(","); const n = c.nights[+i]; n[k] = Math.max(1, Math.min(14, n[k] + +d)); if (n.lo > n.hi) n.hi = n.lo; c.msg = ""; draw(); });
  dlg.querySelector("#vGo").onclick = go;
}
function go() {
  const c = cur, r = c.r;
  if (!c.months.size) { c.msg = T("Elige al menos un mes."); draw(); return; }
  if (sumLo(c.nights) > c.max || sumHi(c.nights) < c.min) { c.msg = T("Con estos márgenes no sale un viaje de {a}–{b} noches: sube o baja alguna ciudad.", { a: c.min, b: c.max }); draw(); return; }
  const cityNights = {}, extra = [], ground = [], names = {};
  r.cities.forEach((ci, i) => {
    const n = { min: c.nights[i].lo, max: c.nights[i].hi }; names[ci.code] = ci.n;
    if (ci.nf) extra.push({ code: ci.code, name: ci.n, ...n }); else cityNights[ci.code] = n;
    if (ci.via && i > 0) ground.push([r.cities[i - 1].code, ci.code]);
  });
  const pre = { title: tx(r.title), origin: c.origin, originName: c.originName || ORIGINS.find(([k]) => k === c.origin)?.[1] || c.origin, codes: r.cities.filter((ci) => !ci.nf).map((ci) => ci.code), cityNights, extra, ground, names, months: [...c.months].sort(), pax: { adults: c.adults, children: c.children }, stars: c.stars, total: { min: c.min, max: c.max } };
  try { localStorage.setItem("ff.prefill", JSON.stringify(pre)); } catch {}
  location.href = `buscar.html?viaje=${r.id}`;
}
})();
